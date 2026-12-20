# LevelUp — Real-Life Skill Tracker

> **Demo live:** [Buka LevelUp di browser →](https://fatihahmadfaisal.github.io/tracker-skill-level/)
>
> Tidak perlu instalasi, build, atau menjalankan server. Klik link di atas dan aplikasi langsung terbuka lewat GitHub Pages. Data tersimpan di `localStorage` browser masing-masing.

SPA bergaya RPG untuk melacak skill kehidupan nyata. Setiap skill punya level dan EXP sendiri, lengkap dengan progress bar, riwayat aktivitas, animasi level-up, dan penyimpanan `localStorage`.

## Jalankan aplikasi

Aplikasi ini butuh **local server** agar `localStorage` berjalan stabil lewat `http://` (bukan `file://`).

### Cara tercepat (Windows)

Klik dua kali **`start-server.bat`**. Skrip akan mendeteksi Python atau Node.js, menyalakan server, lalu membuka browser otomatis.

### Manual dengan Python

```bash
python server.py
```

Buka **http://127.0.0.1:4173** jika browser tidak terbuka otomatis.

```bash
# tanpa membuka browser
python server.py --no-open

# ganti port
python server.py --port 8080
```

### Manual dengan Node.js

```bash
npm start
# atau tanpa membuka browser
npm run serve
```

Tidak ada `npm install` yang diperlukan. Aplikasi dibuat tanpa framework dan tanpa dependency.

### Alternatif Python bawaan

```bash
python -m http.server 4173
```

Lalu buka http://127.0.0.1:4173. Tetap gunakan `http://`, jangan membuka `index.html` langsung.

## Fitur

- **Tambah skill** dengan nama, kategori, ikon, dan warna aksen.
- **12 pilihan warna** aksen dan **14 ikon**, termasuk ikon **sepatu lari** dan **buku terbuka**.
- Skill baru selalu mulai dari **Level 1, 0 EXP**.
- **Tambah EXP** lewat modal dengan preview level dan overflow.
- **Rumus level:** butuh `N × 9` EXP untuk naik dari Level N ke Level N+1.
  - Level 1 → 2 = 9 EXP
  - Level 2 → 3 = 18 EXP
  - Level 3 → 4 = 27 EXP
- **Overflow EXP** otomatis dibawa ke level berikutnya, termasuk multi-level dalam satu input.
- **Progress bar** per skill, rank keseluruhan, statistik, target terdekat, dan quest log.
- **Statistik EXP**: grafik batang per skill dengan rentang **Hari** (14 hari), **Minggu** (12 minggu), atau **Bulan** (12 bulan), lengkap dengan total, rata-rata, dan puncak EXP.
- **Kalender EXP**: catatan EXP per tanggal dan skill dalam tampilan bulanan; klik tanggal untuk melihat rincian skill, waktu, sumber, dan total EXP hari itu.
- **Edit dan hapus** skill lewat menu kartu.
- **Level-up animation** dengan confetti dan ringkasan overflow.
- **localStorage** menyimpan skill, level, EXP, dan riwayat.
- **Export Data** mengunduh seluruh skill, EXP, dan riwayat sebagai file JSON.
- **Import Data** dengan pratinjau, mode **Gabungkan** atau **Ganti Semua**.
- **Backup otomatis** dibuat sebelum import/restore, dan bisa dipulihkan lewat **Pulihkan Backup**.
- Import tidak menjumlahkan EXP ganda; skill yang sama memakai progres tertinggi.
- **AI Coach** berbasis Gemini: tulis aktivitas dengan bahasa biasa, lalu terima usulan EXP.
- **Mode pratinjau**: tidak ada EXP yang masuk sampai kamu menekan **Terapkan**.
- **Skill baru dari AI** hanya dibuat setelah usulan disetujui.
- **Dua bahasa (ID/EN)**: tombol **ID · EN** di bilah atas mengganti seluruh antarmuka, termasuk dialog, pesan, tanggal, dan angka. Bisa dibalik kapan saja tanpa mengubah skill, level, EXP, atau riwayat.
- Responsif untuk desktop dan mobile.
- Shortcut: `/` untuk mencari, `N` untuk skill baru.

## Struktur file

```text
.
├── index.html          # Markup SPA + ikon SVG
├── styles.css          # Design system, layout, animasi, responsive
├── i18n.js             # Lapisan bahasa Indonesia/English
├── app.js              # State, EXP engine, localStorage, semua interaksi
├── server.py           # Local server Python (dependency-free)
├── server.mjs          # Local server Node.js (dependency-free)
├── start-server.bat    # Launcher Windows
├── start-server.sh     # Launcher macOS/Linux
├── favicon.svg
└── package.json
```

## Penyimpanan & reset data

Data disimpan dengan key `levelup.realLife.v1` di `localStorage` browser. Untuk memulai dari nol, hapus data situs lewat DevTools → Application → Local Storage, atau hapus skill satu per satu lewat menu kartu.

Pilihan bahasa disimpan terpisah di `levelup.lang.v1` (`id` atau `en`). Mengganti bahasa hanya mengubah tampilan; key data utama, backup, pengaturan AI, dan riwayat chat tidak disentuh.

Backup otomatis dari fitur import/restore disimpan terpisah di key `levelup.realLife.backup.v1`, jadi tidak menimpa data utama.

Saat pertama dibuka, aplikasi memuat **4 skill contoh** supaya dashboard langsung bisa dijelajahi. Skill contoh bisa diedit atau dihapus kapan saja.

Riwayat aktivitas menyimpan hingga **200 entri terakhir** agar grafik mingguan dan bulanan punya data yang cukup. Entri paling lama otomatis terbuang saat batas tercapai.

## Versi 2

- Menambah **6 warna aksen baru**: blue, magenta, orange, red, teal, dan silver.
- Menambah **2 ikon baru**: **sepatu lari** dan **buku terbuka**.
- Total tersedia **12 warna** dan **14 ikon**.
- Struktur dan key `localStorage` tidak berubah, jadi data versi sebelumnya tetap aman.

## Versi 3 — Data Vault

Versi ini menambahkan pengaman data sebelum integrasi login/cloud.

- **Export Data** menyimpan seluruh skill, level, EXP, dan riwayat ke file `levelup-backup-YYYY-MM-DD.json`.
- **Import Data** membaca file JSON LevelUp, menampilkan pratinjau jumlah skill, EXP, riwayat, serta status duplikat.
- Mode **Gabungkan** mempertahankan data lama dan menambahkan skill baru. Skill dengan nama/ID sama memakai progres tertinggi, bukan menjumlahkan EXP.
- Mode **Ganti Semua** mengganti seluruh data dengan isi file setelah konfirmasi di dialog pratinjau.
- **Backup otomatis** disimpan ke key `levelup.realLife.backup.v1` sebelum import atau restore.
- **Pulihkan Backup** mengembalikan kondisi sebelum perubahan terakhir. Data yang sedang aktif juga disimpan sebagai backup baru, sehingga restore bisa dibatalkan.
- File divalidasi: JSON rusak, file kosong, atau data tanpa skill valid akan ditolak tanpa mengubah data.
- Key utama `levelup.realLife.v1` tidak berubah. Level dan EXP yang sudah ada tetap aman.
- Login, akun, dan sinkronisasi cloud **belum** termasuk di versi ini.

## Versi 4 — AI Coach (Gemini)

Versi ini menambahkan kotak chat AI yang mengubah cerita aktivitas menjadi usulan EXP, dan bisa mengusulkan hapus skill saat kamu memintanya. AI **tidak langsung menulis data**; semua usulan masuk sebagai pratinjau.

### Menyiapkan Gemini

1. Buka [Google AI Studio](https://aistudio.google.com/app/apikey) dan buat API key.
2. Jalankan aplikasi, buka **AI Coach** di bilah atas.
3. Klik ikon pengaturan, tempel API key, lalu simpan.
4. Model default adalah `gemini-3.5-flash-lite`. Kalau muncul error 404 "model tidak ditemukan", klik **Muat daftar** di samping kolom model untuk mengambil daftar model yang benar-benar tersedia untuk key-mu, lalu tekan **Simpan**.
5. Isi **Pedoman EXP** bila ingin mengubah cara AI menilai aktivitas.

Catatan: kalau model yang tersimpan sudah dihentikan Google, aplikasi otomatis pindah ke model pengganti yang disarankan pesan error, menyimpannya, dan memberi tahu lewat notifikasi.

### Permintaan naik level

- Tulis dengan jelas, misalnya "naikkan 1 level Bahasa Jepang" atau "raise 2 levels Olahraga Rutin".
- AI menerima level dan sisa EXP setiap skill, jadi usulannya mengikuti kebutuhan sebenarnya.
- Aplikasi juga menghitung ulang di sisi lokal: permintaan naik N level selalu diubah menjadi tepat sisa EXP sampai level itu. Contoh: skill level 1 dengan 5/9 EXP, minta naik 1 level, usulan menjadi 4 EXP, bukan angka tebakan.
- Batas teknis 600 EXP per aksi hanya pengaman; kebutuhan naik level yang wajar tidak akan menyentuhnya.

### Skala EXP bawaan

- **1 EXP = 5 menit** latihan terarah, jadi 2 jam = 24 EXP dan 4 jam = 48 EXP.
- Tidak ada batas EXP harian atau per aktivitas. Durasi panjang dihargai proporsional.
- Aktivitas tanpa durasi dinilai dari intensitas: ringan 2–8 EXP, sedang 9–20 EXP, berat 21–40 EXP.
- Angka EXP yang kamu sebut sendiri selalu dipakai.
- Semua aturan ini bisa kamu ubah di **Pengaturan AI → Pedoman EXP**. Pedoman lama "1 EXP = 10 menit" otomatis diganti ke skala baru bila kamu belum pernah mengeditnya.

Contoh pesan:

> Hari ini lari pagi 5 km, beri 18 EXP. Menulis diary 2 halaman, tentukan EXP-nya.

AI akan membalas dengan ringkasan dan kartu usulan berisi skill, alasan, serta jumlah EXP. Tekan **Terapkan** untuk mencatat semuanya, atau **Batal** untuk membuang usulan.

### Hapus skill lewat AI

- Minta dengan eksplisit, misalnya "hapus skill Menulis Diary" atau "delete skill Bahasa Jepang". AI hanya mengusulkan hapus saat permintaannya jelas; tanpa permintaan eksplisit, tidak ada usulan hapus.
- Bisa digabung dengan penambahan skill dalam satu pesan, misalnya "hapus Example skill 2 lalu tambahkan Example skill 3". Hasilnya dua aksi terpisah dalam satu kartu campuran.
- Saat AI hanya diminta menambah skill tanpa aktivitas, skill baru diusulkan dengan **0 EXP**. Kartunya memakai label **USULAN SKILL BARU** dan baris `0 EXP`.
- Usulan hapus tampil sebagai kartu merah dengan level, EXP, dan keterangan bahwa riwayat ikut terhapus. Tombol konfirmasinya **Hapus Skill**.
- **Tidak ada yang dihapus sebelum kamu menekan tombol itu.** Tombol **Batal** membuang usulan tanpa mengubah data.
- Satu skill tidak bisa menerima EXP dan dihapus dalam usulan yang sama. Aksi EXP untuk skill itu otomatis dibuang.
- Saat diterapkan, skill beserta seluruh riwayat aktivitasnya dihapus. Backup otomatis `levelup.realLife.backup.v1` dibuat lebih dulu sehingga masih bisa dipulihkan lewat Data Vault.
- Usulan hapus untuk skill yang tidak ada (nama atau ID tidak cocok) diabaikan, jadi AI tidak bisa menghapus skill yang tidak kamu miliki.

### Ubah detail skill lewat AI

- Minta dengan jelas, misalnya "ganti ikon skill Membaca Buku ke Coding", "ubah kategori Olahraga Rutin ke Fisik", atau "ganti warna Menulis Diary ke violet".
- AI hanya mengusulkan. Kartu **USULAN PERUBAHAN** menampilkan nilai lama → nilai baru, misalnya `Ikon: Buku → Coding`.
- Setelah **Terapkan**, ikon, kategori, dan warna skill diganti. Level, EXP, dan riwayat tetap utuh; entri quest log ikut memakai ikon dan warna baru.
- Aksi `update` tidak bisa mengubah nama skill. Ganti nama lewat dialog **Edit Skill**.
- Jika satu pesan meminta perubahan dan penghapusan untuk skill yang sama, aksi perubahan dibuang dan hanya penghapusan yang diusulkan.

### Batas aman

- EXP per aksi dibatasi **1–600** (pengaman teknis, bukan batas harian).
- Total EXP per pesan dibatasi **2000**.
- Maksimal **10 aksi** per pesan; aksi hapus tidak memakai jatah EXP.
- Angka EXP yang kamu sebut sendiri dipakai AI, kecuali melebihi batas teknis.
- Error 503/5xx dari Gemini dicoba ulang otomatis maksimal dua kali (jeda 1,2 detik lalu 3 detik) sebelum ditampilkan sebagai pesan gagal.
- Usulan hanya disimpan di memori. Kalau halaman dimuat ulang sebelum diterapkan, usulan itu hilang.
- Backup otomatis dibuat sebelum batch AI diterapkan.
- Semua aksi AI ditandai **AI** di quest log.
- Jika aktivitas tidak cocok dengan skill mana pun, AI dapat mengusulkan skill baru. Skill baru baru dibuat setelah kamu menekan **Terapkan**.

### Privasi dan API key

- API key disimpan hanya di `localStorage` browser ini, dengan key `levelup.ai.v1`.
- Riwayat chat disimpan terpisah di `levelup.ai.chat.v1` dan dibatasi 40 pesan.
- **Export Data tidak menyertakan API key maupun riwayat chat AI.**
- Teks aktivitasmu dan daftar skill (nama, level, EXP) dikirim ke server Gemini saat kamu menekan Kirim. Jangan kirim informasi yang tidak ingin kamu bagikan ke layanan tersebut.
- Untuk pemakaian pribadi di komputer sendiri, key di browser masih bisa diterima. Kalau aplikasi dipublikasikan, gunakan proxy serverless agar API key tidak terekspos di sisi klien.
- Tanpa internet atau saat kuota habis, tracker tetap berfungsi normal secara manual.

### Struktur penyimpanan

| Key | Isi |
|---|---|
| `levelup.realLife.v1` | Skill, level, EXP, dan riwayat aktivitas |
| `levelup.realLife.backup.v1` | Backup otomatis sebelum import, restore, atau AI |
| `levelup.ai.v1` | API key, model, dan pedoman EXP |
| `levelup.ai.chat.v1` | Riwayat teks percakapan AI |
| `levelup.lang.v1` | Pilihan bahasa antarmuka (`id` atau `en`) |

Key utama tidak berubah, jadi data versi 3 tetap aman saat aplikasi diperbarui.

## Versi 4.3 — Antarmuka dua bahasa

Antarmuka sekarang bisa dipakai dalam **Bahasa Indonesia** atau **English**, dan bisa dibalik kapan saja.

- Tombol **ID · EN** ada di bilah atas. Pilihan aktif ditandai dan disimpan di `levelup.lang.v1`, jadi tetap terpakai setelah halaman dimuat ulang.
- Semua bagian ikut berganti bahasa: dashboard, kartu skill, statistik, quest log, dialog tambah/edit skill, dialog EXP, Data Vault, AI Coach, pengaturan AI, tombol, placeholder, label aksesibilitas, toast, serta format tanggal dan angka.
- **Nama skill, nama kategori di penyimpanan, dan isi percakapan AI tidak diterjemahkan.** Nama skill adalah datamu; kategori tetap disimpan sebagai nilai Indonesia dan hanya tampilannya yang diterjemahkan. Balasan AI memakai bahasa saat balasan itu dibuat.
- Saat AI Coach memakai English, instruksi tambahan dikirim ke Gemini agar `reply` dan `reason` juga berbahasa Inggris.
- Mengganti bahasa **tidak menulis ulang** `levelup.realLife.v1`. Level, EXP, riwayat, backup, API key, dan chat tetap utuh.
- Teks Indonesia tetap menjadi sumber utama di markup dan kode. `i18n.js` menyediakan kamus English, aturan untuk teks dinamis, dan pemulihan saat kembali ke Indonesia.
- Tanpa dependency baru; tetap satu halaman statis yang bisa dijalankan dengan server lokal.

## Versi 4.7.0 — Kalender EXP

Bagian baru **Kalender EXP** (sidebar → **Kalender**) menampilkan catatan EXP per tanggal dalam bentuk kalender bulanan, langsung dari riwayat aktivitas yang tersimpan.

- Setiap tanggal menampilkan total EXP hari itu dan titik warna skill yang menyumbang EXP.
- Klik tanggal untuk melihat rincian: ikon dan nama skill, jam lokal, sumber (**Manual** atau **AI Coach**), catatan (sebagai tooltip), dan jumlah EXP tiap entri.
- Navigasi bulan dengan tombol sebelumnya/berikutnya atau kembali ke hari ini. Minggu dimulai hari Senin, mengikuti format tanggal bahasa aktif (ID/EN).
- Ringkasan bulan menampilkan **Total**, **Hari aktif**, dan **Rata-rata per hari aktif**.
- EXP manual dan AI Coach sama-sama tercatat; entri pembuatan skill tanpa EXP tidak dihitung.
- Kalender mengikuti batas riwayat **200 entri terakhir** dan tidak mengubah skema maupun key `localStorage`.
- Tidak ada fitur lama yang berubah: statistik, AI Coach, export/import, backup, dan pencatatan EXP manual tetap berjalan seperti sebelumnya.

## Versi 4.6.1 — Perbaikan tata letak sumbu grafik

- Label sumbu-X grafik sekarang berada tepat di bawah area batang, bukan di kolom sumbu-Y. Sebelumnya label menumpuk di kolom sempit sehingga terlihat bertabrakan dan area grafik ikut terdesak.
- Label yang terlalu rapat disembunyikan otomatis dari kiri (label periode terbaru di kanan selalu tampil), lalu disesuaikan lagi saat ukuran jendela atau bahasa berubah.
- Tautan aset memakai penanda versi (`?v=4.6.1`) agar browser langsung memuat CSS/JS terbaru.

## Versi 4.6 — Statistik EXP per skill

- Bagian baru **Statistik EXP** (sidebar → **Statistik**) menampilkan grafik batang EXP untuk satu skill tertentu.
- Pilih skill lewat dropdown dan rentang waktu: **Hari** (14 hari terakhir), **Minggu** (12 minggu terakhir, mulai Senin), atau **Bulan** (12 bulan terakhir).
- Setiap batang adalah total EXP yang tercatat pada periode tersebut. Arahkan kursor atau fokus keyboard ke batang untuk melihat tanggal dan nilai EXP-nya.
- Ringkasan di atas grafik menampilkan **Total** rentang terpilih, **Rata-rata** per hari/minggu/bulan, dan **Puncak** periode.
- Batas riwayat aktivitas dinaikkan dari 30 menjadi **200 entri terakhir** supaya grafik mingguan dan bulanan lebih berguna. Skema dan key penyimpanan tidak berubah.
- Grafik mengikuti bahasa aktif (ID/EN) untuk label dan format tanggal; nama skill tidak diterjemahkan.

## Versi 4.5 — Ubah detail skill lewat AI

- Aksi AI punya jenis ketiga, `update`, untuk mengganti ikon, kategori, atau warna skill yang sudah ada.
- AI hanya membuat aksi `update` saat diminta eksplisit, dengan `skillId` persis dan tanpa mengubah level/EXP.
- Kartu usulan perubahan memakai aksen cyan, menampilkan detail lama → baru, dan tetap menunggu tombol **Terapkan**.
- Perubahan ikon/warna diterapkan juga ke entri riwayat skill tersebut supaya quest log konsisten.
- Aksi `update` untuk skill yang juga dihapus dalam batch yang sama otomatis dibuang.
- Nama skill tidak bisa diganti lewat AI; gunakan **Edit Skill** manual.
- Skema penyimpanan tidak berubah.

## Versi 4.4 — Hapus skill lewat AI dengan konfirmasi

AI Coach sekarang bisa mengusulkan penghapusan skill, tetapi tetap lewat pratinjau yang harus dikonfirmasi.

- AI hanya mengusulkan hapus bila kamu memintanya secara eksplisit. Tanpa permintaan, AI tetap hanya mengusulkan EXP.
- Semua aksi AI punya jenis `exp` atau `delete`. Usulan lama tanpa jenis dianggap `exp`, jadi percakapan yang tersimpan tetap kompatibel.
- Kartu usulan hapus memakai warna bahaya, menampilkan level dan EXP skill, serta mengingatkan bahwa riwayat ikut terhapus. Tombolnya **Hapus Skill**, bukan **Terapkan**.
- Penerapan batch memproses EXP lebih dulu, lalu penghapusan. Backup otomatis dibuat sebelum perubahan apa pun.
- Aksi hapus divalidasi terhadap skill yang benar-benar ada lewat `skillId` atau nama persis. Aksi untuk skill tak dikenal dibuang, dan satu skill tidak bisa menerima EXP sekaligus dihapus dalam batch yang sama.
- Pembuatan skill baru tetap dikenali walau AI menyalin `skillId` skill lain, dan boleh memakai `exp: 0` saat tidak ada aktivitas. Status serta toast membedakan skill baru dan skill yang dihapus.
- Toast dan status kartu membedakan jumlah skill yang diperbarui dan dihapus, dalam Bahasa Indonesia maupun English.
- Versi ini tidak mengubah key penyimpanan. Skill, level, EXP, riwayat, backup, pengaturan AI, dan chat tetap di tempatnya.
