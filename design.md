# Design System — KelasAktif

## 1. Design Direction

**Product feel:** modern, welcoming, practical, and educator-friendly.

KelasAktif harus terasa seperti alat bantu kerja guru yang ringan dan terpercaya, bukan dashboard administrasi sekolah. Visualnya cerah dan hangat, tetapi tetap rapi, fokus, dan mudah dibaca.

### Design principles

1. **Clarity first:** guru harus memahami apa yang perlu diisi dan apa yang akan diperoleh.
2. **Low friction:** satu halaman, form ringkas, CTA jelas.
3. **Useful output:** kartu hasil lebih mengutamakan keterbacaan daripada dekorasi.
4. **Warm professionalism:** ramah dan menyenangkan tanpa terlihat kekanak-kanakan.
5. **Responsive by default:** form dan hasil nyaman di layar kecil.

## 2. Visual Identity

### Suggested palette

Gunakan CSS variables agar mudah disesuaikan.

| Token | Suggested value | Usage |
|---|---|---|
| Primary | `#315C4C` | CTA utama, aksen utama |
| Primary hover | `#25483B` | Hover CTA |
| Accent | `#F2B66D` | Highlight hangat |
| Background | `#F7F8F5` | Page background |
| Surface | `#FFFFFF` | Form dan activity cards |
| Text | `#202923` | Heading dan body |
| Muted | `#68746D` | Supporting text |
| Border | `#E3E9E3` | Border dan divider |
| Success | `#287A52` | Success feedback |
| Danger | `#B93838` | Validation/error |

Warna kategori:
- Fun / Playful: amber lembut.
- Collaborative: biru lembut.
- Critical Thinking: ungu lembut.

Pastikan label kategori tetap memiliki teks; jangan menyampaikan kategori hanya melalui warna.

### Typography

- Gunakan Geist Sans atau font sans-serif modern yang sudah tersedia pada stack.
- Heading: tegas, tidak terlalu dekoratif.
- Body: nyaman dibaca, line-height sekitar 1.5–1.7.
- Label dan helper text: jelas dan tidak terlalu kecil.
- Hindari terlalu banyak ukuran font.

### Shape and elevation

- Card radius: 14–18px.
- Input radius: 10–12px.
- Border tipis dan subtle.
- Shadow sangat ringan hanya untuk memisahkan surface.
- Hindari glassmorphism, gradient berlebihan, glow, dan dekorasi acak.

## 3. Page Structure

Aplikasi merupakan satu halaman dengan urutan:

1. Header / brand.
2. Hero introduction.
3. Main workspace: form dan area hasil.
4. Footer ringkas.

### Header

- Wordmark **KelasAktif** dengan ikon sederhana terkait aktivitas belajar.
- Navigasi tidak diperlukan.
- Hindari menu yang tidak memiliki tujuan.

### Hero

Contoh copy:
- Eyebrow: `IDE AKTIVITAS PEMBUKA KELAS`
- Heading: `Awali kelas dengan energi yang berbeda.`
- Description: `Temukan tiga ide aktivitas pembuka yang sesuai dengan mata pelajaran, jenjang, dan tujuan belajar hari ini.`

Gunakan satu elemen ilustratif sederhana atau komposisi bentuk yang relevan bila dibutuhkan. Jangan memakai dekorasi bintang, garis acak, atau ornamen AI-generik.

## 4. Main Workspace

### Desktop

- Gunakan container dengan max-width sekitar 1120–1200px.
- Form berada di kolom kiri dengan lebar sekitar 340–400px.
- Hasil berada di kolom kanan dan mendapat ruang lebih besar.
- Form dapat tetap terlihat ketika pengguna membaca hasil, tetapi jangan membuat sticky behavior jika mengganggu.
- Jarak antarkolom sekitar 24–32px.

### Tablet

- Kurangi jarak dan lebar kolom.
- Form boleh berada di atas hasil jika ruang horizontal tidak cukup.

### Mobile

- Susun seluruh konten satu kolom.
- Form berada sebelum hasil.
- CTA utama full width.
- Kartu hasil ditumpuk vertikal.
- Jangan membuat horizontal scrolling.
- Jaga target sentuh nyaman, idealnya sekitar 44px.

## 5. Form Design

Judul section: **Ceritakan kelasmu**

Supporting text: `Isi beberapa detail agar ide aktivitas lebih sesuai dengan kebutuhan belajar.`

Field order:
1. Mata pelajaran
2. Jenjang pendidikan dan kelas
3. Durasi aktivitas
4. Topik pembelajaran (opsional)
5. Tujuan pembelajaran (opsional)

