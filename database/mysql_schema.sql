-- RW Peduli — Skema MySQL / MariaDB untuk XAMPP (MariaDB 10.4+ / MySQL 8.0+)
-- Jalankan di phpMyAdmin (Import) atau MySQL CLI.

CREATE DATABASE IF NOT EXISTS `rw_peduli`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `rw_peduli`;

-- ───────── Tabel Pengurus RW ─────────
CREATE TABLE `admins` (
  `id`            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username`      VARCHAR(50)  NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name`     VARCHAR(100) NOT NULL,
  `created_at`    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admins_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── Tabel Wilayah / RT ─────────
CREATE TABLE `areas` (
  `id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_areas_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── Tabel Pengaduan Warga ─────────
CREATE TABLE `reports` (
  `id`              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code`            VARCHAR(20)     NULL,
  `reporter_name`   VARCHAR(100)    NOT NULL,
  `area_id`         INT UNSIGNED    NOT NULL,
  `category`        ENUM('kebersihan','drainase_air','infrastruktur_jalan','keamanan','lainnya') NOT NULL,
  `title`           VARCHAR(120)    NOT NULL,
  `location_detail` VARCHAR(150)    NOT NULL,
  `incident_date`   DATE            NOT NULL,
  `description`     TEXT            NOT NULL,
  `photo_path`      VARCHAR(255)    NULL,
  `status`          ENUM('menunggu','diproses','selesai') NOT NULL DEFAULT 'menunggu',
  `created_at`      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_reports_code` (`code`),
  KEY `idx_reports_status`        (`status`),
  KEY `idx_reports_category`      (`category`),
  KEY `idx_reports_created`       (`created_at`),
  KEY `idx_reports_area`          (`area_id`),
  KEY `idx_reports_incident_date` (`incident_date`),
  CONSTRAINT `fk_reports_area` FOREIGN KEY (`area_id`) REFERENCES `areas` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `chk_reports_reporter_len` CHECK (CHAR_LENGTH(`reporter_name`) BETWEEN 3 AND 100),
  CONSTRAINT `chk_reports_title_len`    CHECK (CHAR_LENGTH(`title`) BETWEEN 5 AND 120),
  CONSTRAINT `chk_reports_location_len` CHECK (CHAR_LENGTH(`location_detail`) BETWEEN 3 AND 150),
  CONSTRAINT `chk_reports_desc_len`     CHECK (CHAR_LENGTH(`description`) BETWEEN 10 AND 2000),
  CONSTRAINT `chk_reports_photo`        CHECK (`photo_path` IS NULL OR `photo_path` LIKE 'uploads/%.webp')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── Tabel Riwayat Tindak Lanjut ─────────
CREATE TABLE `report_updates` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `report_id`  BIGINT UNSIGNED NOT NULL,
  `status`     ENUM('menunggu','diproses','selesai') NOT NULL,
  `note`       TEXT            NULL,
  `photo_path` VARCHAR(255)    NULL,
  `admin_id`   INT UNSIGNED    NULL,
  `created_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_updates_report` (`report_id`, `created_at`),
  KEY `idx_updates_admin`  (`admin_id`),
  CONSTRAINT `fk_updates_report` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_updates_admin`  FOREIGN KEY (`admin_id`)  REFERENCES `admins` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_updates_note_len` CHECK (`note` IS NULL OR CHAR_LENGTH(`note`) <= 1000),
  CONSTRAINT `chk_updates_photo`    CHECK (`photo_path` IS NULL OR `photo_path` LIKE 'uploads/%.webp')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── Tabel Pengumuman / Informasi RW ─────────
CREATE TABLE `announcements` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title`      VARCHAR(150)    NOT NULL,
  `category`   ENUM('kerja_bakti','keamanan','sosial','umum') NOT NULL,
  `body`       TEXT            NOT NULL,
  `event_date` DATE            NOT NULL,
  `expires_at` DATE            NULL,
  `is_pinned`  TINYINT(1)      NOT NULL DEFAULT 0,
  `photo_path` VARCHAR(255)    NULL,
  `created_by` INT UNSIGNED    NULL,
  `created_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_ann_category`   (`category`),
  KEY `idx_ann_expires`    (`expires_at`),
  KEY `idx_ann_pinned`     (`is_pinned`, `created_at`),
  KEY `idx_ann_created_by` (`created_by`),
  KEY `idx_ann_event_date` (`event_date`),
  CONSTRAINT `fk_ann_admin` FOREIGN KEY (`created_by`) REFERENCES `admins` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_ann_title_len` CHECK (CHAR_LENGTH(`title`) BETWEEN 5 AND 150),
  CONSTRAINT `chk_ann_body_len`  CHECK (CHAR_LENGTH(`body`) BETWEEN 10 AND 5000),
  CONSTRAINT `chk_ann_dates`     CHECK (`expires_at` IS NULL OR `expires_at` >= `event_date`),
  CONSTRAINT `chk_ann_photo`     CHECK (`photo_path` IS NULL OR `photo_path` LIKE 'uploads/%.webp')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ───────── Tabel Kontak Darurat ─────────
CREATE TABLE `emergency_contacts` (
  `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name`       VARCHAR(120) NOT NULL,
  `role`       VARCHAR(160) NOT NULL,
  `phone`      VARCHAR(60)  NOT NULL,
  `whatsapp`   VARCHAR(60)  NULL,
  `sort_order` INT          NOT NULL DEFAULT 10,
  `created_at` TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contacts_sort` (`sort_order`, `id`),
  CONSTRAINT `chk_contacts_name_len`  CHECK (CHAR_LENGTH(`name`) BETWEEN 3 AND 120),
  CONSTRAINT `chk_contacts_role_len`  CHECK (CHAR_LENGTH(`role`) BETWEEN 3 AND 160),
  CONSTRAINT `chk_contacts_phone_len` CHECK (CHAR_LENGTH(`phone`) BETWEEN 6 AND 60),
  CONSTRAINT `chk_contacts_wa_len`    CHECK (`whatsapp` IS NULL OR CHAR_LENGTH(`whatsapp`) BETWEEN 6 AND 60)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
