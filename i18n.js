'use strict';

/* =========================================================
   LEVELUP — Bahasa / Language layer
   Sumber teks tetap Bahasa Indonesia. Modul ini menerjemahkan
   teks DOM dan menyediakan t() untuk teks dinamis.
   ========================================================= */

const LANG_KEY = 'levelup.lang.v1';

const LANG_TITLES = {
  id: 'LevelUp — Real-Life Skill Tracker',
  en: 'LevelUp — Real-Life Skill Tracker'
};

const LANG_DESCRIPTIONS = {
  id: 'LevelUp adalah real-life skill tracker bergaya RPG. Catat progres, kumpulkan EXP, dan naikkan level hidupmu.',
  en: 'LevelUp is an RPG-style real-life skill tracker. Log progress, collect EXP, and level up your life.'
};

const EN_TEXT = {
  /* ---------- sidebar & topbar ---------- */
  'Navigasi utama': 'Main navigation',
  'Bahasa antarmuka': 'Interface language',
  'Ganti bahasa': 'Change language',
  'LevelUp, kembali ke dashboard': 'LevelUp, back to dashboard',
  'Kebutuhan EXP': 'EXP required',
  'Sisa EXP otomatis dibawa ke level berikutnya.': 'Leftover EXP carries over to the next level.',
  'Data tersimpan lokal': 'Data saved locally',
  'Data disimpan di localStorage': 'Data is saved in localStorage',
  'Skill Baru': 'New Skill',
  'MEMORI': 'MEMORY',
  'TERSIMPAN': 'SAVED',

  /* ---------- hero ---------- */
  'SELAMAT DATANG, ADVENTURER': 'WELCOME, ADVENTURER',
  'Naikkan level': 'Level up',
  'hidupmu.': 'your life.',
  'Setiap latihan adalah quest. Ubah usaha di dunia nyata menjadi EXP, dan saksikan levelmu bertumbuh.':
    'Every practice is a quest. Turn real-world effort into EXP, and watch your level grow.',
  'Mulai Skill Baru': 'Start New Skill',
  'Lihat Arsenal': 'View Arsenal',
  'Skill baru mulai dari Level 1 · tersimpan otomatis di perangkat ini':
    'New skills start at Level 1 · saved automatically on this device',
  'Level keseluruhan': 'Overall level',
  'GELAR BERIKUTNYA': 'NEXT TITLE',

  /* ---------- stats ---------- */
  'Statistik skill': 'Skill statistics',
  'Skill Aktif': 'Active Skills',
  'Arsenal masih kosong': 'Arsenal is empty',
  'Mulai quest pertamamu': 'Start your first quest',
  'EXP SAAT INI': 'CURRENT EXP',
  'EXP sepanjang waktu': 'EXP all time',
  'Level Tertinggi': 'Highest Level',
  'Belum ada data': 'No data yet',
  'Rata-rata Progres': 'Average Progress',
  'Max Title': 'Max Title',

  /* ---------- skills ---------- */
  'Skill Kamu': 'Your Skills',
  'Kelola progres setiap kemampuan di satu tempat.': "Track every skill's progress in one place.",
  'Cari skill...': 'Search skills...',
  'Cari skill': 'Search skills',
  'Urutkan skill': 'Sort skills',
  'Terbaru': 'Newest',
  'Level tertinggi': 'Highest level',
  'Hampir naik': 'Almost leveling',
  'Nama A-Z': 'Name A-Z',
  'EXP tersinkron lokal': 'EXP synced locally',
  'Arsenalmu masih kosong': 'Your arsenal is empty',
  'Mulai dari satu skill kecil. Level 1 selalu menjadi awal yang baik.':
    'Start with one small skill. Level 1 is always a good beginning.',
  'Tambah Skill Pertama': 'Add First Skill',
  'Skill tidak ditemukan': 'No skills found',
  'Coba kata kunci lain atau tampilkan semua skill.': 'Try another keyword or show all skills.',
  'Bersihkan Pencarian': 'Clear Search',
  'Diperbarui': 'Updated',
  'Siap naik level': 'Ready to level up',
  'menuju Level': 'to Level',
  'Tambah EXP': 'Add EXP',
  'Edit Skill': 'Edit Skill',
  'Hapus Skill': 'Delete Skill',

  /* ---------- side rail ---------- */
  'Aktivitas dan fokus': 'Activity and focus',
  'Paling Dekat': 'Closest',
  'Bersiap': 'Getting ready',
  'Aktivitas Terakhir': 'Recent Activity',
  'Semua level dan EXP disimpan di localStorage browser ini.':
    "All levels and EXP are stored in this browser's localStorage.",
  'Belum ada target. Tambahkan skill pertamamu untuk melihat progres terdekat di sini.':
    'No target yet. Add your first skill to see the closest progress here.',
  'Ambang level sudah penuh.': 'Level threshold is full.',
  'Catat EXP': 'Log EXP',
  'Quest log masih kosong. EXP pertama akan muncul di sini.':
    'Quest log is empty. Your first EXP will appear here.',
  'Skill baru': 'New skill',
  'EXP tercatat': 'EXP logged',
  'Baru saja': 'Just now',
  'baru saja': 'just now',

  /* ---------- data vault ---------- */
  'Amankan Datamu': 'Secure Your Data',
  'Unduh cadangan JSON, impor dari perangkat lain, atau pulihkan backup otomatis. Semua file tetap diproses di browser ini.':
    'Download a JSON backup, import from another device, or restore an automatic backup. All files are processed in this browser.',
  'Pulihkan Backup': 'Restore Backup',
  'Skill tersimpan': 'Saved skills',
  'Total EXP': 'Total EXP',
  'Riwayat': 'History',
  'Terakhir diubah': 'Last updated',
  'Belum ada backup otomatis. Backup dibuat sebelum import atau restore.':
    'No automatic backup yet. A backup is created before import or restore.',
  'Import tidak akan menghapus level dan EXP lama secara diam-diam. Pilih':
    'Import never deletes old levels and EXP silently. Choose',
  'untuk menyatukan data, atau': 'to combine data, or',
  'jika memang ingin memakai isi file. API key dan riwayat chat AI tidak ikut diexport.':
    'if you really want the file contents. The API key and AI chat history are not exported.',
  'Dibuat untuk progres kecil yang konsisten.': 'Built for small, consistent progress.',
  'Local-first.': 'Local-first.',
  'Export Data': 'Export Data',
  'Import Data': 'Import Data',

  /* ---------- statistics ---------- */
  'Statistik': 'Statistics',
  'Statistik EXP': 'EXP Statistics',
  'Lihat ritme EXP tiap skill per hari, minggu, atau bulan.':
    "See each skill's EXP rhythm by day, week, or month.",
  'Pilih skill': 'Choose skill',
  'Pilih skill untuk grafik': 'Choose a skill for the chart',
  'Rentang waktu grafik': 'Chart time range',
  'Hari': 'Day',
  'Minggu': 'Week',
  'Bulan': 'Month',
  'Grafik dihitung dari riwayat aktivitas tersimpan (maksimal 200 entri terakhir).':
    'The chart is built from saved activity history (up to the latest 200 entries).',
  'Rata-rata': 'Average',
  'Puncak': 'Peak',
  '14 hari terakhir': 'Last 14 days',
  '12 minggu terakhir': 'Last 12 weeks',
  '12 bulan terakhir': 'Last 12 months',
  'per hari': 'per day',
  'per minggu': 'per week',
  'per bulan': 'per month',
  'Belum ada skill untuk dianalisis': 'No skills to analyze yet',
  'Tambahkan skill pertamamu untuk mulai melihat grafik EXP.':
    'Add your first skill to start seeing EXP charts.',
  'Belum ada EXP untuk skill ini': 'No EXP for this skill yet',
  'Catat aktivitas pertamamu agar grafik mulai terisi.':
    'Log your first activity to start filling the chart.',
  'Tidak ada EXP untuk skill ini di rentang ini.': 'No EXP for this skill in this range.',

  /* ---------- calendar ---------- */
  'Kalender': 'Calendar',
  'Kalender EXP': 'EXP Calendar',
  'Lihat catatan EXP per tanggal dan skill.': 'See EXP logs by date and skill.',
  'Navigasi bulan kalender': 'Calendar month navigation',
  'Bulan sebelumnya': 'Previous month',
  'Bulan berikutnya': 'Next month',
  'Hari Ini': 'Today',
  'Kalender EXP bulanan': 'Monthly EXP calendar',
  'Kalender dihitung dari riwayat aktivitas tersimpan (maksimal 200 entri terakhir).':
    'The calendar is built from saved activity history (up to the latest 200 entries).',

  /* ---------- AI drawer ---------- */
  'Catat lewat Chat': 'Log by Chat',
  'Pengaturan AI': 'AI settings',
  'Hapus riwayat chat': 'Clear chat history',
  'Tutup AI Coach': 'Close AI Coach',
  'Tulis aktivitas untuk AI Coach': 'Write an activity for AI Coach',
  'Contoh: Hari ini lari pagi 5 km, beri 18 EXP. Menulis diary 2 halaman, tentukan EXP-nya.':
    'Example: Today I ran 5 km, give 18 EXP. Wrote 2 pages of diary, decide the EXP.',
  'Enter kirim · Shift+Enter baris baru': 'Enter sends · Shift+Enter new line',
  'Kirim': 'Send',
  'Mengirim': 'Sending',
  'Aktivitas dan daftar skill dikirim ke Gemini. Data tetap tersimpan lokal.':
    'Activities and the skill list are sent to Gemini. Data stays stored locally.',
  'Gemini siap': 'Gemini ready',
  'API key belum diatur. AI Coach belum aktif.': 'API key not set. AI Coach is inactive.',
  'Menghubungi Gemini...': 'Contacting Gemini...',
  'Pengaturan': 'Settings',
  'Atur API key': 'Set API key',
  'Ceritakan harimu': 'Tell me about your day',
  'Tulis aktivitas dengan bahasa biasa. AI mencocokkan skill, menghitung EXP, lalu menunggu persetujuanmu sebelum menyimpan.':
    'Write activities in plain language. The AI matches skills, calculates EXP, and waits for your approval before saving.',
  'Lari 5 km + diary': 'Run 5 km + diary',
  'Belajar & baca': 'Study & read',
  'Public speaking': 'Public speaking',
  'Hari ini lari pagi 5 km, beri 18 EXP. Menulis diary 2 halaman, tentukan EXP-nya.':
    'Today I ran 5 km, give 18 EXP. Wrote 2 pages of diary, decide the EXP.',
  'Belajar bahasa Jepang 30 menit dan membaca buku 20 halaman.':
    'Studied Japanese for 30 minutes and read 20 pages of a book.',
  'Hari ini aku latihan public speaking 15 menit.':
    'Today I practiced public speaking for 15 minutes.',
  'AI sedang mengetik': 'AI is typing',
  'BARU': 'NEW',
  'Batal': 'Cancel',
  'Terapkan': 'Apply',
  'Usulan dibatalkan · tidak ada EXP yang masuk': 'Proposal cancelled · no EXP added',

  /* ---------- dialogs ---------- */
  'Temukan Skill Baru': 'Discover a New Skill',
  'Pilih kemampuan yang ingin kamu tingkatkan di dunia nyata.':
    'Pick the ability you want to improve in the real world.',
  'Perbarui detail skill tanpa menghilangkan level dan EXP-mu.':
    'Update skill details without losing your level and EXP.',
  'Tutup dialog': 'Close dialog',
  'Nama Skill': 'Skill Name',
  'Contoh: Public Speaking': 'Example: Public Speaking',
  'Kategori': 'Category',
  'Disiplin': 'Discipline',
  'Kognitif': 'Cognitive',
  'Fisik': 'Physical',
  'Kreativitas': 'Creativity',
  'Sosial': 'Social',
  'Karier': 'Career',
  'Lainnya': 'Other',
  'Warna Aksen': 'Accent Color',
  'Pilih warna aksen': 'Choose accent color',
  'Ikon Skill': 'Skill Icon',
  'Pilih ikon skill': 'Choose skill icon',
  'Mulai dari Level 1': 'Start at Level 1',
  'dan EXP': 'and EXP',
  'Skill baru selalu dimulai dari': 'New skills always start at',
  'Kebutuhan naik level mengikuti rumus': 'Level-up requirements follow the formula',
  'Simpan Perubahan': 'Save Changes',
  'Skill baru selalu dimulai dari': 'New skills always start at',
  'dengan': 'with',
  'Kebutuhan naik level mengikuti rumus': 'Level-up requirements follow the formula',
  'tetap tersimpan. Perubahan nama juga memperbarui quest log.':
    'stay intact. Renaming also updates the quest log.',

  'Berapa EXP yang kamu dapatkan dari aktivitas nyata?':
    'How much EXP did you earn from real activity?',
  'Naik ke level berikutnya:': 'To the next level:',
  'Jumlah EXP': 'EXP Amount',
  'maks. 1.000.000': 'max. 1,000,000',
  'Masukkan jumlah EXP untuk melihat hasilnya.': 'Enter an EXP amount to see the result.',
  'Tambahkan EXP': 'Add EXP',
  'naik level': 'level up',
  'Tindakan ini tidak bisa dibatalkan.': 'This action cannot be undone.',
  'Hapus': 'Delete',

  'Tinjau File Import': 'Review Import File',
  'Periksa isi file sebelum menyentuh data yang sekarang.':
    'Check the file contents before touching your current data.',
  'Skill di dalam file': 'Skills in this file',
  'Cara memasukkan data': 'How to import',
  'Cara import': 'Import method',
  'Gabungkan': 'Merge',
  'Ganti Semua': 'Replace All',
  'Data lama tetap ada. Duplikat memakai progres tertinggi.':
    'Existing data stays. Duplicates keep the highest progress.',
  'Semua data saat ini digantikan isi file.': 'All current data is replaced by the file contents.',
  'Gabungkan Data': 'Merge Data',
  'Ganti Semua Data': 'Replace All Data',
  'Data saat ini akan dibackup otomatis sebelum import. EXP tidak dijumlahkan; progres tertinggi yang dipakai.':
    'Current data is backed up automatically before import. EXP is not summed; the highest progress is used.',
  'akan menimpa': 'will overwrite',
  'skill yang ada sekarang. Backup otomatis tetap dibuat dan bisa dipulihkan lewat tombol':
    'existing skills. An automatic backup is still created and can be restored with',
  'Data saat ini dibackup otomatis sebelum import. EXP tidak dijumlahkan; progres tertinggi yang dipakai.':
    'Current data is backed up automatically before import. EXP is not summed; the highest progress is used.',
  'Data saat ini akan dibackup otomatis sebelum import. EXP tidak dijumlahkan; progres tertinggi yang dipakai untuk skill yang sama.':
    'Current data is backed up automatically before import. EXP is not summed; the highest progress is used for the same skill.',
  'yang ada sekarang. Backup otomatis tetap dibuat dan bisa dipulihkan lewat tombol':
    'existing skills. An automatic backup is still created and can be restored with',

  /* ---------- AI settings ---------- */
  'Hubungkan Gemini agar cerita aktivitasmu bisa berubah menjadi EXP.':
    'Connect Gemini so your activity stories can become EXP.',
  'API Key Gemini': 'Gemini API Key',
  'Belum disimpan': 'Not saved',
  'Tersimpan di browser ini': 'Saved in this browser',
  'Key disimpan hanya di browser ini dan tidak ikut Export Data. Dapatkan key di':
    'The key is stored only in this browser and is not included in Export Data. Get a key at',
  'Google AI Studio': 'Google AI Studio',
  'Model Gemini': 'Gemini Model',
  'Langkah pertama menuju versi terbaikmu.': 'The first step toward your best self.',
  'Mulai menemukan ritme dan arah.': 'Starting to find rhythm and direction.',
  'Konsisten membuka jalur baru.': 'Consistently opening new paths.',
  'Menjadi perintis kebiasaan yang lebih kuat.': 'Pioneering stronger habits.',
  'Berada di garis depan perubahan.': 'Standing at the front line of change.',
  'Menjaga disiplin tetap kokoh.': 'Keeping discipline strong.',
  'Kebiasaan sudah menjadi identitas.': 'Habits have become identity.',
  'Menguasai ritme jangka panjang.': 'Mastering the long-term rhythm.',
  'Naik ke tingkat yang jarang dicapai.': 'Reaching a level few ever achieve.',
  'Menjadi contoh konsistensi.': 'Becoming a model of consistency.',
  'Perjalananmu mulai menjadi legenda.': 'Your journey is becoming a legend.',
  'Melampaui batas kebiasaan biasa.': 'Beyond the limits of ordinary habits.',
  'Progresmu bersinar konsisten.': 'Your progress shines consistently.',
  'Kendali penuh atas ritme hidupmu.': 'Full control over the rhythm of your life.',
  'Konsistensi yang tak mudah berhenti.': 'A consistency that is hard to stop.',
  'Melampaui semua target awalmu.': 'Surpassing all your original targets.',
  'Muat daftar': 'Load list',
  'Memuat...': 'Loading...',
  'Klik': 'Click',
  'untuk mengambil model yang tersedia untuk key-mu, lalu pilih salah satunya.':
    'to fetch the models available to your key, then pick one.',
  'Pedoman EXP': 'EXP Guidelines',
  'Dipakai AI saat kamu tidak menyebut jumlah EXP secara spesifik.':
    "Used by the AI when you don't specify an EXP amount.",
  'Mode pratinjau aktif.': 'Preview mode is on.',
  'AI hanya mengusulkan EXP, perubahan detail, atau hapus skill. Tidak ada perubahan sampai kamu menekan tombol Terapkan atau Hapus Skill.':
    'The AI only proposes EXP, skill detail changes, or skill deletion. Nothing changes until you press Apply or Delete Skill.',
  'Hapus Key': 'Delete Key',
  'Simpan': 'Save',
  'Tampilkan API key': 'Show API key',
  'Sembunyikan API key': 'Hide API key',

  /* ---------- level up ---------- */
  'GELAR ADVENTURER BARU': 'NEW ADVENTURER TITLE',
  'Lanjutkan Perjalanan': 'Continue the Journey',

  /* ---------- mobile nav ---------- */
  'Navigasi mobile': 'Mobile navigation',
  'Tambah skill baru': 'Add new skill',
  'Cari': 'Search',

  /* ---------- toasts & messages ---------- */
  'Gagal menyimpan data': 'Failed to save data',
  'localStorage tidak bisa diakses pada browser ini.': 'localStorage cannot be accessed in this browser.',
  '4 skill contoh sudah siap': '4 sample skills are ready',
  'Jelajahi, ubah, atau hapus kapan saja. Data tersimpan di browser ini.':
    'Explore, edit, or delete them anytime. Data is stored in this browser.',
  'Data lama tidak terbaca': 'Old data could not be read',
  'Aplikasi dimulai dengan data contoh agar kamu bisa lanjut.':
    'The app started with sample data so you can continue.',
  'localStorage tidak tersedia': 'localStorage is unavailable',
  'Progres tetap berjalan di sesi ini, tetapi tidak akan tersimpan setelah refresh.':
    'Progress runs in this session but will not be saved after a refresh.',
  'Export selesai': 'Export complete',
  'Import gagal': 'Import failed',
  'File tidak bisa dibaca.': 'The file could not be read.',
  'File terlalu besar': 'File too large',
  'Ukuran maksimal file import adalah 8 MB.': 'The maximum import file size is 8 MB.',
  'File bukan JSON yang valid.': 'The file is not valid JSON.',
  'Isi file tidak dikenali sebagai data LevelUp.': 'The file contents are not recognized as LevelUp data.',
  'File tidak berisi daftar skill LevelUp.': 'The file does not contain a LevelUp skill list.',
  'File tidak berisi skill apa pun.': 'The file contains no skills.',
  'Tidak ada skill valid di dalam file.': 'No valid skills found in the file.',
  'Skill di file': 'Skills in file',
  'Ada': 'Exists',
  'Baru': 'New',
  'Data diganti': 'Data replaced',
  'Data digabungkan': 'Data merged',
  'Backup sebelumnya tersedia.': 'Previous backup is available.',
  'Belum ada backup': 'No backup yet',
  'Backup otomatis dibuat saat kamu melakukan import atau restore.':
    'An automatic backup is created when you import or restore.',
  'Pulihkan backup?': 'Restore backup?',
  'Pulihkan': 'Restore',
  'Backup dipulihkan': 'Backup restored',
  'Backup otomatis': 'Automatic backup',
  'sebelum perubahan': 'before changes',
  'sebelum import': 'before import',
  'sebelum restore': 'before restore',
  'sebelum ganti semua': 'before replacing all',
  'sebelum gabung': 'before merging',
  'sebelum AI Coach': 'before AI Coach',
  'untuk kembali.': 'to go back.',
  '. Klik': '. Click',

  'API key terlalu pendek': 'API key is too short',
  'Tempel API key Gemini lengkap dari Google AI Studio.':
    'Paste the full Gemini API key from Google AI Studio.',
  'Nama model tidak valid': 'Invalid model name',
  'Gunakan huruf, angka, titik, atau tanda hubung. Contoh: gemini-3.5-flash-lite.':
    'Use letters, numbers, dots, or hyphens. Example: gemini-3.5-flash-lite.',
  'Pengaturan AI disimpan': 'AI settings saved',
  'API key kosong. Kamu masih bisa mencatat EXP manual.':
    'API key is empty. You can still log EXP manually.',
  'API key masih kosong': 'API key is still empty',
  'Tempel API key Gemini dulu, lalu klik Muat daftar.':
    'Paste your Gemini API key first, then click Load list.',
  'Tidak ada model teks': 'No text models found',
  'Key ini tidak punya akses ke model Gemini teks. Periksa key-mu di Google AI Studio.':
    'This key has no access to Gemini text models. Check your key in Google AI Studio.',
  'Daftar model dimuat': 'Model list loaded',
  'Gagal memuat daftar model': 'Failed to load model list',
  'Periksa koneksi internet lalu coba lagi.': 'Check your internet connection and try again.',
  'API key dihapus': 'API key deleted',
  'Tracker tetap berjalan manual tanpa AI Coach.':
    'The tracker keeps running manually without AI Coach.',
  'Riwayat chat kosong': 'Chat history is empty',
  'Belum ada percakapan AI untuk dihapus.': 'There is no AI conversation to delete.',
  'Hapus riwayat chat?': 'Clear chat history?',
  'Percakapan AI Coach akan dihapus dari browser ini. Skill, level, EXP, dan riwayat aktivitas tidak terpengaruh.':
    'The AI Coach conversation will be deleted from this browser. Skills, levels, EXP, and activity history are unaffected.',
  'Hapus Chat': 'Clear Chat',
  'Riwayat chat dihapus': 'Chat history cleared',
  'Data skill dan EXP tetap aman.': 'Skill and EXP data stays safe.',
  'Model Gemini diperbarui': 'Gemini model updated',
  'Terjadi kesalahan saat menghubungi Gemini. Coba lagi.':
    'Something went wrong while contacting Gemini. Try again.',
  'API key belum diatur': 'API key not set',
  'Tambahkan API key Gemini dulu agar AI bisa mengusulkan EXP.':
    'Add a Gemini API key first so the AI can propose EXP.',
  'Usulan dibatalkan': 'Proposal cancelled',
  'Tidak ada level atau EXP yang berubah.': 'No level or EXP changed.',
  'Usulan tidak bisa diterapkan': 'Proposal could not be applied',
  'Skill tujuan tidak ditemukan. Coba minta AI lagi.': 'Target skill not found. Ask the AI again.',
  'Quest baru dimulai': 'New quest started',
  'Skill diperbarui': 'Skill updated',
  'Hapus skill ini?': 'Delete this skill?',
  'Skill dihapus': 'Skill deleted',
  'Masukkan angka bulat minimal 1 EXP.': 'Enter a whole number of at least 1 EXP.',
  'Masukkan jumlah EXP terlebih dahulu.': 'Enter an EXP amount first.',
  'Naik 1 level!': 'Level up!',
  'Dibuat lewat AI Coach': 'Created via AI Coach',
  'Dicatat lewat AI Coach': 'Logged via AI Coach',
  'Aktivitas tercatat lewat AI Coach': 'Activity logged via AI Coach',
  'Nama skill minimal 2 karakter.': 'Skill name must be at least 2 characters.',
  'Nama skill maksimal 32 karakter.': 'Skill name must be at most 32 characters.',
  'Nama skill ini sudah ada di arsenalmu.': 'This skill name already exists in your arsenal.',
  'Data berhasil disimpan ke localStorage.': 'Data was saved to localStorage.',
  'localStorage tidak tersedia. Data hanya bertahan selama sesi.':
    'localStorage is unavailable. Data only lasts for this session.',

  /* ---------- AI errors ---------- */
  'Aku belum menemukan aktivitas yang bisa dicatat. Coba tulis lebih spesifik, misalnya "lari 5 km" atau "belajar Jepang 30 menit".':
    'I could not find an activity to log. Try being more specific, for example "ran 5 km" or "studied Japanese for 30 minutes".',
  'Ini usulan EXP dari aktivitasmu. Periksa dulu sebelum diterapkan.':
    'Here is the EXP proposal from your activities. Review it before applying.',
  'Permintaan ditolak Gemini (400). Periksa nama model di Pengaturan AI.':
    'Gemini rejected the request (400). Check the model name in AI settings.',
  'API key tidak valid atau tidak punya akses (401/403). Periksa key di Google AI Studio.':
    'The API key is invalid or lacks access (401/403). Check the key in Google AI Studio.',
  'Model Gemini tidak ditemukan (404). Buka Pengaturan AI lalu klik "Muat daftar" untuk memilih model yang tersedia.':
    'Gemini model not found (404). Open AI settings and click "Load list" to choose an available model.',
  'Kuota Gemini habis atau terlalu banyak permintaan (429). Coba lagi beberapa saat.':
    'Gemini quota is exhausted or there are too many requests (429). Try again in a moment.',
  'Server Gemini sedang kelebihan beban (503). Ini dari sisi Google, bukan aplikasimu. Biasanya pulih dalam beberapa menit, coba lagi.':
    "The Gemini server is overloaded (503). This is on Google's side, not your app. It usually recovers within minutes, try again.",
  'Gemini tidak merespons dalam 45 detik. Periksa koneksi lalu coba lagi.':
    'Gemini did not respond within 45 seconds. Check your connection and try again.',
  'Tidak bisa menghubungi Gemini. Periksa koneksi internet dan coba lagi.':
    'Could not reach Gemini. Check your internet connection and try again.',
  'API key belum diatur. Buka Pengaturan AI untuk menambahkan key.':
    'API key not set. Open AI settings to add a key.',
  'Balasan Gemini tidak bisa dibaca. Coba lagi.': 'The Gemini response could not be read. Try again.',
  'Gemini mengirim balasan kosong. Coba lagi.': 'Gemini sent an empty response. Try again.',
  'Balasan AI tidak sesuai format. Coba kirim ulang pesanmu.':
    'The AI response was not in the expected format. Send your message again.',
  'Format usulan AI tidak valid. Tidak ada data yang diubah.':
    'The AI proposal format is invalid. No data was changed.',
  'Gemini menolak memproses pesan': 'Gemini refused to process the message',
  'Coba tulis dengan kata lain.': 'Try wording it differently.',

  /* ---------- icon labels ---------- */
  'Buku': 'Book',
  'Buku Terbuka': 'Open Book',
  'Olahraga': 'Workout',
  'Sepatu Lari': 'Running Shoe',
  'Menulis': 'Writing',
  'Berpikir': 'Thinking',
  'Kreativitas Icon': 'Creativity',
  'Karier Icon': 'Career',
  'Musik': 'Music',
  'Bertumbuh': 'Growing',
  'Coding': 'Coding',
  'Bahasa': 'Language',
  'Memasak': 'Cooking',
  'Target': 'Target'
};

