-- RW Peduli — Data Awal MySQL / MariaDB untuk XAMPP
-- Jalankan SETELAH mysql_schema.sql.
-- Catatan: Data laporan, pengumuman, serta foto stok bebas lisensi di folder uploads/
-- bersifat ilustratif untuk simulasi lingkungan RW dan bukan dokumentasi kejadian nyata.

USE `rw_peduli`;

-- Akun pengurus bawaan untuk setup awal lokal (segera ganti lewat php database/tools/make_admin.php)
INSERT INTO `admins` (`username`, `password_hash`, `full_name`) VALUES
  ('admin', '$2y$10$ZDMs82H/jaqgjdEvLz8j4.UTkLZirNIoOmMhyR1f9aGp5l.k78/YW', 'Bambang Suryanto (Ketua RW 07)');

INSERT INTO `areas` (`name`) VALUES
  ('RT 01'), ('RT 02'), ('RT 03'),
  ('RT 04'), ('RT 05'), ('RT 06');

INSERT INTO `reports` (`code`, `reporter_name`, `area_id`, `category`, `title`, `location_detail`, `incident_date`, `description`, `photo_path`, `status`, `created_at`) VALUES
  ('LP-2026-0001', 'Siti Aminah', 3, 'kebersihan', 'Tumpukan sampah rumah tangga belum terangkut di sudut Gang Kenanga', 'Dekat TPS sementara Gang Kenanga, RT 03', '2026-12-08',
   'Kantong sampah rumah tangga di titik kumpul sementara Gang Kenanga menumpuk sejak kemarin karena armada pengangkut tertunda. Mohon penjadwalan pengangkutan agar tidak menimbulkan bau di sekitar rumah warga. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-sampah.webp', 'diproses', '2026-12-08 08:30:00'),
  ('LP-2026-0002', 'Rudi Hartono', 2, 'drainase_air', 'Saluran drainase tersumbat daun kering dan lumpur di Blok C', 'Depan rumah nomor 18 Blok C, RT 02', '2026-12-06',
   'Saat hujan turun agak deras, air selokan di sisi utara Blok C meluap ke badan jalan karena saluran tersumbat endapan lumpur dan guguran daun. Diperlukan pengerukan ringan sebelum curah hujan meningkat. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-drainase.webp', 'menunggu', '2026-12-06 16:15:00'),
  ('LP-2026-0003', 'Lestari Wulandari', 5, 'infrastruktur_jalan', 'Lampu penerangan jalan padam di akses utama RT 05', 'Tiang PJU nomor 04 dekat pertigaan Mushola Al-Hidayah, RT 05', '2026-12-04',
   'Lampu penerangan jalan umum di akses masuk RT 05 padam sejak dua malam terakhir sehingga ruas jalan cukup gelap bagi warga yang pulang kerja malam. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-lampu-mati.webp', 'selesai', '2026-12-04 19:20:00'),
  ('LP-2026-0004', 'Dedi Kurniawan', 4, 'infrastruktur_jalan', 'Jalan aspal berlubang dan tergenang di tikungan Jalan Anggrek', 'Tikungan Jalan Anggrek dekat taman warga, RT 04', '2026-12-10',
   'Permukaan aspal di tikungan Jalan Anggrek terkelupas membentuk lubang berdiameter sekitar 40 cm yang tergenang air setelah hujan. Berisiko membahayakan pengendara motor saat malam hari. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-jalan-berlubang.webp', 'menunggu', '2026-12-10 17:05:00'),
  ('LP-2026-0005', 'Novianti Putri', 6, 'lainnya', 'Dahan pohon peneduh menjuntai mendekati kabel udara di Taman RT 06', 'Sisi timur Taman Bermain Warga, RT 06', '2026-12-05',
   'Beberapa dahan pohon peneduh di area taman sudah tumbuh terlalu rimbun dan menyentuh kabel jaringan udara. Perlu pemangkasan berkala agar aman saat angin kencang. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-pohon-rawan.webp', 'selesai', '2026-12-05 09:10:00'),
  ('LP-2026-0006', 'Fajar Nugroho', 1, 'keamanan', 'Lampu pos kamling gerbang selatan redup dan kunci portal seret', 'Pos Kamling Gerbang Selatan, RT 01', '2026-12-09',
   'Lampu penerangan di pos kamling gerbang selatan mulai berkedip dan gembok portal malam agak macet sehingga menyulitkan petugas ronda saat pergantian jaga pukul 23.00 WIB. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-siskamling.webp', 'diproses', '2026-12-09 21:15:00');

