<?php
/**
 * Kedai Kopi Djambu — Koneksi PDO MySQL & Inisialisasi Skema/Seed
 */

function djambuLoadConfig(): array {
    $config = [
    'GEMINI_API_KEY' => getenv('GEMINI_API_KEY') ?: '',
    'DB_HOST' => getenv('DB_HOST') ?: 'sql210.infinityfree.com',
    'DB_PORT' => getenv('DB_PORT') ?: '3306',
    'DB_NAME' => getenv('DB_NAME') ?: 'if0_43753060_djambu',
    'DB_USER' => getenv('DB_USER') ?: 'if0_43753060',
    'DB_PASS' => getenv('DB_PASS') !== false ? (string)getenv('Kdkpdjmb0099') : '',
];

    $localPath = __DIR__ . '/config.local.php';
    if (file_exists($localPath)) {
        $local = require $localPath;
        if (is_array($local)) {
            foreach ($local as $k => $v) {
                if (isset($v) && ($config[$k] === '' || !getenv($k))) {
                    $config[$k] = (string)$v;
                }
            }
        }
    }
    return $config;
}

function djambuGetPdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $cfg = djambuLoadConfig();
    $host = $cfg['DB_HOST'];
    $port = $cfg['DB_PORT'] ?: '3306';
    $dbName = $cfg['DB_NAME'];
    $user = $cfg['DB_USER'];
    $pass = $cfg['DB_PASS'];

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    $isLocal = ($host === '127.0.0.1' || strtolower($host) === 'localhost');
    if ($isLocal) {
        $serverDsn = "mysql:host={$host};port={$port};charset=utf8mb4";
        $tempPdo = new PDO($serverDsn, $user, $pass, $options);
        $safeDb = preg_replace('/[^a-zA-Z0-9_]/', '', $dbName);
        $tempPdo->exec("CREATE DATABASE IF NOT EXISTS `{$safeDb}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    }

    $dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset=utf8mb4";
    $pdo = new PDO($dsn, $user, $pass, $options);
    djambuEnsureSchemaAndSeed($pdo);

    return $pdo;
}

function djambuEnsureSchemaAndSeed(PDO $pdo): void {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `accounts` (
          `id` VARCHAR(32) NOT NULL PRIMARY KEY,
          `name` VARCHAR(100) NOT NULL,
          `role` VARCHAR(50) NOT NULL,
          `pin_hash` VARCHAR(255) NOT NULL,
          `password_hash` VARCHAR(255) NOT NULL,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `campaigns` (
          `id` VARCHAR(50) NOT NULL PRIMARY KEY,
          `name` VARCHAR(150) NOT NULL,
          `start_date` DATE NULL,
          `end_date` DATE NULL,
          `min_purchase` INT NOT NULL DEFAULT 0,
          `prize` INT NOT NULL DEFAULT 0,
          `has_poster` TINYINT(1) NOT NULL DEFAULT 0,
          `has_standing_banner` TINYINT(1) NOT NULL DEFAULT 0,
          `menu_confirmed` TINYINT(1) NOT NULL DEFAULT 0,
          `menu_confirmed_by` VARCHAR(100) NOT NULL DEFAULT '',
          `menu_confirmed_at` VARCHAR(40) NOT NULL DEFAULT '',
          `note` TEXT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `menu_items` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `sort_order` INT NOT NULL DEFAULT 0,
          `name` VARCHAR(150) NOT NULL DEFAULT '',
          `price` VARCHAR(60) NOT NULL DEFAULT ''
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `drafts` (
          `id` VARCHAR(80) NOT NULL PRIMARY KEY,
          `title` VARCHAR(255) NOT NULL,
          `channel` VARCHAR(10) NOT NULL,
          `role_value` VARCHAR(40) NOT NULL,
          `role_label` VARCHAR(100) NOT NULL,
          `status` VARCHAR(30) NOT NULL,
          `hook` TEXT NOT NULL,
          `script` TEXT NOT NULL,
          `caption` TEXT NOT NULL,
          `production_note` VARCHAR(255) NOT NULL DEFAULT '',
          `privacy_checked` TINYINT(1) NOT NULL DEFAULT 0,
          `involves_person` TINYINT(1) NOT NULL DEFAULT 0,
          `campaign_tag` VARCHAR(50) NOT NULL DEFAULT 'reguler',
          `updated_at` VARCHAR(40) NOT NULL,
          `sort_idx` INT NOT NULL DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `schedules` (
          `id` VARCHAR(80) NOT NULL PRIMARY KEY,
          `draft_id` VARCHAR(80) NOT NULL DEFAULT '',
          `title` VARCHAR(255) NOT NULL,
          `schedule_date` DATE NOT NULL,
          `time_start` VARCHAR(10) NOT NULL DEFAULT '09:00',
          `time_end` VARCHAR(10) NOT NULL DEFAULT '09:45',
          `channel` VARCHAR(10) NOT NULL,
          `role_label` VARCHAR(100) NOT NULL,
          `status` VARCHAR(30) NOT NULL,
          `production_note` VARCHAR(255) NOT NULL DEFAULT '',
          `campaign_tag` VARCHAR(50) NOT NULL DEFAULT 'reguler',
          `parent_ig_schedule_id` VARCHAR(80) NOT NULL DEFAULT ''
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `evaluations` (
          `id` VARCHAR(80) NOT NULL PRIMARY KEY,
          `theme` VARCHAR(255) NOT NULL,
          `source_count_label` VARCHAR(120) NOT NULL DEFAULT '',
          `summary` TEXT NOT NULL,
          `badge_label` VARCHAR(80) NOT NULL DEFAULT '',
          `created_at` VARCHAR(40) NOT NULL,
          `sort_idx` INT NOT NULL DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `reposts` (
          `id` VARCHAR(80) NOT NULL PRIMARY KEY,
          `title` VARCHAR(255) NOT NULL,
          `source_label` VARCHAR(150) NOT NULL,
          `note` TEXT NOT NULL,
          `status` VARCHAR(40) NOT NULL DEFAULT 'boleh-repost',
          `linked_draft_id` VARCHAR(80) NOT NULL DEFAULT '',
          `sort_idx` INT NOT NULL DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $accCount = (int)$pdo->query("SELECT COUNT(*) FROM `accounts`")->fetchColumn();
    if ($accCount === 0) {
        // Catatan: Akun demo lokal/prototipe Kedai Kopi Djambu
        $stmtAcc = $pdo->prepare("INSERT INTO `accounts` (`id`, `name`, `role`, `pin_hash`, `password_hash`) VALUES (?, ?, ?, ?, ?)");
        $stmtAcc->execute(['mas-dias', 'Mas Dias', 'Pemilik', password_hash('161226', PASSWORD_DEFAULT), password_hash('djambu16', PASSWORD_DEFAULT)]);
        $stmtAcc->execute(['barista', 'Barista', 'Barista', password_hash('090016', PASSWORD_DEFAULT), password_hash('kopi09', PASSWORD_DEFAULT)]);
    }

    $campCount = (int)$pdo->query("SELECT COUNT(*) FROM `campaigns`")->fetchColumn();
    if ($campCount === 0) {
        $stmtCamp = $pdo->prepare("
            INSERT INTO `campaigns` (`id`, `name`, `start_date`, `end_date`, `min_purchase`, `prize`, `has_poster`, `has_standing_banner`, `menu_confirmed`, `menu_confirmed_by`, `menu_confirmed_at`, `note`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmtCamp->execute(['mini-bricks', 'Mini Bricks Competition', '2026-11-20', '2026-12-20', 75000, 500000, 0, 0, 0, '', '', '']);
        $stmtCamp->execute(['ultah-2', 'Promosi Ulang Tahun ke-2', null, '2026-12-20', 0, 0, 1, 1, 0, '', '', '']);
        $stmtCamp->execute(['menu-desember', '3–4 Menu Baru Desember', null, null, 0, 0, 0, 0, 0, '', '', 'Menunggu konfirmasi nama menu dan harga resmi dari Mas Dias sebelum materi promo dipublikasikan.']);

        $stmtMenu = $pdo->prepare("INSERT INTO `menu_items` (`sort_order`, `name`, `price`) VALUES (?, ?, ?)");
        $stmtMenu->execute([1, '', '']);
        $stmtMenu->execute([2, '', '']);
        $stmtMenu->execute([3, '', '']);

        $stmtDraft = $pdo->prepare("
            INSERT INTO `drafts` (`id`, `title`, `channel`, `role_value`, `role_label`, `status`, `hook`, `script`, `caption`, `production_note`, `privacy_checked`, `involves_person`, `campaign_tag`, `updated_at`, `sort_idx`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmtDraft->execute([
            'draft-meja-kayu',
            'Suasana Meja Kayu Pagi & Jam Buka',
            'ig', 'ig-info', 'Instagram · Info Kedai', 'siap',
            'Pagi tenang di Jl. Mas Suharto sebelum kereta pertama lewat.',
            "1. Ambil gambar sudut jendela dan meja kayu jati sebelum jam ramai.\n2. Sorot cangkir keramik di atas meja tanpa wajah pelanggan.\n3. Tutup dengan kartu jam buka kedai dan ajakan mampir.",
            'Pagi tenang di Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Lempuyangan. Pintu bar sudah terbuka untuk seduhan pertama hari ini.',
            'Rekam Senin, 08.30–09.15 WIB (sebelum jam ramai)',
            1, 0, 'reguler', '2026-12-06T09:00:00+07:00', 1
        ]);
        $stmtDraft->execute([
            'draft-seduh-v60',
            'Cara Barista Seduh V60 di Bar',
            'tt', 'tt-edukasi', 'TikTok · Edukasi Kopi', 'draf',
            'Kenapa seduhan V60 pagi di Lempuyangan rasanya lebih bersih?',
            "1. Sorot tangan barista membilas kertas filter dan menuang air panas (tanpa wajah tamu di latar).\n2. Tunjukkan timbangan kopi dan uap air hangat di meja kayu.\n3. Tutup dengan cangkir V60 di atas meja dan info Mini Bricks Competition.",
            'Seduhan V60 pagi dari bar Kedai Kopi Djambu, Jl. Mas Suharto No. 16. Jangan lupa ikutan Mini Bricks Competition sampai 20 Desember 2026—belanja Rp75.000 gratis mini bricks!',
            'Rekam Rabu, 09.30–10.00 WIB (sebelum jam ramai siang)',
            0, 1, 'mini-bricks', '2026-12-06T10:30:00+07:00', 2
        ]);
        $stmtDraft->execute([
            'draft-ultah-bricks',
            'Video Ultah ke-2 & Mini Bricks',
            'tt', 'tt-variasi', 'TikTok · Variasi Video Promo', 'draf',
            'Menuju 2 tahun Kopi Djambu: belanja Rp75.000 bawa pulang mini bricks.',
            "1. Sorot poster dan standing banner Ulang Tahun ke-2 di sudut kedai.\n2. Tunjukkan kotak mini bricks di atas meja kayu dekat mesin espresso.\n3. Sebutkan hadiah Rp500.000 untuk penyelesai tercepat sebelum 20 Des 2026.",
            'Melengkapi poster & standing banner ulang tahun ke-2 Kedai Kopi Djambu. Belanja Rp75.000 gratis mini bricks, penyelesai tercepat raih hadiah Rp500.000 pada 20 Des 2026.',
            'Rekam Kamis, 09.00–09.45 WIB (fokus produk & poster)',
            1, 0, 'ultah-2', '2026-12-06T14:00:00+07:00', 3
        ]);
        $stmtDraft->execute([
            'draft-menu-desember',
            'Teaser 3–4 Menu Baru Desember',
            'ig', 'ig-promo', 'Instagram · Promo', 'ide',
            'Ada yang hangat disiapkan di bar Lempuyangan awal Desember ini.',
            "1. Tampilkan persiapan bar tanpa membocorkan nama/harga sebelum konfirmasi pemilik.\n2. Fokus pada bahan segar dan peralatan seduh.\n3. Ajak pengikut menantikan pengumuman resmi di Instagram.",
            'Menunggu konfirmasi detail menu & harga dari Mas Dias sebelum caption resmi dipublikasikan.',
            'Menunggu konfirmasi Mas Dias sebelum produksi',
            1, 0, 'menu-desember', '2026-12-06T15:00:00+07:00', 4
        ]);

        $stmtSch = $pdo->prepare("
            INSERT INTO `schedules` (`id`, `draft_id`, `title`, `schedule_date`, `time_start`, `time_end`, `channel`, `role_label`, `status`, `production_note`, `campaign_tag`, `parent_ig_schedule_id`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmtSch->execute(['sch-1', 'draft-meja-kayu', 'Suasana Meja Kayu Pagi & Jam Buka', '2026-12-07', '08:30', '09:15', 'ig', 'IG · Info Kedai', 'siap', 'Produksi: 08.30–09.15 WIB (sebelum jam ramai)', 'reguler', '']);
        $stmtSch->execute(['sch-2', 'draft-seduh-v60', 'Cara Barista Seduh V60 di Bar', '2026-12-09', '09:30', '10:00', 'tt', 'TikTok · Edukasi', 'draf', 'Produksi: 09.30–10.00 WIB · Menyusul unggahan IG Senin', 'mini-bricks', 'sch-1']);
        $stmtSch->execute(['sch-3', 'draft-menu-desember', 'Pengingat Mini Bricks & Teaser Menu Baru', '2026-12-11', '09:00', '09:45', 'ig', 'IG · Promo', 'ide', 'Perlu konfirmasi 3–4 menu baru dari Mas Dias', 'menu-desember', '']);

        $stmtEval = $pdo->prepare("INSERT INTO `evaluations` (`id`, `theme`, `source_count_label`, `summary`, `badge_label`, `created_at`, `sort_idx`) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmtEval->execute(['eval-1', 'Pertanyaan Syarat Mini Bricks', '12 DM & Komentar', 'Banyak yang menanyakan apakah pembelian minuman & makanan bisa digabung untuk minimal Rp75.000. Perlu dibuatkan 1 video singkat penjelasan aturan.', '', '2026-12-05T16:00:00+07:00', 1]);
        $stmtEval->execute(['eval-2', 'Masukan Soal Penggunaan AI', '', 'Pengikut lebih menyukai gaya tulis alami khas Mas Dias dan barista. Pastikan semua draf dari Asisten selalu disunting manual.', 'Catatan Penting', '2026-12-04T19:00:00+07:00', 2]);

        $stmtRep = $pdo->prepare("INSERT INTO `reposts` (`id`, `title`, `source_label`, `note`, `status`, `linked_draft_id`, `sort_idx`) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmtRep->execute(['rep-1', 'Ulasan Kopi Susu oleh KOL Lokal', 'Kolaborator · Instagram Story', 'Menyebutkan suasana tenang di Lempuyangan cocok untuk kerja pagi.', 'boleh-repost', '', 1]);
        $stmtRep->execute(['rep-2', 'Foto Mini Bricks Selesai Dirakit', 'Pelanggan Mengunggah Sendiri · TikTok', 'Unggahan publik menampilkan hasil rakitan mini bricks di meja kedai tanpa wajah orang lain.', 'boleh-repost', '', 2]);
    }
}
