/* ================================
   01. Portfolio data
   Edit this section to update content.
================================ */
const DATA = {
  name: "Azma Maulida Azaliah",
  role: "Tech & Linux Enthusiast",
  intro:
    "Halo! Aku Azma. Aku suka Linux, teknologi, anime, dan game. " +
    "Saat ini aku sedang menjelajahi dunia teknologi, belajar hal baru, dan membuat berbagai proyek kecil. Well, hello there, fellow human!:D",
  about:
    "Aku belajar di bidang TKJ (Teknik Komputer dan Jaringan) " +
    "dan senang mengulik komputer.",
  techInterests: "Linux, sistem operasi, komputer, dan teknologi.",
  hobbies: [
    "Linux",
    "Technology",
    "Anime",
    "Gaming",
    "Computers"
  ],
  skills: [
    "Basic Linux",
    "Basic Networking",
    "Troubleshooting",
    "OS Installation",
  ],
  otherSkills: [
    "Self-Learning",
    "AI-Assisted Development"
  ],
  linux: { Favorit_Distro: "EndeavourOS", Favorit_Desktop: "KDE Plasma", Favorit_Terminal: "Konsole", Favorit_Shell: "Bash", "Sejak kapan": "2025" },
  email: "azmazaliah@gmail.com",
  social: [
    {
      platform: "GitHub",
      label: "Zb00p",
      url: "https://github.com/Zb00p",
      icon: "asset/github incon.png"
    },
    {
      platform: "Instagram",
      label: "zldzl10.zip",
      url: "https://www.instagram.com/zldzl10.zip/",
      icon: "asset/insta icon.png"
    },
    {
      platform: "LinkedIn",
      label: "azma azaliah",
      url: "https://www.linkedin.com/in/azma-azaliah-626856377/",
      icon: "asset/linkedin icon.png"
    }
  ],
  certs: [
    {
      title: "Certificate Course — Codely CSS",
      img: "asset/certificate/Certificate course coddy css.pdf",
      preview: "asset/certificate/previews/codely-css.jpg"
    },
    {
      title: "Certificate Course — Codely HTML",
      img: "asset/certificate/Certificate course coddy html.pdf",
      preview: "asset/certificate/previews/codely-html.jpg"
    },
    {
      title: "Digital Literacy — SMK X",
      img: "asset/certificate/Digital Literasi Certificate (SMK X).jpg",
      preview: "asset/certificate/Digital Literasi Certificate (SMK X).jpg"
    },
    {
      title: "JOTA JOTI — SMK XI",
      img: "asset/certificate/JOTA JOTI Certificate (SMK XI).pdf",
      preview: "asset/certificate/previews/jota-joti.jpg"
    },
    {
      title: "LearningX Course — SMK X",
      img: "asset/certificate/LearningX course certificate (SMK X).pdf",
      preview: "asset/certificate/previews/learningx.jpg"
    },
    {
      title: "Mikrotik Networking — SMK XI",
      img: "asset/certificate/Sertifikate menghubungkan mikrotik (SMK XI).png",
      preview: "asset/certificate/Sertifikate menghubungkan mikrotik (SMK XI).png"
    },
    {
      title: "Dicoding Financial Course",
      img: "asset/certificate/sertifikat course dicoding financial.pdf",
      preview: "asset/certificate/previews/dicoding-financial.jpg"
    }
  ],
  school: {
    bio: { Sekolah: "SMK Padjadjaran Jatinangor", Jurusan: "Teknik Komputer dan Jaringan (TKJ)", Kelas: "XII A", Tahun: "2026" },
    assignments: [
      {
        title: "Bahasa Indonesia X & XI",
        items: [
          { text: "B. Indo | X.jpeg", img: "asset/assigment/B. Indo | X.jpeg" },
          { text: "B. Indo | X 1.jpeg", img: "asset/assigment/B. Indo | X 1.jpeg" },
          { text: "B. Indo | X 2.jpeg", img: "asset/assigment/B. Indo | X 2.jpeg" },
          { text: "B. Indo | X 3.jpeg", img: "asset/assigment/B. Indo | X 3.jpeg" },
          { text: "B. Indo | XI.jpeg", img: "asset/assigment/B. Indo | XI.jpeg" },
          { text: "B. Indo | XI 1.jpeg", img: "asset/assigment/B. Indo | XI 1.jpeg" }
        ]
      },
      {
        title: "Bahasa Inggris X & XI",
        items: [
          { text: "B. Inggris | X.jpeg", img: "asset/assigment/B. Inggris | X.jpeg" },
          { text: "B. Inggris | X 1.jpeg", img: "asset/assigment/B. Inggris | X 1.jpeg" },
          { text: "B. Inggris | X 2.jpeg", img: "asset/assigment/B. Inggris | X 2.jpeg" },
          { text: "B. Inggris | X 3.jpeg", img: "asset/assigment/B. Inggris | X 3.jpeg" },
          { text: "B. Inggris | X 4.jpeg", img: "asset/assigment/B. Inggris | X 4.jpeg" },
          { text: "B. Inggris | X 5.jpeg", img: "asset/assigment/B. Inggris | X 5.jpeg" },
          { text: "B. Inggris | X 6.jpeg", img: "asset/assigment/B. Inggris | X 6.jpeg" },
          { text: "B. Inggris | X 7.jpeg", img: "asset/assigment/B. Inggris | X 7.jpeg" },
          { text: "B. Inggris | X 8.jpeg", img: "asset/assigment/B. Inggris | X 8.jpeg" },
          { text: "B. Inggris | XI.jpeg", img: "asset/assigment/B. Inggris | XI.jpeg" },
          { text: "B. Inggris | XI 1.jpeg", img: "asset/assigment/B. Inggris | XI 1.jpeg" },
          { text: "B. Inggris | XI 2.jpeg", img: "asset/assigment/B. Inggris | XI 2.jpeg" },
          { text: "B. Inggris | XI 3.jpeg", img: "asset/assigment/B. Inggris | XI 3.jpeg" },
          { text: "B. Inggris | XI 4.jpeg", img: "asset/assigment/B. Inggris | XI 4.jpeg" },
          { text: "B. Inggris | XI 5.jpeg", img: "asset/assigment/B. Inggris | XI 5.jpeg" },
          { text: "B. Inggris | XI 6.jpeg", img: "asset/assigment/B. Inggris | XI 6.jpeg" },
          { text: "B. Inggris | XI 7.jpeg", img: "asset/assigment/B. Inggris | XI 7.jpeg" },
          { text: "B. Inggris | XI 8.jpeg", img: "asset/assigment/B. Inggris | XI 8.jpeg" },
          { text: "B. Inggris | XI 9.jpeg", img: "asset/assigment/B. Inggris | XI 9.jpeg" },
          { text: "B. Inggris | XI 10.jpeg", img: "asset/assigment/B. Inggris | XI 10.jpeg" }
        ]
      },
      {
        title: "BTHQ X & XI",
        items: [
          { text: "BTHQ | X.jpeg", img: "asset/assigment/BTHQ | X.jpeg" },
          { text: "BTHQ | X .jpeg", img: "asset/assigment/BTHQ | X .jpeg" },
          { text: "BTHQ | X 1.jpeg", img: "asset/assigment/BTHQ | X 1.jpeg" },
          { text: "BTHQ | X 2.jpeg", img: "asset/assigment/BTHQ | X 2.jpeg" },
          { text: "BTHQ | X 3.jpeg", img: "asset/assigment/BTHQ | X 3.jpeg" },
          { text: "BTHQ | X 4.jpeg", img: "asset/assigment/BTHQ | X 4.jpeg" },
          { text: "BTHQ | X 5.jpeg", img: "asset/assigment/BTHQ | X 5.jpeg" },
          { text: "BTHQ | X 6.jpeg", img: "asset/assigment/BTHQ | X 6.jpeg" },
          { text: "BTHQ | X 7.jpeg", img: "asset/assigment/BTHQ | X 7.jpeg" },
          { text: "BTHQ | X 8.jpeg", img: "asset/assigment/BTHQ | X 8.jpeg" },
          { text: "BTHQ | XI.jpeg", img: "asset/assigment/BTHQ | XI.jpeg" },
          { text: "BTHQ | XI 1.jpeg", img: "asset/assigment/BTHQ | XI 1.jpeg" },
          { text: "BTHQ | XI 2.jpeg", img: "asset/assigment/BTHQ | XI 2.jpeg" },
          { text: "BTHQ | XI 3.jpeg", img: "asset/assigment/BTHQ | XI 3.jpeg" },
          { text: "BTHQ | XI 4.jpeg", img: "asset/assigment/BTHQ | XI 4.jpeg" },
          { text: "BTHQ | XI 5.jpeg", img: "asset/assigment/BTHQ | XI 5.jpeg" },
          { text: "BTHQ | XI 6.jpeg", img: "asset/assigment/BTHQ | XI 6.jpeg" },
          { text: "BTHQ | XI 7.jpeg", img: "asset/assigment/BTHQ | XI 7.jpeg" }
        ]
      },
      {
        title: "Informatika X & XI",
        items: [
          { text: "Informatika | X.jpeg", img: "asset/assigment/Informatika | X.jpeg" },
          { text: "Informatika | X 1.jpeg", img: "asset/assigment/Informatika | X 1.jpeg" },
          { text: "Informatika | X 2.jpeg", img: "asset/assigment/Informatika | X 2.jpeg" },
          { text: "Informatika | X 3.jpeg", img: "asset/assigment/Informatika | X 3.jpeg" },
          { text: "Informatika | X 4.jpeg", img: "asset/assigment/Informatika | X 4.jpeg" },
          { text: "Informatika | XI.jpeg", img: "asset/assigment/Informatika | XI.jpeg" },
          { text: "Informatika | XI(.jpeg", img: "asset/assigment/Informatika | XI(.jpeg" }
        ]
      },
      {
        title: "IPAS X",
        items: [
          { text: "IPAS | X.jpeg", img: "asset/assigment/IPAS | X.jpeg" }
        ]
      },
      {
        title: "Kewirausahaan X",
        items: [
          { text: "Kewirausahaan | X.jpeg", img: "asset/assigment/Kewirausahaan | X.jpeg" },
          { text: "Kewirausahaan | X 1.jpeg", img: "asset/assigment/Kewirausahaan | X 1.jpeg" },
          { text: "Kewirausahaan | X 2.jpeg", img: "asset/assigment/Kewirausahaan | X 2.jpeg" },
          { text: "Kewirausahaan | X 3.jpeg", img: "asset/assigment/Kewirausahaan | X 3.jpeg" },
          { text: "Kewirausahaan | X 4.jpeg", img: "asset/assigment/Kewirausahaan | X 4.jpeg" }
        ]
      },
      {
        title: "P5 X",
        items: [
          { text: "P5 | X.jpeg", img: "asset/assigment/P5 | X.jpeg" }
        ]
      },
      {
        title: "PAI X & XI",
        items: [
          { text: "PAI | X.jpeg", img: "asset/assigment/PAI | X.jpeg" },
          { text: "PAI | X 1.jpeg", img: "asset/assigment/PAI | X 1.jpeg" },
          { text: "PAI | X 2.jpeg", img: "asset/assigment/PAI | X 2.jpeg" },
          { text: "PAI | X 3.jpeg", img: "asset/assigment/PAI | X 3.jpeg" },
          { text: "PAI | X 4.jpeg", img: "asset/assigment/PAI | X 4.jpeg" },
          { text: "PAI | X 5.jpeg", img: "asset/assigment/PAI | X 5.jpeg" },
          { text: "PAI | X 6.jpeg", img: "asset/assigment/PAI | X 6.jpeg" },
          { text: "PAI | X 7.jpeg", img: "asset/assigment/PAI | X 7.jpeg" },
          { text: "PAI | X 8.jpeg", img: "asset/assigment/PAI | X 8.jpeg" },
          { text: "PAI | XI.jpeg", img: "asset/assigment/PAI | XI.jpeg" },
          { text: "PAI | XI 1.jpeg", img: "asset/assigment/PAI | XI 1.jpeg" },
          { text: "PAI | XI 2.jpeg", img: "asset/assigment/PAI | XI 2.jpeg" },
          { text: "PAI | XI 3.jpeg", img: "asset/assigment/PAI | XI 3.jpeg" },
          { text: "PAI | XI 4.jpeg", img: "asset/assigment/PAI | XI 4.jpeg" }
        ]
      },
      {
        title: "PJOK X",
        items: [
          { text: "PJOK | X.jpeg", img: "asset/assigment/PJOK | X.jpeg" },
          { text: "PJOK | X. 1.jpeg", img: "asset/assigment/PJOK | X. 1.jpeg" },
          { text: "PJOK | X.2.jpeg", img: "asset/assigment/PJOK | X.2.jpeg" },
          { text: "PJOK | X. 3.jpeg", img: "asset/assigment/PJOK | X. 3.jpeg" }
        ]
      },
      {
        title: "PPKN X & XI",
        items: [
          { text: "PPKN | X.jpeg", img: "asset/assigment/PPKN | X.jpeg" },
          { text: "PPKN | X 1.jpeg", img: "asset/assigment/PPKN | X 1.jpeg" },
          { text: "PPKN | X 2.jpeg", img: "asset/assigment/PPKN | X 2.jpeg" },
          { text: "PPKN | X 3.jpeg", img: "asset/assigment/PPKN | X 3.jpeg" },
          { text: "PPKN | X 4.jpeg", img: "asset/assigment/PPKN | X 4.jpeg" },
          { text: "PPKN | X 5.jpeg", img: "asset/assigment/PPKN | X 5.jpeg" },
          { text: "PPKN | X 6.jpeg", img: "asset/assigment/PPKN | X 6.jpeg" },
          { text: "PPKN | XI.jpeg", img: "asset/assigment/PPKN | XI.jpeg" },
          { text: "PPKN | XI 1.jpeg", img: "asset/assigment/PPKN | XI 1.jpeg" },
          { text: "PPKN | XI 2.jpeg", img: "asset/assigment/PPKN | XI 2.jpeg" }
        ]
      },
      {
        title: "Sejarah XI",
        items: [
          { text: "Sejarah membuat peta penjelajahan bangsa eropa | XI.jpeg", img: "asset/assigment/Sejarah membuat peta penjelajahan bangsa eropa | XI.jpeg" },
          { text: "Sejarah | XI.jpeg", img: "asset/assigment/Sejarah | XI.jpeg" },
          { text: "Sejarah | XI 1.jpeg", img: "asset/assigment/Sejarah | XI 1.jpeg" },
          { text: "Sejarah | XI 2.jpeg", img: "asset/assigment/Sejarah | XI 2.jpeg" }
        ]
      },
      {
        title: "Seni Budaya X",
        items: [
          { text: "Seni budaya | X.jpeg", img: "asset/assigment/Seni budaya | X.jpeg" },
          { text: "Seni budaya | X 1.jpeg", img: "asset/assigment/Seni budaya | X 1.jpeg" },
          { text: "Seni budaya | X 2.jpeg", img: "asset/assigment/Seni budaya | X 2.jpeg" },
          { text: "Seni budaya | X 3.jpeg", img: "asset/assigment/Seni budaya | X 3.jpeg" },
          { text: "Seni budaya | X 4.jpeg", img: "asset/assigment/Seni budaya | X 4.jpeg" }
        ]
      },
      {
        title: "TKJT X & XI",
        items: [
          { text: "TKJT | X.jpeg", img: "asset/assigment/TKJT | X.jpeg" },
          { text: "TKJT | X 1.jpeg", img: "asset/assigment/TKJT | X 1.jpeg" },
          { text: "TKJT | X 2.jpeg", img: "asset/assigment/TKJT | X 2.jpeg" },
          { text: "TKJT | X 3.jpeg", img: "asset/assigment/TKJT | X 3.jpeg" },
          { text: "TKJT | X 4.jpeg", img: "asset/assigment/TKJT | X 4.jpeg" },
          { text: "TKJT | X 5.jpeg", img: "asset/assigment/TKJT | X 5.jpeg" },
          { text: "TKJT | XI.jpeg", img: "asset/assigment/TKJT | XI.jpeg" },
          { text: "TKJT | XI 1.jpeg", img: "asset/assigment/TKJT | XI 1.jpeg" },
          { text: "TKJT | XI 2.jpeg", img: "asset/assigment/TKJT | XI 2.jpeg" },
          { text: "TKJT | XI 3.jpeg", img: "asset/assigment/TKJT | XI 3.jpeg" },
          { text: "TKJT | XI 4.jpeg", img: "asset/assigment/TKJT | XI 4.jpeg" },
          { text: "TKJT | XI 5.jpeg", img: "asset/assigment/TKJT | XI 5.jpeg" },
          { text: "TKJT | XI 6.jpeg", img: "asset/assigment/TKJT | XI 6.jpeg" },
          { text: "TKJT | XI 7.jpeg", img: "asset/assigment/TKJT | XI 7.jpeg" },
          { text: "TKJT | XI 8.jpeg", img: "asset/assigment/TKJT | XI 8.jpeg" },
          { text: "TKJT | XI 9.jpeg", img: "asset/assigment/TKJT | XI 9.jpeg" },
          { text: "TKJT | XI 10.jpeg", img: "asset/assigment/TKJT | XI 10.jpeg" },
          { text: "TKJT | XI 11.jpeg", img: "asset/assigment/TKJT | XI 11.jpeg" },
          { text: "TKJT | XI 12.jpeg", img: "asset/assigment/TKJT | XI 12.jpeg" }
        ]
      }
    ],
    activities: [
      {
        title: "Kegiatan OSIS",
        items: [
          {
            title: "Pelantikan OSIS Baru (XI)",
            cover: "asset/photo/OSIS | Pelantikan OSIS baru (XI).jpg",
            media: [
              "asset/photo/OSIS | Pelantikan OSIS baru (XI).jpg",
              "asset/photo/OSIS | Pelantikan OSIS baru (XI)1.jpg"
            ]
          },
          {
            title: "Kandidat Pemilihan Ketos & Waketos (XI)",
            cover: "asset/photo/OSIS | menjadi kandidat pemilihan ketos waketos (XI).jpg",
            media: [
              "asset/photo/OSIS | menjadi kandidat pemilihan ketos waketos (XI).jpg",
              "asset/photo/OSIS | menjadi kandidat pemilihan ketos waketos (XI)1.jpg",
              "asset/photo/OSIS | menjadi kandidat pemilihan ketos waketos (XI)3.jpg",
              "asset/photo/OSIS | menjadi kandidat pemilihan ketos waketos2 (XI).jpg"
            ]
          },
          {
            title: "Panitia & Demo Ekstrakulikuler MPLS (XI)",
            cover: "asset/photo/OSIS | panitia MPLS (XI).jpg",
            media: [
              "asset/photo/OSIS | demo esktrakulikuler saat MPLS kelas X (XI).jpg",
              "asset/photo/OSIS | panitia MPLS (XI).jpg",
              "asset/photo/OSIS | panitia MPLS (XI)1.jpg",
              "asset/photo/OSIS | panitia MPLS kelas X baru (XI).jpg"
            ]
          },
          {
            title: "Anggota OSIS & Panitia Pemilihan (XI)",
            cover: "asset/photo/OSIS | resmi menjadi anggota OSIS (XI).jpg",
            media: [
              "asset/photo/OSIS | resmi menjadi anggota OSIS (XI).jpg",
              "asset/photo/panitia pemilihan ketua osis baru (XI).jpg"
            ]
          }
        ]
      },
      {
        title: "PKL di Honda",
        items: [
          {
            title: "Administrasi Bengkel & Work Order (XII)",
            cover: "asset/photo/PKL di Honda (XII).jpg",
            media: [
              "asset/photo/PKL di Honda (XII).jpg",
              "asset/photo/PKL di Honda | admin bengkel (XII).jpeg",
              "asset/photo/PKL di Honda | bagian admin bengkel (XII).jpg",
              "asset/photo/PKL di Honda | input data Work Order milik PT.Wings (XII).jpg",
              "asset/photo/PKL di Honda | menulis input Work order secara manual saat printer rusak (XII).jpg",
              "asset/photo/PKL di Honda| input data total harga service milik PT.Wings (XII).png"
            ]
          },
          {
            title: "Faktur Pajak & Penggunaan Website DDMS / Odoo (XII)",
            cover: "asset/photo/PKL di Honda | menangani kelola faktur pajak dan invoice service milik PT.Wings (XII).jpg",
            media: [
              "asset/photo/PKL di Honda | menangani kelola faktur pajak dan invoice service milik PT.Wings (XII).jpg",
              "asset/photo/PKL di Honda | merapihkan SPK milik PT.Wings (XII).jpg",
              "asset/photo/PKL di Honda | penggunaan website DDMS H2 & H3 untuk proses administrasi service (XII).jpg",
              "asset/photo/PKL di Honda | penggunaan website Odoo untuk proses administrasi service (XII).jpg"
            ]
          },
          {
            title: "Hari Spesial, Closing & Last Day (XI & XII)",
            cover: "asset/photo/PKL di Honda | Hari Batik (XII).jpg",
            media: [
              "asset/photo/PKL di Honda | Hari Batik (XII).jpg",
              "asset/photo/PKL di Honda | closing akhir bulan (XII).jpg",
              "asset/photo/PKL di Honda | last day (XII).jpg",
              "asset/photo/PKL di Honda| lomba 17 agustus (XI).jpg"
            ]
          },
          {
            title: "Sidang PKL (XI)",
            cover: "asset/photo/panitia sidang PKL kelas 12 (XI).jpg",
            media: [
              "asset/photo/panitia sidang PKL kelas 12 (XI).jpg"
            ]
          }
        ]
      },
      {
        title: "Pencak Silat, Perpisahan & Promosi Sekolah",
        items: [
          {
            title: "Persiapan Tampil Perpisahan / Kelulusan (XI)",
            cover: "asset/photo/persiapan tampil untuk acara perpisahan (XI).jpg",
            media: [
              "asset/photo/persiapan tampil untuk acara perpisahan (XI).jpg",
              "asset/photo/persiapan tampil pencak silat untuk acara perpisahan (XI)1.jpg",
              "asset/photo/persiapan tampil pencak silat untuk acara perpisahan (XI) .jpg",
              "asset/photo/persiapan tampil pencak silat untuk acara kelulusan (XI).jpg"
            ]
          },
          {
            title: "Gladi Bersih & Latihan Pencak Silat (XI)",
            cover: "asset/photo/gladi bersih pencaksilat untuk acara perpisahan (XI).jpg",
            media: [
              "asset/photo/gladi bersih pencaksilat untuk acara perpisahan (XI).jpg",
              "asset/photo/gladi bersih pencaksilat untuk acara perpisahan (XI)1.jpg",
              "asset/photo/latihan pencak silat untuk tampil promosi sekolah (XI).jpg",
              "asset/photo/latihan pencak silat untuk tampil promosi sekolah (XI)1.jpg"
            ]
          },
          {
            title: "Persiapan & Keberangkatan Promosi Sekolah (XI)",
            cover: "asset/photo/persiapan berangkat untuk tampil pencak silat promosi sekolah (XI).jpg",
            media: [
              "asset/photo/persiapan berangkat untuk tampil pencak silat promosi sekolah (XI).jpg",
              "asset/photo/persiapan berangkat untuk tampil pencak silat promosi sekolah (XI)2.jpg",
              "asset/photo/persiapan berangkat untuk tampil pencak silat promosi sekolah(XI)1.jpg"
            ]
          },
          {
            title: "Tampil & Selesai Promosi Sekolah (XI)",
            cover: "asset/photo/tampil pencak silat untuk promosi sekolah (XI).jpg",
            media: [
              "asset/photo/tampil pencak silat untuk promosi sekolah (XI).jpg",
              "asset/photo/selesai tampil pencak silat untuk promosi sekolah (XI).jpg",
              "asset/photo/promosi sekolah+tampil pencak silat.jpg",
              "asset/photo/mengikuti pencak silat sanca putih PDJ (XI).jpg"
            ]
          }
        ]
      },
      {
        title: "Jaringan & Komputer (TKJ)",
        items: [
          {
            title: "Kabel Cross & Straight (X)",
            cover: "asset/photo/Hasil pembuatan kabel kabel cross dan straight (X).jpeg",
            media: [
              "asset/photo/Hasil pembuatan kabel kabel cross dan straight (X).jpeg"
            ]
          },
          {
            title: "Konfigurasi & Pemasangan WiFi (XI)",
            cover: "asset/photo/konfigurasi wifi (XI).jpg",
            media: [
              "asset/photo/konfigurasi wifi (XI).jpg",
              "asset/photo/konfigurasi wifi (XI)1.jpg",
              "asset/photo/konfigurasi wifi (XI)2.jpg",
              "asset/photo/pemasangan kabel wifi (XI).jpg",
              "asset/photo/pemasangan kabel wifi (XI)1.jpg",
              "asset/photo/pemasangan kabel wifi (XI)2.jpg"
            ]
          },
          {
            title: "Simulasi Rakit PC (X)",
            cover: "asset/photo/simulasi rakit PC (X).jpg",
            media: [
              "asset/photo/simulasi rakit PC (X).jpg"
            ]
          }
        ]
      },
      {
        title: "Kegiatan & Ekstrakurikuler Sekolah",
        items: [
          {
            title: "MPLS & Ujian PSAS (X)",
            cover: "asset/photo/MPLS (X).jpg",
            media: [
              "asset/photo/MPLS (X).jpg",
              "asset/photo/Ujian PSAS (X).jpg"
            ]
          },
          {
            title: "JOTA JOTI (XI)",
            cover: "asset/photo/kegiatan JOTA JOTI (XI).jpg",
            media: [
              "asset/photo/Kegiatan JOTA JOTI, menghubungi peserta lain lewat app (XI).jpeg",
              "asset/photo/kegiatan JOTA JOTI (XI).jpg"
            ]
          },
          {
            title: "Bazaar & Agustusan (X & XI)",
            cover: "asset/photo/kegiatan bazaar (X).jpg",
            media: [
              "asset/photo/bazaar + agustusan(XI).jpg",
              "asset/photo/kegiatan bazaar (X).jpg",
              "asset/photo/kegiatan bazaar (X)1.jpg",
              "asset/photo/kegiatan bazaar+agustusan (XI).jpg"
            ]
          },
          {
            title: "Fotografi & Macro (XI)",
            cover: "asset/photo/kegiatan ekstrakulikuler fotografi (XI).jpg",
            media: [
              "asset/photo/kegiatan ekstrakulikuler fotografi (XI).jpg",
              "asset/photo/mengikuti ekstrakulikuler fotografi dan mengenal dasar dasar fotografi (XI).png",
              "asset/photo/berburu foto macro (XI).jpg"
            ]
          },
          {
            title: "Kepramukaan, Ekologi & Studi Tour (X & XI)",
            cover: "asset/photo/kegiatan kepramukaan (X, XI).jpg",
            media: [
              "asset/photo/kegiatan kepramukaan (X, XI).jpg",
              "asset/photo/ekologi (X).jpg",
              "asset/photo/studytour ke Janspark (X).jpg",
              "asset/photo/jumat bersih (X,XI, XII).jpg"
            ]
          },
          {
            title: "Pesantren Kilat & Ramadhan Berbagi (X & XI)",
            cover: "asset/photo/pesantren kilat (X).jpg",
            media: [
              "asset/photo/kegiatan pesantren kilat (X).jpg",
              "asset/photo/penutupan pesantren kilat (X).jpg",
              "asset/photo/pesantren kilat (X).jpg",
              "asset/photo/pesantren kilat (X)1.jpg",
              "asset/photo/kegiatan ramadhan berbagi (X & XI).jpg"
            ]
          },
          {
            title: "Sosialisasi, Hari Guru & Kegiatan Lainnya (X)",
            cover: "asset/photo/sosialisasi bersama mahasiswa (X).jpg",
            media: [
              "asset/photo/sosialisasi bersama mahasiswa (X).jpg",
              "asset/photo/tampil untuk hari guru (X).jpg",
              "asset/photo/kegiatan (X).jpg"
            ]
          }
        ]
      },
      {
        title: "Tugas & Praktik Pembelajaran",
        items: [
          {
            title: "Proposal Penelitian & Dokumentasi Kelas (XI)",
            cover: "asset/photo/kondisi kelas untuk dokumentasi pembuatan proposal penelitian (XI).jpg",
            media: [
              "asset/photo/kondisi kelas untuk dokumentasi pembuatan proposal penelitian (XI).jpg",
              "asset/photo/proses pembuatan proposal penelitian tentang \"pengaruh suhu kelas terhadap konsentrasi belajar\" (XI).jpg"
            ]
          },
          {
            title: "Tugas Kewirausahaan / PKK Pembuatan Brownies (XI)",
            cover: "asset/photo/tugas PKK pembuatan brownies untuk langsung dijual (XI).jpg",
            media: [
              "asset/photo/tugas PKK pembuatan brownies untuk langsung dijual (XI).jpg",
              "asset/photo/tugas PKK pembuatan brownies untuk langsung dijual (XI)1.jpg",
              "asset/photo/tugas PKK, pembuatan brownies untuk sampel produk (XI)1.jpg",
              "asset/photo/tugas PKK, pembuatan brownies untuk sample produk (XI).jpg"
            ]
          },
          {
            title: "Praktik Nikah, Zakat & Undangan B. Inggris (XI)",
            cover: "asset/photo/praktek nikah (XI).jpg",
            media: [
              "asset/photo/praktek nikah (XI).jpg",
              "asset/photo/praktek zakat (XI).jpg",
              "asset/photo/praktek zakat (XI)1.jpg",
              "asset/photo/Tuugas Membuat Undangan mapel B. Inggris (XI).jpeg"
            ]
          },
          {
            title: "Kegiatan Belajar Objek 3D & Simulasi (XI)",
            cover: "asset/photo/kegiatan belajar objek 3D (XI).jpg",
            media: [
              "asset/photo/kegiatan belajar objek 3D (XI).jpg",
              "asset/photo/kegiatan belajar objek 3D (XI)1.jpg",
              "asset/photo/simulasi demo tentang pelecehan (XI).mp4"
            ]
          }
        ]
      }
    ],
    certificates: [
      {
        text: "Digital Literacy — SMK X",
        img: "asset/certificate/Digital Literasi Certificate (SMK X).jpg",
        preview: "asset/certificate/Digital Literasi Certificate (SMK X).jpg"
      },
      {
        text: "JOTA JOTI — SMK XI",
        img: "asset/certificate/JOTA JOTI Certificate (SMK XI).pdf",
        preview: "asset/certificate/previews/jota-joti.jpg"
      },
      {
        text: "LearningX Course — SMK X",
        img: "asset/certificate/LearningX course certificate (SMK X).pdf",
        preview: "asset/certificate/previews/learningx.jpg"
      },
      {
        text: "Mikrotik Networking — SMK XI",
        img: "asset/certificate/Sertifikate menghubungkan mikrotik (SMK XI).png",
        preview: "asset/certificate/Sertifikate menghubungkan mikrotik (SMK XI).png"
      }
    ]
  },
  tracks: [
    {
      title: "Cry Baby lo-fi",
      artist: "Kijugo",
      src: "asset/Cry Baby lo-fi.wav"
    }
  ],
  updates: "Everything works. We don't know how, but it does.",
  tuxLines: [
    "ah, someone here! Welcome! ^_^",
    "Whats up, Human? I'm Tux!",
    "Have a byte-size day!",
    "Sudo make me a sandwich (⁠≧⁠▽⁠≦⁠)",
    "Need a little help, Human? (⁠ ⁠╹⁠▽⁠╹⁠ ⁠)",
    "I came here for fish. where's the fish? ಠ⁠_⁠ಠ",
    "everything is fine, I think 乁⁠(⁠ ⁠•⁠_⁠•⁠ ⁠)⁠ㄏ",
    "why are you always clicking me? I'm not a button! ಠಿ⁠_⁠ಠ",
    "one more click and i'm feeling a complaint ಠ⁠︵⁠ಠ",
    "AGAIN? REALLY?!",
    "I'm too cute to be treated like this (⁠─⁠.⁠─⁠|⁠|⁠）",
    "fine. have it your way. hmph (⁠╯⁠ರ⁠ ⁠~⁠ ⁠ರ⁠)⁠╯⁠︵⁠ ⁠┻⁠━⁠┻",
    "zzZ... compiling dreams.."
  ]
};