/* Aturan untuk teks dinamis (angka, tanggal, nama skill). */
const EN_RULES = [
  [/^SELAMAT (PAGI|SIANG|SORE|MALAM), ADVENTURER$/,
    (m) => `${({ PAGI: 'GOOD MORNING', SIANG: 'GOOD AFTERNOON', SORE: 'GOOD EVENING', MALAM: 'GOOD NIGHT' })[m[1]]}, ADVENTURER`],

  [/^Gelar baru: (.+)$/, (m) => `New title: ${tr(m[1])}`],
  [/^Level keseluruhan (\d+) · (.+)$/, (m) => `Overall level ${m[1]} · ${tr(m[2])}`],

  [/^Terakhir aktif (.+)$/, (m) => `Last active ${tr(m[1])}`],
  [/^Diperbarui (.+)$/, (m) => `Updated ${tr(m[1])}`],
  [/^(\d+) mnt lalu$/, (m) => `${m[1]}m ago`],
  [/^(\d+) jam lalu$/, (m) => `${m[1]}h ago`],
  [/^(\d+) hari lalu$/, (m) => `${m[1]}d ago`],
  [/^(\d+) mgg lalu$/, (m) => `${m[1]}w ago`],

  [/^(\d+) dari (\d+) skill$/, (m) => `${m[1]} of ${m[2]} skills`],
  [/^(\d+) skill · (.+)$/, (m) => `${plural(m[1], 'skill')} · ${tr(m[2])}`],
  [/^(\d+) skill$/, (m) => plural(m[1], 'skill')],
  [/^· (\d+) skill ·$/, (m) => `· ${plural(m[1], 'skill')} ·`],

  [/^(\d+) skill dan (\d+) riwayat tersimpan di file JSON\.$/,
    (m) => `${plural(m[1], 'skill')} and ${plural(m[2], 'history entry', 'history entries')} saved to a JSON file.`],
  [/^\+(\d+) skill lain di file ini\.$/, (m) => `+${m[1]} more skills in this file.`],
  [/^(\d+) skill siap diperiksa sebelum diterapkan\.$/,
    (m) => `${plural(m[1], 'skill')} ready to review before applying.`],
  [/^Backup dari (.+) berisi (\d+) skill akan menggantikan data sekarang\. Data saat ini tetap disimpan sebagai backup baru\.$/,
    (m) => `Backup from ${m[1]} contains ${plural(m[2], 'skill')} and will replace your current data. Current data is saved as a new backup.`],
  [/^(\d+) skill kembali ke dashboard\.$/, (m) => `${plural(m[1], 'skill')} back on the dashboard.`],
  [/^(\d+) skill baru, (\d+) diperbarui, (\d+) tetap\.(.*)$/,
    (m) => `${plural(m[1], 'new skill')}, ${m[2]} updated, ${m[3]} unchanged.${tr(m[4])}`],
  [/^· (.+) ·$/, (m) => `· ${tr(m[1])} ·`],

  [/^Backup otomatis (.+) · (\d+) skill · (.+)\. Klik$/, (m) => `Automatic backup ${m[1]} · ${plural(m[2], 'skill')} · ${tr(m[3])}. Click`],
  [/^· (\d+) skill · (.+)\. Klik$/, (m) => `· ${plural(m[1], 'skill')} · ${tr(m[2])}. Click`],
  [/^akan menimpa (\d+) skill yang ada sekarang\. Backup otomatis tetap dibuat dan bisa dipulihkan lewat tombol$/,
    (m) => `will overwrite ${plural(m[1], 'existing skill')}. An automatic backup is still created and can be restored with`],

  [/^USULAN EXP · (\d+) AKSI$/, (m) => `EXP PROPOSAL · ${m[1]} ${m[1] === '1' ? 'ACTION' : 'ACTIONS'}`],
  [/^Diterapkan · \+([\d.,]+) EXP$/, (m) => `Applied · +${m[1]} EXP`],

  [/^Gemini siap · (.+)$/, (m) => `Gemini ready · ${m[1]}`],
  [/^Gemini sedang sibuk\. Mencoba ulang \((\d+)\/(\d+)\)\.\.\.$/,
    (m) => `Gemini is busy. Retrying (${m[1]}/${m[2]})...`],

  [/^Model (.+) siap dipakai\.$/, (m) => `Model ${m[1]} is ready.`],
  [/^Model sebelumnya sudah tidak tersedia\. Sekarang memakai (.+)\.$/,
    (m) => `The previous model is no longer available. Now using ${m[1]}.`],
  [/^(\d+) model tersedia \((.+)\)\. Model (.+) dipilih, tekan Simpan\.$/,
    (m) => `${plural(m[1], 'model')} available (${m[2]}). Model ${m[3]} selected, press Save.`],

  [/^Opsi untuk (.+)$/, (m) => `Options for ${m[1]}`],
  [/^Opsi (.+)$/, (m) => `Options for ${m[1]}`],
  [/^Tambah EXP untuk (.+)$/, (m) => `Add EXP for ${m[1]}`],
  [/^Warna (.+)$/, (m) => `${m[1]} color`],

  [/^([\d.,]+) EXP lagi menuju$/, (m) => `${m[1]} EXP to go to`],
  [/^([\d.,]+) EXP lagi$/, (m) => `${m[1]} EXP to go`],
  [/^([\d.,]+) EXP lagi menuju Level (\d+)$/, (m) => `${m[1]} EXP to go to Level ${m[2]}`],
  [/^Sisa ([\d.,]+) \/ ([\d.,]+) EXP ke Level (\d+)$/, (m) => `Leftover ${m[1]} / ${m[2]} EXP to Level ${m[3]}`],
  [/^Naik (\d+) level sekaligus!$/, (m) => `${m[1]} levels at once!`],
  [/^([\d.,]+) \/ ([\d.,]+) EXP menuju Level (\d+)$/, (m) => `${m[1]} / ${m[2]} EXP to Level ${m[3]}`],
  [/^(.+) · ([\d.,]+) \/ ([\d.,]+) EXP menuju Level (\d+)$/,
    (m) => `${m[1]} · ${m[2]} / ${m[3]} EXP to Level ${m[4]}`],
  [/^menuju Level (\d+)$/, (m) => `to Level ${m[1]}`],
  [/^(EXP tercatat|Skill baru) · (.+)$/, (m) => `${tr(m[1])} · ${tr(m[2])}`],
  [/^\+([\d.,]+) EXP tercatat$/, (m) => `+${m[1]} EXP logged`],
  [/^Maksimal ([\d.,]+) EXP sekali catat\.$/, (m) => `Maximum ${m[1]} EXP per entry.`],

  [/^Naik (\d+) level dari (.+) butuh tepat ([\d.,]+) EXP \(([\d.,]+)\/([\d.,]+)\)\. Ini usulannya\.$/,
    (m) => `Raising ${plural(m[1], 'level')} from ${m[2]} takes exactly ${m[3]} EXP (currently ${m[4]}/${m[5]}). Here is the proposal.`],
  [/^Naik (\d+) level dari (.+) butuh ([\d.,]+) EXP, tapi satu aksi dibatasi ([\d.,]+) EXP\. Terapkan beberapa kali untuk menuntaskannya\.$/,
    (m) => `Raising ${plural(m[1], 'level')} from ${m[2]} takes ${m[3]} EXP, but one action is capped at ${m[4]} EXP. Apply a few times to finish it.`],
  [/^Naik (\d+) level dari level (\d+): butuh tepat ([\d.,]+) EXP \(([\d.,]+)\/([\d.,]+)\)\.$/,
    (m) => `Raising ${plural(m[1], 'level')} from level ${m[2]}: exactly ${m[3]} EXP needed (${m[4]}/${m[5]}).`],
  [/^Naik (\d+) level butuh ([\d.,]+) EXP, dibatasi ([\d.,]+) EXP per aksi\.$/,
    (m) => `Raising ${plural(m[1], 'level')} takes ${m[2]} EXP, capped at ${m[3]} EXP per action.`],

  [/^Aktivitas baru: (.+)$/, (m) => `New activity: ${m[1]}`],

  [/^AI Coach mencatat ([\d.,]+) EXP$/, (m) => `AI Coach logged ${m[1]} EXP`],
  [/^(\d+) skill diperbarui(.*)$/, (m) => `${plural(m[1], 'skill')} updated${tr(m[2])}`],
  [/^(\d+) skill baru$/, (m) => `${plural(m[1], 'new skill')}`],
  [/^AI Coach mencatat ([\d.,]+) EXP$/, (m) => `AI Coach logged ${m[1]} EXP`],

  [/^“(.+)” beserta level, EXP, dan riwayatnya akan dihapus permanen\.$/,
    (m) => `“${m[1]}” along with its level, EXP, and history will be permanently deleted.`],
  [/^(.+) masuk di Level 1 dengan 0 EXP\.$/, (m) => `${m[1]} starts at Level 1 with 0 EXP.`],
  [/^(.+) sudah memakai detail baru\.$/, (m) => `${m[1]} now uses the new details.`],
  [/^(.+) sudah keluar dari arsenal\.$/, (m) => `${m[1]} has left your arsenal.`],

  [/^Lari 5 km \+ diary$/, () => 'Run 5 km + diary'],
  [/^Belajar & baca$/, () => 'Study & read'],

  [/^LVL (\d+) · ([\d.,]+)\/([\d.,]+) EXP · (.+)$/,
    (m) => `LVL ${m[1]} · ${m[2]}/${m[3]} EXP · ${tr(m[4])}`],
  [/^([\d.]+ KB|[\d.]+ MB) · v(.+) · dibuat (.+)$/, (m) => `${m[1]} · v${m[2]} · created ${m[3]}`],
  [/^([\d.]+ KB|[\d.]+ MB) · dibuat (.+)$/, (m) => `${m[1]} · created ${m[2]}`],
  [/^(.+) · dibuat (.+)$/, (m) => `${m[1]} · created ${m[2]}`],

  [/^Naik (\d+) level\.$/, (m) => `${plural(m[1], 'level')} up.`]
];

