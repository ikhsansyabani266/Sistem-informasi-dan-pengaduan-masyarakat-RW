-- RW Peduli — data awal (jalankan SETELAH schema.sql)
-- Trigger otomatis mengisi nomor laporan dan riwayat awal "menunggu".

insert into public.areas (name) values
  ('RT 01'), ('RT 02'), ('RT 03'),
  ('RT 04'), ('RT 05'), ('RT 06');

insert into public.reports (reporter_name, area_id, category, title, location_detail, incident_date, description, status, created_at) values
  ('Siti Aminah', 3, 'kebersihan', 'Tumpukan sampah di RT 03 Blok B', 'Depan pos ronda', '2026-11-26',
   'Sampah menumpuk sejak kemarin di depan pos ronda. Mohon bantuan pengangkutan karena mulai berbau.', 'diproses', '2026-11-26 08:45+07'),
  ('Budi Santoso', 2, 'drainase_air', 'Saluran air tersumbat depan Gang Mawar', 'Depan Gang Mawar', '2026-11-25',
   'Air meluap ke jalan saat hujan karena saluran tersumbat.', 'menunggu', '2026-11-25 16:10+07'),
  ('Rina Wulandari', 5, 'infrastruktur_jalan', 'Lampu jalan padam di RT 05', 'Tiang ke-3 Jalan Utama', '2026-11-24',
   'Lampu penerangan jalan mati sehingga gelap pada malam hari.', 'selesai', '2026-11-24 19:30+07');

-- Riwayat lanjutan (entri "menunggu" sudah dibuat trigger).
insert into public.report_updates (report_id, status, note, created_at)
select r.id, v.status::public.report_status, v.note, v.at::timestamptz
from (values
  ('LP-2026-0001', 'diproses', 'Petugas kebersihan dijadwalkan mengangkut sampah pada 28 November 2026 pukul 09.00.', '2026-11-28 08:00+07'),
  ('LP-2026-0003', 'selesai',  'Lampu sudah diganti.', '2026-11-27 10:00+07')
) as v(code, status, note, at)
join public.reports r on r.code = v.code;

insert into public.announcements (title, category, body, event_date, expires_at) values
  ('Jadwal Kerja Bakti Minggu Pagi', 'kerja_bakti',
   E'Yth. Bapak/Ibu warga,\n\nMari bergotong royong membersihkan lingkungan RW agar tetap sehat dan nyaman, terutama menjelang musim hujan.\n\nKegiatan bersama\n• Membersihkan saluran air\n• Mengangkut sampah di area umum\n• Merapikan taman lingkungan\n\nMohon membawa sapu, cangkul, atau alat kebersihan lainnya. Kantong sampah dan konsumsi disediakan oleh pengurus RW.\n\nTitik kumpul: Balai RW pukul 07.00–10.00 WIB.\n\nTerima kasih atas partisipasi dan kepedulian Bapak/Ibu. Sampai bertemu hari Minggu!\n\nPengurus RW',
   '2026-11-29', '2026-12-31'),
  ('Jadwal ronda bulan Desember', 'keamanan',
   E'Yth. Bapak/Ibu warga,\n\nJadwal ronda malam bulan Desember telah disusun secara bergilir untuk seluruh RT 01 hingga RT 06 demi menjaga keamanan dan ketertiban lingkungan menjelang akhir tahun.\n\nKetentuan pelaksanaan ronda\n• Jam jaga pukul 22.00–04.00 WIB di Pos Ronda Utama\n• Setiap regu beranggotakan minimal 4 warga per malam\n• Warga yang berhalangan hadir wajib melapor ke Koordinator Keamanan RT masing-masing\n• Buku log tamu dan patroli keliling wajib diisi setiap 2 jam\n\nTerima kasih atas kerja sama Bapak/Ibu dalam menjaga keamanan lingkungan kita.\n\nPengurus RW',
   '2026-12-01', '2026-12-31'),
  ('Posyandu Balita & Lansia', 'sosial',
   E'Yth. Bapak/Ibu warga,\n\nKegiatan rutin Posyandu Balita dan Pemeriksaan Kesehatan Lansia kembali diadakan oleh Kader PKK bersama Puskesmas setempat. Seluruh layanan tidak dipungut biaya.\n\nLayanan yang tersedia\n• Penimbangan berat badan, pengukuran tinggi badan, dan pemberian vitamin A balita\n• Pemeriksaan tekanan darah, gula darah sewaktu, dan kolesterol bagi lansia\n• Konsultasi gizi keluarga dan pemberian makanan tambahan (PMT)\n\nLokasi: Balai RW pukul 08.00–11.30 WIB. Mohon membawa buku KIA (untuk balita) atau KTP (untuk lansia).\n\nPengurus RW',
   '2026-12-05', null);

-- Akun pengurus TIDAK dibuat di sini. Lihat docs/PROJECT-STATE.md (tahap 3):
-- buat pengguna di Authentication → Users, lalu isi tabel public.admins.

update public.announcements set is_pinned = true where id in (1, 2);

insert into public.emergency_contacts (name, role, phone, whatsapp, sort_order) values
  ('Pemadam Kebakaran (Damkar)', 'Penanganan Kebakaran & Penyelamatan Darurat', '021-113 / 08111113113', '628111113113', 1),
  ('Ambulans & Gawat Darurat Medis', 'Layanan Evakuasi Medis Darurat 24 Jam', '021-119 / 08111119119', '628111119119', 2),
  ('IGD Rumah Sakit & Puskesmas Terdekat', 'Unit Gawat Darurat & Layanan Kesehatan Warga', '021-5550118', '628129000118', 3),
  ('Petugas PPSU & Penanganan Lingkungan', 'Penanganan Pohon Tumbang, Saluran & Banjir', '0812-8000-9911', '6281280009911', 4),
  ('Polsek & Pos Keamanan Lingkungan', 'Gangguan Kamtibmas & Patroli Keamanan 24 Jam', '021-110 / 08128000110', '628128000110', 5),
  ('PLN & Gangguan Listrik / Lampu Jalan', 'Layanan Darurat Kabel Putus & Listrik Padam', '021-123 / 08123123123', '628123123123', 6);
