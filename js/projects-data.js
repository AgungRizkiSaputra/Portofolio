/**
 * ==============================================================================
 * PORTFOLIO CENTRALIZED PROJECT DATA ARCHITECTURE
 * Agung Rizki Saputra — Creative Developer & UI/UX Specialist
 * ==============================================================================
 */

(function () {
  const projects = [
    // --------------------------------------------------------------------------
    // 01. LMS Pintar (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "lms-pintar",
      number: "01",
      title: "LMS Pintar",
      category: "web",
      categoryLabel: {
        en: "Web Development • Learning Management System",
        id: "Pengembangan Web • Sistem Manajemen Pembelajaran"
      },
      typeBadge: {
        en: "Learning Platform",
        id: "Platform Edukasi"
      },
      subtitle: {
        en: "Academic Management Portal",
        id: "Portal Manajemen Akademik"
      },
      description: {
        en: "A school learning management platform with dedicated dashboards for administrators, teachers, and students to manage classes, coursework, exams, and learning progress.",
        id: "Platform manajemen pembelajaran sekolah dengan dashboard khusus untuk administrator, guru, dan siswa guna mengelola kelas, materi pelajaran, ujian, dan progres belajar."
      },
      detailedDescription: {
        en: "A comprehensive school learning management platform featuring dedicated dashboards for administrators, teachers, and students. Administrators manage academic years, classes, subjects, schedules, exams, and announcements; teachers organize learning modules, assignments, and grade submissions; students access coursework, study resources, interactive quizzes, and real-time progress metrics in one unified portal.",
        id: "Platform manajemen pembelajaran sekolah komprehensif dengan dashboard terpisah untuk administrator, guru, dan siswa. Administrator mengelola tahun ajaran, kelas, mata pelajaran, jadwal, ujian, dan pengumuman; guru mengorganisasi materi modul, tugas, dan rekap penilaian; siswa mengakses materi, tugas terstruktur, ujian online, dan pelacakan progres belajar dalam satu portal terpadu."
      },
      technologies: ["Next.js App Router", "React Server/Client", "TypeScript", "Tailwind CSS", "Local Persistence & Sync", "Supabase & PostgreSQL"],
      image: "images/projects/muweb/lms/lms1.jpeg",
      mockupLeft: "images/projects/muweb/lms/lms2.jpeg",
      mockupRight: "images/projects/muweb/lms/lms3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/lms-terpadu",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: "https://lms-terpadu.netlify.app/",
      liveLabel: { en: "Live Deployed Web", id: "Kunjungi Web Live" },
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 02. JokiSkripsiku (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "jokiskripsiku",
      number: "02",
      title: "JokiSkripsiku",
      category: "web",
      categoryLabel: {
        en: "Web Development • Academic Consultation & Project Marketplace",
        id: "Pengembangan Web • Marketplace Proyek & Konsultasi Akademik"
      },
      typeBadge: {
        en: "Academic Marketplace",
        id: "Marketplace Edukasi"
      },
      subtitle: {
        en: "Campus Dev Lab & Mentorship Platform",
        id: "Platform Konsultasi & Lab Dev Kampus"
      },
      description: {
        en: "An academic assistance marketplace platform connecting students with verified mentors and developers, featuring escrow rekber payments, live order tracking, and consultation workflows.",
        id: "Platform marketplace bantuan akademik yang menghubungkan mahasiswa dengan mentor dan pengembang terverifikasi, dilengkapi sistem pembayaran rekber escrow, pelacakan pesanan langsung, dan alur konsultasi."
      },
      detailedDescription: {
        en: "Campus Dev Lab — JokiSkripsiku is a full-featured academic and software consultation marketplace built with Next.js 14 App Router, TypeScript, and Supabase PostgreSQL. It provides a secure escrow settlement system (Rekber Direct Settlement), dynamic order status tracking, mentor service catalogs across engineering disciplines, and direct consultation channels to ensure academic project success.",
        id: "Campus Dev Lab — JokiSkripsiku adalah platform konsultasi akademik dan rekayasa perangkat lunak yang dibangun menggunakan Next.js 14 App Router, TypeScript, dan Supabase PostgreSQL. Menyediakan sistem rekber escrow yang aman, pelacakan status pesanan real-time, katalog layanan mentor lintas disiplin teknik, dan saluran konsultasi terarah untuk menjamin keberhasilan proyek."
      },
      technologies: ["Next.js 14 App Router", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Escrow Workflow"],
      image: "images/projects/muweb/joki/joki1.jpeg",
      mockupLeft: "images/projects/muweb/joki/joki2.jpeg",
      mockupRight: "images/projects/muweb/joki/joki3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/Campus-dev-lab",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: "https://jokiskripsiku.vercel.app/",
      liveLabel: { en: "Live Deployed Web", id: "Kunjungi Web Live" },
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 03. Loopa (Web Development / E-Commerce)
    // --------------------------------------------------------------------------
    {
      id: "loopa",
      number: "03",
      title: "Loopa",
      category: "web",
      categoryLabel: {
        en: "Web Development • C2C Fashion Marketplace",
        id: "Pengembangan Web • Marketplace Fashion C2C"
      },
      typeBadge: {
        en: "Fashion E-Commerce",
        id: "E-Commerce Fashion"
      },
      subtitle: {
        en: "Curated C2C Fashion Marketplace",
        id: "Marketplace Fashion C2C Terkurasi"
      },
      description: {
        en: "A vibrant C2C fashion and thrift marketplace platform featuring dynamic catalog feeds, seller storefronts, secure checkout, and interactive product exploration.",
        id: "Platform marketplace fashion dan thrift C2C yang dinamis dengan katalog produk interaktif, etalase penjual, checkout aman, dan eksplorasi produk yang mulus."
      },
      detailedDescription: {
        en: "Loopa is an expressive, modern consumer-to-consumer fashion marketplace platform developed using Next.js 14, React 18, TypeScript, Tailwind CSS, and Supabase SSR. It incorporates playful, tactile UI motion, instant search and categorization, multi-image product showcases, and a streamlined transaction flow designed for the next generation of online fashion buyers and sellers.",
        id: "Loopa adalah platform marketplace fashion antarkonsumen (C2C) modern yang dibangun menggunakan Next.js 14, React 18, TypeScript, Tailwind CSS, dan Supabase SSR. Menampilkan animasi UI yang hidup dan responsif, pencarian dan pengelompokan kategori instan, showcase produk multi-foto, serta alur transaksi yang ringkas untuk penjual dan pembeli busana kekinian."
      },
      technologies: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Supabase SSR", "Framer Motion"],
      image: "images/projects/muweb/loopa/loopa1.jpeg",
      mockupLeft: "images/projects/muweb/loopa/loopa2.jpeg",
      mockupRight: "images/projects/muweb/loopa/loopa3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/Loopa-Ecom",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 04. Nikahku (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "nikahku",
      number: "04",
      title: "Nikahku",
      category: "web",
      categoryLabel: {
        en: "Web Development • Digital Wedding Platform",
        id: "Pengembangan Web • Platform Undangan Digital"
      },
      typeBadge: {
        en: "Invitation Platform",
        id: "Platform Undangan"
      },
      subtitle: {
        en: "SaaS Digital Invitation Builder",
        id: "Platform Pembuat Undangan Pernikahan SaaS"
      },
      description: {
        en: "A digital wedding invitation SaaS platform with customizable wedding themes, guest link generator, RSVP management, and instant digital gift registry.",
        id: "Platform SaaS undangan pernikahan digital dengan berbagai tema pilihan, generator tautan tamu, pengelolaan buku tamu/RSVP, dan amplop digital terintegrasi."
      },
      detailedDescription: {
        en: "Nikahku is a multi-tenant digital wedding invitation SaaS platform built with Next.js, React, TypeScript, Tailwind CSS, and Supabase. Couples can select from an elegant catalog of responsive wedding templates, customize bride & groom profiles, generate personalized guest attendance invitations, track RSVPs with real-time greetings, and manage digital gift registries effortlessly.",
        id: "Nikahku adalah platform SaaS undangan pernikahan digital multi-tema yang dibangun dengan Next.js, React, TypeScript, Tailwind CSS, dan Supabase. Memungkinkan calon mempelai memilih desain undangan elegan, mempersonalisasi profil mempelai, menghasilkan tautan khusus nama tamu secara otomatis, memantau konfirmasi kehadiran (RSVP) serta ucapan secara langsung, dan mengelola amplop digital secara praktis."
      },
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
      image: "images/projects/muweb/plawed/plawed1.jpeg",
      mockupLeft: "images/projects/muweb/plawed/plawed2.jpeg",
      mockupRight: "images/projects/muweb/plawed/plawed3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/Nikahku",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 05. Velmora Niaga (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "velmora-niaga",
      number: "05",
      title: "Velmora Niaga",
      category: "web",
      categoryLabel: {
        en: "Web Development • B2B Procurement & Corporate Portal",
        id: "Pengembangan Web • Portal B2B & Korporat"
      },
      typeBadge: {
        en: "B2B Procurement",
        id: "Pengadaan B2B"
      },
      subtitle: {
        en: "Corporate Procurement & RFQ Platform",
        id: "Portal Pengadaan & RFQ Korporat"
      },
      description: {
        en: "A corporate B2B procurement portal connecting industrial clients with verified suppliers through structured catalog browsing and digital Request for Quotation (RFQ) workflows.",
        id: "Portal pengadaan B2B korporat yang menghubungkan klien industri dengan pemasok terverifikasi melalui katalog terstruktur dan alur Request for Quotation (RFQ) digital."
      },
      detailedDescription: {
        en: "A multi-category B2B procurement and corporate profile platform built for PT Velmora Niaga Nusantara. Enables corporate clients to explore verified industrial catalogs across mechanical, electrical, and facility supplies, with automated Request for Quotation (RFQ) drafting, multilingual support, and corporate transparency.",
        id: "Platform pengadaan B2B dan profil korporat multi-kategori untuk PT Velmora Niaga Nusantara. Memfasilitasi klien korporat menjelajahi katalog industri terverifikasi di bidang mekanikal, elektrikal, dan perlengkapan fasilitas industri, lengkap dengan pembuatan RFQ digital otomatis dan dukungan multibahasa."
      },
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Lucide React"],
      image: "images/projects/muweb/company/company1.jpeg",
      mockupLeft: "images/projects/muweb/company/company2.jpeg",
      mockupRight: "images/projects/muweb/company/company3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/Company_Profile",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: "https://comvel.netlify.app/en",
      liveLabel: { en: "Live Deployed Web", id: "Kunjungi Web Live" },
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 06. EventKu (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "eventku",
      number: "06",
      title: "EventKu",
      category: "web",
      categoryLabel: {
        en: "Web Development • Event Discovery & Ticketing",
        id: "Pengembangan Web • Penelusuran & Tiket Event"
      },
      typeBadge: {
        en: "Event Platform",
        id: "Platform Event"
      },
      subtitle: {
        en: "Instant QR-Ticketing Platform",
        id: "Platform E-Ticket QR Instan"
      },
      description: {
        en: "A modern event discovery and instant ticketing platform featuring curated category filters, interactive schedules, and official QR-code e-ticketing.",
        id: "Platform penelusuran event modern dan pemesanan tiket instan dengan filter kategori terkurasi, jadwal interaktif, dan e-ticket resmi berbasis kode QR."
      },
      detailedDescription: {
        en: "An event discovery and ticketing web platform where users can browse music festivals, concerts, creative workshops, and seminars. Features instant category filtering, venue information, ticket selection, and digital e-ticket generation with secure QR validation.",
        id: "Platform web penelusuran dan tiket event untuk menjelajahi festival musik, konser, lokakarya kreatif, dan seminar. Dilengkapi filter kategori cepat, info lokasi acara, pemilihan tiket, serta penerbitan e-ticket digital berbasis validasi QR code resmi."
      },
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
      image: "images/projects/muweb/event/event1.jpeg",
      mockupLeft: "images/projects/muweb/event/event2.jpeg",
      mockupRight: "images/projects/muweb/event/event3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/Eventku",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 07. Rekos (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "rekos",
      number: "07",
      title: "Rekos",
      category: "web",
      categoryLabel: {
        en: "Web Development • Accommodation Recommendation",
        id: "Pengembangan Web • Rekomendasi Tempat Tinggal"
      },
      typeBadge: {
        en: "Accommodation Finder",
        id: "Pencari Kos"
      },
      subtitle: {
        en: "Weight Product Recommendation Engine",
        id: "Sistem Rekomendasi Weight Product"
      },
      description: {
        en: "A boarding house recommendation website that helps people compare accommodation using practical criteria and the Weight Product method.",
        id: "Situs web rekomendasi indekos yang membantu membandingkan hunian menggunakan kriteria praktis dan metode Weight Product (WP)."
      },
      detailedDescription: {
        en: "A boarding house discovery and recommendation website that helps users compare accommodation options based on criteria such as price, comfort, location, and facilities, using the Weight Product algorithmic decision-support method.",
        id: "Situs web rekomendasi dan pencarian indekos yang membantu pengguna membandingkan pilihan kamar kos berdasarkan kriteria harga, kenyamanan, lokasi strategis, dan kelengkapan fasilitas menggunakan metode pendukung keputusan Weight Product (WP)."
      },
      technologies: ["PHP", "HTML5", "CSS3", "JavaScript", "MySQL"],
      image: "images/projects/muweb/rekos/rekos1.jpeg",
      mockupLeft: "images/projects/muweb/rekos/rekos2.jpeg",
      mockupRight: "images/projects/muweb/rekos/rekos3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/rekos",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 08. Fragrance Point (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "fragrance-point",
      number: "08",
      title: "Fragrance Point",
      category: "web",
      categoryLabel: {
        en: "Web Development • Fragrance Storefront",
        id: "Pengembangan Web • Toko Parfum Online"
      },
      typeBadge: {
        en: "Fragrance Storefront",
        id: "Etalase Parfum"
      },
      subtitle: {
        en: "E-Commerce Perfume Storefront",
        id: "Etalase E-Commerce Parfum"
      },
      description: {
        en: "A fragrance storefront concept showcasing perfume products, brand storytelling, and a polished browsing experience.",
        id: "Konsep etalase toko parfum yang menampilkan produk wewangian, cerita merek, dan pengalaman belanja yang nyaman."
      },
      detailedDescription: {
        en: "A responsive fragrance storefront concept that presents perfume products through editorial imagery, clear brand messaging, product note breakdowns, and intuitive website navigation.",
        id: "Konsep etalase parfum responsif yang menampilkan produk parfum melalui visual editorial, pesan brand yang kuat, uraian aroma notes produk, dan navigasi situs yang rapi."
      },
      technologies: ["Laravel", "PHP", "Bootstrap", "Composer", "MySQL"],
      image: "images/projects/muweb/fp/fp1.jpeg",
      mockupLeft: "images/projects/muweb/fp/fp2.jpeg",
      mockupRight: "images/projects/muweb/fp/fp3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/Mifta24/Mistify",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 09. Wedding Invitation Website (Web Development)
    // --------------------------------------------------------------------------
    {
      id: "wedding-invitation-website",
      number: "09",
      title: "Wedding Invitation Website",
      category: "web",
      categoryLabel: {
        en: "Web Development • Digital Invitation",
        id: "Pengembangan Web • Undangan Digital"
      },
      typeBadge: {
        en: "Digital Invitation",
        id: "Undangan Digital"
      },
      subtitle: {
        en: "Interactive Client Wedding Invitation",
        id: "Undangan Pernikahan Interaktif Klien"
      },
      description: {
        en: "A responsive digital wedding invitation featuring an elegant visual theme, couple profiles, and event information.",
        id: "Undangan pernikahan digital responsif dengan tema visual elegan, profil kedua mempelai, dan informasi rangkaian acara."
      },
      detailedDescription: {
        en: "A responsive digital wedding invitation website with a refined visual theme, couple profiles, event details, background soundtrack player, and RSVP attendance confirmation presented in a simple, guest-friendly layout.",
        id: "Website undangan pernikahan digital responsif dengan tema visual anggun, profil mempelai, detail waktu dan peta acara, pemutar musik latar, dan konfirmasi kehadiran RSVP yang ramah pengguna."
      },
      technologies: ["HTML5", "CSS3", "JavaScript", "Supabase", "PostgreSQL"],
      image: "images/projects/muweb/ug/ug1.jpeg",
      mockupLeft: "images/projects/muweb/ug/ug2.jpeg",
      mockupRight: "images/projects/muweb/ug/ug3.jpeg",
      mockupType: "desktop",
      githubUrl: "https://github.com/AgungRizkiSaputra/undangan-nikah",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 10. Pockiva (Mobile Apps)
    // --------------------------------------------------------------------------
    {
      id: "pockiva",
      number: "10",
      title: "Pockiva",
      category: "mobile",
      categoryLabel: {
        en: "Mobile Development • Personal Savings & Finance",
        id: "Pengembangan Mobile • Tabungan & Finansial Pribadi"
      },
      typeBadge: {
        en: "Savings Tracker",
        id: "Pelacak Tabungan"
      },
      subtitle: {
        en: "Smart Pocket Savings & Budgeting App",
        id: "Aplikasi Manajemen Anggaran & Tabungan Kantong"
      },
      description: {
        en: "A Flutter personal savings tracker app designed to manage goal-based saving pockets, cash inflows, and disciplined financial targets.",
        id: "Aplikasi tabungan pribadi berbasis Flutter untuk mengelola kantong tabungan terarah, pencatatan arus kas, dan target finansial yang terukur."
      },
      detailedDescription: {
        en: "Pockiva is a modern mobile finance and savings tracking application engineered with Flutter, Dart, Riverpod state management, Supabase cloud sync, and GoRouter. Users can allocate savings into separate purpose-driven 'pockets', track transaction history, monitor progress towards saving goals with dynamic visual charts, and manage daily cash flow seamlessly.",
        id: "Pockiva adalah aplikasi pelacak finansial dan tabungan pribadi modern yang dikembangkan dengan Flutter, Dart, state management Riverpod, sinkronisasi Supabase, dan GoRouter. Pengguna dapat mengalokasikan tabungan ke kantong-kantong khusus sesuai kebutuhan, mencatat riwayat transaksi, memantau persentase target tabungan dengan grafik visual, serta menjaga disiplin keuangan harian."
      },
      technologies: ["Flutter", "Dart", "Riverpod", "Supabase", "GoRouter", "Mobile UI"],
      image: "images/projects/mumobile/pockiva/Pockiva1.jpeg",
      mockupLeft: "images/projects/mumobile/pockiva/Pockiva2.jpeg",
      mockupRight: "images/projects/mumobile/pockiva/Pockiva3.jpeg",
      mockupType: "mobile",
      githubUrl: "https://github.com/AgungRizkiSaputra/Pockiva",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 11. Qoro (Mobile Apps)
    // --------------------------------------------------------------------------
    {
      id: "qoro",
      number: "11",
      title: "Qoro",
      category: "mobile",
      categoryLabel: {
        en: "Mobile & Product Architecture • AI Assistant Ecosystem",
        id: "Mobile & Arsitektur Produk • Ekosistem Asisten AI"
      },
      typeBadge: {
        en: "Product Assistant",
        id: "Asisten Produk"
      },
      subtitle: {
        en: "AI-Powered Project Hub & Telegram PWA",
        id: "Hub Proyek & PWA Berbasis Asisten AI"
      },
      description: {
        en: "An intelligent product architecture assistant ecosystem combining an Expo / React Native Web PWA with a Telegram bot for automated PRD generation and sprint planning.",
        id: "Ekosistem asisten arsitektur produk cerdas yang memadukan PWA Expo / React Native Web dengan bot Telegram untuk pembuatan PRD otomatis dan perencanaan sprint."
      },
      detailedDescription: {
        en: "Qoro is a dual-tier mobile and product discovery platform built using Expo, React Native Web, TypeScript, and Node.js. It bridges idea conception with development execution by allowing creators to converse through a Telegram assistant bot, automatically compiling unstructured feature thoughts into industry-standard Product Requirement Documents (PRD .md) and synchronizing them directly to a live cross-platform web workspace.",
        id: "Qoro adalah platform penemuan dan arsitektur produk modern yang dibangun menggunakan Expo, React Native Web, TypeScript, dan Node.js. Menghubungkan ide konseptual dengan eksekusi teknis dengan memfasilitasi pengguna berdialog melalui bot asisten Telegram, yang secara otomatis menyusun ringkasan fitur menjadi dokumen PRD standar industri dan menyelaraskannya ke workspace web lintas platform."
      },
      technologies: ["Expo", "React Native", "TypeScript", "Tailwind CSS", "Node.js", "Telegram Bot API"],
      image: "images/projects/mumobile/qoro/qoro1.jpeg",
      mockupLeft: "images/projects/mumobile/qoro/qoro2.jpeg",
      mockupRight: "images/projects/mumobile/qoro/qoro3.jpeg",
      mockupType: "mobile",
      githubUrl: "https://github.com/AgungRizkiSaputra/Project-Assistant",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: "https://qoro.vercel.app/",
      liveLabel: { en: "Live Web App / PWA", id: "Kunjungi Web App / PWA" },
      featured: true,
      year: "2026"
    },

    // --------------------------------------------------------------------------
    // 12. QurbanQu Livestock (Mobile Apps)
    // --------------------------------------------------------------------------
    {
      id: "qurbanqu",
      number: "12",
      title: "QurbanQu Livestock",
      category: "mobile",
      categoryLabel: {
        en: "Mobile Development • Livestock Marketplace",
        id: "Pengembangan Mobile • Marketplace Ternak Kurban"
      },
      typeBadge: {
        en: "Marketplace",
        id: "Marketplace"
      },
      subtitle: {
        en: "Transparent Livestock Booking App",
        id: "Aplikasi Pemesanan Ternak Transparan"
      },
      description: {
        en: "A livestock marketplace concept with verified weights, quality filters, transparent pricing, and a clear booking flow.",
        id: "Konsep marketplace hewan ternak dengan bobot terverifikasi, filter mutu, transparansi harga, dan alur pemesanan yang jelas."
      },
      detailedDescription: {
        en: "A mobile livestock marketplace concept designed around a clear purchasing journey, with livestock discovery, transparent health certificates, certified weight data, and a focused booking experience.",
        id: "Konsep marketplace hewan ternak mobile yang dirancang dengan perjalanan transaksi transparan, mencakup pencarian hewan, sertifikasi kesehatan, data bobot terverifikasi, dan alur pemesanan yang terpercaya."
      },
      technologies: ["Flutter", "Dart", "Supabase & PostgreSQL", "Mobile UI"],
      image: "images/projects/mumobile/qurban/q1.jpg",
      mockupLeft: "images/projects/mumobile/qurban/q2.jpg",
      mockupRight: "images/projects/mumobile/qurban/q3.jpg",
      mockupType: "mobile",
      githubUrl: "https://github.com/Gusnaldi99/qurbanku",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: "https://www.figma.com/proto/Pb6H6GwnJpii4D6Z6dSINw/UI-PROJECT-3?node-id=0-1&t=AmooNPbdVSciI6OO-1",
      liveLabel: { en: "Open Figma Prototype", id: "Buka Prototipe Figma" },
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 13. RPS Academic Management (Mobile Apps)
    // --------------------------------------------------------------------------
    {
      id: "rps-academic",
      number: "13",
      title: "RPS Academic Management",
      category: "mobile",
      categoryLabel: {
        en: "Mobile Development • Academic Planning",
        id: "Pengembangan Mobile • Perencanaan Akademik"
      },
      typeBadge: {
        en: "Academic Management",
        id: "Manajemen Akademik"
      },
      subtitle: {
        en: "Curriculum & OBE Course Planner",
        id: "Perencanaan Kurikulum & Mata Kuliah OBE"
      },
      description: {
        en: "A mobile academic planning app for managing semester course plans, approval status, and program-level learning outcomes.",
        id: "Aplikasi perencanaan akademik mobile untuk mengelola Rencana Pembelajaran Semester (RPS), status persetujuan, dan capaian pembelajaran prodi."
      },
      detailedDescription: {
        en: "A mobile interface for managing semester learning plans (RPS), including curriculum approval tracking, course plan catalogs, and a comprehensive overview of Outcome-Based Education (OBE) learning outcomes.",
        id: "Antarmuka mobile untuk mengelola Rencana Pembelajaran Semester (RPS), mencakup pelacakan persetujuan kurikulum dosen, daftar silabus mata kuliah, dan rekap capaian pembelajaran berbasis OBE."
      },
      technologies: ["Flutter", "Dart", "Supabase & PostgreSQL", "Mobile UI"],
      image: "images/projects/mumobile/rps/rps1.jpg",
      mockupLeft: "images/projects/mumobile/rps/rps2.jpg",
      mockupRight: "images/projects/mumobile/rps/rps3.jpg",
      mockupType: "mobile",
      githubUrl: "https://github.com/AgungRizkiSaputra/apps_obe",
      githubLabel: { en: "GitHub Repository", id: "Repositori GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 14. Headline Hub (Mobile Apps)
    // --------------------------------------------------------------------------
    {
      id: "headline-hub",
      number: "14",
      title: "Headline Hub",
      category: "mobile",
      categoryLabel: {
        en: "Mobile Development • News App",
        id: "Pengembangan Mobile • Aplikasi Berita"
      },
      typeBadge: {
        en: "News Reader",
        id: "Pembaca Berita"
      },
      subtitle: {
        en: "Minimalist News Reader",
        id: "Aplikasi Pembaca Berita Minimalis"
      },
      description: {
        en: "A Flutter news app concept with clear typography, category browsing, and a smooth reading experience.",
        id: "Konsep aplikasi berita Flutter dengan tipografi yang jelas, penelusuran kategori, dan pengalaman membaca yang nyaman."
      },
      detailedDescription: {
        en: "A cross-platform news app concept developed with Flutter, designed around clear editorial typography, multi-category feed exploration, and an uninterrupted mobile reading experience.",
        id: "Konsep aplikasi berita lintas platform dengan Flutter, dirancang dengan tipografi editorial bersih, eksplorasi berita multi-kategori, dan pengalaman membaca yang nyaman tanpa gangguan."
      },
      technologies: ["Flutter", "Dart", "News API", "Mobile UI"],
      image: "images/projects/mumobile/news/3.png",
      mockupLeft: "images/projects/mumobile/news/3.png",
      mockupRight: "images/projects/mumobile/news/3.png",
      mockupType: "mobile",
      githubUrl: "https://github.com/AgungRizkiSaputra",
      githubLabel: { en: "GitHub Profile", id: "Profil GitHub" },
      liveUrl: null,
      liveLabel: null,
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 15. The Global Vote (UI/UX Design)
    // --------------------------------------------------------------------------
    {
      id: "the-global-vote",
      number: "15",
      title: "The Global Vote",
      category: "design",
      categoryLabel: {
        en: "UI/UX Design • Digital Voting",
        id: "Desain UI/UX • Pemungutan Suara Digital"
      },
      typeBadge: {
        en: "Digital Voting",
        id: "Voting Digital"
      },
      subtitle: {
        en: "Civic Participation Design System",
        id: "Sistem Desain Partisipasi Publik"
      },
      description: {
        en: "A mobile voting experience focused on candidate discovery, clear ballot choices, and accessible election information.",
        id: "Pengalaman voting mobile yang berfokus pada penelusuran kandidat, pilihan surat suara yang jelas, dan info pemilu yang mudah dipahami."
      },
      detailedDescription: {
        en: "A digital voting app design concept that helps voters explore candidates, review election manifestos, and move through a clear, transparent ballot selection flow with accessibility best practices.",
        id: "Konsep desain aplikasi pemungutan suara digital yang membantu pemilih mempelajari profil kandidat, meninjau visi-misi pemilu, dan menyelesaikan proses pemilihan suara yang transparan dan mudah diakses."
      },
      technologies: ["Figma", "Design Systems", "Prototyping", "Mobile UI"],
      image: "images/projects/mumobile/gv/gv1.jpg",
      mockupLeft: "images/projects/mumobile/gv/gv2.jpg",
      mockupRight: "images/projects/mumobile/gv/gv3.jpg",
      mockupType: "mobile",
      githubUrl: null,
      githubLabel: null,
      liveUrl: "https://www.figma.com/design/AWUDhniQbWTFXUgRx5j3l8/UAS-RPL?node-id=0-1&p=f&t=Wwsp8seo8RxokQrU-0",
      liveLabel: { en: "Open Figma Prototype", id: "Buka Prototipe Figma" },
      featured: false,
      year: "2025"
    },

    // --------------------------------------------------------------------------
    // 16. RzResto (UI/UX Design)
    // --------------------------------------------------------------------------
    {
      id: "rzresto",
      number: "16",
      title: "RzResto",
      category: "design",
      categoryLabel: {
        en: "UI/UX Design • Restaurant Ordering",
        id: "Desain UI/UX • Pemesanan Restoran"
      },
      typeBadge: {
        en: "Restaurant Ordering",
        id: "Pemesanan Restoran"
      },
      subtitle: {
        en: "Restaurant Menu & Table Booking",
        id: "Menu Restoran & Reservasi Meja"
      },
      description: {
        en: "A restaurant ordering app concept with a welcoming entry screen, account access, and a streamlined dining experience.",
        id: "Konsep aplikasi pemesanan restoran dengan antarmuka menyambut, akses akun, dan pengalaman santap yang ringkas."
      },
      detailedDescription: {
        en: "A mobile restaurant app design concept introducing the RzResto brand experience with interactive menu showcases, dish customization, order staging, and table reservation flows.",
        id: "Konsep desain aplikasi restoran mobile yang memperkenalkan pengalaman merek RzResto dengan etalase menu interaktif, kustomisasi pesanan, dan alur reservasi meja yang praktis."
      },
      technologies: ["Figma", "UI/UX Design", "Wireframing", "Interaction Design"],
      image: "images/projects/mumobile/rz/rz1.jpg",
      mockupLeft: "images/projects/mumobile/rz/rz2.jpg",
      mockupRight: "images/projects/mumobile/rz/rz3.jpg",
      mockupType: "mobile",
      githubUrl: null,
      githubLabel: null,
      liveUrl: "https://www.figma.com/design/dw44CiHGuIeTXGmCcM70Zw/UAS-UI-UX?t=Wwsp8seo8RxokQrU-0",
      liveLabel: { en: "Open Figma Prototype", id: "Buka Prototipe Figma" },
      featured: false,
      year: "2025"
    }
  ];

  // Expose to global window
  if (typeof window !== "undefined") {
    window.PORTFOLIO_PROJECTS = projects;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = projects;
  }
})();