/* ================================
   02. Shared helpers
================================ */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [
  ...root.querySelectorAll(selector)
];

let tuxSequenceIndex = 1;

function nextTuxLine() {
  const clickableLines = DATA.tuxLines.slice(1, -1);
  const line = clickableLines[tuxSequenceIndex - 1];
  tuxSequenceIndex = tuxSequenceIndex >= clickableLines.length
    ? 1
    : tuxSequenceIndex + 1;
  return line;
}

const el = (tag, className, text) => {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text != null) {
    element.textContent = text;
  }

  return element;
};

const note = (message) => el("p", "empty", message);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const safe = (callback) => {
  try {
    return callback();
  } catch (error) {
    return null;
  }
};

/* ================================
   03. Pixel art helpers
================================ */
function paint(canvas, rows, palette) {
  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = false;

  rows.forEach((row, y) => {
    [...row].forEach((character, x) => {
      if (palette[character]) {
        context.fillStyle = palette[character];
        context.fillRect(x, y, 1, 1);
      }
    });
  });
}

const FOLDER = [
  "DDDDDD..........",
  "DLLLLLD.........",
  "DDDDDDDDDDDDDDDD",
  ...Array(9).fill("DLLLLLLLLLLLLLLD"),
  "DDDDDDDDDDDDDDDD"
];

