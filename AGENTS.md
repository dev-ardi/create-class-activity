# AGENTS.md — KelasAktif

## 1. Project Context

KelasAktif adalah aplikasi generator tiga aktivitas pembuka kelas berbasis template lokal. Baca dan patuhi dokumen berikut sebelum melakukan perubahan:
- `PRD.md` — kebutuhan produk, scope, dan acceptance criteria.
- `design.md` — visual direction, layout, komponen, dan interaction states.

Jika instruksi bertentangan, jangan menebak. Jelaskan konflik dan minta keputusan pengguna sebelum mengubah scope atau desain.

## 2. Core Rules

1. Jangan menambahkan fitur, dependency, backend, database, autentikasi, atau layanan eksternal yang tidak diminta.
2. Generator wajib menggunakan template lokal; jangan menambahkan AI API atau mengklaim hasil dibuat AI.
3. Jangan mengubah keputusan produk atau desain yang sudah ditetapkan tanpa persetujuan.
4. Jangan mengubah file di luar scope tugas.
5. Jangan membuat data aktivitas yang menyesatkan atau langkah yang tidak realistis.
6. Jangan menyimpan input pengguna ke storage persisten.
7. Hindari overengineering. Pilih solusi sederhana yang mudah dipahami dan dirawat.
8. Jangan meninggalkan placeholder, tombol inert, atau interaksi yang hanya tampak bekerja.
9. Jangan menambahkan dependency jika Web API atau kemampuan framework sudah mencukupi.
10. Jangan mengarang hasil test. Laporkan perintah dan hasil aktual.

## 3. Planning and Execution

Untuk pekerjaan yang mencakup beberapa file atau perubahan fitur:
1. Periksa struktur repository dan file instruksi yang sudah ada.
2. Buat rencana implementasi sebelum coding.
3. Simpan rencana di `./doc/plan-execute/PE-001.md`, lanjutkan nomor berikutnya secara berurutan.
4. Rencana mencakup tujuan, file yang akan diubah, urutan implementasi, risiko, dan cara verifikasi.
5. Jangan menimpa plan lama.
6. Jika requirement ambigu atau membutuhkan keputusan produk/desain, tanyakan terlebih dahulu.
7. Eksekusi sesuai plan dan perbarui plan jika scope berubah.
8. Setelah selesai, update dokumentasi yang relevan jika implementasi mengubah perilaku atau struktur.

Untuk perubahan kecil yang jelas dan terisolasi, plan singkat boleh dicatat dalam ringkasan pekerjaan; jangan membuat birokrasi yang tidak perlu.

## 4. Architecture Rules

- Gunakan Next.js App Router dan TypeScript.
- Utamakan Server Components untuk bagian statis; gunakan Client Components hanya untuk form, generator, dan interaksi browser.
- Template dan domain logic dipisahkan dari komponen UI.
- Pisahkan tipe data, katalog template, pemilihan template, validasi, dan formatting clipboard bila kompleksitasnya membenarkan.
- Jangan membuat API route hanya untuk memanggil logic lokal.
- Hindari global state library untuk aplikasi satu halaman ini.
- Gunakan semantic HTML dan komponen yang dapat diakses.
- Gunakan shadcn/ui hanya bila membantu konsistensi dan tidak menambah kompleksitas yang tidak perlu.
- Gunakan Lucide React untuk ikon; jangan gunakan emoji sebagai pengganti ikon UI utama.

## 5. Suggested Structure

Struktur ini adalah panduan, bukan alasan untuk membuat file kosong atau abstraksi yang tidak diperlukan.

```text
kelasaktif/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── activity/
│   │   ├── activity-card.tsx
│   │   └── activity-results.tsx
│   ├── form/
│   │   └── activity-form.tsx
│   └── ui/
├── lib/
│   ├── generator/
│   │   ├── catalog.ts
│   │   ├── generate-activities.ts
│   │   ├── selection.ts
│   │   └── types.ts
│   ├── validation.ts
│   └── format-activity.ts
├── doc/
│   └── plan-execute/
├── public/
├── PRD.md
├── AGENTS.md
└── design.md
```

Sesuaikan dengan struktur yang sudah ada. Jangan memindahkan file tanpa kebutuhan.

## 6. Template Engine Rules

- Template adalah data terstruktur dengan ID stabil dan kategori yang jelas.
- Minimal hasil akhir terdiri dari satu fun/playful, satu collaborative, dan satu critical thinking.
- Filter jenjang dan batas durasi harus tetap dihormati.
- Topik, tujuan, dan mata pelajaran digunakan untuk mengontekstualisasi prompt, contoh, atau instruksi.
- Hindari memilih tiga template dengan mekanisme aktivitas yang sama.
- Regenerate harus menghindari ID yang baru saja ditampilkan selama alternatif sesuai masih tersedia.
- Randomization harus berada dalam helper yang dapat diuji; hindari ketergantungan pada `Math.random()` yang tersebar di banyak tempat.
- Jangan mengubah data katalog saat proses generate.
- Fallback harus bertahap dan transparan; jangan melonggarkan jenjang atau batas durasi.
- Jangan membuat klaim bahwa hasil berasal dari AI.

