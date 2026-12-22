<?php
/**
 * Kedai Kopi Djambu — Endpoint Autentikasi Pengurus (MySQL + PHP Session)
 */

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    echo json_encode([
        'ok' => true,
        'session' => $_SESSION['djambu_user'] ?? null
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Metode tidak diizinkan.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Format permintaan tidak valid.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$action = $input['action'] ?? 'login';

if ($action === 'logout') {
    $_SESSION['djambu_user'] = null;
    unset($_SESSION['djambu_user']);
    session_destroy();
    echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
    exit;
}

$accountId = trim((string)($input['accountId'] ?? ''));
$secret = trim((string)($input['secret'] ?? ''));
$mode = ($input['mode'] ?? 'pin') === 'password' ? 'password' : 'pin';

if ($accountId === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Pilih akun pengurus terlebih dahulu.'], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($secret === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => $mode === 'password' ? 'Masukkan sandi terlebih dahulu.' : 'Masukkan 6 digit PIN terlebih dahulu.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    $pdo = djambuGetPdo();
    $stmt = $pdo->prepare("SELECT `id`, `name`, `role`, `pin_hash`, `password_hash` FROM `accounts` WHERE `id` = ? LIMIT 1");
    $stmt->execute([$accountId]);
    $acc = $stmt->fetch();

    if (!$acc) {
        http_response_code(401);
        echo json_encode(['ok' => false, 'error' => 'Akun pengurus tidak ditemukan.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $hashToCheck = $mode === 'password' ? $acc['password_hash'] : $acc['pin_hash'];
    if (!password_verify($secret, $hashToCheck)) {
        http_response_code(401);
        echo json_encode([
            'ok' => false,
            'error' => $mode === 'password'
                ? 'Sandi tidak cocok untuk akun ' . $acc['name'] . '.'
                : 'PIN 6 digit tidak cocok untuk akun ' . $acc['name'] . '.'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $sessionUser = [
        'accountId' => $acc['id'],
        'name' => $acc['name'],
        'role' => $acc['role'],
        'loggedInAt' => date('c')
    ];
    $_SESSION['djambu_user'] = $sessionUser;

    echo json_encode([
        'ok' => true,
        'session' => $sessionUser
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Gagal terhubung ke database MySQL: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