/* ================================
   04. Tux sprite sheet
================================ */
const TUX_BODY = [
  "......KKKK......",
  "....KKKKKKKK....",
  "...KKWWKKWWKK...",
  "...KKKWKKWKKK...",
  "...KKYYYYYYKK...",
  "....KKYYYYKK....",
  "...KKKKKKKKKK...",
  "..KKKWWWWWWKKK..",
  ".KKKWWWWWWWWKKK.",
  ".KKKWWWWWWWWKKK.",
  "KKKKWWWWWWWWKKKK",
  ".KKKWWWWWWWWKKK.",
  "..KKKWWWWWWKKK..",
  "...KKKKKKKKKK..."
];

const BLINK = "...KKKKKKKKKK...";

const FEET = {
  stand: ["..YYYY....YYYY..", ".YYYYY....YYYYY."],
  a: ["..YYYY..........", ".YYYYY.........."],
  b: ["..........YYYY..", "..........YYYYY."],
  sleep: ["....YYYYYYYY....", ".....YYYYYYYY..."]
};

function tuxFrame(body, feet) {
  return [...body, ...feet];
}

function withEyes(rowTwo, rowThree) {
  const body = [...TUX_BODY];
  body[2] = rowTwo;
  body[3] = rowThree;
  return body;
}

