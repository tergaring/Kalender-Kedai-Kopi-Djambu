<?php
/**
 * Kedai Kopi Djambu — Endpoint State Planner (MySQL Read & Sync)
 */

header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/db.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$sessionUser = $_SESSION['djambu_user'] ?? null;
if (!$sessionUser || empty($sessionUser['accountId'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Sesi pengurus belum aktif.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function djambuBuildStateFromDb(PDO $pdo): array {
    $campRows = $pdo->query("SELECT * FROM `campaigns`")->fetchAll();
    $campsById = [];
    foreach ($campRows as $r) {
        $campsById[$r['id']] = $r;
    }

    $menuRows = $pdo->query("SELECT `name`, `price` FROM `menu_items` ORDER BY `sort_order` ASC, `id` ASC")->fetchAll();
    $menuItems = array_map(function ($m) {
        return ['name' => (string)$m['name'], 'price' => (string)$m['price']];
    }, $menuRows);

    $mini = $campsById['mini-bricks'] ?? [];
    $ultah = $campsById['ultah-2'] ?? [];
    $menu = $campsById['menu-desember'] ?? [];

    $draftRows = $pdo->query("SELECT * FROM `drafts` ORDER BY `sort_idx` ASC, `updated_at` DESC")->fetchAll();
    $drafts = array_map(function ($d) {
        return [
            'id' => (string)$d['id'],
            'title' => (string)$d['title'],
            'channel' => (string)$d['channel'],
            'roleValue' => (string)$d['role_value'],
            'roleLabel' => (string)$d['role_label'],
            'status' => (string)$d['status'],
            'hook' => (string)$d['hook'],
            'script' => (string)$d['script'],
            'caption' => (string)$d['caption'],
            'productionNote' => (string)$d['production_note'],
            'privacyChecked' => (bool)$d['privacy_checked'],
            'involvesPerson' => (bool)$d['involves_person'],
            'campaignTag' => (string)$d['campaign_tag'],
            'updatedAt' => (string)$d['updated_at'],
        ];
    }, $draftRows);

    $schRows = $pdo->query("SELECT * FROM `schedules` ORDER BY `schedule_date` ASC, `time_start` ASC")->fetchAll();
    $schedules = array_map(function ($s) {
        return [
            'id' => (string)$s['id'],
            'draftId' => (string)$s['draft_id'],
            'title' => (string)$s['title'],
            'date' => (string)$s['schedule_date'],
            'timeStart' => (string)$s['time_start'],
            'timeEnd' => (string)$s['time_end'],
            'channel' => (string)$s['channel'],
            'roleLabel' => (string)$s['role_label'],
            'status' => (string)$s['status'],
            'productionNote' => (string)$s['production_note'],
            'campaignTag' => (string)$s['campaign_tag'],
            'parentIgScheduleId' => (string)$s['parent_ig_schedule_id'],
        ];
    }, $schRows);

    $evalRows = $pdo->query("SELECT * FROM `evaluations` ORDER BY `sort_idx` ASC, `created_at` DESC")->fetchAll();
    $evaluations = array_map(function ($ev) {
        return [
            'id' => (string)$ev['id'],
            'theme' => (string)$ev['theme'],
            'sourceCountLabel' => (string)$ev['source_count_label'],
            'summary' => (string)$ev['summary'],
            'badgeLabel' => (string)$ev['badge_label'],
            'createdAt' => (string)$ev['created_at'],
        ];
    }, $evalRows);

    $repRows = $pdo->query("SELECT * FROM `reposts` ORDER BY `sort_idx` ASC, `id` ASC")->fetchAll();
    $reposts = array_map(function ($rep) {
        return [
            'id' => (string)$rep['id'],
            'title' => (string)$rep['title'],
            'sourceLabel' => (string)$rep['source_label'],
            'note' => (string)$rep['note'],
            'status' => (string)$rep['status'],
            'linkedDraftId' => (string)$rep['linked_draft_id'],
        ];
    }, $repRows);

    return [
        'version' => 1,
        'campaigns' => [
            'miniBricks' => [
                'id' => 'mini-bricks',
                'name' => $mini['name'] ?? 'Mini Bricks Competition',
                'startDate' => $mini['start_date'] ?? '2026-11-20',
                'endDate' => $mini['end_date'] ?? '2026-12-20',
                'minPurchase' => (int)($mini['min_purchase'] ?? 75000),
                'prize' => (int)($mini['prize'] ?? 500000),
            ],
            'ultah2' => [
                'id' => 'ultah-2',
                'name' => $ultah['name'] ?? 'Promosi Ulang Tahun ke-2',
                'peakDate' => $ultah['end_date'] ?? '2026-12-20',
                'hasPoster' => (bool)($ultah['has_poster'] ?? true),
                'hasStandingBanner' => (bool)($ultah['has_standing_banner'] ?? true),
            ],
            'menuDesember' => [
                'id' => 'menu-desember',
                'title' => $menu['name'] ?? '3–4 Menu Baru Desember',
                'confirmed' => (bool)($menu['menu_confirmed'] ?? false),
                'confirmedBy' => (string)($menu['menu_confirmed_by'] ?? ''),
                'confirmedAt' => (string)($menu['menu_confirmed_at'] ?? ''),
                'items' => $menuItems,
                'note' => (string)($menu['note'] ?? ''),
            ],
        ],
        'drafts' => $drafts,
        'schedules' => $schedules,
        'evaluations' => $evaluations,
        'reposts' => $reposts,
    ];
}

try {
    $pdo = djambuGetPdo();

    if ($method === 'GET') {
        echo json_encode([
            'ok' => true,
            'source' => 'mysql',
            'state' => djambuBuildStateFromDb($pdo)
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($method !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'error' => 'Metode tidak diizinkan.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $body = json_decode(file_get_contents('php://input'), true);
    $state = $body['state'] ?? null;
    if (!is_array($state)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Payload state tidak valid.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $isOwner = ($sessionUser['accountId'] === 'mas-dias');

    $pdo->beginTransaction();

    // Hanya akun Mas Dias yang diizinkan mengubah status konfirmasi menu Desember
    if ($isOwner && isset($state['campaigns']['menuDesember']) && is_array($state['campaigns']['menuDesember'])) {
        $md = $state['campaigns']['menuDesember'];
        $stmtUpdMenu = $pdo->prepare("
            UPDATE `campaigns`
            SET `menu_confirmed` = ?, `menu_confirmed_by` = ?, `menu_confirmed_at` = ?
            WHERE `id` = 'menu-desember'
        ");
        $stmtUpdMenu->execute([
            !empty($md['confirmed']) ? 1 : 0,
            (string)($md['confirmedBy'] ?? ''),
            (string)($md['confirmedAt'] ?? ''),
        ]);

        if (isset($md['items']) && is_array($md['items'])) {
            $pdo->exec("DELETE FROM `menu_items`");
            $stmtInsItem = $pdo->prepare("INSERT INTO `menu_items` (`sort_order`, `name`, `price`) VALUES (?, ?, ?)");
            $order = 1;
            foreach ($md['items'] as $item) {
                if (!is_array($item)) continue;
                $stmtInsItem->execute([$order++, (string)($item['name'] ?? ''), (string)($item['price'] ?? '')]);
            }
        }
    }

    // Sinkronkan drafts
    if (isset($state['drafts']) && is_array($state['drafts'])) {
        $pdo->exec("DELETE FROM `drafts`");
        $stmtDraft = $pdo->prepare("
            INSERT INTO `drafts` (`id`, `title`, `channel`, `role_value`, `role_label`, `status`, `hook`, `script`, `caption`, `production_note`, `privacy_checked`, `involves_person`, `campaign_tag`, `updated_at`, `sort_idx`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $idx = 1;
        foreach ($state['drafts'] as $d) {
            if (!is_array($d) || empty($d['id'])) continue;
            $stmtDraft->execute([
                (string)$d['id'],
                (string)($d['title'] ?? ''),
                (string)($d['channel'] ?? 'ig'),
                (string)($d['roleValue'] ?? 'ig-info'),
                (string)($d['roleLabel'] ?? 'Instagram'),
                (string)($d['status'] ?? 'draf'),
                (string)($d['hook'] ?? ''),
                (string)($d['script'] ?? ''),
                (string)($d['caption'] ?? ''),
                (string)($d['productionNote'] ?? ''),
                !empty($d['privacyChecked']) ? 1 : 0,
                !empty($d['involvesPerson']) ? 1 : 0,
                (string)($d['campaignTag'] ?? 'reguler'),
                (string)($d['updatedAt'] ?? date('c')),
                $idx++,
            ]);
        }
    }

    // Sinkronkan schedules
    if (isset($state['schedules']) && is_array($state['schedules'])) {
        $pdo->exec("DELETE FROM `schedules`");
        $stmtSch = $pdo->prepare("
            INSERT INTO `schedules` (`id`, `draft_id`, `title`, `schedule_date`, `time_start`, `time_end`, `channel`, `role_label`, `status`, `production_note`, `campaign_tag`, `parent_ig_schedule_id`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        foreach ($state['schedules'] as $s) {
            if (!is_array($s) || empty($s['id']) || empty($s['date'])) continue;
            $stmtSch->execute([
                (string)$s['id'],
                (string)($s['draftId'] ?? ''),
                (string)($s['title'] ?? ''),
                (string)$s['date'],
                (string)($s['timeStart'] ?? '09:00'),
                (string)($s['timeEnd'] ?? '09:45'),
                (string)($s['channel'] ?? 'ig'),
                (string)($s['roleLabel'] ?? 'IG'),
                (string)($s['status'] ?? 'draf'),
                (string)($s['productionNote'] ?? ''),
                (string)($s['campaignTag'] ?? 'reguler'),
                (string)($s['parentIgScheduleId'] ?? ''),
            ]);
        }
    }

    // Sinkronkan evaluations
    if (isset($state['evaluations']) && is_array($state['evaluations'])) {
        $pdo->exec("DELETE FROM `evaluations`");
        $stmtEval = $pdo->prepare("
            INSERT INTO `evaluations` (`id`, `theme`, `source_count_label`, `summary`, `badge_label`, `created_at`, `sort_idx`)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        $idx = 1;
        foreach ($state['evaluations'] as $ev) {
            if (!is_array($ev) || empty($ev['id'])) continue;
            $stmtEval->execute([
                (string)$ev['id'],
                (string)($ev['theme'] ?? ''),
                (string)($ev['sourceCountLabel'] ?? ''),
                (string)($ev['summary'] ?? ''),
                (string)($ev['badgeLabel'] ?? ''),
                (string)($ev['createdAt'] ?? date('c')),
                $idx++,
            ]);
        }
    }

    // Sinkronkan reposts
    if (isset($state['reposts']) && is_array($state['reposts'])) {
        $pdo->exec("DELETE FROM `reposts`");
        $stmtRep = $pdo->prepare("
            INSERT INTO `reposts` (`id`, `title`, `source_label`, `note`, `status`, `linked_draft_id`, `sort_idx`)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        $idx = 1;
        foreach ($state['reposts'] as $rep) {
            if (!is_array($rep) || empty($rep['id'])) continue;
            $stmtRep->execute([
                (string)$rep['id'],
                (string)($rep['title'] ?? ''),
                (string)($rep['sourceLabel'] ?? ''),
                (string)($rep['note'] ?? ''),
                (string)($rep['status'] ?? 'boleh-repost'),
                (string)($rep['linkedDraftId'] ?? ''),
                $idx++,
            ]);
        }
    }

    $pdo->commit();

    echo json_encode([
        'ok' => true,
        'source' => 'mysql',
        'state' => djambuBuildStateFromDb($pdo)
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Gagal menyinkronkan ke MySQL: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
