# PRD — KelasAktif

## 1. Ringkasan Produk

**KelasAktif** adalah aplikasi web satu halaman yang membantu guru menemukan tiga ide aktivitas pembuka kelas (*icebreaker / warm-up activity*) berdasarkan mata pelajaran, jenjang dan kelas, durasi, topik materi, serta tujuan pembelajaran.

Aplikasi menggunakan **template-based generation**. Tidak ada integrasi AI API, backend eksternal, autentikasi, maupun database. Generator memilih dan mengadaptasi template aktivitas lokal berdasarkan konteks input guru.

### Value proposition

> Bantu guru memulai pembelajaran dengan aktivitas singkat, relevan, dan mudah langsung diterapkan.

## 2. Tujuan

1. Guru dapat menghasilkan tiga ide aktivitas pembuka kelas dalam waktu singkat.
2. Setiap ide relevan dengan mata pelajaran, jenjang, durasi, topik, dan tujuan yang dimasukkan.
3. Ide memiliki instruksi pelaksanaan yang cukup jelas untuk langsung digunakan.
4. Guru dapat membuat variasi baru, menyalin, dan mencetak hasil.
5. Aplikasi tetap berfungsi tanpa API key, akun, atau database.

## 3. Non-goals

- Membuat RPP, modul ajar, atau asesmen lengkap.
- Menyimpan riwayat lintas perangkat atau lintas sesi.
- Menyediakan akun guru, kelas, siswa, atau kolaborasi.
- Menghasilkan konten melalui model AI atau layanan berbayar.
- Menjamin kesesuaian kurikulum secara otomatis.
- Menggantikan pertimbangan profesional guru.

## 4. Target Pengguna dan Skenario

**Pengguna utama:** guru SD, SMP, dan SMA/SMK yang membutuhkan ide pembuka pembelajaran.

**Skenario utama:**
1. Guru membuka KelasAktif.
2. Guru mengisi mata pelajaran, jenjang/kelas, durasi, topik, dan tujuan.
3. Guru menekan tombol **Buat 3 Aktivitas**.
4. Aplikasi memvalidasi input dan memilih tiga template berbeda.
5. Guru membaca kartu aktivitas dan langkah pelaksanaannya.
6. Guru menyalin satu/semua aktivitas, mencetak hasil, atau membuat variasi lain.

## 5. Ruang Lingkup Fungsional

### 5.1 Form input

| Field | Tipe | Aturan |
|---|---|---|
| Mata pelajaran | Select dengan opsi umum + opsi lainnya | Wajib |
| Jenjang dan kelas | Select bertingkat | Wajib |
| Durasi | Select | Wajib; pilihan 5, 10, 15, atau 20 menit |
| Topik materi | Text input | Opsional; disarankan |
| Tujuan pembelajaran | Textarea | Opsional; disarankan |

Pilihan jenjang:
- SD: kelas 1–6
- SMP: kelas 7–9
- SMA/SMK: kelas 10–12

Mata pelajaran awal mencakup Bahasa Indonesia, Bahasa Inggris, Matematika, IPA, IPS, PPKn/Pendidikan Pancasila, Sejarah, Geografi, Biologi, Fisika, Kimia, Informatika, Seni Budaya, PJOK, dan Lainnya.

Untuk **Lainnya**, tampilkan input nama mata pelajaran. Jangan mengunci daftar mata pelajaran agar guru dapat memasukkan konteks yang tidak tercantum.

### 5.2 Generate tiga aktivitas

Setelah input valid, aplikasi menampilkan tepat tiga rekomendasi:
- satu aktivitas berkarakter fun/playful;
- satu aktivitas kolaboratif;
- satu aktivitas critical thinking.

Ketiganya harus memiliki format dan mekanisme yang berbeda, bukan hanya judul berbeda.

Setiap hasil wajib memuat:
1. Judul aktivitas.
2. Kategori/label pendekatan.
3. Estimasi durasi.
4. Deskripsi dan tujuan aktivitas.
5. Alat atau persiapan yang dibutuhkan (tulis “Tidak ada alat khusus” jika memang tidak diperlukan).
6. Langkah pelaksanaan bernomor.
7. Contoh pertanyaan atau instruksi guru yang relevan.
8. Hasil/indikator sederhana yang diharapkan.

