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
      catatan: "Di semester 3, saya mempelajari struktur data dengan C++ sambil mendalami pengembangan web fullstack dengan Go dan JavaScript."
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
    nama: "Dynamic Notch",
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
    kategori: "Automation  /  JavaScript · Apps Script",
    gambar: "assets/proyek/finance.webp",
    alt: "Simulasi ringkasan transaksi dan notifikasi Telegram dengan data contoh",
    masalah: "Saat pengeluaran tersebar di beberapa rekening dan dompet digital, transaksi yang dicatat manual bisa terhitung dua kali ketika notifikasi bank tiba.",
    solusi: "Google Apps Script membaca notifikasi transaksi di Gmail, memeriksa duplikasi, dan menyimpan hasilnya ke Google Sheets. Bot Telegram menerima catatan tunai dan menampilkan saldo setiap dompet. Gambar di atas merupakan simulasi dengan data contoh.",
    url: "https://github.com/Conk999/Personal-Finance-Tracker",
  },
  {
    nama: "Menu & Bahan Baku",
    kategori: "Dalam pengembangan  /  C++ · Struktur Data",
    gambar: "assets/proyek/menu.webp",
    alt: "Simulasi aplikasi terminal untuk mengelola menu dan stok restoran",
    masalah: "Satu resep membutuhkan banyak bahan. Sebaliknya, satu bahan bisa digunakan di beberapa menu. Bagaimana menentukan hidangan yang masih bisa dipesan ketika stok berubah?",
    solusi: "Dalam tugas besar Struktur Data ini, hubungan menu dan bahan dimodelkan dengan multi linked list. Binary search tree dipakai untuk mencari menu berdasarkan nama. Proyek masih dalam pengembangan dan tampilan di atas berupa simulasi.",
    url: "https://github.com/Conk999/Tubes-STD-Menu-Bahan-Baku-Restoran",
  },
  {
    nama: "Personal Portfolio",
    kategori: "Web development  /  HTML · CSS · JavaScript",
    gambar: "assets/proyek/portfolio.webp",
    alt: "Tampilan halaman utama portofolio Fauzan Yusuf Habibie",
    masalah: "Pengunjung perlu mengenal saya, menemukan proyek yang relevan, dan menghubungi saya dari perangkat apa pun.",
    solusi: "Situs ini memadukan tipografi berlapis dan kartu biodata kontras. Galeri menampilkan proyek secara bertahap, dengan studi kasus yang bisa dibuka tanpa meninggalkan halaman. Font dan gambar disimpan secara lokal.",
    url: "#home",
  },
];
