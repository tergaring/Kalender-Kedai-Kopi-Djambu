<?php
/**
 * Salin file ini menjadi api/config.local.php dan isi konfigurasi lokal/hosting Anda.
 * File api/config.local.php diabaikan oleh .gitignore agar rahasia tidak bocor ke GitHub.
 */
return [
    'GEMINI_API_KEY' => 'ISI_API_KEY_GEMINI_ANDA_DI_SINI',

    // Konfigurasi Database MySQL (contoh default XAMPP lokal; sesuaikan untuk InfinityFree)
    'DB_HOST' => '127.0.0.1',
    'DB_PORT' => '3306',
    'DB_NAME' => 'djambu_editorial',
    'DB_USER' => 'root',
    'DB_PASS' => '',
];
