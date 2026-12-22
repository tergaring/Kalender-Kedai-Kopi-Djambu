-- Kedai Kopi Djambu — Ruang Pengurus
-- Skema Database MySQL / MariaDB (utf8mb4)
<<<<<<< HEAD
-- Kompatibel dengan shared hosting InfinityFree:
-- Pilih database aktif terlebih dahulu di phpMyAdmin sebelum mengimpor file ini.
=======

CREATE DATABASE IF NOT EXISTS `djambu_editorial`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `djambu_editorial`;
>>>>>>> origin/main

CREATE TABLE IF NOT EXISTS `accounts` (
  `id` VARCHAR(32) NOT NULL PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `role` VARCHAR(50) NOT NULL,
  `pin_hash` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `menu_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sort_order` INT NOT NULL DEFAULT 0,
  `name` VARCHAR(150) NOT NULL DEFAULT '',
  `price` VARCHAR(60) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `evaluations` (
  `id` VARCHAR(80) NOT NULL PRIMARY KEY,
  `theme` VARCHAR(255) NOT NULL,
  `source_count_label` VARCHAR(120) NOT NULL DEFAULT '',
  `summary` TEXT NOT NULL,
  `badge_label` VARCHAR(80) NOT NULL DEFAULT '',
  `created_at` VARCHAR(40) NOT NULL,
  `sort_idx` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `reposts` (
  `id` VARCHAR(80) NOT NULL PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `source_label` VARCHAR(150) NOT NULL,
  `note` TEXT NOT NULL,
  `status` VARCHAR(40) NOT NULL DEFAULT 'boleh-repost',
  `linked_draft_id` VARCHAR(80) NOT NULL DEFAULT '',
  `sort_idx` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
