# Panduan Edit Portfolio Sendiri

Semua isi website (tulisan, proyek, pengalaman, sertifikat, CV, tools, warna, font, foto) bisa kamu edit sendiri lewat **Pages CMS**, yaitu form di browser. Nggak perlu ngoding.

Alurnya: kamu edit di Pages CMS → klik **Save** → **langsung tampil di website dalam beberapa detik** (refresh halamannya aja). Isinya diambil langsung dari GitHub, jadi nggak perlu nunggu Vercel.

> Gambar/PDF yang baru di-upload juga langsung muncul, tapi bisa sedikit lebih lambat dibuka selama ±1 menit pertama (sampai Vercel selesai update).
> Mau lihat versi paling baru yang 100% pasti? Buka https://gracela-portfolio.vercel.app/?preview (ada label "Mode preview" di pojok kanan bawah).

---

## 1. Masuk ke Pages CMS

1. Buka https://app.pagescms.org
2. Login pakai akun GitHub kamu (**gracelatriana**).
3. Pilih repo **portfolio.gracela**, branch **main**.
4. Di menu kiri ada:

| Menu | Isinya |
|---|---|
| **Proyek** | Semua proyek (kartu + halaman detail) |
| **Pengalaman Kerja** | Bagian Pengalaman |
| **Sertifikat** | Tabel sertifikat |
| **CV** | File CV yang di-download + isi pratinjau CV |
| **Tools & Ikon** | Bagian Tools + logo-logonya |
| **Keahlian Profesional** | 3 bidang keahlian + kartu-kartunya |
| **Teks Website** | Semua tulisan lain: hero, about, kontak, tombol, judul bagian |
| **Tampilan** | Warna, font, foto profil |
| **Media** | Tempat upload gambar/PDF |

> Semua kolom bebas diisi apa aja dan boleh dikosongin, nggak ada yang wajib. Hampir semua tulisan punya kolom **Indonesia** dan **English**. Kalau English dikosongin, website otomatis pakai versi Indonesia.

---

## 2. Ubah tulisan

- **Teks di proyek / pengalaman / sertifikat** → buka menu masing-masing, klik item-nya, edit, **Save**.
- **Teks lain (hero, about, kontak, tombol)** → menu **Teks Website** → **Semua teks**. Tiap baris kelihatan ringkasannya, jadi tinggal cari kalimat yang mau diubah. Ubah kolom Indonesia/English. **Jangan ubah kolom "kunci".**
- **Peran di hero** (efek mengetik "Data Analyst…") → menu **Teks Website** → *Peran yang berganti-ganti*.

---

## 3. Tambah proyek baru

1. **Siapkan gambar dulu** (opsional tapi bagus):
   - 1 gambar **cover** (untuk kartu proyek), lebar sekitar 1200px, format .jpg/.png.
   - Gambar **pratinjau** untuk halaman detail, bebas berapa aja (paling enak dilihat 3–4). Untuk proyek desain, desainnya taruh di urutan pertama.
   - PDF (proposal, laporan, PPT yang sudah di-export PDF) kalau ada.
2. Buka menu **Proyek** → klik **Add an entry** / tombol **+** di *Daftar Proyek*.
3. Isi:
   - **ID proyek**: bebas, boleh juga dikosongin (nanti otomatis dibuat dari judul).
   - **Judul, Ringkasan, Kategori, Peran, Waktu**. Kategori bebas. Kalau kamu nulis kategori baru (misal `Lomba`), otomatis muncul jadi tab baru.
   - **Gambar cover**: klik, lalu upload gambarnya (otomatis masuk folder `proyek/`).
   - **Tools**: satu tool per baris. Kalau namanya sama dengan yang ada di menu *Tools & Ikon* (misal `Python`, `Figma`, `Notion`), logonya otomatis muncul.
   - **Ringkasan/latar belakang, Data, Kontribusi saya, Proses, Hasil, Rekomendasi**.
   - **Hasil kerja utama**: tombol link. Isi link Figma/Notion/Drive, **atau** upload PDF di menu **Media → Dokumen Proyek**, lalu tulis path-nya, contoh `proyek/docs/analisis-churn.pdf`.
   - **Pratinjau proyek**: upload gambar + keterangan. Kolom *Link* boleh dikosongkan (gambarnya bisa diperbesar).
4. **Urutan proyek**: drag item di daftar. Paling atas = paling awal di website.
5. Klik **Save**, lalu refresh websitenya.