const FRAMES = [
  tuxFrame(TUX_BODY, FEET.stand),
  tuxFrame(TUX_BODY, FEET.a),
  tuxFrame(TUX_BODY, FEET.b),
  tuxFrame(withEyes(BLINK, BLINK), FEET.stand),
  tuxFrame(withEyes(BLINK, BLINK), FEET.sleep),
  tuxFrame(
    withEyes("...KKWWWWWWKK...", TUX_BODY[3]),
    FEET.stand
  ),
  tuxFrame(TUX_BODY, FEET.sleep)
];

const TUX_PALETTE = {
  K: "#2b2e3d",
  W: "#f5f5f5",
  Y: "#f2b134"
};

const sheet = document.createElement("canvas");
sheet.width = 16 * FRAMES.length;
sheet.height = 16;

FRAMES.forEach((frame, index) => {
  const context = sheet.getContext("2d");

  frame.forEach((row, y) => {
    [...row].forEach((character, x) => {
      if (TUX_PALETTE[character]) {
        context.fillStyle = TUX_PALETTE[character];
        context.fillRect(index * 16 + x, y, 1, 1);
      }
    });
  });
});

const sheetURL = sheet.toDataURL();
const sprite = $("#sprite");
sprite.style.backgroundImage = `url(${sheetURL})`;