function plural(count, singular, pluralForm) {
  const value = String(count);
  if (Number(value) === 1) return `${value} ${singular}`;
  return `${value} ${pluralForm || `${singular}s`}`;
}

function tr(value) {
  const text = String(value);
  const trimmed = text.trim();
  if (!trimmed) return text;

  const direct = EN_TEXT[trimmed];
  if (direct) return direct;

  for (let index = 0; index < EN_RULES.length; index += 1) {
    const rule = EN_RULES[index];
    const match = trimmed.match(rule[0]);
    if (match) return rule[1](match);
  }

  return text;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'PATH', 'USE', 'TEXTAREA']);
const TEXT_ATTRS = ['placeholder', 'aria-label', 'title', 'data-ai-suggest', 'alt'];

const L10N = {
  lang: 'id',
  key: LANG_KEY,

  load() {
    try {
      const stored = window.localStorage.getItem(LANG_KEY);
      this.lang = stored === 'en' ? 'en' : 'id';
    } catch (error) {
      this.lang = 'id';
    }
    return this.lang;
  },

  use(lang) {
    this.lang = lang === 'en' ? 'en' : 'id';

    try {
      window.localStorage.setItem(LANG_KEY, this.lang);
    } catch (error) {
      /* bahasa tetap berlaku untuk sesi ini */
    }

    document.documentElement.lang = this.lang;
    document.title = LANG_TITLES[this.lang];

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', LANG_DESCRIPTIONS[this.lang]);

    return this.lang;
  },

  locale() {
    return this.lang === 'en' ? 'en-US' : 'id-ID';
  },

  t(value) {
    return this.lang === 'en' ? tr(value) : String(value);
  }
};