INSERT INTO `report_updates` (`report_id`, `status`, `note`, `photo_path`, `admin_id`, `created_at`) VALUES
  (1, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-08 08:30:00'),
  (1, 'diproses', 'Koordinator kebersihan RW telah berkoordinasi dengan petugas pengangkut sampah untuk pengangkutan tambahan hari ini beserta pembersihan area sekitar TPS sementara.', 'uploads/seed-sampah-proses.webp', 1, '2026-12-09 09:20:00'),
  (2, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-06 16:15:00'),
  (3, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-04 19:20:00'),
  (3, 'diproses', 'Tim perlengkapan RW memeriksa panel PJU dan menemukan sekring serta unit lampu LED mengalami kerusakan. Penggantian komponen sedang dilakukan.', 'uploads/seed-lampu-proses.webp', 1, '2026-12-05 10:15:00'),
  (3, 'selesai',  'Unit lampu PJU telah diganti dengan LED 40W baru dan panel kembali normal. Penerangan jalan sudah menyala terang pada uji coba sore hari.', 'uploads/seed-lampu-selesai.webp', 1, '2026-12-06 18:10:00'),
  (4, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-10 17:05:00'),
  (5, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-05 09:10:00'),
  (5, 'diproses', 'Pengurus RW telah berkoordinasi dengan petugas pertamanan dan Ketua RT 06 untuk penjadwalan pemangkasan dahan yang mendekati kabel.', NULL, 1, '2026-12-06 08:45:00'),
  (5, 'selesai',  'Pemangkasan dahan pohon di area taman telah selesai dilaksanakan dan sisa ranting sudah dibersihkan. Jarak aman dengan kabel udara sudah terjaga.', 'uploads/seed-pohon-selesai.webp', 1, '2026-12-07 11:30:00'),
  (6, 'menunggu', 'Laporan diterima. Pengurus RW akan meninjau lokasi.', NULL, NULL, '2026-12-09 21:15:00'),
  (6, 'diproses', 'Seksi Keamanan RW telah mengganti gembok portal sementara dan menjadwalkan penggantian lampu pos kamling sore ini.', 'uploads/seed-lampu-proses.webp', 1, '2026-12-10 14:15:00');

INSERT INTO `announcements` (`title`, `category`, `body`, `event_date`, `expires_at`, `is_pinned`, `photo_path`, `created_by`, `created_at`) VALUES
  ('Kerja Bakti Pembersihan Saluran Air & Lingkungan RW 07', 'kerja_bakti',
   "Yth. Bapak/Ibu warga RW 07,\n\nMenjelang puncak musim hujan, pengurus RW bersama seluruh Ketua RT 01 hingga RT 06 mengajak warga mengikuti kegiatan kerja bakti serentak demi menjaga kebersihan dan kelancaran saluran air.\n\nAgenda kerja bakti\n• Pengerukan endapan lumpur dan sampah daun pada saluran drainase utama tiap gang\n• Pembersihan area sudut TPS sementara dan taman bermain warga\n• Perapian ranting pohon yang berpotensi mengganggu jaringan kabel udara\n\nWarga diharapkan membawa perlengkapan pribadi seperti sapu lidi, cangkul kecil, atau sarung tangan kerja. Kantong sampah dan konsumsi ringan disediakan di Balai RW.\n\nTitik kumpul: Halaman Balai RW 07 pukul 07.00–10.00 WIB.\nCatatan: Foto terlampir merupakan ilustrasi stok kegiatan lingkungan.\n\nPengurus RW 07",
   '2026-12-13', '2026-12-20', 1, 'uploads/seed-kerja-bakti.webp', 1, '2026-12-08 09:00:00'),
  ('Jadwal Siskamling & Pengaturan Portal Malam Desember 2026', 'keamanan',
   "Yth. Bapak/Ibu warga RW 07,\n\nGuna menjaga keamanan dan ketertiban lingkungan selama bulan Desember 2026, jadwal piket siskamling malam telah disusun secara bergilir untuk seluruh RT 01 hingga RT 06.\n\nKetentuan pelaksanaan siskamling\n• Jam jaga berlangsung pukul 22.00–04.00 WIB dengan titik kumpul di Pos Kamling Utama\n• Portal akses selatan dan timur ditutup mulai pukul 23.00 WIB; akses keluar-masuk melalui Gerbang Utama\n• Setiap regu beranggotakan minimal 4 warga per malam dan mengisi buku log patroli setiap 2 jam\n• Warga yang berhalangan hadir wajib melapor ke Koordinator Keamanan RT masing-masing maksimal H-1\n\nApabila menemukan kondisi darurat, segera hubungi nomor pada menu Kontak Darurat.\nCatatan: Foto terlampir merupakan ilustrasi stok pos keamanan lingkungan.\n\nPengurus RW 07",
   '2026-12-12', '2026-12-31', 1, 'uploads/seed-siskamling.webp', 1, '2026-12-07 10:30:00'),
  ('Jadwal Posyandu Balita, Ibu Hamil, & Pemeriksaan Lansia', 'sosial',
   "Yth. Bapak/Ibu warga RW 07,\n\nKader PKK bersama Puskesmas Kelurahan akan menyelenggarakan pelayanan kesehatan terpadu bagi balita, ibu hamil, serta warga lanjut usia tanpa dipungut biaya.\n\nLayanan yang tersedia\n• Penimbangan berat badan, pengukuran tinggi badan, serta pemberian vitamin A bagi balita\n• Pemeriksaan tekanan darah, gula darah sewaktu, dan konsultasi kesehatan bagi lansia\n• Penyuluhan gizi keluarga dan pembagian makanan tambahan (PMT)\n\nKegiatan dilaksanakan di Balai RW 07 pada pukul 08.00–11.30 WIB. Mohon membawa buku KIA (untuk balita/ibu hamil) atau KTP/kartu berobat (untuk lansia).\nCatatan: Foto terlampir merupakan ilustrasi stok layanan kesehatan masyarakat.\n\nPengurus RW 07",
   '2026-12-16', '2026-12-23', 0, 'uploads/seed-posyandu.webp', 1, '2026-12-09 08:15:00'),
  ('Layanan Administrasi Surat Pengantar RW & Pemutakhiran Data Warga', 'umum',
   "Yth. Bapak/Ibu warga RW 07,\n\nSekretariat Pengurus RW membuka layanan administrasi surat pengantar (domisili, KTP/KK, SKCK, dan keperluan perbankan) serta pemutakhiran data warga baru atau pindah domisili.\n\nJadwal layanan Sekretariat RW\n• Selasa dan Kamis pukul 19.00–21.00 WIB\n• Sabtu pukul 09.00–12.00 WIB\n• Pemohon wajib membawa surat pengantar RT setempat serta fotokopi KTP dan Kartu Keluarga terbaru\n\nWarga baru yang belum terdata di tingkat RT dimohon melapor ke Ketua RT masing-masing terlebih dahulu agar pencatatan kependudukan tetap tertib.\nCatatan: Foto terlampir merupakan ilustrasi stok layanan administrasi.\n\nPengurus RW 07",
   '2026-12-14', '2026-12-31', 0, 'uploads/seed-administrasi.webp', 1, '2026-12-10 15:00:00');

INSERT INTO `emergency_contacts` (`name`, `role`, `phone`, `whatsapp`, `sort_order`) VALUES
  ('Pemadam Kebakaran (Damkar)', 'Penanganan Kebakaran & Penyelamatan Darurat', '021-113 / 08111113113', '628111113113', 1),
  ('Ambulans & Gawat Darurat Medis', 'Layanan Evakuasi Medis Darurat 24 Jam', '021-119 / 08111119119', '628111119119', 2),
  ('IGD Rumah Sakit & Puskesmas Terdekat', 'Unit Gawat Darurat & Layanan Kesehatan Warga', '021-5550118', '628129000118', 3),
  ('Petugas PPSU & Penanganan Lingkungan', 'Penanganan Pohon Tumbang, Saluran & Banjir', '0812-8000-9911', '6281280009911', 4),
  ('Polsek & Pos Keamanan Lingkungan', 'Gangguan Kamtibmas & Patroli Keamanan 24 Jam', '021-110 / 08128000110', '628128000110', 5),
  ('PLN & Gangguan Listrik / Lampu Jalan', 'Layanan Darurat Kabel Putus & Listrik Padam', '021-123 / 08123123123', '628123123123', 6);
