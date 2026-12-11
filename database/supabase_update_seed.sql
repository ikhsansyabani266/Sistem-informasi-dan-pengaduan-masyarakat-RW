-- RW Peduli — Pembaruan Data Seed untuk Supabase (PostgreSQL)
-- Jalankan di Supabase Dashboard → SQL Editor → New query → Run.
-- Skrip ini membersihkan data demo/uji coba lama pada reports, report_updates,
-- announcements, dan emergency_contacts (tanpa menghapus admins dan areas),
-- lalu mengisi data RW terbaru beserta path foto stok uploads/seed-*.webp.

begin;

truncate table
  public.report_updates,
  public.reports,
  public.announcements,
  public.emergency_contacts
restart identity cascade;

-- Pastikan daftar RT 01–RT 06 tersedia
insert into public.areas (name) values
  ('RT 01'), ('RT 02'), ('RT 03'),
  ('RT 04'), ('RT 05'), ('RT 06')
on conflict (name) do nothing;

-- 6 Laporan Aduan Warga (trigger otomatis mengisi code LP-2026-0001..0006 & entri awal 'menunggu')
insert into public.reports (reporter_name, area_id, category, title, location_detail, incident_date, description, photo_path, status, created_at) values
  ('Siti Aminah', (select id from public.areas where name = 'RT 03'), 'kebersihan',
   'Tumpukan sampah rumah tangga belum terangkut di sudut Gang Kenanga',
   'Dekat TPS sementara Gang Kenanga, RT 03', '2026-12-08',
   'Kantong sampah rumah tangga di titik kumpul sementara Gang Kenanga menumpuk sejak kemarin karena armada pengangkut tertunda. Mohon penjadwalan pengangkutan agar tidak menimbulkan bau di sekitar rumah warga. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-sampah.webp', 'diproses', '2026-12-08 08:30:00+07'),

  ('Rudi Hartono', (select id from public.areas where name = 'RT 02'), 'drainase_air',
   'Saluran drainase tersumbat daun kering dan lumpur di Blok C',
   'Depan rumah nomor 18 Blok C, RT 02', '2026-12-06',
   'Saat hujan turun agak deras, air selokan di sisi utara Blok C meluap ke badan jalan karena saluran tersumbat endapan lumpur dan guguran daun. Diperlukan pengerukan ringan sebelum curah hujan meningkat. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-drainase.webp', 'menunggu', '2026-12-06 16:15:00+07'),

  ('Lestari Wulandari', (select id from public.areas where name = 'RT 05'), 'infrastruktur_jalan',
   'Lampu penerangan jalan padam di akses utama RT 05',
   'Tiang PJU nomor 04 dekat pertigaan Mushola Al-Hidayah, RT 05', '2026-12-04',
   'Lampu penerangan jalan umum di akses masuk RT 05 padam sejak dua malam terakhir sehingga ruas jalan cukup gelap bagi warga yang pulang kerja malam. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-lampu-mati.webp', 'selesai', '2026-12-04 19:20:00+07'),

  ('Dedi Kurniawan', (select id from public.areas where name = 'RT 04'), 'infrastruktur_jalan',
   'Jalan aspal berlubang dan tergenang di tikungan Jalan Anggrek',
   'Tikungan Jalan Anggrek dekat taman warga, RT 04', '2026-12-10',
   'Permukaan aspal di tikungan Jalan Anggrek terkelupas membentuk lubang berdiameter sekitar 40 cm yang tergenang air setelah hujan. Berisiko membahayakan pengendara motor saat malam hari. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-jalan-berlubang.webp', 'menunggu', '2026-12-10 17:05:00+07'),

  ('Novianti Putri', (select id from public.areas where name = 'RT 06'), 'lainnya',
   'Dahan pohon peneduh menjuntai mendekati kabel udara di Taman RT 06',
   'Sisi timur Taman Bermain Warga, RT 06', '2026-12-05',
   'Beberapa dahan pohon peneduh di area taman sudah tumbuh terlalu rimbun dan menyentuh kabel jaringan udara. Perlu pemangkasan berkala agar aman saat angin kencang. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-pohon-rawan.webp', 'selesai', '2026-12-05 09:10:00+07'),

  ('Fajar Nugroho', (select id from public.areas where name = 'RT 01'), 'keamanan',
   'Lampu pos kamling gerbang selatan redup dan kunci portal seret',
   'Pos Kamling Gerbang Selatan, RT 01', '2026-12-09',
   'Lampu penerangan di pos kamling gerbang selatan mulai berkedip dan gembok portal malam agak macet sehingga menyulitkan petugas ronda saat pergantian jaga pukul 23.00 WIB. (Foto stok ilustrasi lingkungan, bukan kejadian nyata).',
   'uploads/seed-siskamling.webp', 'diproses', '2026-12-09 21:15:00+07');

