# Our Little Universe

> *"A little universe, created by two hearts."*

## 1. Deskripsi Project

**Our Little Universe** adalah website jurnal digital pribadi yang dirancang khusus untuk pasangan. Mengusung konsep **Minimalist Elegant Romantic Editorial Design**, website ini menjadi ruang intim untuk menyimpan perjalanan cinta, menghitung durasi kebersamaan secara real-time, merangkai timeline cerita, menampilkan galeri foto kenangan, membaca surat romantis digital, dan memutar lagu favorit berdua.

Website ini dibangun sepenuhnya dengan **HTML5, CSS3, dan Vanilla JavaScript** tanpa framework atau build tools rumit sehingga dapat langsung dibuka dan dijalankan di browser maupun Live Server.

### Fitur Utama
- **Opening Experience**: Amplop digital interaktif dengan animasi pembuka lembut (*hanya muncul sekali per sesi* atau dapat diputar ulang dari footer).
- **Editorial Hero Section**: Menampilkan nama pasangan, kutipan romantis, foto utama, dan animasi hati mengambang yang halus.
- **Real-Time Love Counter**: Menghitung hari, jam, menit, dan detik kebersamaan secara otomatis (aman terhadap tanggal masa depan agar tidak menghasilkan angka negatif).
- **Our Story Timeline**: Timeline vertikal editorial yang menampilkan chapter perjalanan cinta beserta animasi saat masuk ke layar.
- **Our Memories Gallery & Lightbox**: Grid foto dinamis dengan filter kategori (*All Memories*, *First Moments*, *Adventures*, *Special Days*), lightbox interaktif, navigasi keyboard, dan placeholder elegan jika gambar belum tersedia.
- **Love Letter Modal**: Amplop surat romantis yang terbuka menjadi kertas surat bergaya editorial (dapat ditutup dengan tombol close, klik luar, atau `Escape`).
- **Music Player**: Pemutar lagu lokal (`assets/music/our-song.mp3`) lengkap dengan progress bar, volume control, visualizer animasi, dan pemberitahuan ramah jika file belum tersedia.
- **Our Future**: Kartu impian masa depan pasangan.
- **Aksesibilitas & Responsivitas**: Mendukung keyboard navigation, `prefers-reduced-motion`, dan tata letak responsif dari desktop `1920px` hingga smartphone `360px`.

---

## 2. Struktur Folder

```text
our-little-universe/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── config.js        # Konfigurasi terpusat (identitas, surat, timeline, galeri, impian)
│   ├── script.js        # Kontroler utama (intro, timeline, letter, navigasi, animasi)
│   ├── counter.js       # Penghitung durasi hubungan real-time
│   ├── gallery.js       # Galeri filter kategori & lightbox
│   └── music.js         # Pemutar musik & kontrol volume/progress
│
├── assets/
│   ├── images/
│   │   ├── couple.jpg
│   │   ├── memory1.jpg
│   │   ├── memory2.jpg
│   │   ├── memory3.jpg
│   │   ├── memory4.jpg
│   │   └── memory5.jpg
│   │
│   ├── music/
│   │   └── our-song.mp3
│   │
│   └── icons/
│       └── favicon.svg
│
└── README.md
```

---

## 3. Cara Menjalankan Website

### Cara 1 — Menggunakan VS Code Live Server (Disarankan)
1. Buka folder `our-little-universe` di Visual Studio Code.
2. Pastikan ekstensi **Live Server** sudah terpasang.
3. Klik kanan pada `index.html`, lalu pilih **Open with Live Server**.
4. Website akan otomatis terbuka di browser (biasanya di `http://127.0.0.1:5500`).

### Cara 2 — Menggunakan Python Local Server
Jalankan perintah berikut di terminal pada folder `our-little-universe`:

```bash
python -m http.server 8000
```

Kemudian buka browser dan akses `http://localhost:8000`.

### Cara 3 — Buka Langsung di Browser
Klik dua kali file `index.html` untuk membukanya langsung di Chrome, Edge, Safari, atau Firefox. *(Catatan: beberapa browser membatasi fitur tertentu pada protokol `file://`, sehingga menjalankan lewat Live Server sangat disarankan.)*

---

## 4. Cara Mengganti Nama Pasangan

Buka file `js/config.js`, lalu ubah properti `partnerOne` dan `partnerTwo` di dalam objek `CONFIG`:

```javascript
const CONFIG = {
    partnerOne: "Nama Pertama",
    partnerTwo: "Nama Kedua",
    // ...
};
```

Nama pada Hero Section, inisial amplop (`letter.sealText`), judul halaman, dan footer akan otomatis diperbarui.

---

## 5. Cara Mengganti Tanggal Jadian

Buka `js/config.js`, lalu ubah `anniversaryDate` (gunakan format ISO `YYYY-MM-DDTHH:mm:ss`) serta `anniversaryLabel`:

```javascript
const CONFIG = {
    // ...
    anniversaryDate: "2025-01-01T00:00:00",
    anniversaryLabel: "Since January 1, 2025",
    // ...
};
```

Jika tanggal yang dimasukkan masih di masa depan, Love Counter tidak akan menampilkan angka negatif, melainkan berhenti di `0` dengan catatan hitung mundur yang lembut.

---

## 6. Cara Menambahkan Foto

### Mengganti Foto Utama (Hero)
1. Letakkan foto baru di `assets/images/`, misalnya `couple.jpg`.
2. Jika nama filenya berbeda, perbarui `heroImage` dan `heroImageAlt` di `js/config.js`.