Durasi total aktivitas tidak boleh melebihi durasi yang dipilih. Alokasi waktu tiap langkah harus masuk akal dan jumlahnya sesuai estimasi durasi.

### 5.3 Template engine

- Simpan template sebagai data TypeScript lokal yang terstruktur dan mudah ditambah.
- Setiap template memiliki ID stabil, kategori, mekanisme, kelompok jenjang yang sesuai, mata pelajaran/topik yang cocok (bila spesifik), rentang durasi, kebutuhan alat, langkah, dan pola adaptasi.
- Gunakan template lintas mata pelajaran jika memungkinkan; adaptasikan contoh dan pertanyaan menggunakan mata pelajaran/topik/tujuan input.
- Gunakan template spesifik mata pelajaran bila tersedia.
- Prioritaskan kesesuaian jenjang dan durasi sebelum variasi judul.
- Pilih tiga aktivitas dari mekanisme berbeda dan pastikan kategori mixed terwakili.
- Hindari mengembalikan template yang sama pada hasil yang sama.
- Jika guru menekan regenerate, hasil sebelumnya dihindari selama alternatif yang sesuai masih tersedia. Jika pool habis, reset pool secara terkontrol dan tetap berikan tiga hasil.
- Hasil harus deterministik secara struktur, tetapi pilihan dapat bervariasi menggunakan randomisasi yang dapat diuji (injectable random source atau helper terpisah).
- Jangan membuat klaim bahwa hasil merupakan rekomendasi AI.

**Fallback:** jika filter spesifik tidak menemukan cukup template, longgarkan filter secara bertahap: kecocokan topik → kecocokan mata pelajaran → template lintas mata pelajaran. Jenjang dan batas durasi tetap menjadi batas utama. Bila katalog benar-benar tidak memiliki tiga hasil yang layak, tampilkan pesan yang jujur dan saran mengubah durasi/jenjang; jangan membuat hasil palsu.

### 5.4 Regenerate

- Tombol **Buat variasi lain** menghasilkan tiga aktivitas baru berdasarkan input form yang sama.
- Tampilkan loading singkat hanya jika diperlukan; jangan membuat jeda buatan yang menghambat.
- Pertahankan input guru.
- Cegah klik berulang yang menyebabkan state tidak konsisten.

### 5.5 Copy

- Setiap kartu memiliki tombol **Salin aktivitas**.
- Sediakan opsi **Salin semua** bila sesuai dengan layout.
- Salin teks yang rapi dan lengkap, termasuk judul, durasi, deskripsi, alat, langkah, contoh instruksi, dan hasil yang diharapkan.
- Gunakan Clipboard API. Tangani kondisi clipboard tidak tersedia/ditolak dengan pesan error yang jelas.
- Berikan feedback singkat seperti “Berhasil disalin”.

### 5.6 Print

- Tombol **Cetak aktivitas** membuka dialog cetak browser melalui `window.print()`.
- Print stylesheet menyembunyikan navigasi, form, tombol, dan elemen dekoratif yang tidak dibutuhkan.
- Hasil cetak menampilkan nama aplikasi, ringkasan input, serta tiga aktivitas dengan langkah lengkap.
- Pastikan warna dan kontras tetap terbaca pada kertas.

### 5.7 State dan penyimpanan

- Tidak ada database maupun penyimpanan server.
- State form dan hasil disimpan di React state selama halaman aktif.
- Refresh halaman boleh menghapus hasil dan input.
- Jangan menyimpan data guru ke localStorage/sessionStorage kecuali diputuskan kemudian.

## 6. User Experience dan State

Sediakan state UI berikut:
- **Initial:** form terlihat, area hasil menampilkan penjelasan singkat atau empty state.
- **Validation error:** kesalahan ditampilkan dekat field terkait.
- **Generating:** tombol dinonaktifkan sementara dan status dapat dibaca screen reader.
- **Success:** tiga kartu aktivitas tampil.
- **Regenerating:** kartu lama tetap stabil atau tampil skeleton yang konsisten; jangan menampilkan hasil campuran.
- **No suitable templates:** pesan penjelasan dan tindakan yang dapat dilakukan.
- **Clipboard error:** feedback alternatif jika penyalinan gagal.

