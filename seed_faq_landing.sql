-- Mengisi tabel faq dengan 5 pertanyaan yang sebelumnya tertulis langsung di landing page.
-- Jalankan SETELAH migration kolom `tampil`, dan hanya sekali.
INSERT INTO faq (pertanyaan, jawaban, urutan, tampil) VALUES
  ('Apakah pengurusan surat melalui ProjaHub dipungut biaya?', 'Pengurusan layanan administrasi melalui platform ini mengikuti ketentuan biaya resmi yang berlaku di desa. Tidak diperkenankan adanya pungutan di luar ketentuan resmi.', 1, 1),
  ('Bagaimana cara mengambil dokumen yang sudah selesai?', 'Dokumen yang telah selesai diproses dapat diunduh melalui akun pengguna apabila tersedia dalam bentuk digital, atau mengikuti arahan pengambilan dari kantor desa.', 2, 1),
  ('Apakah keabsahan dokumen ber-QR Code diakui instansi lain?', 'Keabsahan dokumen bergantung pada jenis dokumen, penerbit, dan ketentuan instansi terkait. QR Code dapat digunakan sebagai sarana verifikasi apabila diterapkan secara resmi.', 3, 1),
  ('Bagaimana warga bisa ikut memverifikasi transparansi proyek desa?', 'Warga dapat melihat informasi proyek yang dipublikasikan, memeriksa informasi anggaran yang tersedia, dan menggunakan kanal pelaporan resmi apabila menemukan ketidaksesuaian.', 4, 1),
  ('Bagaimana cara mengajukan surat melalui platform?', 'Pilih jenis surat yang tersedia, lengkapi formulir pengajuan, unggah persyaratan, lalu kirim pengajuan untuk diproses oleh petugas desa.', 5, 1);
