-- Layout Designer phpMyAdmin untuk database rw_peduli
-- Menyimpan posisi tabel agar rapi, tidak bertumpuk, dan garis relasi tidak saling bersilangan.

USE `phpmyadmin`;

-- Hapus layout lama rw_peduli jika ada agar idempoten
DELETE FROM `pma__table_coords` WHERE `db_name` = 'rw_peduli';
DELETE FROM `pma__pdf_pages`    WHERE `db_name` = 'rw_peduli' AND `page_descr` = 'Schema Utama';

INSERT INTO `pma__pdf_pages` (`db_name`, `page_descr`)
VALUES ('rw_peduli', 'Schema Utama');

SET @page_nr = LAST_INSERT_ID();

INSERT INTO `pma__table_coords` (`db_name`, `table_name`, `pdf_page_number`, `x`, `y`) VALUES
  ('rw_peduli', 'areas',              @page_nr,  60,  60),
  ('rw_peduli', 'reports',            @page_nr, 420,  40),
  ('rw_peduli', 'report_updates',     @page_nr, 800, 120),
  ('rw_peduli', 'emergency_contacts', @page_nr,  60, 460),
  ('rw_peduli', 'admins',             @page_nr, 420, 460),
  ('rw_peduli', 'announcements',      @page_nr, 800, 440);