Form tidak boleh hilang setelah hasil muncul. Pengguna dapat mengubah input dan generate kembali.

## 7. Prinsip Konten dan Kualitas

- Gunakan Bahasa Indonesia yang jelas, ramah, dan praktis.
- Hindari istilah pedagogis yang tidak dijelaskan.
- Instruksi harus spesifik: apa yang dilakukan guru dan apa yang dilakukan siswa.
- Aktivitas harus realistis untuk kelas sekolah dan tidak mengharuskan alat mahal.
- Hindari aktivitas yang mempermalukan, mengeksklusi, atau memaksa siswa mengungkap informasi pribadi.
- Sediakan alternatif sederhana untuk aktivitas yang memerlukan alat.
- Jangan mengarang fakta mata pelajaran atau menyebut aktivitas sesuai kurikulum tertentu tanpa dasar.
- Tujuan aktivitas harus terkait dengan topik/tujuan pembelajaran bila diisi.

## 8. Persyaratan Non-fungsional

- Responsif pada mobile, tablet, dan desktop.
- Aksesibilitas dasar: semantic HTML, label form, keyboard navigation, focus state, kontras memadai, dan status hasil yang dapat diumumkan.
- Performa: tidak ada request eksternal untuk menghasilkan aktivitas.
- Keamanan: tidak ada secret/API key yang dibutuhkan; jangan memasukkan input pengguna sebagai HTML mentah.
- Kualitas kode: TypeScript strict, komponen terpisah, tidak ada unused variables, format konsisten.
- SEO dasar: title, description, metadata, favicon bila tersedia.

## 9. Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui hanya untuk komponen yang benar-benar dibutuhkan
- Lucide React untuk ikon
- React state untuk interaksi
- Browser Clipboard API untuk copy
- Browser Print API dan CSS print untuk cetak
- Vercel untuk deployment

Tidak diperlukan database, ORM, authentication, AI SDK, maupun API route untuk MVP.

## 10. Acceptance Criteria

### Form
- [ ] Semua lima field tampil dan memiliki label jelas.
- [ ] Mata pelajaran, jenjang/kelas, dan durasi wajib diisi.
- [ ] Topik dan tujuan dapat dikosongkan.
- [ ] Opsi “Lainnya” memungkinkan input mata pelajaran custom.
- [ ] Error validasi tampil dekat field terkait.

### Generator
- [ ] Generate menghasilkan tepat tiga aktivitas.
- [ ] Hasil mencakup kategori fun, collaborative, dan critical thinking.
- [ ] Hasil mempertimbangkan jenjang, durasi, dan konteks mata pelajaran.
- [ ] Setiap hasil memiliki seluruh detail yang ditentukan.
- [ ] Total durasi setiap aktivitas tidak melampaui pilihan guru.
- [ ] Regenerate menghasilkan variasi dan menghindari pengulangan selama pool masih tersedia.
- [ ] Fallback tidak mengabaikan batas jenjang/durasi.

### Actions
- [ ] Copy per aktivitas berfungsi.
- [ ] Copy semua berfungsi jika disediakan.
- [ ] Feedback sukses dan gagal terlihat.
- [ ] Print hanya mencetak konten yang relevan dan terbaca.

### Quality
- [ ] Layout berfungsi pada viewport mobile, tablet, dan desktop.
- [ ] Semua kontrol dapat digunakan dengan keyboard.
- [ ] Tidak ada error console yang diketahui.
- [ ] Lint dan production build berhasil.
- [ ] Tidak ada unused variable atau dependency yang tidak digunakan.

## 11. Metrik Keberhasilan Assessment

- Pengguna dapat menyelesaikan alur generate tanpa bantuan.
- Tiga hasil dapat dipahami dan dilaksanakan tanpa interpretasi tambahan yang besar.
- Generate, regenerate, copy, dan print bekerja.
- Aplikasi tetap berfungsi tanpa koneksi ke layanan AI eksternal.