## 7. Code Quality

- TypeScript strict; hindari `any`. Jika tidak dapat dihindari, beri alasan dan batasi cakupannya.
- Hindari unused imports, variables, props, dan dependencies.
- Gunakan nama variabel dan fungsi yang deskriptif.
- Pecah komponen ketika tanggung jawabnya berbeda; jangan membuat abstraksi berlebihan.
- Hindari duplikasi logic validasi, pemilihan template, dan formatting.
- Gunakan design tokens/CSS variables untuk warna dan nilai visual bersama.
- Jangan menambahkan komentar yang hanya mengulang kode.
- Tangani error Clipboard API dan state kosong secara eksplisit.
- Jangan gunakan `dangerouslySetInnerHTML` untuk menampilkan input pengguna.

## 8. UI/UX Rules

- Ikuti `design.md`; jangan menambahkan dekorasi generik atau elemen visual yang tidak memiliki fungsi.
- Prioritaskan keterbacaan, hierarki visual, dan kecepatan menyelesaikan form.
- Semua field harus memiliki label yang terlihat.
- Semua tombol harus memiliki aksi nyata.
- Sediakan loading, empty, validation, success, dan error state.
- Pastikan focus ring, hover, disabled, dan active state konsisten.
- Pastikan layout responsif dan hasil cetak memiliki stylesheet khusus.
- Jangan mengandalkan warna saja untuk menyampaikan status atau kategori.

## 9. Verification

Setelah implementasi atau perubahan bermakna:
1. Jalankan formatter (misalnya `npx prettier --write` pada file yang relevan jika Prettier tersedia).
2. Jalankan lint.
3. Jalankan production build.
4. Jalankan test yang tersedia, khususnya untuk validasi dan template selection.
5. Periksa tidak ada unused variable/import dan error TypeScript.
6. Jika browser preview tersedia, cek desktop dan mobile serta alur generate, regenerate, copy, dan print.

Jangan menyatakan build/lint/test berhasil jika belum dijalankan. Jika command gagal karena environment atau dependency, laporkan error sebenarnya.

## 10. Installed Skills

Skill proyek tersimpan di `.agents/skills/` dan wajib digunakan sesuai konteks tugas:

- **`ponytail` / `ponytail-review`** (`.agents/skills/ponytail/`): aktif saat menulis, mengubah, atau mereview kode. Ambil perubahan terkecil yang menyelesaikan seluruh kebutuhan (YAGNI), hindari dependency dan abstraksi yang tidak perlu, serta sertakan pengecekan/test ringan untuk logika non-trivial.
- **`ui-ux-pro-max`** (`.agents/skills/ui-ux-pro-max/`): gunakan saat merancang atau memoles tampilan web, hierarki visual, tipografi, komponen, dan tata letak responsif.
- **`antislop`** (`.agents/skills/antislop/` beserta `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-copywriting`): gunakan sebagai filter kualitas untuk semua pekerjaan UI, layout mobile, aksesibilitas, dan copywriting.
  - Terapkan **mode `during`** selama pengembangan UI agar masalah dicegah sejak awal.
  - Patuhi aturan inti: tanpa karakter em dash (`—`) di teks UI, tanpa emoji dekoratif atau ikon AI generik, tanpa klaim/angka fiktif, pastikan kontras WCAG AA, navigasi keyboard + focus ring jelas, target sentuh minimal 44px, serta seluruh kontrol benar-benar berfungsi.
  - Setiap keputusan visual utama (warna, layout, tipografi, radius, elevasi, motion) harus memiliki alasan satu baris yang merujuk `design.md`.
  - Setelah selesai, lakukan verifikasi alur interaktif secara langsung dan laporkan hasil aktualnya.

Jika terdapat konflik antara saran skill dan keputusan eksplisit di `PRD.md` atau `design.md`, dahulukan `PRD.md` dan `design.md`, lalu catat alasannya pada dokumen plan.

## 11. Completion Report

Setiap pekerjaan harus diakhiri dengan ringkasan:
- **SUCCESS:** fitur/perubahan yang selesai.
- **FILES CHANGED:** file yang dibuat/diubah.
- **VERIFICATION:** command yang dijalankan beserta hasil aktual.
- **PROBLEM:** kendala, test yang belum dijalankan, atau risiko tersisa.
- **NEXT STEP:** hanya jika memang ada langkah lanjutan yang diperlukan.

Jaga laporan ringkas, faktual, dan jangan menyembunyikan kegagalan.