const setFrame = (index) => {
  sprite.style.backgroundPosition = `calc(${-index} * 16px * var(--s)) 0`;
};

["tuxhome", "tuxlinux"].forEach((id) => {
  const canvas = $("#" + id);
  const context = canvas.getContext("2d");

  context.drawImage(sheet, 0, 0, 16, 16, 0, 0, 16, 16);

  if (id === "tuxlinux") {
    context.clearRect(0, 0, 16, 16);
    context.drawImage(sheet, 80, 0, 16, 16, 0, 0, 16, 16);
  }
});

/* ================================
   05. Tux companion behavior
================================ */
const tux = $("#tux");
const bubble = $("#bubble");

const T = {
  x: 40,
  dir: 1,
  mode: "walk",
  tick: 0,
  idle: 0,
  say: null
};

function speak(message, milliseconds = 2400) {
  bubble.textContent = message;
  bubble.classList.add("show");
  clearTimeout(T.say);

  T.say = setTimeout(() => {
    bubble.classList.remove("show");
  }, milliseconds);
}

const getScale = () => {
  return (
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--s")
    ) || 3
  );
};

function place() {
  const width = innerWidth - 16 * getScale();
  T.x = Math.max(0, Math.min(T.x, width));
  tux.style.transform = `translateX(${T.x}px)`;
  sprite.style.transform = `scaleX(${T.dir})`;
}

