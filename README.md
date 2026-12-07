# Iqbal Adityajaya — My Personal Story

Website personal blog dan deskripsi diri bertema **Ocean Blue** yang disusun untuk memenuhi tugas mata kuliah **Komunikasi Profesional** di **Universitas Insan Pembangunan Indonesia**.

Website ini 100% statis (hanya HTML5, CSS3, Vanilla JavaScript, Google Fonts, dan Lucide Icons), tidak membutuhkan database maupun proses build (`npm install`), dan siap di-hosting langsung di **GitHub Pages**.

---

## Struktur Folder

```text
deskripsi-iqbal/
├── index.html
├── README.md
├── .nojekyll
├── assets/
│   ├── favicon.svg
│   └── images/
│       ├── profile-placeholder.svg
│       └── gallery/
│           ├── activities-1.svg
│           ├── campus-1.svg
│           ├── campus-2.svg
│           ├── personal-1.svg
│           ├── work-1.svg
│           └── work-2.svg
├── css/
│   ├── style.css
│   └── responsive.css
└── js/
    ├── profile.js
    └── main.js
```

---

## 1. Cara Menjalankan Website Secara Lokal

Anda dapat menjalankan website ini dengan salah satu cara berikut:

1. **Menggunakan XAMPP (jika folder diletakkan di `htdocs`)**:
   - Pastikan service **Apache** aktif di XAMPP Control Panel.
   - Buka browser dan akses `http://localhost/deksripsi-iqbal/` (sesuaikan dengan nama folder di `htdocs`).
2. **Menggunakan VS Code Live Server**:
   - Buka folder project di Visual Studio Code.
   - Klik kanan pada `index.html` lalu pilih **Open with Live Server**.
3. **Membuka Langsung**:
   - Klik dua kali file `index.html` untuk membukanya langsung di browser (disarankan tetap menggunakan localhost/Live Server agar seluruh fitur berjalan optimal).

---

## 2. Cara Mengedit Deskripsi Diri & Konten

Anda **tidak perlu mengedit kode HTML** untuk mengubah isi tulisan website. Seluruh teks disimpan di file:

`js/profile.js`

Langkah mengedit:
1. Buka `js/profile.js` menggunakan text editor (VS Code, Notepad++, dll).
2. Cari bagian yang ingin diubah (setiap bagian sudah diberi komentar berbahasa Indonesia):
   - `hero`: sapaan, subjudul, deskripsi singkat.
   - `about`: paragraf perkenalan, hobi, minat, aktivitas sehari-hari.
   - `selfConcept`: *How I See Myself*, *My Personality*, *My Strengths*, *Areas for Improvement*, dan *Personal Values*.
   - `communication`: gaya komunikasi, verbal, nonverbal, interpersonal, konflik, etika profesional, dan kerja sama tim.
   - `journey`: riwayat pendidikan, pengalaman, dan langkah ke depan.
   - `skills`: daftar keahlian dan minat.
   - `goals`: tujuan jangka pendek, jangka panjang, dan motto pribadi.
   - `socials`: tautan GitHub, LinkedIn, dan email (ubah `show: false` jika ingin menyembunyikan salah satu tautan).
3. Ubah teks **di dalam tanda kutip** (`"..."`), lalu simpan file (`Ctrl + S`).

---

## 3. Cara Mengganti Foto Profil

1. Siapkan foto pribadi Anda (disarankan format `.jpg`, `.jpeg`, atau `.webp` dengan rasio potret/vertikal agar proporsional).
2. Simpan foto tersebut ke dalam folder `assets/images/`, misalnya dengan nama `foto-iqbal.jpg`.
3. Buka `js/profile.js`, lalu ubah baris `photo` di bagian `hero`:
   ```js
   photo: "assets/images/foto-iqbal.jpg",
   ```
4. Simpan perubahan dan refresh browser.

---

## 4. Cara Menambahkan atau Mengganti Foto Galeri

1. Simpan foto baru Anda ke dalam folder `assets/images/gallery/`, misalnya `kegiatan-kampus.jpg`.
2. Buka `js/profile.js` dan cari bagian `gallery.items`.
3. Ganti item yang ada atau tambahkan objek baru mengikuti format berikut:
   ```js
   {
     src: "assets/images/gallery/kegiatan-kampus.jpg",
     alt: "Deskripsi singkat foto untuk aksesibilitas",
     category: "Campus", // Pilihan: "Personal", "Work", "Campus", atau "Activities"
     caption: "Keterangan foto yang tampil di galeri dan lightbox."
   }
   ```
4. Simpan file dan refresh browser.

---

## 5. Cara Mengganti Warna Tema

Seluruh warna diatur menggunakan **CSS Variables** pada file `css/style.css`:

1. Buka `css/style.css`.
2. Untuk tema utama (Light Mode), ubah nilai warna pada blok `:root` di bagian paling atas file:
   ```css
   :root {
     --deep-navy: #071D35;
     --deep-ocean: #0C3559;
     --ocean-blue: #126B9A;
     --sea-blue: #159BC2;
     --aqua-blue: #63D8ED;
     --ocean-mist: #F0F8FC;
   }
   ```
3. Untuk Dark Mode, sesuaikan variabel warna pada blok `[data-theme="dark"]` tepat di bawahnya.

---

## 6. Cara Upload Melalui GitHub Desktop

1. Pastikan Anda sudah memiliki akun GitHub dan menginstal aplikasi **GitHub Desktop**.
2. Buka **GitHub Desktop**, pilih menu **File → New Repository...** (atau **Add Local Repository** jika folder sudah ada).
3. Isi:
   - **Name**: `deskripsi-iqbal`
   - **Local Path**: pilih lokasi folder project Anda.
4. Klik **Create Repository**.
5. Pastikan seluruh file muncul pada tab **Changes**, isi **Summary** (misalnya: `Initial commit: personal website Iqbal Adityajaya`), lalu klik **Commit to main**.
6. Klik tombol **Publish repository** di bagian atas untuk mengunggah project ke akun GitHub Anda (pastikan centang *Keep this code private* dimatikan jika ingin memakai GitHub Pages gratis).

---

## 7. Cara Mengaktifkan GitHub Pages

1. Buka repository `deskripsi-iqbal` Anda di browser (`https://github.com/username/deskripsi-iqbal`).
2. Masuk ke tab **Settings** di bagian atas repository.
3. Pada menu sebelah kiri, pilih **Pages**.
4. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**.
5. Pada bagian **Branch**, pilih **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
6. Tunggu 1–2 menit lalu refresh halaman Settings → Pages. Link website Anda akan muncul di bagian atas dalam format:
   `https://username.github.io/deskripsi-iqbal/`