-- Sinkronkan waktu entri awal 'menunggu' (buatan trigger) dengan waktu laporan
update public.report_updates u
set created_at = r.created_at
from public.reports r
where u.report_id = r.id and u.status = 'menunggu';

-- Riwayat tindak lanjut lanjutan ('diproses' & 'selesai') lengkap dengan foto bukti
insert into public.report_updates (report_id, status, note, photo_path, created_at)
select r.id, v.status::public.report_status, v.note, v.photo_path, v.at::timestamptz
from (values
  ('LP-2026-0001', 'diproses', 'Koordinator kebersihan RW telah berkoordinasi dengan petugas pengangkut sampah untuk pengangkutan tambahan hari ini beserta pembersihan area sekitar TPS sementara.', 'uploads/seed-sampah-proses.webp', '2026-12-09 09:20:00+07'),
  ('LP-2026-0003', 'diproses', 'Tim perlengkapan RW memeriksa panel PJU dan menemukan sekring serta unit lampu LED mengalami kerusakan. Penggantian komponen sedang dilakukan.', 'uploads/seed-lampu-proses.webp', '2026-12-05 10:15:00+07'),
  ('LP-2026-0003', 'selesai',  'Unit lampu PJU telah diganti dengan LED 40W baru dan panel kembali normal. Penerangan jalan sudah menyala terang pada uji coba sore hari.', 'uploads/seed-lampu-selesai.webp', '2026-12-06 18:10:00+07'),
  ('LP-2026-0005', 'diproses', 'Pengurus RW telah berkoordinasi dengan petugas pertamanan dan Ketua RT 06 untuk penjadwalan pemangkasan dahan yang mendekati kabel.', null, '2026-12-06 08:45:00+07'),
  ('LP-2026-0005', 'selesai',  'Pemangkasan dahan pohon di area taman telah selesai dilaksanakan dan sisa ranting sudah dibersihkan. Jarak aman dengan kabel udara sudah terjaga.', 'uploads/seed-pohon-selesai.webp', '2026-12-07 11:30:00+07'),
  ('LP-2026-0006', 'diproses', 'Seksi Keamanan RW telah mengganti gembok portal sementara dan menjadwalkan penggantian lampu pos kamling sore ini.', 'uploads/seed-lampu-proses.webp', '2026-12-10 14:15:00+07')
) as v(code, status, note, photo_path, at)
join public.reports r on r.code = v.code;