function loop() {
  T.tick++;

  if (T.mode === "walk") {
    T.x += T.dir * 5;

    if (T.x <= 0) {
      T.dir = 1;
    }

    if (T.x >= innerWidth - 16 * getScale()) {
      T.dir = -1;
    }

    setFrame(T.tick % 2 ? 1 : 2);

    if (Math.random() < 0.015) {
      T.mode = "idle";
      T.idle = 0;
    }
  } else if (T.mode === "idle") {
    T.idle++;
    setFrame(T.idle % 22 > 19 ? 3 : 0);

    if (T.idle > 40 && Math.random() < 0.04) {
      T.mode = Math.random() < 0.35 ? "sleep" : "walk";

      if (T.mode === "sleep") {
        speak(DATA.tuxLines[DATA.tuxLines.length - 1]);
      }
    }
  } else if (T.mode === "sleep") {
    setFrame(4);

    if (Math.random() < 0.006) {
      T.mode = "walk";
    }
  } else if (T.mode === "pose") {
    setFrame(5);
  } else if (T.mode === "sit") {
    setFrame(6);
  }

  place();
}

if (reduce) {
  setFrame(0);
  place();
} else {
  setInterval(loop, 150);
}

sprite.addEventListener("click", () => {
  if (T.mode === "sleep") {
    T.mode = "idle";
  }

  speak(nextTuxLine());
});

sprite.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    sprite.click();
  }
});

const CTX = {
  home: ["walk", null],
  about: ["sit", "classified? Nah, just a little introduction"],
  school: ["idle", "I suddenly forgot everything I learned ╮(＾▽＾)╭"],
  linux: ["pose", "ahh, my favorite topic! (つ≧▽≦)つ"]
};

/* ================================
   06. Views and navigation
================================ */
let activeTuxView = null;

function go(view, scrollTo, push = true) {
  if (!CTX[view]) {
    view = "home";
  }

  const enteringView = activeTuxView !== view;
  activeTuxView = view;

  $$(".view").forEach((section) => {
    section.classList.toggle("open", section.id === view);
  });

  $$("nav.panel a").forEach((link) => {
    link.classList.toggle(
      "on",
      link.dataset.go === view && !link.dataset.scroll
    );
  });

  $("#addr").textContent =
    "https://azma.exe/" + (view === "home" ? "" : view);

  document.title =
    (view === "home" ? "azma.exe" : `${view} — azma.exe`) +
    " — Personal Portfolio";

  if (!reduce) {
    T.mode = CTX[view][0];
  }

  const hasShownInitialWelcome = safe(() => sessionStorage.getItem("tuxInitialWelcome"));
  if (enteringView && !hasShownInitialWelcome) {
    safe(() => sessionStorage.setItem("tuxInitialWelcome", "1"));
    speak(DATA.tuxLines[0], 3200);
  } else if (enteringView && CTX[view][1]) {
    speak(CTX[view][1]);
  }

  if (reduce) {
    setFrame(0);
  }

  closeFab();

  if (scrollTo) {
    setTimeout(() => {
      $("#" + scrollTo)?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth"
      });
    }, 60);
  } else {
    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth"
    });
  }

  if (push) {
    safe(() => history.replaceState(null, "", "#" + view));
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-go]");

  if (button) {
    event.preventDefault();
    go(button.dataset.go, button.dataset.scroll);
  }
});

const fab = $("#fab");
const fabMenu = $("#fabMenu");

function closeFab() {
  fabMenu.hidden = true;
  fab.setAttribute("aria-expanded", "false");
}

fab.addEventListener("click", () => {
  fabMenu.hidden = !fabMenu.hidden;
  fab.setAttribute("aria-expanded", String(!fabMenu.hidden));
});

/* ================================
   07. Content rendering
================================ */
function fill(descriptionList, object) {
  descriptionList.textContent = "";

  Object.entries(object).forEach(([label, value]) => {
    descriptionList.append(
      el("dt", "", label),
      el("dd", "", value || "— belum diisi —")
    );
  });
}

