-- RW Peduli — Script Validasi Integritas Data MySQL
-- Jalankan ulang kapan saja di phpMyAdmin (SQL) atau MySQL CLI untuk memastikan data bersih.

USE `rw_peduli`;

-- (a) Jumlah baris per tabel
SELECT 'a_row_counts' AS check_group, 'admins' AS item, COUNT(*) AS result FROM `admins`
UNION ALL SELECT 'a_row_counts', 'areas', COUNT(*) FROM `areas`
UNION ALL SELECT 'a_row_counts', 'reports', COUNT(*) FROM `reports`
UNION ALL SELECT 'a_row_counts', 'report_updates', COUNT(*) FROM `report_updates`
UNION ALL SELECT 'a_row_counts', 'announcements', COUNT(*) FROM `announcements`
UNION ALL SELECT 'a_row_counts', 'emergency_contacts', COUNT(*) FROM `emergency_contacts`;

-- (b) Orphan check (baris anak yang FK-nya tidak punya induk; hasil ideal = 0)
SELECT 'b_orphan_check' AS check_group, 'reports_without_area' AS item, COUNT(*) AS bad_count
  FROM `reports` r LEFT JOIN `areas` a ON a.id = r.area_id WHERE a.id IS NULL
UNION ALL
SELECT 'b_orphan_check', 'updates_without_report', COUNT(*)
  FROM `report_updates` u LEFT JOIN `reports` r ON r.id = u.report_id WHERE r.id IS NULL
UNION ALL
SELECT 'b_orphan_check', 'updates_with_invalid_admin', COUNT(*)
  FROM `report_updates` u LEFT JOIN `admins` ad ON ad.id = u.admin_id WHERE u.admin_id IS NOT NULL AND ad.id IS NULL
UNION ALL
SELECT 'b_orphan_check', 'announcements_with_invalid_admin', COUNT(*)
  FROM `announcements` an LEFT JOIN `admins` ad ON ad.id = an.created_by WHERE an.created_by IS NOT NULL AND ad.id IS NULL;

-- (c) Duplikat pada kolom unik (hasil ideal = 0)
SELECT 'c_duplicates' AS check_group, 'duplicate_admin_username' AS item, COUNT(*) AS bad_count
  FROM (SELECT `username` FROM `admins` GROUP BY `username` HAVING COUNT(*) > 1) t
UNION ALL
SELECT 'c_duplicates', 'duplicate_area_name', COUNT(*)
  FROM (SELECT `name` FROM `areas` GROUP BY `name` HAVING COUNT(*) > 1) t
UNION ALL
SELECT 'c_duplicates', 'duplicate_report_code', COUNT(*)
  FROM (SELECT `code` FROM `reports` WHERE `code` IS NOT NULL GROUP BY `code` HAVING COUNT(*) > 1) t;

-- (d) Nilai tidak valid: kode kosong/NULL, tanggal invalid, angka negatif, string kosong yg seharusnya NULL (ideal = 0)
SELECT 'd_invalid_values' AS check_group, 'reports_missing_code' AS item, COUNT(*) AS bad_count
  FROM `reports` WHERE `code` IS NULL OR TRIM(`code`) = ''
UNION ALL
SELECT 'd_invalid_values', 'reports_zero_or_future_date', COUNT(*)
  FROM `reports` WHERE CAST(`incident_date` AS CHAR) = '0000-00-00' OR `incident_date` > CURDATE()
UNION ALL
SELECT 'd_invalid_values', 'announcements_zero_date_or_bad_expiry', COUNT(*)
  FROM `announcements` WHERE CAST(`event_date` AS CHAR) = '0000-00-00'
     OR (`expires_at` IS NOT NULL AND (CAST(`expires_at` AS CHAR) = '0000-00-00' OR `expires_at` < `event_date`))
UNION ALL
SELECT 'd_invalid_values', 'empty_string_optional_cols', COUNT(*)
  FROM (
    SELECT id FROM `reports` WHERE `photo_path` = ''
    UNION ALL SELECT id FROM `report_updates` WHERE `photo_path` = '' OR `note` = ''
    UNION ALL SELECT id FROM `announcements` WHERE `photo_path` = ''
    UNION ALL SELECT id FROM `emergency_contacts` WHERE `whatsapp` = ''
  ) t
UNION ALL
SELECT 'd_invalid_values', 'contacts_negative_sort_order', COUNT(*)
  FROM `emergency_contacts` WHERE `sort_order` < 0;

-- (e) Kolom JSON (skema rw_peduli tidak memakai kolom bertipe JSON; verifikasi dari information_schema = 0)
SELECT 'e_json_columns' AS check_group, 'json_column_count' AS item, COUNT(*) AS result
  FROM `information_schema`.`COLUMNS`
  WHERE `TABLE_SCHEMA` = 'rw_peduli' AND `DATA_TYPE` = 'json';

-- (f) Encoding & potensi mojibake (ideal: non_utf8mb4_tables = 0, mojibake_rows = 0)
SELECT 'f_encoding' AS check_group, 'non_utf8mb4_tables' AS item, COUNT(*) AS bad_count
  FROM `information_schema`.`TABLES`
  WHERE `TABLE_SCHEMA` = 'rw_peduli' AND `TABLE_COLLATION` <> 'utf8mb4_unicode_ci'
UNION ALL
SELECT 'f_encoding', 'suspected_mojibake_rows', COUNT(*)
  FROM (
    SELECT `title` AS txt FROM `reports`
    UNION ALL SELECT `description` FROM `reports`
    UNION ALL SELECT `note` FROM `report_updates` WHERE `note` IS NOT NULL
    UNION ALL SELECT `title` FROM `announcements`
    UNION ALL SELECT `body` FROM `announcements`
    UNION ALL SELECT `name` FROM `emergency_contacts`
  ) s
  WHERE txt COLLATE utf8mb4_bin LIKE '%Ã%'
     OR txt COLLATE utf8mb4_bin LIKE '%Â%'
     OR txt COLLATE utf8mb4_bin LIKE '%â€%'
     OR txt COLLATE utf8mb4_bin LIKE CONCAT('%', CHAR(0xEF, 0xBF, 0xBD USING utf8mb4), '%');

-- (g) Agregat penting & sinkronisasi status laporan vs riwayat
SELECT 'g_aggregates' AS check_group, 'reports_total' AS item, COUNT(*) AS result FROM `reports`
UNION ALL SELECT 'g_aggregates', 'reports_menunggu', COUNT(*) FROM `reports` WHERE `status` = 'menunggu'
UNION ALL SELECT 'g_aggregates', 'reports_diproses', COUNT(*) FROM `reports` WHERE `status` = 'diproses'
UNION ALL SELECT 'g_aggregates', 'reports_selesai', COUNT(*) FROM `reports` WHERE `status` = 'selesai'
UNION ALL SELECT 'g_aggregates', 'announcements_pinned', COUNT(*) FROM `announcements` WHERE `is_pinned` = 1
UNION ALL SELECT 'g_aggregates', 'reports_without_history_bad', COUNT(*)
  FROM `reports` r LEFT JOIN `report_updates` u ON u.report_id = r.id WHERE u.id IS NULL
UNION ALL SELECT 'g_aggregates', 'reports_status_mismatch_bad', COUNT(*)
  FROM `reports` r
  JOIN `report_updates` u ON u.id = (
    SELECT u2.id FROM `report_updates` u2
    WHERE u2.report_id = r.id
    ORDER BY u2.created_at DESC, u2.id DESC
    LIMIT 1
  )
  WHERE r.status <> u.status;