function shouldSkip(node) {
  const element = node && node.nodeType === 1 ? node : node && node.parentElement;
  if (!element || !element.closest) return true;

  if (element.closest('script, style, svg, textarea, [data-i18n-skip]')) return true;
  if (element.closest('[data-user-text]')) return true;
  if (element.tagName && SKIP_TAGS.has(element.tagName)) return true;

  return false;
}

function translateTextNode(node) {
  if (!node || node.nodeType !== 3) return;
  if (L10N.lang !== 'en') return;
  if (!node.nodeValue || !node.nodeValue.trim()) return;
  if (shouldSkip(node)) return;

  const next = translateNodeValue(node.nodeValue);
  if (next !== node.nodeValue) node.nodeValue = next;
}

/* Pertahankan spasi di awal/akhir teks agar layout tidak berubah. */
function translateNodeValue(value) {
  const raw = String(value);
  const lead = raw.match(/^\s*/)[0];
  const tail = raw.match(/\s*$/)[0];
  const end = raw.length - tail.length;
  const core = raw.slice(lead.length, end);

  if (!core) return raw;

  const mapped = tr(core);
  return mapped === core ? raw : lead + mapped + tail;
}

function shouldSkipAttr(element) {
  if (!element || element.nodeType !== 1 || !element.closest) return true;
  return Boolean(element.closest('script, style, svg, [data-i18n-skip], [data-user-text]'));
}