### Menambahkan Foto ke Galeri
1. Simpan foto di `assets/images/` (misalnya `memory6.jpg`).
2. Buka `js/config.js` dan tambahkan item baru ke array `GALLERY_DATA`:

```javascript
{
    id: 7,
    src: "assets/images/memory6.jpg",
    alt: "Deskripsi singkat foto untuk aksesibilitas",
    caption: "Judul kenangan singkat",
    date: "December 2025",
    category: "adventures", // pilihan: "first-moments", "adventures", "special-days"
    categoryLabel: "Adventures",
    layout: "portrait" // pilihan: "portrait", "tall", "wide", "square"
}
```

---

## 7. Cara Menambahkan Timeline

Buka `js/config.js`, lalu tambahkan chapter baru ke array `TIMELINE_DATA`:

```javascript
{
    chapter: "Chapter 07",
    date: "January 01, 2026",
    title: "Our First Year Together",
    description: "Cerita singkat mengenai momen spesial di hari tersebut.",
    image: "assets/images/memory4.jpg", // kosongkan "" jika tanpa foto
    imageAlt: "Deskripsi foto timeline"
}
```

---

## 8. Cara Mengganti Musik

1. Siapkan file lagu dalam format `.mp3`.
2. Ganti file `assets/music/our-song.mp3` dengan lagu pilihan Anda (atau simpan dengan nama baru lalu ubah path-nya).
3. Sesuaikan judul dan artis di `js/config.js`:

```javascript
music: {
    title: "Judul Lagu Favorit",
    artist: "Nama Penyanyi",
    file: "assets/music/our-song.mp3"
}
```

> **Catatan:** Website tidak memutar musik secara otomatis saat pertama dibuka agar mematuhi kebijakan *autoplay* browser modern. Pengguna dapat menekan tombol **Play Song** kapan saja.

---

## 9. Cara Mengubah Surat Romantis

Buka `js/config.js` pada bagian `CONFIG.letter`:

```javascript
letter: {
    sealText: "A & J",
    dateLabel: "Written from the quietest corner of my heart",
    greeting: "Dear My Love,",
    content: [
        "Paragraf pertama surat cinta Anda.",
        "Paragraf kedua berisi kenangan atau rasa terima kasih.",
        "Paragraf penutup dan harapan ke depan."
    ],
    closing: "Always & Forever,",
    signature: "Nama Anda"
}
```

Setiap string di dalam array `content` akan otomatis dirender sebagai paragraf tersendiri di dalam modal surat.

---

## 10. Cara Deploy ke Hosting

Karena website ini bersifat statis (HTML, CSS, JS), Anda dapat meng-hosting-nya secara gratis melalui berbagai layanan berikut:

### A. Netlify (Paling Mudah — Drag & Drop)
1. Buat akun di [Netlify](https://www.netlify.com/).
2. Masuk ke dashboard, pilih **Add new site → Deploy manually**.
3. Seret seluruh folder `our-little-universe` ke area upload.
4. Selesai! Netlify akan langsung memberikan URL website Anda (dapat diubah atau dihubungkan ke custom domain).

### B. Vercel
1. Install Vercel CLI (`npm i -g vercel`) atau hubungkan repository GitHub ke [Vercel](https://vercel.com/).
2. Pilih folder `our-little-universe` sebagai root directory (Framework Preset: **Other** / Static).
3. Klik **Deploy**.

### C. GitHub Pages
1. Buat repository baru di GitHub (bisa Private/Public sesuai paket akun).
2. Upload seluruh isi folder `our-little-universe` ke branch `main`.
3. Buka **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih Source: **Deploy from a branch**, Branch: `main` / `/ (root)`.
5. Tunggu 1–2 menit hingga tautan GitHub Pages aktif.

---

## 11. Panduan Pengujian Singkat

Sebelum dibagikan ke pasangan, pastikan hal-hal berikut berjalan dengan baik:
1. **Intro Amplop**: Muat ulang tab baru → klik **Open My Heart** → pastikan animasi amplop terbuka lalu masuk ke Hero Section; coba juga tombol **Skip Intro** dan **Replay Opening Envelope** di footer.
2. **Love Counter**: Periksa apakah detik terus bertambah setiap 1 detik, serta uji sementara tanggal masa depan di `CONFIG.anniversaryDate` untuk memastikan tidak muncul angka negatif.
3. **Timeline & Scroll Reveal**: Scroll perlahan dari atas ke bawah untuk memastikan setiap chapter muncul halus.
4. **Gallery & Lightbox**: Uji seluruh tombol filter (*All Memories*, *First Moments*, *Adventures*, *Special Days*), buka foto ke lightbox, dan coba tombol Next/Prev serta tombol keyboard `ArrowLeft`, `ArrowRight`, dan `Escape`.
5. **Love Letter**: Klik **Open Love Letter**, lalu pastikan modal dapat ditutup lewat tombol `×`, klik area gelap di luar surat, maupun tombol `Escape`.
6. **Music Player**: Klik **Play Song**, geser slider durasi dan volume, serta uji kondisi saat file `.mp3` tidak ditemukan untuk memastikan pesan ramah muncul tanpa error yang merusak tampilan.
7. **Responsivitas**: Uji di DevTools browser pada lebar `1920px`, `1366px`, `768px`, `390px`, dan `360px` untuk memastikan tidak ada horizontal overflow.
