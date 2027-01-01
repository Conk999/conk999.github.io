// Isi cv dengan lokasi PDF resmi saat sudah tersedia.
const profil = {
  lokasi: "Bandung, Jawa Barat, Indonesia",
  status: "Mahasiswa semester 3",
  email: "fauzanyhabibie@gmail.com",
  cv: "",
  intro: "Saya Fauzan Yusuf Habibie, mahasiswa semester 3 Teknik Informatika di Telkom University. Saya mulai belajar pemrograman pada 2023 dan kini fokus menjadi fullstack developer.",
  fokus: "Saya mendalami Go dan JavaScript untuk membangun aplikasi web, serta C++ untuk mempelajari struktur data. Beberapa proyek saya berawal dari kebutuhan sehari-hari, seperti mencatat transaksi otomatis dan mengontrol musik di Windows.",
  sosial: {
    Instagram: "https://www.instagram.com/zanxna_/",
    LinkedIn: "https://www.linkedin.com/in/fauzanyhabibie/",
    GitHub: "https://github.com/Conk999",
  },
  perjalanan: [
    {
      waktu: "2023",
      judul: "Mulai belajar pemrograman",
      catatan: "Saya mulai mengenal cara memecah masalah menjadi langkah-langkah kecil dan menuliskannya dalam kode."
    },
    {
      waktu: "2026",
      judul: "Proyek personal",
      catatan: "Saya membuat Dynamic Notch untuk mengontrol media di Windows dan Personal Finance Tracker untuk mencatat pengeluaran dari notifikasi bank."
    },
    {
      waktu: "Sekarang",
      judul: "Teknik Informatika · Telkom University",
      catatan: "Saya membuat visualisasi automata di Rex dan ikut mengembangkan ekstensi VS Code yang mengubah pseudocode Tel-U menjadi kode Go."
    }
  ],
  keahlian: {
    "Software Engineer": [
      ["go", "Go"], ["cplusplus", "C++"], ["openjdk", "Java"], ["python", "Python"], ["javascript", "JavaScript"]
    ],
    "Tools & Server": [
      ["git", "Git"], ["github", "GitHub"], ["postgresql", "PostgreSQL"], ["mysql", "MySQL"]
    ],
    "Soft Skills": [
      ["#solve", "Pemecahan masalah"], ["#think", "Berpikir analitis"], ["#learn", "Belajar mandiri"]
    ]
  },
};