-- 4 Pengumuman / Informasi Warga
insert into public.announcements (title, category, body, event_date, expires_at, is_pinned, photo_path, created_at) values
  ('Kerja Bakti Pembersihan Saluran Air & Lingkungan RW 07', 'kerja_bakti',
   E'Yth. Bapak/Ibu warga RW 07,\n\nMenjelang puncak musim hujan, pengurus RW bersama seluruh Ketua RT 01 hingga RT 06 mengajak warga mengikuti kegiatan kerja bakti serentak demi menjaga kebersihan dan kelancaran saluran air.\n\nAgenda kerja bakti\n• Pengerukan endapan lumpur dan sampah daun pada saluran drainase utama tiap gang\n• Pembersihan area sudut TPS sementara dan taman bermain warga\n• Perapian ranting pohon yang berpotensi mengganggu jaringan kabel udara\n\nWarga diharapkan membawa perlengkapan pribadi seperti sapu lidi, cangkul kecil, atau sarung tangan kerja. Kantong sampah dan konsumsi ringan disediakan di Balai RW.\n\nTitik kumpul: Halaman Balai RW 07 pukul 07.00–10.00 WIB.\nCatatan: Foto terlampir merupakan ilustrasi stok kegiatan lingkungan.\n\nPengurus RW 07',
   '2026-12-13', '2026-12-20', true, 'uploads/seed-kerja-bakti.webp', '2026-12-08 09:00:00+07'),

  ('Jadwal Siskamling & Pengaturan Portal Malam Desember 2026', 'keamanan',
   E'Yth. Bapak/Ibu warga RW 07,\n\nGuna menjaga keamanan dan ketertiban lingkungan selama bulan Desember 2026, jadwal piket siskamling malam telah disusun secara bergilir untuk seluruh RT 01 hingga RT 06.\n\nKetentuan pelaksanaan siskamling\n• Jam jaga berlangsung pukul 22.00–04.00 WIB dengan titik kumpul di Pos Kamling Utama\n• Portal akses selatan dan timur ditutup mulai pukul 23.00 WIB; akses keluar-masuk melalui Gerbang Utama\n• Setiap regu beranggotakan minimal 4 warga per malam dan mengisi buku log patroli setiap 2 jam\n• Warga yang berhalangan hadir wajib melapor ke Koordinator Keamanan RT masing-masing maksimal H-1\n\nApabila menemukan kondisi darurat, segera hubungi nomor pada menu Kontak Darurat.\nCatatan: Foto terlampir merupakan ilustrasi stok pos keamanan lingkungan.\n\nPengurus RW 07',
   '2026-12-12', '2026-12-31', true, 'uploads/seed-siskamling.webp', '2026-12-07 10:30:00+07'),

  ('Jadwal Posyandu Balita, Ibu Hamil, & Pemeriksaan Lansia', 'sosial',
   E'Yth. Bapak/Ibu warga RW 07,\n\nKader PKK bersama Puskesmas Kelurahan akan menyelenggarakan pelayanan kesehatan terpadu bagi balita, ibu hamil, serta warga lanjut usia tanpa dipungut biaya.\n\nLayanan yang tersedia\n• Penimbangan berat badan, pengukuran tinggi badan, serta pemberian vitamin A bagi balita\n• Pemeriksaan tekanan darah, gula darah sewaktu, dan konsultasi kesehatan bagi lansia\n• Penyuluhan gizi keluarga dan pembagian makanan tambahan (PMT)\n\nKegiatan dilaksanakan di Balai RW 07 pada pukul 08.00–11.30 WIB. Mohon membawa buku KIA (untuk balita/ibu hamil) atau KTP/kartu berobat (untuk lansia).\nCatatan: Foto terlampir merupakan ilustrasi stok layanan kesehatan masyarakat.\n\nPengurus RW 07',
   '2026-12-16', '2026-12-23', false, 'uploads/seed-posyandu.webp', '2026-12-09 08:15:00+07'),

  ('Layanan Administrasi Surat Pengantar RW & Pemutakhiran Data Warga', 'umum',
   E'Yth. Bapak/Ibu warga RW 07,\n\nSekretariat Pengurus RW membuka layanan administrasi surat pengantar (domisili, KTP/KK, SKCK, dan keperluan perbankan) serta pemutakhiran data warga baru atau pindah domisili.\n\nJadwal layanan Sekretariat RW\n• Selasa dan Kamis pukul 19.00–21.00 WIB\n• Sabtu pukul 09.00–12.00 WIB\n• Pemohon wajib membawa surat pengantar RT setempat serta fotokopi KTP dan Kartu Keluarga terbaru\n\nWarga baru yang belum terdata di tingkat RT dimohon melapor ke Ketua RT masing-masing terlebih dahulu agar pencatatan kependudukan tetap tertib.\nCatatan: Foto terlampir merupakan ilustrasi stok layanan administrasi.\n\nPengurus RW 07',
   '2026-12-14', '2026-12-31', false, 'uploads/seed-administrasi.webp', '2026-12-10 15:00:00+07');

-- 6 Kontak Darurat RW
insert into public.emergency_contacts (name, role, phone, whatsapp, sort_order) values
  ('Pemadam Kebakaran (Damkar)', 'Penanganan Kebakaran & Penyelamatan Darurat', '021-113 / 08111113113', '628111113113', 1),
  ('Ambulans & Gawat Darurat Medis', 'Layanan Evakuasi Medis Darurat 24 Jam', '021-119 / 08111119119', '628111119119', 2),
  ('IGD Rumah Sakit & Puskesmas Terdekat', 'Unit Gawat Darurat & Layanan Kesehatan Warga', '021-5550118', '628129000118', 3),
  ('Petugas PPSU & Penanganan Lingkungan', 'Penanganan Pohon Tumbang, Saluran & Banjir', '0812-8000-9911', '6281280009911', 4),
  ('Polsek & Pos Keamanan Lingkungan', 'Gangguan Kamtibmas & Patroli Keamanan 24 Jam', '021-110 / 08128000110', '628128000110', 5),
  ('PLN & Gangguan Listrik / Lampu Jalan', 'Layanan Darurat Kabel Putus & Listrik Padam', '021-123 / 08123123123', '628123123123', 6);

commit;