function translateElementAttrs(element) {
  if (!element || element.nodeType !== 1) return;
  if (L10N.lang !== 'en') return;
  if (shouldSkipAttr(element)) return;

  TEXT_ATTRS.forEach((name) => {
    const value = element.getAttribute(name);
    if (!value || !value.trim()) return;
    const next = tr(value);
    if (next !== value) element.setAttribute(name, next);
  });
}

function translateTree(root) {
  if (L10N.lang !== 'en' || !root) return;

  const start = root.nodeType === 1 ? root : root.parentElement;
  if (!start) return;

  translateElementAttrs(start);

  const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return shouldSkip(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(translateTextNode);

  start.querySelectorAll('*').forEach(translateElementAttrs);
}

/* Simpan teks Indonesia asli elemen statis agar bisa dipulihkan
   ketika pengguna kembali ke Bahasa Indonesia. */
const originalTexts = new Map();
const originalAttrs = new Map();

function captureOriginals(root = document.body) {
  if (!root) return;

  originalTexts.clear();
  originalAttrs.clear();

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeValue && node.nodeValue.trim()) originalTexts.set(node, node.nodeValue);
  }

  root.querySelectorAll('*').forEach((element) => {
    const attrs = {};
    let found = false;

    TEXT_ATTRS.forEach((name) => {
      if (element.hasAttribute(name)) {
        attrs[name] = element.getAttribute(name);
        found = true;
      }
    });

    if (found) originalAttrs.set(element, attrs);
  });
}

function restoreOriginals() {
  originalTexts.forEach((value, node) => {
    if (node.isConnected && node.nodeValue !== value) node.nodeValue = value;
  });

  originalAttrs.forEach((attrs, element) => {
    if (!element.isConnected) return;
    Object.keys(attrs).forEach((name) => {
      if (element.getAttribute(name) !== attrs[name]) element.setAttribute(name, attrs[name]);
    });
  });
}

let observer = null;
let translating = false;

function startObserver() {
  if (observer || typeof MutationObserver !== 'function') return;

  observer = new MutationObserver((mutations) => {
    if (L10N.lang !== 'en' || translating) return;

    translating = true;

    try {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 3) translateTextNode(node);
            else if (node.nodeType === 1) translateTree(node);
          });
        } else if (mutation.type === 'characterData') {
          translateTextNode(mutation.target);
        } else if (mutation.type === 'attributes') {
          translateElementAttrs(mutation.target);
        }
      });
    } finally {
      translating = false;
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: TEXT_ATTRS
  });
}