**Hapus proyek**: buka menu Proyek, klik ikon tempat sampah di item-nya, lalu **Save**.

---

## 4. Ganti CV

1. Menu **CV** → kolom **File CV (PDF)** → upload file baru.
   - Paling gampang: kasih nama file yang **sama** dengan yang lama (`CV_Gracela_Triana_ATS.pdf`) biar langsung ketimpa. Kalau namanya beda juga nggak masalah, karena kolom ini yang menentukan file mana yang di-download.
2. Di menu yang sama, perbarui juga isi **pratinjau CV** (Profile, Experience, dll) biar sama dengan PDF-nya.
3. **Save**.

---

## 5. Ubah warna, font, foto

Menu **Tampilan**:

- **Warna**: tulis kode hex, contoh `#4A2525`. Cari warna di https://htmlcolorcodes.com.
  - *Warna aksen*: tombol, header gelap di halaman proyek, judul.
  - *Warna latar*: background halaman.
  - *Warna kartu*: background kotak-kotak.
- **Font**: tulis nama font dari https://fonts.google.com persis seperti di sana (misal `Playfair Display`, `Poppins`). Font aslinya: judul `Instrument Serif`, teks `Inter`.
- **Foto profil**: upload foto baru (paling bagus .png yang background-nya sudah dihapus, misal pakai remove.bg).

> Mau balik ke tampilan asli? Isi lagi nilai aslinya: latar `#FAF7F2`, latar kedua `#F1EBE2`, kartu `#FFFDF9`, teks `#4A2525`, teks pudar `#654635`, aksen `#4A2525`, aksen kedua `#654635`, garis `#E6DACB`.

---

## 6. Sertifikat, pengalaman, tools

- **Sertifikat**: menu Sertifikat → **+** → isi nama, penerbit, tahun, upload file (PDF/JPG/PNG).
- **Pengalaman**: menu Pengalaman Kerja → **+**. Paling atas = terbaru.
- **Tools**: menu Tools & Ikon → pilih grup → tambah tool → pilih level (Mahir/Menengah).
  - Kalau tool-nya belum punya logo, tambahkan di **Ikon / logo tools**: nama (sama persis) + link gambar, contoh `https://cdn.simpleicons.org/tableau` (cari nama logonya di https://simpleicons.org).

---

## 7. Kalau ada yang salah / website rusak

- Setiap Save tercatat di GitHub, jadi semuanya **bisa dibalikin**.
- Kalau website nggak muncul atau ada kotak merah "Gagal memuat konten", biasanya ada isian yang salah.
- Cara balikin:
  1. Buka https://github.com/gracelatriana/portfolio.gracela/commits/main
  2. Klik commit terakhir yang bikin rusak dan lihat apa yang berubah.
  3. Perbaiki lagi isian itu di Pages CMS.
- Gambar sudah diganti tapi di website masih gambar lama (karena nama file-nya sama)? Tekan `Ctrl + Shift + R`. Kalau masih juga, upload dengan nama file baru.

---

## 8. Ubah desain lebih jauh (layout, ukuran, posisi)

Warna, font, dan foto cukup dari Pages CMS. Kalau mau ubah **layout** (posisi, ukuran, bentuk kartu, animasi), itu ada di kode:

| File | Isinya |
|---|---|
| `index.html` | Struktur halaman + semua CSS (desain) di dalam `<style>` |
| `js/app.js` | Kode yang menyusun kartu proyek, halaman detail, ganti bahasa, dll |
| `konten/*.json` | Semua isi website (ini yang diedit lewat Pages CMS) |
| `.pages.yml` | Pengaturan form Pages CMS |

Cara edit kode dengan aman:
1. Buka folder Portfolio di **VS Code**.
2. Di terminal VS Code, jalankan `git pull` dulu (ambil perubahan terbaru dari Pages CMS).
3. Jalankan `python -m http.server 8000`, lalu buka http://localhost:8000 untuk melihat hasilnya sebelum di-upload.
   - **Jangan** buka `index.html` dengan double-click. Isinya nggak akan muncul karena harus lewat server.
4. Edit CSS di `index.html`. Tips: klik kanan elemen di browser → **Inspect** untuk lihat class CSS-nya, lalu cari class itu di `index.html`.
5. Kalau sudah oke: buka tab **Source Control** di VS Code → tulis pesan → **Commit** → **Sync/Push**. Vercel otomatis update.

> Selalu `git pull` sebelum edit di VS Code, karena perubahan dari Pages CMS masuknya langsung ke GitHub.
