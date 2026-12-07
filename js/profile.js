/**
 * ============================================================================
 * FILE KONFIGURASI KONTEN PERSONAL (profile.js)
 * ============================================================================
 * Petunjuk Pengeditan:
 * 1. Anda cukup mengedit teks di dalam tanda kutip ("...") pada file ini.
 * 2. Jangan menghapus tanda koma (,) atau tanda kurung kurawal ({}) / siku ([]).
 * 3. Untuk mengganti foto profil atau foto galeri, simpan foto di folder
 *    assets/images/ lalu sesuaikan nama filenya di bawah ini.
 * 4. Seluruh contoh refleksi diri dapat disesuaikan kapan saja agar sesuai
 *    dengan kepribadian dan pengalaman Anda yang sebenarnya.
 * ============================================================================
 */

window.PROFILE_DATA = {
  /* ------------------------------------------------------------------------
     1. IDENTITAS WEBSITE & NAVBAR
     ------------------------------------------------------------------------ */
  brandLogo: "iqbal.",
  fullName: "Iqbal Adityajaya",
  courseInfo: "Tugas Mata Kuliah Komunikasi Profesional • Universitas Insan Pembangunan Indonesia",

  /* ------------------------------------------------------------------------
     2. HERO SECTION (Tampilan Pembuka)
     ------------------------------------------------------------------------ */
  hero: {
    eyebrow: "WELCOME TO MY PERSONAL SPACE",
    greeting: "Hi, I'm",
    name: "Iqbal Adityajaya.",
    subtitle: "IT Support Specialist & Information Technology Student.",
    description:
      '"Mengenal diri, membangun komunikasi, dan terus berkembang menjadi pribadi yang lebih baik."',
    // Ganti path foto profil di sini jika sudah menyiapkan foto pribadi Anda
    photo: "assets/images/profile-placeholder.svg",
    photoAlt: "Foto profil Iqbal Adityajaya",
    badgeText: "Universitas Insan Pembangunan Indonesia",
    primaryButtonText: "Kenali Saya",
    secondaryButtonText: "Perjalanan Saya"
  },

  /* ------------------------------------------------------------------------
     3. TENTANG SAYA (More Than Just a Name)
     ------------------------------------------------------------------------ */
  about: {
    title: "More Than Just a Name.",
    paragraphs: [
      "Perkenalkan, nama saya Iqbal Adityajaya. Saya merupakan mahasiswa Teknik Informatika di Universitas Insan Pembangunan Indonesia sekaligus bekerja sebagai IT Support Specialist.",
      "Saya memiliki ketertarikan terhadap perkembangan teknologi, jaringan komputer, pengelolaan sistem, serta pengembangan website. Menjalani perkuliahan sambil bekerja memberikan saya kesempatan untuk terus mengembangkan kemampuan teknis maupun kemampuan komunikasi profesional."
    ],
    contextNote:
      "Halaman ini disusun sebagai ruang refleksi pribadi sekaligus pemenuhan tugas mata kuliah Komunikasi Profesional—menyatukan sisi teknis, cara berkomunikasi, dan arah perkembangan diri.",
    // Edit nilai (value) di bawah ini sesuai data pribadi Anda
    facts: [
      {
        label: "Nama Lengkap",
        value: "Iqbal Adityajaya"
      },
      {
        label: "Pendidikan",
        value: "Mahasiswa Teknik Informatika — Universitas Insan Pembangunan Indonesia"
      },
      {
        label: "Pekerjaan",
        value: "IT Support Specialist"
      },
      {
        label: "Minat",
        value: "Teknologi Informasi, Jaringan Komputer, Pengelolaan Sistem, dan Pengembangan Website"
      },
      {
        label: "Hobi",
        value: "[Silakan sesuaikan hobi Anda, misalnya: Eksplorasi teknologi, membaca, atau olahraga]"
      },
      {
        label: "Aktivitas Sehari-hari",
        value: "Bekerja mendukung operasional IT, mengikuti perkuliahan Teknik Informatika, serta belajar mandiri"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     4. KONSEP DIRI (Bagian Utama Tugas Komunikasi Profesional)
     Catatan: Seluruh contoh poin di bawah bersifat reflektif dan mudah diubah.
     ------------------------------------------------------------------------ */
  selfConcept: {
    title: "Konsep Diri & Refleksi Pribadi",
    lead:
      "Dalam Komunikasi Profesional, cara kita memahami diri sendiri memengaruhi bagaimana kita bersikap, menyampaikan pesan, dan menjalin hubungan dengan orang lain.",

    howISeeMyself: {
      title: "How I See Myself",
      paragraphs: [
        "Saya memandang diri saya sebagai pribadi yang terus berada dalam proses belajar. Menjalani peran sebagai mahasiswa Teknik Informatika sekaligus bekerja sebagai IT Support Specialist melatih saya untuk tetap tenang, fokus pada solusi, dan menghargai setiap proses.",
        "Saya menyadari bahwa pemahaman diri tidak muncul secara instan, melainkan dibentuk melalui pengalaman kerja, interaksi dengan rekan maupun pengguna sistem, serta refleksi atas tantangan sehari-hari."
      ]
    },

    myPersonality: {
      title: "My Personality",
      paragraphs: [
        "Secara umum, saya berusaha membawa diri dengan sikap yang tenang, terstruktur, dan terbuka terhadap masukan. Ketika menghadapi persoalan teknis maupun situasi baru, saya lebih memilih untuk mengamati terlebih dahulu sebelum mengambil langkah penyelesaian.",
        "Catatan pribadi ini dapat disesuaikan seiring perkembangan refleksi diri saya di masa mendatang."
      ]
    },

    strengths: {
      title: "My Strengths",
      subtitle: "Contoh karakter positif yang terus dijaga (dapat disesuaikan):",
      items: [
        {
          title: "Bertanggung jawab",
          desc: "Berusaha menuntaskan setiap tugas kuliah maupun pekerjaan secara tuntas dan tepat waktu.",
          icon: "shield-check"
        },
        {
          title: "Mandiri",
          desc: "Terbiasa mencari referensi dan mempelajari hal baru secara inisiatif dalam pekerjaan IT.",
          icon: "compass"
        },
        {
          title: "Memiliki kemauan belajar",
          desc: "Terbuka terhadap perkembangan teknologi dan umpan balik untuk memperbaiki cara kerja.",
          icon: "book-open"
        },
        {
          title: "Mampu beradaptasi",
          desc: "Menyesuaikan ritme antara kebutuhan operasional pekerjaan dan tanggung jawab akademik.",
          icon: "refresh-cw"
        },
        {
          title: "Problem solving",
          desc: "Terbiasa mengurai kendala secara sistematis untuk menemukan akar masalah dan solusinya.",
          icon: "wrench"
        }
      ]
    },

    improvements: {
      title: "Areas for Improvement",
      subtitle: "Hal-hal yang sedang saya latih dan tingkatkan (dapat disesuaikan):",
      items: [
        {
          title: "Public speaking",
          desc: "Melatih penyampaian gagasan di depan banyak orang agar lebih terstruktur dan lugas.",
          icon: "mic"
        },
        {
          title: "Manajemen waktu",
          desc: "Mengatur prioritas antara jadwal kerja, tugas kuliah, dan waktu istirahat secara seimbang.",
          icon: "clock"
        },
        {
          title: "Kepercayaan diri",
          desc: "Lebih yakin saat mengemukakan ide dan berdiskusi di forum akademik maupun profesional.",
          icon: "sparkles"
        },
        {
          title: "Konsistensi",
          desc: "Menjaga kebiasaan belajar dan evaluasi diri secara rutin di tengah kesibukan harian.",
          icon: "repeat"
        }
      ]
    },

    values: {
      title: "Personal Values",
      subtitle: "Prinsip dasar yang menjadi pegangan dalam bersikap dan berkomunikasi:",
      items: [
        {
          title: "Integritas",
          desc: "Menjaga keselarasan antara ucapan, niat, dan tindakan dalam situasi apa pun.",
          icon: "award"
        },
        {
          title: "Kejujuran",
          desc: "Menyampaikan kondisi atau progres pekerjaan secara apa adanya dan transparan.",
          icon: "heart-handshake"
        },
        {
          title: "Profesionalisme",
          desc: "Menempatkan diri secara tepat, menjaga etika kerja, dan menghormati komitmen.",
          icon: "briefcase"
        },
        {
          title: "Menghargai orang lain",
          desc: "Mendengarkan sudut pandang lawan bicara tanpa memandang latar belakang atau jabatan.",
          icon: "users"
        },
        {
          title: "Tanggung jawab",
          desc: "Siap menerima amanah dan menindaklanjuti setiap kepercayaan yang diberikan.",
          icon: "check-circle-2"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     5. KOMUNIKASI PROFESIONAL
     ------------------------------------------------------------------------ */
  communication: {
    title: "Komunikasi Profesional",
    lead:
      "Sebagai IT Support Specialist dan mahasiswa, komunikasi bukan hanya soal menyampaikan istilah teknis, tetapi tentang bagaimana membuat orang lain merasa didengar dan terbantu.",
    highlightQuote:
      '"Dalam berkomunikasi, saya berusaha menyampaikan informasi secara jelas, sopan, dan mudah dipahami. Saya juga berusaha mendengarkan pendapat orang lain serta menyesuaikan cara berkomunikasi dengan situasi dan lawan bicara."',
    items: [
      {
        title: "Gaya Komunikasi Saya",
        text: "Saya cenderung menggunakan gaya komunikasi yang tenang, runtut, dan to the point. Saat berhadapan dengan pengguna non-teknis di lingkungan IT Support, saya berusaha menerjemahkan masalah teknis ke bahasa sehari-hari agar tidak membingungkan.",
        icon: "message-circle",
        featured: true
      },
      {
        title: "Komunikasi Verbal",
        text: "Dalam percakapan langsung maupun pesan tertulis, saya menjaga pilihan kata agar tetap santun, jelas, dan menghindari nada yang terburu-buru. Kejelasan instruksi sangat penting agar tidak terjadi kesalahpahaman.",
        icon: "message-square"
      },
      {
        title: "Komunikasi Nonverbal",
        text: "Saya memperhatikan kontak mata, ekspresi wajah yang ramah, postur tubuh yang terbuka, serta sikap mendengarkan secara penuh ketika rekan atau dosen berbicara, karena bahasa tubuh sering berbicara sebelum kata terucap.",
        icon: "smile"
      },
      {
        title: "Komunikasi Interpersonal",
        text: "Saya berusaha membangun hubungan yang saling menghormati dengan rekan kerja maupun teman kuliah—dimulai dari menyapa dengan baik, menghargai waktu orang lain, dan menjaga empati saat rekan sedang menghadapi kendala.",
        icon: "users-round"
      },
      {
        title: "Cara Menghadapi Konflik",
        text: "Ketika terjadi perbedaan pendapat atau situasi kerja yang tegang, saya berusaha menahan emosi terlebih dahulu, mendengarkan sudut pandang pihak lain, lalu mencari titik temu yang berfokus pada penyelesaian masalah.",
        icon: "scale"
      },
      {
        title: "Etika Profesional",
        text: "Dalam peran IT Support, saya menjaga kerahasiaan data pengguna, merespons permintaan bantuan dengan sikap yang menghargai, serta berkomunikasi secara tepat waktu sesuai konteks formal maupun informal.",
        icon: "shield"
      },
      {
        title: "Kerja Sama Tim",
        text: "Saya percaya kerja tim berjalan baik ketika setiap anggota mau berbagi informasi, terbuka menerima koreksi, dan saling menopang untuk mencapai tujuan bersama.",
        icon: "handshake"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     6. MY JOURNEY (Timeline Perjalanan Pribadi)
     Catatan: Periode ditulis secara deskriptif tanpa mengarang tahun.
     ------------------------------------------------------------------------ */
  journey: {
    title: "My Journey",
    lead:
      "Perjalanan belajar, bekerja, dan bertumbuh yang membentuk cara pandang saya hari ini.",
    items: [
      {
        category: "Education",
        period: "Pendidikan Tinggi • [Isi Tahun Mulai – Sekarang]",
        title: "Mahasiswa Teknik Informatika — Universitas Insan Pembangunan Indonesia",
        description:
          "Menempuh studi di bidang Teknik Informatika untuk memperkuat fondasi keilmuan komputer, pemrograman, sistem informasi, serta mengasah komunikasi profesional di lingkungan akademik."
      },
      {
        category: "Professional Experience",
        period: "Pengalaman Kerja • [Isi Periode Kerja Anda]",
        title: "IT Support Specialist",
        description:
          "Menangani troubleshooting perangkat keras dan perangkat lunak, membantu pengguna dalam kendala operasional harian, serta belajar berkomunikasi secara sabar dan efektif dengan berbagai karakter pengguna."
      },
      {
        category: "Personal Development",
        period: "Proses Berkelanjutan",
        title: "Mengasah Refleksi Diri & Komunikasi Profesional",
        description:
          "Melatih kemampuan mendengarkan aktif, pengelolaan waktu antara kuliah dan kerja, serta memperluas wawasan seputar pengembangan web dan infrastruktur IT."
      },
      {
        category: "Current Journey",
        period: "Saat Ini",
        title: "Menyeimbangkan Dunia Kerja dan Perkuliahan",
        description:
          "Menjalani peran ganda sebagai praktisi IT Support dan mahasiswa Teknik Informatika sambil terus memperbaiki konsistensi, komunikasi interpersonal, dan keterampilan teknis."
      },
      {
        category: "Future Goals",
        period: "Langkah ke Depan",
        title: "Bertumbuh Menuju Spesialis IT & Pengembang Sistem yang Andal",
        description:
          "Menyelesaikan studi dengan baik, memperdalam keahlian jaringan, infrastruktur, dan web development, serta membawa nilai profesionalisme di setiap lingkungan kerja."
      }
    ]
  },

  /* ------------------------------------------------------------------------
     7. SKILLS & INTERESTS (Tanpa Progress Bar / Persentase)
     ------------------------------------------------------------------------ */
  skills: {
    title: "Skills & Interests",
    lead:
      "Bidang keahlian dan ketertarikan yang terus saya pelajari dalam pekerjaan dan perkuliahan.",
    items: [
      {
        title: "IT Support",
        desc: "Penanganan kendala perangkat keras, perangkat lunak, dan pendampingan teknis pengguna.",
        icon: "headphones"
      },
      {
        title: "Computer Networking",
        desc: "Pemahaman konektivitas jaringan lokal, konfigurasi dasar, dan pemecahan gangguan jaringan.",
        icon: "network"
      },
      {
        title: "IT Infrastructure",
        desc: "Pengelolaan perangkat, pemeliharaan sistem operasional, dan kesiapan layanan IT.",
        icon: "server"
      },
      {
        title: "Web Development",
        desc: "Minat membangun antarmuka web yang bersih, responsif, dan nyaman digunakan.",
        icon: "code-2"
      },
      {
        title: "Problem Solving",
        desc: "Menganalisis gangguan secara terstruktur untuk menemukan solusi yang efektif.",
        icon: "lightbulb"
      },
      {
        title: "Communication",
        desc: "Menyampaikan penjelasan teknis secara jelas, sopan, dan mudah dipahami.",
        icon: "message-square-text"
      },
      {
        title: "Teamwork",
        desc: "Berkolaborasi lintas peran dengan saling menghargai dan terbuka terhadap masukan.",
        icon: "users"
      },
      {
        title: "Continuous Learning",
        desc: "Semangat belajar berkelanjutan mengikuti perkembangan teknologi dan pengembangan diri.",
        icon: "trending-up"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     8. PERSONAL GALLERY
     Kategori tersedia: "Personal", "Work", "Campus", "Activities"
     Ganti file SVG di bawah dengan foto pribadi Anda di assets/images/gallery/
     ------------------------------------------------------------------------ */
  gallery: {
    title: "Personal Gallery",
    lead:
      "Potret perjalanan pribadi, lingkungan kerja, kampus, dan aktivitas pembelajaran. Klik gambar untuk melihat pratinjau ukuran penuh.",
    categories: ["Semua", "Personal", "Work", "Campus", "Activities"],
    items: [
      {
        src: "assets/images/gallery/personal-1.svg",
        alt: "Placeholder ruang refleksi pribadi Iqbal Adityajaya",
        category: "Personal",
        caption: "Ruang Refleksi Pribadi — Mengenal diri dan menata langkah ke depan."
      },
      {
        src: "assets/images/gallery/work-1.svg",
        alt: "Placeholder aktivitas kerja IT Support Specialist",
        category: "Work",
        caption: "Aktivitas IT Support — Mendukung kelancaran sistem dan membantu pengguna."
      },
      {
        src: "assets/images/gallery/campus-1.svg",
        alt: "Placeholder kegiatan perkuliahan Teknik Informatika",
        category: "Campus",
        caption: "Perkuliahan Teknik Informatika — Universitas Insan Pembangunan Indonesia."
      },
      {
        src: "assets/images/gallery/activities-1.svg",
        alt: "Placeholder aktivitas kolaborasi dan diskusi tim",
        category: "Activities",
        caption: "Kolaborasi & Pembelajaran — Berdiskusi dan bertukar perspektif bersama tim."
      },
      {
        src: "assets/images/gallery/work-2.svg",
        alt: "Placeholder pengelolaan jaringan dan infrastruktur IT",
        category: "Work",
        caption: "Jaringan & Infrastruktur — Memastikan konektivitas dan sistem tetap andal."
      },
      {
        src: "assets/images/gallery/campus-2.svg",
        alt: "Placeholder tugas mata kuliah Komunikasi Profesional",
        category: "Campus",
        caption: "Komunikasi Profesional — Mengasah cara menyampaikan gagasan secara tepat."
      }
    ]
  },

  /* ------------------------------------------------------------------------
     9. MY FUTURE GOALS
     ------------------------------------------------------------------------ */
  goals: {
    title: "My Future Goals",
    lead:
      "Arah perjalanan yang ingin saya wujudkan secara bertahap melalui komitmen, kerja keras, dan pembelajaran terus-menerus.",
    mottoLabel: "Personal Motto",
    quote: '"Keep learning, keep growing, and become a better version of yourself."',
    items: [
      {
        title: "Tujuan Jangka Pendek",
        desc: "Menyelesaikan perkuliahan Teknik Informatika dengan hasil terbaik, menjaga kinerja sebagai IT Support Specialist, serta terus melatih kemampuan public speaking dan manajemen waktu.",
        icon: "target"
      },
      {
        title: "Tujuan Jangka Panjang",
        desc: "Menjadi profesional IT yang matang secara teknis dan komunikasi—mampu merancang, mengelola sistem, dan memberi dampak positif bagi tim maupun organisasi.",
        icon: "flag"
      },
      {
        title: "Pengembangan Diri",
        desc: "Membangun konsistensi dalam refleksi diri, meningkatkan kepercayaan diri saat berinteraksi, serta mempertahankan nilai integritas dan empati.",
        icon: "sprout"
      },
      {
        title: "Pengembangan Karier",
        desc: "Memperluas kompetensi di bidang jaringan komputer, infrastruktur IT, dan pengembangan web agar siap menghadapi tantangan teknologi yang terus berkembang.",
        icon: "rocket"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     10. SOCIAL MEDIA (Opsional — Edit URL atau ubah show: false jika tidak dipakai)
     ------------------------------------------------------------------------ */
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/username-anda",
      icon: "github",
      show: true
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/username-anda",
      icon: "linkedin",
      show: true
    },
    {
      name: "Email",
      url: "mailto:email@contoh.com",
      icon: "mail",
      show: true
    }
  ]
};