$("#name").textContent = DATA.name;
$("#role").textContent = DATA.role;
$("#intro").textContent = DATA.intro;
$("#aboutIntro").textContent = `${DATA.name}. ${DATA.about}`;
$("#techInt").textContent = DATA.techInterests;

function renderChips(list, items, emptyMessage) {
  if (!items.length) {
    list.replaceWith(note(emptyMessage));
    return;
  }

  items.forEach((item) => {
    list.append(el("li", "", item));
  });
}

renderChips($("#hobbies"), DATA.hobbies);
renderChips(
  $("#skills"),
  DATA.skills,
  "Skills belum diisi (DATA.skills di script.js)."
);
renderChips(
  $("#otherSkills"),
  DATA.otherSkills,
  "Other skills belum diisi (DATA.otherSkills di script.js)."
);

fill($("#linuxInfo"), DATA.linux);
fill($("#bio"), DATA.school.bio);
$("#updates").textContent = DATA.updates;

/* ================================
   08. Modal and certificate gallery
================================ */
let modalStack = [];

function openModal(title, content) {
  const body = $("#mBody");
  if (!$("#modal").hidden && body.firstChild) {
    modalStack.push({
      title: $("#mTitle").textContent,
      content: body.firstElementChild || body.firstChild
    });
  }

  $("#mTitle").textContent = title;
  body.textContent = "";
  body.append(content);

  $("#modal").hidden = false;
  $("#mClose").focus();
}

function closeModal() {
  if (modalStack.length > 0) {
    const prev = modalStack.pop();
    $("#mTitle").textContent = prev.title;
    const body = $("#mBody");
    body.textContent = "";
    body.append(prev.content);
    $("#mClose").focus();
  } else {
    modalStack = [];
    $("#modal").hidden = true;
    $("#mBody").textContent = "";
  }
}

$("#mClose").addEventListener("click", closeModal);

$("#modal").addEventListener("click", (event) => {
  if (event.target.id === "modal") {
    closeModal();
  }
});

addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

const certificates = $("#certs");

if (!DATA.certs.length) {
  certificates.replaceWith(
    note("Belum ada sertifikat. Tambahkan di DATA.certs (gambar di assets/certificate).")
  );
} else {
  certificates.textContent = "";

  DATA.certs.forEach((certificate) => {
    const button = el("button");
    const isPdf = certificate.img.toLowerCase().endsWith(".pdf");
    const cardImage = el("img");

    cardImage.src = isPdf ? certificate.preview : certificate.img;
    cardImage.alt = certificate.title;
    cardImage.loading = "lazy";
    button.append(cardImage, el("span", "", certificate.title));

    button.addEventListener("click", () => {
      const largeImage = el("img", "big-img");
      largeImage.src = isPdf ? certificate.preview : certificate.img;
      largeImage.alt = certificate.title;

      if (isPdf) {
        const pdfActions = el("div", "pdf-actions");
        const openPdf = el("a", "btn", "Open PDF ↗");
        openPdf.href = certificate.img;
        openPdf.target = "_blank";
        openPdf.rel = "noopener";
        pdfActions.append(largeImage, openPdf);
        openModal(certificate.title, pdfActions);
      } else {
        openModal(certificate.title, largeImage);
      }
    });

    certificates.append(button);
  });
}

