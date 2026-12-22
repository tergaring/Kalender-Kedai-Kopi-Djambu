
<?php
require_once __DIR__ . '/db.php';

try {
    $pdo = djambuGetPdo();

    echo "KONEKSI DATABASE BERHASIL!";
} catch (Throwable $e) {
    http_response_code(500);
    echo "KONEKSI GAGAL: " . htmlspecialchars($e->getMessage());
}