Behavior:
- Gunakan select yang mudah dipahami untuk pilihan tetap.
- Pilihan jenjang mengendalikan pilihan kelas.
- Jika mata pelajaran “Lainnya” dipilih, tampilkan text input.
- Gunakan placeholder yang memberi contoh, bukan menggantikan label.
- Tampilkan helper text untuk field opsional.
- Error muncul dekat field dan menggunakan pesan yang spesifik.
- Tombol utama: **Buat 3 Aktivitas**.

## 6. Results Design

Header section:
- Eyebrow: `IDE UNTUK KELASMU`
- Heading: `3 aktivitas untuk memulai kelas`
- Summary kecil yang menampilkan mata pelajaran, jenjang/kelas, dan durasi.
- Action **Buat variasi lain** dan **Cetak aktivitas**.

Tampilkan tiga kartu dengan hierarki konsisten. Setiap kartu berisi:
1. Nomor/urutan kecil.
2. Label kategori.
3. Judul aktivitas.
4. Durasi.
5. Deskripsi singkat.
6. Tujuan aktivitas.
7. Alat/persiapan.
8. Langkah pelaksanaan bernomor.
9. Contoh instruksi/pertanyaan guru.
10. Hasil yang diharapkan.
11. Tombol **Salin aktivitas**.

Langkah pelaksanaan harus mudah dipindai. Gunakan numbered list dan pembagian waktu bila tersedia.

Sediakan tombol **Salin semua** bila tidak membuat action area terlalu padat.

## 7. Interaction and States

### Initial state

Tampilkan empty state yang mengundang pengguna mengisi form. Gunakan ikon atau ilustrasi sederhana yang relevan. Jangan tampilkan kartu kosong palsu.

### Generating state

- CTA menampilkan status `Menyiapkan ide...`.
- Tombol dinonaktifkan sementara.
- Gunakan `aria-live` atau status yang dapat dibaca screen reader.
- Karena generator lokal, jangan tampilkan animasi loading panjang.

### Result state

- Hasil muncul dengan transisi ringan.
- Hindari animasi yang menggeser layout secara berlebihan.
- Fokus keyboard tetap masuk akal setelah generate.

### Regenerate state

- Label tombol: `Buat variasi lain`.
- Pertahankan form.
- Hindari flicker dan hasil duplikat.

### Copy feedback

- Success: `Aktivitas berhasil disalin.`
- Error: `Tidak dapat menyalin otomatis. Silakan salin teks secara manual.`
- Feedback dapat memakai toast atau inline status yang accessible.

### Validation

- Border/error text konsisten.
- Fokuskan field invalid pertama ketika submit gagal bila memungkinkan.
- Jangan menghapus input yang sudah diisi.

## 8. Print Design

Gunakan `@media print`:
- Sembunyikan header interaktif, form, tombol, toast, dan kontrol.
- Tampilkan ringkasan input dan ketiga kartu aktivitas.
- Gunakan background putih, teks gelap, dan border ringan.
- Hindari pemotongan kartu dan langkah di tengah halaman (`break-inside: avoid` bila sesuai).
- Pertahankan nomor langkah dan label kategori.
- Jangan mengandalkan warna background untuk memahami isi.

## 9. Accessibility

- Semantic landmarks: header, main, section, footer.
- Setiap input memiliki label eksplisit.
- Gunakan button untuk aksi dan label yang menjelaskan aksinya.
- Semua interaksi dapat dilakukan dengan keyboard.
- Focus ring terlihat jelas.
- Kontras teks memenuhi WCAG AA sebisa mungkin.
- Error dihubungkan ke field terkait melalui `aria-describedby`.
- Status generate/copy diumumkan secara accessible.
- Jangan menggunakan warna sebagai satu-satunya pembeda.

## 10. Content Tone

Bahasa Indonesia:
- Ramah, ringkas, dan suportif.
- Gunakan instruksi aktif: “Minta siswa…”, “Tampilkan…”, “Ajak kelompok…”.
- Hindari bahasa promosi berlebihan.
- Gunakan istilah yang umum dipahami guru.
- Konsisten menggunakan “aktivitas pembuka kelas”.

## 11. Responsive QA Checklist

- [ ] Tidak ada overflow horizontal pada mobile.
- [ ] Form dapat digunakan dengan keyboard dan layar sentuh.
- [ ] Select dan textarea tidak terpotong.
- [ ] Tombol utama mudah ditemukan.
- [ ] Kartu hasil mudah dibaca pada mobile.
- [ ] Judul panjang membungkus dengan baik.
- [ ] Print preview hanya menampilkan konten yang diperlukan.
- [ ] Focus, hover, disabled, error, dan success states konsisten.
