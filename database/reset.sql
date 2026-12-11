-- ============================================================================
-- PERINGATAN: SKRIP INI MENGHAPUS SEMUA DATA DI DATABASE rw_peduli!
-- Hanya jalankan jika Anda benar-benar ingin mereset seluruh tabel dari awal.
-- Pastikan sudah membuat backup (mysqldump) sebelum menjalankan skrip ini.
-- ============================================================================

USE `rw_peduli`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `report_updates`;
DROP TABLE IF EXISTS `reports`;
DROP TABLE IF EXISTS `announcements`;
DROP TABLE IF EXISTS `emergency_contacts`;
DROP TABLE IF EXISTS `areas`;
DROP TABLE IF EXISTS `admins`;
SET FOREIGN_KEY_CHECKS = 1;