const proyek = [
  {
    nama: "FIFA Matrix Lab",
    ringkasan: "Pada matriks 512 × 512, metode iteratif lebih cepat meski Strassen memakai lebih sedikit perkalian.",
    kategori: "Analisis kompleksitas algoritma  /  JavaScript",
    gambar: "assets/proyek/fifa-matrix-lab.webp",
    alt: "Dasbor FIFA Matrix Lab dengan grafik waktu eksekusi metode iteratif dan Strassen.",
    masalah: "Apakah lebih sedikit perkalian selalu berarti program lebih cepat? Untuk tugas kelompok Analisis Kompleksitas Algoritma, kami menguji dua cara menghitung keunggulan antarklub lewat klub perantara berdasarkan rating pemain FIFA 23.",
    solusi: "Kami membuat dasbor untuk membandingkan waktu eksekusi, menghitung jumlah operasi, dan memeriksa apakah hasil kedua metode sama. Pada simulasi 512 × 512, Strassen melakukan 57,2 juta perkalian, lebih sedikit dari 72,1 juta pada metode iteratif. Namun, median waktu iteratif hanya 78,6 ms, sedangkan Strassen membutuhkan 198,7 ms.",
    url: "https://github.com/Conk999/FIFA-MATRIKS_AKA",
  },
  {
    nama: "Rex — Regex Engine",
    ringkasan: "Ikuti jalur tiap karakter untuk melihat kenapa pola (a|b)*abb menerima aababb dan menolak aababa.",
    kategori: "Visualisasi automata  /  Go · WebAssembly",
    gambar: "assets/proyek/rex.webp",
    alt: "Rex menyorot simpul q2 saat membaca karakter kelima dari aababb pada diagram DFA.",
    masalah: "Mengapa pola (a|b)*abb menerima aababb tetapi menolak aababa? Saat belajar Teori Bahasa dan Automata, saya ingin melihat persis di langkah mana kedua masukan itu menempuh jalur berbeda.",
    solusi: "Saya membuat Rex untuk mengubah pola regex menjadi diagram automata. Mesin Go berjalan di browser lewat WebAssembly. Pengguna bisa menelusuri jalur tiap karakter, membandingkan NFA dan DFA, serta mencoba contoh yang dihasilkan dari DFA minimal.",
    live: "https://conk999.github.io/Regex-Engine/",
    url: "https://github.com/Conk999/Regex-Engine",
  },
  {
    nama: "Tel-U Pseudocode",
    ringkasan: "Saya mengerjakan pemeriksaan sintaks dan penerjemahan berkas .alg ke Go langsung di VS Code.",
    kategori: "Ekstensi VS Code  /  TypeScript · Go",
    gambar: "assets/proyek/telu.webp",
    alt: "Contoh konversi program Kuadrat dari berkas .alg ke Go. Masukan 7 menghasilkan 49.",
    masalah: "Saat berlatih algoritma, mahasiswa perlu menulis ulang pseudocode Telkom University ke bahasa pemrograman untuk menguji hasilnya. Proses ini bisa mengubah logika program tanpa disadari.",
    solusi: "Dalam tim pengembang ekstensi VS Code ini, saya mengerjakan pemeriksaan sintaks dan konversi berkas .alg ke Go. Misalnya, untuk menerjemahkan repeat-until, saya membuat perulangan Go yang menjalankan isi blok sebelum memeriksa kondisi berhenti.",
    url: "https://github.com/wildanpanjii/pseudotelyu",
  },
  {
    nama: "Dynamic Notch",
    ringkasan: "Ganti lagu, pilih mikrofon, dan cek agenda dari satu panel di bagian atas layar Windows.",
    kategori: "Windows 11 mod  /  C++ · Windhawk",
    gambar: "assets/proyek/dynamic-notch.webp",
    demo: {
      layarLebar: "assets/proyek/dynamic-notch.mp4",
      ponsel: "assets/proyek/dynamic-notch-mobile.mp4",
      posterPonsel: "assets/proyek/dynamic-notch-mobile.webp",
      durasi: "0:41",
    },
    alt: "Tab kontrol media pada Dynamic Notch untuk Windows 11",
    masalah: "Mengganti lagu, memilih mikrofon, atau melihat agenda sering membuat pengguna beralih jendela. Dynamic Notch menyatukan fungsi itu dalam panel kecil di bagian atas layar Windows 11.",
    solusi: "Mod Windhawk ini memakai C++ dan antarmuka bawaan Windows untuk mengikuti perubahan media serta perangkat audio. Lima tab menjaga panel tetap ringkas, sementara gerak pegas disinkronkan dengan penyegaran layar.",
    url: "https://github.com/Conk999/DynamicNotch-Windhawk",
  },
  {
    nama: "Personal Finance Tracker",
    ringkasan: "Notifikasi bank dari Gmail dan catatan tunai dari Telegram masuk ke satu laporan di Google Sheets.",
    kategori: "Automation  /  JavaScript · Apps Script",
    gambar: "assets/proyek/finance.webp",
    alt: "Simulasi ringkasan transaksi dan notifikasi Telegram dengan data contoh",
    masalah: "Saat pengeluaran tersebar di beberapa rekening dan dompet digital, transaksi yang dicatat manual bisa terhitung dua kali ketika notifikasi bank tiba.",
    solusi: "Google Apps Script membaca notifikasi transaksi di Gmail, memeriksa duplikasi, dan menyimpan hasilnya ke Google Sheets. Bot Telegram menerima catatan tunai dan menampilkan saldo setiap dompet. Gambar di atas merupakan simulasi dengan data contoh.",
    url: "https://github.com/Conk999/Personal-Finance-Tracker",
  },
  {
    nama: "Menu & Bahan Baku",
    ringkasan: "Satu bahan bisa dipakai di banyak resep. Aplikasi ini memetakan hubungan menu dengan stok dapur.",
    kategori: "Dalam pengembangan  /  C++ · Struktur Data",
    gambar: "assets/proyek/menu.webp",
    alt: "Simulasi aplikasi terminal untuk mengelola menu dan stok restoran",
    masalah: "Satu resep membutuhkan banyak bahan. Sebaliknya, satu bahan bisa digunakan di beberapa menu. Bagaimana menentukan hidangan yang masih bisa dipesan ketika stok berubah?",
    solusi: "Dalam tugas besar Struktur Data ini, hubungan menu dan bahan dimodelkan dengan multi linked list. Binary search tree dipakai untuk mencari menu berdasarkan nama. Proyek masih dalam pengembangan dan tampilan di atas berupa simulasi.",
    url: "https://github.com/Conk999/Tubes-STD-Menu-Bahan-Baku-Restoran",
  },
  {
    nama: "Personal Portfolio",
    ringkasan: "Portofolio interaktif dengan latar studio pixel art, sapuan biru pada nama, dan galeri proyek yang bisa digeser.",
    kategori: "Web development  /  HTML · CSS · JavaScript",
    gambar: "assets/proyek/portfolio.webp?v=2",
    alt: "Beranda Fauzan Yusuf Habibie dengan foto jas Telkom University dan latar studio pixel art",
    masalah: "Pengunjung perlu mengenal saya, menemukan proyek yang relevan, dan menghubungi saya dari perangkat apa pun.",
    solusi: "Beranda memadukan foto, tipografi berlapis, dan latar studio pixel art yang bergerak. Pengunjung bisa menggeser galeri untuk membuka studi kasus. Gambar galeri dimuat saat mendekati layar, dan situs mengikuti pengaturan pengurangan gerakan perangkat.",
    url: "#home",
  },
];