/* ================================
   09. Contact and social links
================================ */
function createIconLink(url, icon, label, options = {}) {
  const item = el("li");
  const isEmail = url.startsWith("mailto:");
  const link = el(
    "a",
    [options.iconOnly && "icon-only", isEmail && "email-link"]
      .filter(Boolean)
      .join(" ")
  );

  link.href = url;
  const accessibleLabel = options.accessibleLabel || label;
  link.setAttribute("aria-label", accessibleLabel);
  link.title = accessibleLabel;

  if (options.iconOnly) {
    if (!url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const image = el("img", "social-icon");
    image.src = icon;
    image.alt = "";
    link.append(image);
  } else if (isEmail) {
    link.append(el("span", "", label));
  } else {
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const iconWrap = el("span", "contact-icon-crop");
    const image = el("img", "social-icon");
    image.src = icon;
    image.alt = "";
    iconWrap.append(image);
    link.append(iconWrap, el("span", "", label));
  }

  item.append(link);

  return item;
}

const contactList = $("#contactList");
const socialList = $("#socialList");

if (DATA.email) {
  contactList.append(
    createIconLink("mailto:" + DATA.email, "", DATA.email)
  );
  socialList.append(
    createIconLink(
      "mailto:" + DATA.email,
      "asset/gmail icon.png",
      "Email: " + DATA.email,
      { iconOnly: true }
    )
  );
}

DATA.social.forEach((social) => {
  const accessibleLabel = `${social.platform}: ${social.label}`;
  contactList.append(
    createIconLink(social.url, social.icon, social.label, { accessibleLabel })
  );
  socialList.append(
    createIconLink(social.url, social.icon, social.label, {
      iconOnly: true,
      accessibleLabel
    })
  );
});

/* ================================
   10. School folders
================================ */
const FOLDER_ITEMS = [
  ["assignments", "ASSIGNMENTS", "#B69ACB"],
  ["activities", "SCHOOL ACTIVITIES", "#D9BFD0", "mid"],
  ["certificates", "CERTIFICATES", "#48D6D0"]
];

const folders = $("#folders");

FOLDER_ITEMS.forEach(([key, label, color, className]) => {
  const button = el("button", "folder " + (className || ""));
  const canvas = el("canvas");

  canvas.width = 16;
  canvas.height = 13;

  paint(canvas, FOLDER, { D: "#596B91", L: color });
  button.append(canvas, el("span", "", label));

  button.addEventListener("click", () => {
    modalStack = [];
    const items = DATA.school[key];
    speak("Opening " + label.toLowerCase() + "...");

    if (!items.length) {
      openModal(
        label,
        note("Belum ada dokumentasi. Tambahkan di DATA.school." + key)
      );
      return;
    }

    if (key === "assignments") {
      const container = el("div", "assignments-container");

      items.forEach((group, index) => {
        const categoryWrap = el("div", "assignment-category");
        const heading = el("h3", "px assignment-cat-title", group.title);
        const gallery = el("div", "gal");

        group.items.forEach((item) => {
          const figure = el("figure");
          const image = el("img");

          image.src = item.img;
          image.alt = item.text || group.title;
          image.loading = "lazy";

          figure.append(
            image,
            el("figcaption", "", item.text || "")
          );

          figure.addEventListener("click", () => {
            const largeImage = el("img", "big-img");
            largeImage.src = item.img;
            largeImage.alt = item.text || group.title;
            openModal(item.text || group.title, largeImage);
          });

          gallery.append(figure);
        });

        categoryWrap.append(heading, gallery);
        container.append(categoryWrap);

        if (index < items.length - 1) {
          const hr = el("hr", "assignment-divider");
          container.append(hr);
        }
      });

      openModal(label, container);
      return;
    }

    if (key === "certificates") {
      const gallery = el("div", "gal");

      items.forEach((item) => {
        const isPdf = item.img.toLowerCase().endsWith(".pdf");
        const figure = el("figure");
        const preview = el("img");

        preview.src = item.preview || item.img;
        preview.alt = item.text || label;
        preview.loading = "lazy";

        figure.append(preview, el("figcaption", "", item.text || label));
        figure.addEventListener("click", () => {
          const largeImage = el("img", "big-img");
          largeImage.src = item.preview || item.img;
          largeImage.alt = item.text || label;

          if (isPdf) {
            const pdfActions = el("div", "pdf-actions");
            const openPdf = el("a", "btn", "Open PDF ↗");
            openPdf.href = item.img;
            openPdf.target = "_blank";
            openPdf.rel = "noopener";
            pdfActions.append(largeImage, openPdf);
            openModal(item.text || label, pdfActions);
          } else {
            openModal(item.text || label, largeImage);
          }
        });

        gallery.append(figure);
      });

      openModal(label, gallery);
      return;
    }

    if (key === "activities") {
      const container = el("div", "assignments-container");

      items.forEach((group, index) => {
        const categoryWrap = el("div", "assignment-category");
        const heading = el("h3", "px assignment-cat-title", group.title);
        const gallery = el("div", "gal");

        group.items.forEach((item) => {
          const figure = el("figure");
          const image = el("img");

          image.src = item.cover;
          image.alt = item.title;
          image.loading = "lazy";

          const badge = el("span", "media-badge", `${item.media.length} foto`);
          const caption = el("figcaption", "", item.title);
          caption.prepend(badge);

          figure.append(image, caption);

          figure.addEventListener("click", () => {
            const multiGallery = el("div", "gal");
            item.media.forEach((mediaUrl) => {
              const subFig = el("figure");
              const subImg = el("img");
              subImg.src = mediaUrl;
              subImg.alt = item.title;
              subImg.loading = "lazy";
              subFig.append(subImg, el("figcaption", "", item.title));
              
              subFig.addEventListener("click", (e) => {
                e.stopPropagation();
                const largeImg = el("img", "big-img");
                largeImg.src = mediaUrl;
                largeImg.alt = item.title;
                openModal(item.title, largeImg);
              });

              multiGallery.append(subFig);
            });
            openModal(item.title, multiGallery);
          });

          gallery.append(figure);
        });

        categoryWrap.append(heading, gallery);
        container.append(categoryWrap);

        if (index < items.length - 1) {
          const hr = el("hr", "assignment-divider");
          container.append(hr);
        }
      });

      openModal(label, container);
      return;
    }
  });

  folders.append(button);
});

/* ================================
   11. Right sidebar widgets
================================ */
const started = Date.now();

function updateSystemInfo() {
  const uptime = Math.floor((Date.now() - started) / 60000);
  const now = new Date();

  fill($("#sys"), {
    Host: "azma.exe",
    Time: now.toLocaleTimeString("id-ID"),
    Screen: innerWidth + "×" + innerHeight,
    Uptime: uptime + " min",
    Mode: reduce ? "reduced motion" : "full"
  });
}

updateSystemInfo();
setInterval(updateSystemInfo, 1000 * 20);

const hour = new Date().getHours();
const greeting =
  hour < 11
    ? ["おはよう", "Selamat pagi"]
    : hour < 18
      ? ["こんにちは", "Selamat siang"]
      : ["こんばんは", "Selamat malam"];

$("#jpgreet").textContent = greeting[0];
$("#jpmean").textContent = greeting[1];


const counter = $("#counter");

const hasVisited = safe(() => sessionStorage.getItem("hasVisited"));

async function updateVisitorCounter() {
  try {
    const endpoint = hasVisited
      ? "/.netlify/functions/visitor"
      : "/.netlify/functions/visitor?increment=1";

    const response = await fetch(endpoint, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Visitor counter request failed");
    }

    const data = await response.json();

    if (typeof data.count !== "number") {
      throw new Error("Invalid visitor count");
    }

    counter.textContent = String(data.count).padStart(6, "0");

    if (!hasVisited) {
      safe(() => sessionStorage.setItem("hasVisited", "true"));
    }
  } catch (error) {
    console.error("Visitor counter error:", error);
    counter.textContent = "------";
  }
}

updateVisitorCounter();


/* ================================
   13. Music player
================================ */
const audio = $("#audio");
const progress = $("#progress");
const vinyl = $("#vinyl");
const playerMessage = $("#pmsg");
let trackIndex = 0;
let isSeeking = false;

function setPlayerMessage(message) {
  if (playerMessage) {
    playerMessage.textContent = message;
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(whole / 60);
  const remainder = String(whole % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function loadTrack(index) {
  const track = DATA.tracks[index];
  $("#song").textContent = track.title;
  $("#artist").textContent = track.artist || "—";
  audio.src = track.src;
  audio.load();
}

if (DATA.tracks.length) {
  loadTrack(0);
  audio.volume = 0.65;
  setPlayerMessage("Pilih ▶ untuk memutar musik.");
} else {
  setPlayerMessage("Belum ada lagu (DATA.tracks).");
}

$("#play").addEventListener("click", () => {
  if (!DATA.tracks.length) return;
  if (audio.paused) {
    audio.play().catch(() => {
      setPlayerMessage("Gagal memutar musik.");
    });
  } else {
    audio.pause();
  }
});

function setPlayingState(isPlaying) {
  $("#play").textContent = isPlaying ? "⏸" : "▶";
  $("#play").setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
  vinyl.classList.toggle("playing", isPlaying);
}

audio.addEventListener("play", () => setPlayingState(true));
audio.addEventListener("pause", () => setPlayingState(false));
audio.addEventListener("ended", () => setPlayingState(false));

function updateProgress() {
  if (!isSeeking && audio.duration) {
    const played = (audio.currentTime / audio.duration) * 100;
    progress.value = String(played);
    progress.style.setProperty("--played", `${played}%`);
  }
  $("#currentTime").textContent = formatTime(audio.currentTime);
  $("#duration").textContent = formatTime(audio.duration);
}

audio.addEventListener("loadedmetadata", updateProgress);
audio.addEventListener("durationchange", updateProgress);
audio.addEventListener("timeupdate", updateProgress);

progress.addEventListener("pointerdown", () => {
  isSeeking = true;
});

progress.addEventListener("input", () => {
  const preview = (Number(progress.value) / 100) * (audio.duration || 0);
  progress.style.setProperty("--played", `${progress.value}%`);
  $("#currentTime").textContent = formatTime(preview);
});

progress.addEventListener("change", () => {
  if (audio.duration) {
    audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  }
  isSeeking = false;
});

progress.addEventListener("pointerup", () => {
  isSeeking = false;
});

$("#prev").addEventListener("click", () => {
  if (!audio.duration) return;
  audio.currentTime = Math.max(0, audio.currentTime - 10);
  updateProgress();
});

$("#next").addEventListener("click", () => {
  if (!audio.duration) return;
  audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
  updateProgress();
});