<?php
/**
 * Kedai Kopi Djambu — Proxy Lokal Asisten Konten
 *
 * Meneruskan permintaan Asisten dari browser ke Google Vertex AI Express Mode
 * / Gemini API agar terhindar dari batasan CORS browser dan tidak mengekspos
 * kunci di respons klien.
 *
 * Catatan Keamanan:
 * Untuk produksi atau repositori publik, pindahkan API key ke environment
 * variable GEMINI_API_KEY dan segera rotasi kunci yang pernah dibagikan.
 */

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'error' => 'Metode harus POST.'
    ]);
    exit;
}

$rawBody = file_get_contents('php://input');
$input = json_decode($rawBody, true);

if (!is_array($input) || empty(trim((string)($input['prompt'] ?? '')))) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Prompt tidak boleh kosong.'
    ]);
    exit;
}

$cfg = djambuLoadConfig();
$apiKey = trim((string)($cfg['GEMINI_API_KEY'] ?? ''));
if (!$apiKey) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'API key belum dikonfigurasi. Salin api/config.example.php menjadi api/config.local.php.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$promptText = trim((string)$input['prompt']);
$systemInstruction = trim((string)($input['systemInstruction'] ?? ''));
$history = is_array($input['history'] ?? null) ? $input['history'] : [];
$models = ['gemini-3.5-flash-lite', 'gemini-flash-latest'];

$contents = [];
foreach ($history as $turn) {
    if (!is_array($turn)) continue;
    $role = ($turn['role'] ?? '') === 'model' ? 'model' : 'user';
    $text = trim((string)($turn['text'] ?? ''));
    if ($text === '') continue;
    $contents[] = [
        'role' => $role,
        'parts' => [['text' => $text]]
    ];
}
$contents[] = [
    'role' => 'user',
    'parts' => [['text' => $promptText]]
];

$payload = [
    'contents' => $contents,
    'generationConfig' => [
        'temperature' => 0.85,
        'topP' => 0.95,
        'responseMimeType' => 'application/json'
    ]
];

if ($systemInstruction !== '') {
    $payload['systemInstruction'] = [
        'parts' => [
            ['text' => $systemInstruction]
        ]
    ];
}

$jsonPayload = json_encode($payload, JSON_UNESCAPED_UNICODE);

function callGeminiEndpoint($url, $apiKey, $jsonPayload) {
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $jsonPayload);
        curl_setopt($ch, CURLOPT_TIMEOUT, 20);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'x-goog-api-key: ' . $apiKey
        ]);
        $responseBody = curl_exec($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr = curl_error($ch);
        curl_close($ch);
        return [
            'status' => $httpCode,
            'body' => $responseBody,
            'error' => $curlErr
        ];
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Content-Type: application/json\r\nx-goog-api-key: " . $apiKey . "\r\n",
            'content' => $jsonPayload,
            'timeout' => 20,
            'ignore_errors' => true
        ]
    ]);
    $responseBody = @file_get_contents($url, false, $context);
    $httpCode = 0;
    if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $matches)) {
        $httpCode = (int)$matches[1];
    }
    return [
        'status' => $httpCode,
        'body' => $responseBody,
        'error' => $responseBody === false ? 'Gagal menghubungi server API.' : ''
    ];
}

// 1. Prioritaskan Google Gemini Developer API (generativelanguage.googleapis.com)
$endpoints = [];
foreach ($models as $m) {
    $endpoints[] = 'https://generativelanguage.googleapis.com/v1beta/models/' . $m . ':generateContent';
}
$endpoints[] = 'https://aiplatform.googleapis.com/v1/publishers/google/models/' . $models[0] . ':generateContent';

$lastError = 'Gagal menghubungi API Asisten.';
$lastStatus = 502;

foreach ($endpoints as $endpoint) {
    $res = callGeminiEndpoint($endpoint, $apiKey, $jsonPayload);
    $lastStatus = $res['status'] ?: 502;

    if ($res['status'] >= 200 && $res['status'] < 300 && !empty($res['body'])) {
        $decoded = json_decode($res['body'], true);
        $rawText = $decoded['candidates'][0]['content']['parts'][0]['text'] ?? '';

        if ($rawText !== '') {
            // Bersihkan blok markdown bila model mengembalikan ```json ... ```
            $cleanJson = preg_replace('/^```(?:json)?\s*|\s*```$/i', '', trim($rawText));
            $parsedReply = json_decode($cleanJson, true);

            if (is_array($parsedReply)) {
                echo json_encode([
                    'ok' => true,
                    'source' => 'api',
                    'reply' => $parsedReply
                ], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }
    }

    if (!empty($res['body'])) {
        $errData = json_decode($res['body'], true);
        if (isset($errData['error']['message'])) {
            $lastError = $errData['error']['message'];
        }
    } elseif (!empty($res['error'])) {
        $lastError = $res['error'];
    }
}

http_response_code($lastStatus >= 400 ? $lastStatus : 502);
echo json_encode([
    'ok' => false,
    'error' => $lastError
], JSON_UNESCAPED_UNICODE);
