/**
 * ============================================================================
 * AGUNG RIZKI SAPUTRA — CLEAN WHITE INTERACTIVE PORTFOLIO
 * High-performance, error-free interactive logic with Scroll Expansion
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  
  // Expanded Complete Bilingual Dictionary (Item 1)
  const masterIdDictionary = {
    "AGUNG": "AGUNG",
    "RIZKI": "RIZKI",

    "PT Secunity Mitra Teknologi • Tangerang": "PT Secunity Mitra Teknologi • Tangerang",

    "All Projects": "Semua Proyek",
    "All Projects (16) →": "Semua Proyek (16) →",
    "All Projects (16) &rarr;": "Semua Proyek (16) →",

    "Agung Rizki Saputra — Creative Developer & UI/UX Engineer": "Agung Rizki Saputra — Pengembang Kreatif & Insinyur UI/UX",

    "holding a bachelor’s degree in": "yang meraih gelar sarjana dalam",
    ". My focus spans modern web ecosystems, cross-platform mobile engineering, and design systems execution.": ". Fokus saya mencakup ekosistem web modern, rekayasa mobile lintas platform, dan implementasi sistem desain.",
    "that are performant, accessible, and grounded in clean architectural principles.": "yang berkinerja tinggi, aksesibel, dan berlandaskan prinsip arsitektur yang bersih.",
    "Bridging conceptual interface design with production engineering, I build digital experiences in": "Menjembatani desain antarmuka konseptual dengan rekayasa produksi, saya membangun pengalaman digital dalam",
    "With hands-on security assessment experience from vulnerability auditing and penetration testing during professional internships, I engineer frontend architectures with an innate defense-in-depth mindset — ensuring robust input verification, resilient data flows, and uncompromised DOM integrity.": "Dengan pengalaman langsung dalam asesmen keamanan dari audit kerentanan dan penetration testing selama magang profesional, saya merekayasa arsitektur frontend dengan pola pikir pertahanan berlapis (defense-in-depth) — memastikan verifikasi input yang kokoh, aliran data yang tangguh, dan integritas DOM yang terjamin.",
    "Multi-tenant digital wedding invitation SaaS allowing couples to select responsive templates, generate unique guest URLs, and track live RSVP submissions.": "SaaS undangan pernikahan digital multi-tenant yang memungkinkan pasangan memilih template responsif, membuat URL tamu unik, dan memantau konfirmasi kehadiran RSVP secara langsung.",
    "Cross-platform mobile personal finance application built with Flutter and Riverpod state architecture, enabling pocket-based savings segmentation and telemetry.": "Aplikasi keuangan pribadi mobile cross-platform yang dibangun dengan Flutter dan arsitektur state Riverpod, menyediakan segmentasi tabungan berbasis kantong dan analitik.",
    "Dual-tier product workspace integrating an Expo / React Native Web PWA with a conversational Telegram bot for rapid Product Requirement Document (PRD) generation.": "Workspace produk dual-tier yang mengintegrasikan PWA Expo / React Native Web dengan bot percakapan Telegram untuk penyusunan Dokumen Kebutuhan Produk (PRD) secara cepat.",
    "Corporate industrial procurement web portal connecting enterprise clients with certified industrial distributors via automated digital Request for Quotation (RFQ).": "Portal web pengadaan industri korporat yang menghubungkan klien enterprise dengan distributor industri tersertifikasi melalui Permintaan Penawaran Harga (RFQ) digital otomatis.",
    "Event curation and instant digital ticketing portal engineered with responsive dynamic category filters, real-time schedule grids, and QR-code issuance.": "Portal kurasi acara dan tiket digital instan yang dirancang dengan filter kategori dinamis yang responsif, jadwal real-time, dan penerbitan tiket berformat QR-code.",
    "A school learning management platform with dedicated dashboards for administrators, teachers, and students to manage classes, coursework, exams, and progress.": "Platform manajemen pembelajaran sekolah dengan dasbor khusus untuk administrator, guru, dan siswa dalam mengelola kelas, materi pelajaran, ujian, dan progres belajar.",
    "A corporate B2B procurement portal connecting industrial clients with verified suppliers through structured catalog browsing and digital RFQ workflows.": "Portal pengadaan B2B korporat yang menghubungkan klien industri dengan pemasok terverifikasi melalui katalog terstruktur dan alur kerja RFQ digital.",
    "A responsive digital wedding invitation featuring an elegant visual theme, couple profiles, soundtrack player, and RSVP event information.": "Undangan pernikahan digital responsif yang menampilkan tema visual elegan, profil pasangan, pemutar musik latar, dan informasi acara RSVP.",
    "A livestock marketplace concept with verified animal weights, quality health filters, transparent pricing, and a clear booking flow.": "Konsep marketplace hewan ternak dengan bobot hewan terverifikasi, filter kesehatan berkualitas, harga transparan, dan alur pemesanan yang jelas.",
    "A mobile academic planning app for managing semester course plans, approval status, and program-level learning outcomes.": "Aplikasi perencanaan akademik mobile untuk mengelola rencana perkuliahan semester, status persetujuan, dan capaian pembelajaran program.",
    "A Flutter news application designed around clean typography, multi-category feed browsing, and a smooth reading experience.": "Aplikasi berita Flutter yang dirancang dengan tipografi bersih, penjelajahan feed multi-kategori, dan pengalaman membaca yang nyaman.",
    "A mobile voting experience focused on candidate discovery, clear ballot choices, accessible voting flows, and election info.": "Pengalaman pemungutan suara mobile yang berfokus pada pengenalan kandidat, pilihan surat suara yang jelas, alur voting yang aksesibel, dan informasi pemilihan.",
    "A restaurant ordering app concept with a welcoming entry screen, streamlined menu browsing, dish customization, and reservation flow.": "Konsep aplikasi pemesanan restoran dengan layar pembuka yang menarik, penjelajahan menu yang ringkas, kustomisasi hidangan, dan alur reservasi.",
    "Campus Dev Lab — JokiSkripsiku is a full-featured academic and software consultation marketplace built with Next.js 14 App Router, TypeScript, and Supabase PostgreSQL. It provides a secure escrow settlement system (Rekber Direct Settlement), dynamic order status tracking, mentor service catalogs across engineering disciplines, and direct consultation channels to ensure academic project success.": "Campus Dev Lab — JokiSkripsiku adalah marketplace konsultasi akademik dan perangkat lunak lengkap yang dibangun dengan Next.js 14 App Router, TypeScript, dan Supabase PostgreSQL. Platform ini menyediakan sistem penyelesaian escrow aman (Rekber Direct Settlement), pelacakan status pesanan dinamis, katalog layanan mentor lintas disiplin teknik, dan saluran konsultasi langsung untuk menjamin keberhasilan proyek akademik.",
    "Loopa is an expressive, modern consumer-to-consumer fashion marketplace platform developed using Next.js 14, React 18, TypeScript, Tailwind CSS, and Supabase SSR. It incorporates playful, tactile UI motion, instant search and categorization, multi-image product showcases, and a streamlined transaction flow designed for the next generation of online fashion buyers and sellers.": "Loopa adalah platform marketplace fashion antarkonsumen (C2C) yang ekspresif dan modern, dikembangkan menggunakan Next.js 14, React 18, TypeScript, Tailwind CSS, dan Supabase SSR. Platform ini memadukan animasi UI interaktif, pencarian dan kategorisasi instan, showcase produk multiberkas gambar, serta alur transaksi yang ringkas bagi generasi baru pembeli dan penjual fashion online.",
    "Nikahku is a multi-tenant digital wedding invitation SaaS platform built with Next.js, React, TypeScript, Tailwind CSS, and Supabase. Couples can select from an elegant catalog of responsive wedding templates, customize bride & groom profiles, generate personalized guest attendance invitations, track RSVPs with real-time greetings, and manage digital gift registries effortlessly.": "Nikahku adalah platform SaaS undangan pernikahan digital multi-tenant yang dibangun menggunakan Next.js, React, TypeScript, Tailwind CSS, dan Supabase. Pasangan dapat memilih dari katalog template pernikahan responsif yang elegan, menyesuaikan profil kedua mempelai, membuat undangan kehadiran tamu yang dipersonalisasi, memantau RSVP beserta ucapan selamat secara langsung, dan mengelola amplop digital secara praktis.",
    "Pockiva is a modern mobile finance and savings tracking application engineered with Flutter, Dart, Riverpod state management, Supabase cloud sync, and GoRouter. Users can allocate savings into separate purpose-driven 'pockets', track transaction history, monitor progress towards saving goals with dynamic visual charts, and manage daily cash flow seamlessly.": "Pockiva adalah aplikasi pelacak keuangan dan tabungan mobile modern yang dirancang dengan Flutter, Dart, manajemen state Riverpod, sinkronisasi cloud Supabase, dan GoRouter. Pengguna dapat mengalokasikan tabungan ke dalam kantong-kantong terpisah sesuai tujuan finansial, mencatat riwayat transaksi, memantau kemajuan target tabungan dengan diagram visual dinamis, serta mengelola arus kas harian secara rapi.",
    "Qoro is a dual-tier mobile and product discovery platform built using Expo, React Native Web, TypeScript, and Node.js. It bridges idea conception with development execution by allowing creators to converse through a Telegram assistant bot, automatically compiling unstructured feature thoughts into industry-standard Product Requirement Documents (PRD .md) and synchronizing them directly to a live cross-platform web workspace.": "Qoro adalah platform penemuan produk dan mobile dual-tier yang dibangun menggunakan Expo, React Native Web, TypeScript, dan Node.js. Platform ini menjembatani gagasan ide dengan eksekusi pengembangan melalui bot asisten percakapan Telegram, secara otomatis menyusun pemikiran fitur yang tidak terstruktur menjadi Dokumen Kebutuhan Produk (PRD .md) berstandar industri dan menyinkronkannya langsung ke workspace web cross-platform yang aktif.",
    "Archive": "Arsip",
    "MAIN PORTFOLIO": "PORTOFOLIO UTAMA",
    "Project Catalogue (16)": "Katalog Proyek (16)",
    "Primary Navigation": "Navigasi Utama",
    "Agung Rizki Saputra Home": "Beranda Agung Rizki Saputra",
    "Available for opportunities": "Tersedia untuk peluang kerja",
    "Desktop Navigation": "Navigasi Desktop",
    "Language selection": "Pilihan bahasa",
    "Open Navigation Menu": "Buka Menu Navigasi",
    "Close menu": "Tutup menu",
    "Previous Project": "Proyek Sebelumnya",
    "Next Project": "Proyek Selanjutnya",
    "Close Modal": "Tutup Modal",
    "Top ↑": "Atas ↑",
    "Top &uarr;": "Atas ↑",
    "Main Portfolio ↑": "Portofolio Utama ↑",
    "Main Portfolio &uarr;": "Portofolio Utama ↑",
    "Velmora Niaga — Industrial Procurement Portal": "Velmora Niaga — Portal Pengadaan Industri",
    "Web Development • B2B Procurement": "Pengembangan Web • Pengadaan B2B",
    "Web Development • Event Platform": "Pengembangan Web • Platform Acara",
    "UI/UX Design • Digital Voting": "Desain UI/UX • Pemungutan Suara Digital",
    "UI/UX Design • Restaurant Ordering": "Desain UI/UX • Pemesanan Restoran",
    "Software Engineering • Institut Teknologi dan Bisnis Bina Sarana Global": "Teknik Informatika • Institut Teknologi dan Bisnis Bina Sarana Global",
    "Rekayasa Perangkat Lunak • SMKN 5 Kab. Tangerang": "Rekayasa Perangkat Lunak • SMKN 5 Kab. Tangerang",
    "© 2026 AGUNG RIZKI SAPUTRA. ALL RIGHTS RESERVED.": "© 2026 AGUNG RIZKI SAPUTRA. HAK CIPTA DILINDUNGI.",
    "agungriskisaputra64@gmail.com": "agungriskisaputra64@gmail.com",
    "© 2026 Agung Rizki Saputra": "© 2026 Agung Rizki Saputra",
    "AGUNG RIZKI": "AGUNG RIZKI",
    "SAPUTRA": "SAPUTRA",
    "NAV": "NAV",
    "web": "web",
    "mobile": "mobile",
    "design": "desain",
    "HTML5": "HTML5",
    "CSS3": "CSS3",
    "React": "React",
    "Tailwind": "Tailwind",
    "React Native": "React Native",
    "Expo": "Expo",
    "PostgreSQL": "PostgreSQL",
    "Supabase": "Supabase",
    "Git": "Git",
    "GitHub": "GitHub",
    "Docker": "Docker",
    "Linux": "Linux",
    "Burp Suite": "Burp Suite",
    "OWASP Top 10": "OWASP Top 10",
    "Python": "Python",
    "Next.js 14": "Next.js 14",
    "React 18": "React 18",
    "Supabase SSR": "Supabase SSR",
    "Lucide React": "Lucide React",
    "Escrow Rekber": "Rekber Escrow",
    "Mobile": "Mobile",
    "Riverpod": "Riverpod",
    "GoRouter": "GoRouter",
    "Mobile & AI": "Mobile & AI",
    "Telegram Bot": "Telegram Bot",
    "Rekos": "Rekos",
    "LMS Pintar administrator, teacher, and student dashboards": "Dasbor administrator, guru, dan siswa LMS Pintar",
    "JokiSkripsiku academic marketplace screens": "Tampilan layar marketplace akademik JokiSkripsiku",
    "Loopa C2C fashion marketplace screens": "Tampilan layar marketplace fashion C2C Loopa",
    "Nikahku digital wedding invitation platform screens": "Tampilan layar platform undangan pernikahan digital Nikahku",
    "EventKu ticketing and discovery website screens": "Tampilan layar website tiket dan penemuan EventKu",
    "Rekos boarding house finder screens": "Tampilan layar pencari kamar kos Rekos",
    "Pockiva savings and finance tracker screens": "Tampilan layar pelacak keuangan dan tabungan Pockiva",
    "Qoro Quran recitation screens": "Tampilan layar aplikasi Qoro",
    "QurbanQu livestock marketplace screens": "Tampilan layar marketplace hewan qurban QurbanQu",
    "RPS academic course management screens": "Tampilan layar manajemen rencana perkuliahan RPS",
    "Headline Hub news discovery screens": "Tampilan layar portal berita Headline Hub",
    "The Global Vote digital voting screens": "Tampilan layar pemungutan suara digital The Global Vote",
    "RzResto restaurant reservation screens": "Tampilan layar reservasi restoran RzResto",

    "Software Engineer": "Software Engineer",
    "Software Engineer & Creative Developer": "Software Engineer & Creative Developer",
    "AVAILABLE FOR FULL-TIME & CONTRACTS": "TERSEDIA UNTUK FULL-TIME & KONTRAK",
    "Primary Discipline •": "Disiplin Utama •",
    "Informatics Engineering graduate focused on building performant web applications, rigorous design systems in": "Lulusan Teknik Informatika yang berfokus membangun aplikasi web berkinerja tinggi, sistem desain yang terstruktur di",
    "Figma, and defensive secure coding architectures.": "Figma, serta arsitektur pengkodean aman yang defensif.",
    "Explore Featured Works": "Jelajahi Karya Unggulan",
    "Featured Works.": "Karya Unggulan.",
    "Featured Projects.": "Proyek Unggulan.",
    "Featured Works": "Karya Unggulan",
    "Featured Projects": "Proyek Unggulan",
    "Featured Works Showcase": "Karya Unggulan",
    "ARS • 2026": "ARS • 2026",
    "JAKARTA • GMT+7": "JAKARTA • GMT+7",
    "Archive (16) →": "Arsip (16) →",
    "Next.js • TypeScript • Supabase": "Next.js • TypeScript • Supabase",
    "Multi-portal learning management system featuring segregated operational dashboards for administrators,": "Sistem manajemen pembelajaran multi-portal dengan dashboard operasional terpisah untuk administrator,",
    "instructors, and students with robust progress auditing.": "pengajar, dan siswa dengan audit progres belajar yang komprehensif.",
    "Live →": "Live Web →",
    "Next.js 14 • Tailwind • PostgreSQL": "Next.js 14 • Tailwind • PostgreSQL",
    "Academic consultation and software engineering marketplace connecting university students with verified": "Marketplace konsultasi akademik dan rekayasa perangkat lunak yang menghubungkan mahasiswa dengan mentor terverifikasi,",
    "mentors, incorporating escrow rekber payment settlement.": "dilengkapi sistem penyelesaian pembayaran rekber escrow aman.",
    "Next.js 14 • Supabase SSR • React 18": "Next.js 14 • Supabase SSR • React 18",
    "Loopa — Fashion & Thrift Platform": "Loopa — Platform Fashion & Thrift",
    "Contemporary fashion thrift marketplace engineered with rapid server-side filtering, verified seller": "Marketplace thrift fashion modern yang dibangun dengan pemfilteran server-side cepat, etalase profil",
    "profile storefronts, and tactile interaction design.": "penjual terverifikasi, dan desain interaksi yang intuitif.",
    "Digital Invitation Platform": "Platform Undangan Digital",
    "Nikahku — Digital Invitation System": "Nikahku — Sistem Undangan Digital",
    "Multi-tenant digital wedding invitation SaaS allowing couples to select responsive templates, generate": "SaaS undangan pernikahan digital multi-tenant yang memungkinkan pasangan memilih template responsif, menghasilkan",
    "unique guest URLs, and track live RSVP submissions.": "tautan unik tamu, dan melacak konfirmasi kehadiran RSVP secara langsung.",
    "Mobile Finance Application": "Aplikasi Keuangan Mobile",
    "Flutter • Dart • Riverpod • Supabase": "Flutter • Dart • Riverpod • Supabase",
    "Pockiva — Smart Savings Pocket": "Pockiva — Dompet Tabungan Cerdas",
    "Cross-platform mobile personal finance application built with Flutter and Riverpod state architecture,": "Aplikasi keuangan pribadi mobile lintas platform yang dibangun dengan arsitektur state Flutter dan Riverpod,",
    "enabling pocket-based savings segmentation and telemetry.": "memungkinkan segmentasi tabungan berbasis kantong dan pelacakan anggaran.",
    "AI ASSISTANT & PWA": "ASISTEN AI & PWA",
    "Expo • React Native • Telegram API": "Expo • React Native • Telegram API",
    "Qoro — Product Architecture Assistant": "Qoro — Asisten Arsitektur Produk",
    "Dual-tier product workspace integrating an Expo / React Native Web PWA with a conversational Telegram bot": "Ruang kerja produk dua tingkat yang mengintegrasikan PWA Expo / React Native Web dengan bot percakapan Telegram",
    "for rapid Product Requirement Document (PRD) generation.": "untuk pembuatan Dokumen Persyaratan Produk (PRD) secara cepat.",
    "B2B Procurement Portal": "Portal Pengadaan B2B",
    "Tailwind CSS • JavaScript • RFQ Engine": "Tailwind CSS • JavaScript • RFQ Engine",
    "Velmora Niaga — Industrial Procurement": "Velmora Niaga — Pengadaan Industri",
    "Corporate industrial procurement web portal connecting enterprise clients with certified industrial": "Portal web pengadaan industri korporat yang menghubungkan klien enterprise dengan distributor industri",
    "distributors via automated digital Request for Quotation (RFQ).": "tersertifikasi melalui sistem Permintaan Penawaran Harga (RFQ) digital otomatis.",
    "Event & Ticketing System": "Sistem Event & Tiket",
    "JavaScript • Tailwind CSS • REST APIs": "JavaScript • Tailwind CSS • REST APIs",
    "EventKu — Discovery & Ticketing": "EventKu — Penjelajahan & Tiket Event",
    "Event curation and instant digital ticketing portal engineered with responsive dynamic category filters,": "Portal kurasi acara dan tiket digital instan yang dirancang dengan filter kategori dinamis responsif,",
    "real-time schedule grids, and QR-code issuance.": "jadwal waktu nyata, dan penerbitan tiket kode QR resmi.",
    "Aesthetic Poise Meets": "Keseimbangan Estetika Berpadu",
    "Defensive Engineering.": "Rekayasa Defensif.",
    "Aesthetic Poise Meets Defensive Engineering.": "Keseimbangan Estetika Berpadu Rekayasa Defensif.",
    "INFORMATICS ENG.": "TEKNIK INFORMATIKA",
    "ALUMNI 2026": "ALUMNI 2026",
    "ALUMNI INFORMATICS ENG.": "ALUMNI TEKNIK INFORMATIKA",
    "CLASS OF 2026": "ANGKATAN 2026",
    "I am a": "Saya adalah seorang",
    "holding a": "dengan gelar",
    "bachelor’s degree in": "sarjana di bidang",
    "Informatics Engineering": "Teknik Informatika",
    ". My focus spans": ". Fokus saya mencakup",
    "modern web ecosystems, cross-platform mobile engineering, and design systems execution.": "ekosistem web modern, rekayasa mobile lintas platform, dan implementasi sistem desain.",
    "Bridging conceptual interface design with production engineering, I build digital experiences in": "Menjembatani desain antarmuka konseptual dengan rekayasa produksi, saya membangun pengalaman digital dengan",
    "Next.js, React, TypeScript, and Flutter": "Next.js, React, TypeScript, dan Flutter",
    "that are performant,": "yang berkinerja tinggi,",
    "accessible, and grounded in clean architectural principles.": "aksesibel, dan berlandaskan prinsip arsitektur yang bersih.",
    "With hands-on security assessment experience from vulnerability auditing and penetration testing during": "Dengan pengalaman langsung dalam asesmen keamanan dari audit kerentanan dan penetration testing selama",
    "professional internships, I engineer frontend architectures with an innate defense-in-depth mindset —": "magang profesional, saya merekayasa arsitektur frontend dengan pola pikir pertahanan mendalam —",
    "ensuring robust input verification, resilient data flows, and uncompromised DOM integrity.": "memastikan verifikasi input yang kokoh, aliran data yang tangguh, dan integritas DOM yang terjaga.",
    "UI/UX Systems": "Sistem UI/UX",
    "Deliberate Wireframing": "Wireframing Terstruktur",
    "Design systems, interactive user journeys, and component token structures built in Figma.": "Sistem desain, alur pengguna interaktif, dan struktur token komponen yang dibangun di Figma.",
    "Frontend Architecture": "Arsitektur Frontend",
    "Frontend Engineering": "Rekayasa Frontend",
    "Lightweight, accessible DOM architectures using modern Next.js 14, React, and Flutter.": "Arsitektur DOM yang ringan dan aksesibel menggunakan Next.js 14 modern, React, dan Flutter.",
    "Defensive Security": "Keamanan Defensif",
    "Security Auditing": "Audit Keamanan",
    "Penetration testing fundamentals, OWASP defensive practices, and input verification.": "Fundamental penetration testing, praktik defensif OWASP, dan verifikasi input data.",
    "Technology": "Teknologi",
    "Stack.": "Stack.",
    "Technology Stack.": "Stack Teknologi.",
    "INTERACTIVE DRAG CANVAS • FREELY MOVABLE TOKENS": "CANVAS DRAG INTERAKTIF • TOKEN DAPAT DIGESER BEBAS",
    "Career": "Perjalanan",
    "Trajectory.": "Karir.",
    "Career Trajectory.": "Perjalanan Karir.",
    "Track 01": "Jalur 01",
    "Work Experience & Technical Roles.": "Pengalaman Kerja & Peran Teknis.",
    "Track 02": "Jalur 02",
    "Education History & Qualifications.": "Riwayat Pendidikan & Kualifikasi.",
    "FEB 2026 — JUN 2026": "FEB 2026 — JUN 2026",
    "PT Secunity Mitra Teknologi • Jakarta": "PT Secunity Mitra Teknologi • Jakarta",
    "Conducted web application penetration testing, vulnerability discovery, and authored remediation audit": "Melakukan penetration testing aplikasi web, penemuan kerentanan, dan menyusun laporan audit remediasi",
    "reports prioritizing OWASP threat mitigation.": "dengan memprioritaskan mitigasi ancaman OWASP.",
    "SEP 2025 — NOV 2025": "SEP 2025 — NOV 2025",
    "SMK Mitra Permata • Tangerang": "SMK Mitra Permata • Tangerang",
    "Instructed 10th-grade vocational computing students in foundational UX research, wireframing workflows, and": "Mengajar siswa SMK kelas 10 dalam riset dasar UX, alur kerja wireframing, dan",
    "interactive prototype delivery using Figma.": "pembuatan prototipe interaktif menggunakan Figma.",
    "MAY 2022 — JUL 2022": "MEI 2022 — JUL 2022",
    "PT Interkayu Nusantara • Tangerang": "PT Interkayu Nusantara • Tangerang",
    "Collaborated on production lines covering material selection, quality control, and standard operational": "Berkolaborasi pada lini produksi meliputi seleksi material, kontrol kualitas, dan prosedur",
    "procedures in industrial manufacturing.": "operasional standar dalam manufaktur industri.",
    "2022 — 2026 • DEGREE": "2022 — 2026 • SARJANA",
    "Software Engineering • Institut Teknologi dan Bisnis": "Teknik Informatika • Institut Teknologi dan Bisnis",
    "Bina Sarana": "Bina Sarana",
    "Global": "Global",
    "Comprehensive curriculum focused on Software Engineering, Relational Database Systems, Network Architecture,": "Kurikulum komprehensif berfokus pada Rekayasa Perangkat Lunak, Sistem Database Relasional, Arsitektur Jaringan,",
    "and Defensive Cyber Systems.": "dan Sistem Siber Defensif.",
    "2019 — 2022 • VOCATIONAL": "2019 — 2022 • SMK",
    "Rekayasa Perangkat Lunak • SMKN 5 Kab.": "Rekayasa Perangkat Lunak • SMKN 5 Kab.",
    "Tangerang": "Tangerang",
    "Computer and Network Engineering vocational diploma with technical competencies in Linux server": "Ijazah kejuruan Rekayasa Perangkat Lunak dengan kompetensi teknis dalam administrasi server Linux,",
    "administration, TCP/IP networking, and hardware diagnostics.": "jaringan TCP/IP, dan diagnostik perangkat keras.",
    "Let's Build Something": "Mari Bangun Sesuatu yang",
    "Exceptional.": "Luar Biasa.",
    "Let's Build Something Exceptional.": "Mari Bangun Sesuatu yang Luar Biasa.",
    "Available for full-time frontend and full-stack software development positions, UI/UX systems design contracts,": "Tersedia untuk posisi pengembangan software frontend dan full-stack penuh waktu, kontrak desain sistem UI/UX,",
    "and technical collaborations.": "dan kolaborasi teknis.",
    "Direct Communication Channel": "Saluran Komunikasi Langsung",
    "Send Mail →": "Kirim Email →",
    "Inspect Specs": "Lihat Spesifikasi",
    "Main Portfolio": "Portofolio Utama",
    "Works Archive": "Arsip Karya",
    "16 Projects": "16 Proyek",
    "Curated Works Archive • 2026": "Arsip Karya Pilihan • 2026",
    "All Projects (16)": "Semua Proyek (16)",
    "Web Development (9)": "Pengembangan Web (9)",
    "Mobile Apps (5)": "Aplikasi Mobile (5)",
    "UI/UX Design (2)": "Desain UI/UX (2)",
    "Filter By:": "Filter Berdasarkan:",
    "Showing 16 of 16 Projects": "Menampilkan 16 dari 16 Proyek",
    "[ Showing 16 of 16 Projects ]": "[ Menampilkan 16 dari 16 Proyek ]",
    "[ Total: 16 Web, Mobile & UI/UX": "[ Total: 16 Proyek Web, Mobile & UI/UX",
    "Projects ]": "]",
    "[ Total: 16 Web, Mobile & UI/UX Projects ]": "[ Total: 16 Proyek Web, Mobile & UI/UX ]",
    "Explore web development, cross-platform mobile apps, and UI/UX design work with the technology foundation": "Jelajahi proyek pengembangan web, aplikasi mobile lintas platform, dan desain UI/UX beserta fondasi teknologi",
    "behind each project.": "di balik setiap proyek.",
    "Featured Web": "Web Unggulan",
    "Featured Mobile": "Mobile Unggulan",
    "Prototyping": "Prototipe",
    "News Reader": "Pembaca Berita",
    "Code": "Kode",
    "Figma →": "Figma →",
    "Prototype →": "Prototipe →",
    "Top ↑": "Ke Atas ↑",
    "Main Portfolio ↑": "Portofolio Utama ↑",

    "Works": "Karya",
    "Profile": "Profil",
    "Capabilities": "Kemampuan",
    "Experience": "Pengalaman",
    "Archive (16)": "Arsip (16)",
    "Initiate Contact": "Hubungi Saya",
    "Home": "Beranda",
    "Contact": "Kontak",
    "Curated Works": "Karya Terpilih",
    "Curated Works Catalogue": "Katalog Karya Terkurasi",
    "Curated Works Archive • 2026": "Arsip Karya Terkurasi • 2026",
    "Back to Main Portfolio": "Kembali ke Portofolio Utama",
    "All Projects (16)": "Semua Proyek (16)",
    "Web Development (9)": "Pengembangan Web (9)",
    "Mobile Apps (5)": "Aplikasi Mobile (5)",
    "UI/UX Design (2)": "Desain UI/UX (2)",
    "Filter Projects By:": "Filter Proyek Berdasarkan:",
    "Filter By:": "Saring Berdasarkan:",
    "[ Total: 16 Web, Mobile & UI/UX Projects ]": "[ Total: 16 Proyek Web, Mobile & UI/UX ]",
    "[ Showing 16 of 16 Projects ]": "[ Menampilkan 16 dari 16 Proyek ]",
    "[ Showing 9 of 16 Projects ]": "[ Menampilkan 9 dari 16 Proyek ]",
    "[ Showing 5 of 16 Projects ]": "[ Menampilkan 5 dari 16 Proyek ]",
    "[ Showing 2 of 16 Projects ]": "[ Menampilkan 2 dari 16 Proyek ]",
    "AVAILABLE FOR FULL-TIME & CONTRACTS": "TERSEDIA UNTUK FULL-TIME & KONTRAK",
    "[ 2026 INFORMATICS ENG. GRADUATE ]": "[ LULUSAN TEKNIK INFORMATIKA 2026 ]",
    "CREATIVE DEVELOPER • UI/UX SPECIALIST • SYSTEM ARCHITECT": "PENGEMBANG KREATIF • SPESIALIS UI/UX • ARSITEK SISTEM",
    "Primary Discipline •": "Disiplin Utama •",
    "Creative Developer": "Pengembang Kreatif",
    "Frontend Engineer": "Frontend Engineer",
    "UI/UX Systems Designer": "Desainer Sistem UI/UX",
    "Defensive Cyber Security": "Keamanan Siber Defensif",
    "Full-Stack Web Architect": "Arsitek Web Full-Stack",
    "Mobile App Engineer": "Software Engineer Mobile",
    "Informatics Engineering graduate focused on building performant web applications, rigorous design systems in Figma, and defensive secure coding architectures.": "Lulusan Teknik Informatika yang berfokus pada pembangunan aplikasi web berkinerja tinggi, sistem desain presisi di Figma, dan arsitektur pengkodean aman defensif.",
    "Explore Curated Works": "Jelajahi Karya Terpilih",
    "Download Curriculum Vitae": "Unduh Curriculum Vitae",
    "Projects Completed": "Proyek Selesai",
    "B.Sc. In Informatics": "Sarjana Komputer (S.Kom)",
    "Field Experiences": "Pengalaman Industri",
    "JAKARTA • GMT+7": "JAKARTA • GMT+7",
    "Selected Works": "Karya Pilihan",
    "Selected Works.": "Karya Pilihan.",
    "Archive (16) →": "Arsip (16) →",
    "Slide left/right or click blurred adjacent cards to bring into center focus": "Geser kanan/kiri atau klik kartu di samping untuk memusatkan tampilan",
    "Web Architecture": "Arsitektur Web",
    "Inspect Specs": "Lihat Spesifikasi",
    "Code": "Kode",
    "Live →": "Kunjungi Web →",
    "LMS Pintar — Academic Platform": "LMS Pintar — Portal Manajemen Akademik",
    "Multi-portal learning management system featuring segregated operational dashboards for administrators, instructors, and students with robust progress auditing.": "Sistem manajemen pembelajaran multi-portal dengan dashboard operasional terpisah untuk administrator, guru, dan siswa yang dilengkapi pelacakan progres belajar.",
    "Escrow Marketplace": "Marketplace Rekber Escrow",
    "JokiSkripsiku — Campus Dev Lab": "JokiSkripsiku — Campus Dev Lab",
    "Academic consultation and software engineering marketplace connecting university students with verified mentors, incorporating escrow rekber payment settlement.": "Platform konsultasi akademik dan rekayasa perangkat lunak yang menghubungkan mahasiswa dengan mentor terverifikasi, dilengkapi sistem rekber escrow.",
    "Fashion E-Commerce": "E-Commerce Fashion",
    "Loopa — Fashion & Thrift Platform": "Loopa — Marketplace Fashion & Thrift",
    "Contemporary fashion thrift marketplace engineered with rapid server-side filtering, verified seller profile storefronts, and tactile interaction design.": "Marketplace fashion antarkonsumen modern dengan filter sisi server yang cepat, etalase penjual terverifikasi, dan desain interaksi taktil.",
    "Digital Wedding Platform": "Platform Undangan Digital",
    "Nikahku — Digital SaaS Invitation": "Nikahku — SaaS Undangan Pernikahan",
    "Multi-theme digital wedding invitation SaaS featuring automated guest URL generation, live RSVP confirmations, and integrated digital envelope payments.": "Platform SaaS undangan pernikahan digital multi-tema dengan generator tautan nama tamu otomatis, buku tamu RSVP real-time, dan amplop digital.",
    "Mobile Financial Manager": "Aplikasi Finansial Mobile",
    "Pockiva — Pocket Budgeting": "Pockiva — Manajemen Keuangan Kantong",
    "Cross-platform personal finance mobile app engineered with Flutter, Riverpod state container, and Supabase cloud persistence for goal-oriented budgeting.": "Aplikasi tabungan dan finansial pribadi modern berbasis Flutter, state management Riverpod, dan Supabase untuk perencanaan target keuangan.",
    "AI Assistant & PWA": "Asisten AI & PWA",
    "Qoro — Intelligent Product Assistant": "Qoro — Ekosistem Asisten Produk AI",
    "Product discovery and requirements engineering suite linking an Expo React Native Web client with an automated Telegram assistant for instant PRD generation.": "Platform penemuan dan arsitektur produk yang memadukan Expo React Native Web dengan bot asisten Telegram untuk pembuatan PRD otomatis.",
    "B2B Procurement & Profile": "Pengadaan B2B & Korporat",
    "Velmora Niaga Nusantara": "PT Velmora Niaga Nusantara",
    "Comprehensive corporate multi-category industrial B2B supply portal with verified equipment catalogues and streamlined Request for Quotation (RFQ) pipelines.": "Portal pengadaan industri B2B korporat multi-kategori dengan katalog perlengkapan industri terverifikasi dan alur Request for Quotation (RFQ) digital.",
    "Event Booking & E-Ticketing": "Pemesanan Tiket & Event",
    "Event-ku — Ticket System": "Event-ku — Sistem Tiket & Event",
    "Full-featured event exploration platform with schedule timelines, tier selection, and instantaneous QR code e-ticket validation for attendees.": "Platform penelusuran event modern dengan jadwal interaktif, pemilihan jenis tiket, dan penerbitan tiket elektronik berbasis validasi kode QR.",
    "View Complete Project Archive (16)": "Lihat Seluruh Arsip Proyek (16)",
    "Explore all 16 projects": "Jelajahi seluruh 16 proyek",
    "Professional Profile": "Profil Profesional",
    "Engineering Philosophy.": "Filosofi Rekayasa Perangkat Lunak.",
    "Informatics Engineering background bridging modern frontend architecture, robust UI/UX systems in Figma, and defensive security protocols.": "Latar belakang Teknik Informatika yang memadukan arsitektur frontend modern, sistem UI/UX presisi di Figma, dan protokol keamanan siber defensif.",
    "I am an Informatics Engineering graduate who builds digital products at the intersection of frontend engineering, design systems, and defensive security.": "Saya adalah lulusan Teknik Informatika yang membangun produk digital pada titik temu antara rekayasa frontend, sistem desain, dan keamanan siber defensif.",
    "My workflow focuses on writing clean, accessible code, designing systematic interfaces in Figma, and maintaining security awareness throughout development.": "Alur kerja saya berfokus pada penulisan kode yang bersih dan aksesibel, perancangan antarmuka sistematis di Figma, serta penerapan standar keamanan di setiap tahap pengembangan.",
    "Core Technical Pillars": "Pilar Teknis Utama",
    "Pillar 01": "Pilar 01",
    "Web Engineering": "Rekayasa Web",
    "Building responsive, accessible web applications with clean code principles, component-driven development, and strong typing in TypeScript.": "Membangun aplikasi web responsif dan aksesibel dengan prinsip kode bersih, arsitektur berbasis komponen, dan sistem tipe data yang kuat di TypeScript.",
    "Pillar 02": "Pilar 02",
    "Design Systems": "Sistem Desain",
    "Designing accessible, scalable user interfaces in Figma with atomic components, consistent typography, color tokens, and interactive micro-prototypes.": "Merancang antarmuka pengguna yang terukur dan aksesibel di Figma dengan komponen atomik, tipografi konsisten, token warna, dan prototipe interaktif.",
    "Pillar 03": "Pilar 03",
    "Security Awareness": "Kesadaran Keamanan",
    "Integrating defensive security practices, vulnerability identification, input sanitation, and OWASP Top 10 awareness into frontend architectures.": "Mengintegrasikan praktik keamanan defensif, identifikasi celah keamanan, sanitasi input pengguna, dan kesadaran OWASP Top 10 ke dalam arsitektur aplikasi.",
    "Core Competencies & Toolchain": "Kompetensi Utama & Alat Kerja",
    "Technology Stack.": "Teknologi & Alat Kerja.",
    "Interactive stack arena. Drag and scatter tokens anywhere across the canvas.": "Kanvas stack interaktif. Geser, tumpuk, dan acak token ke mana saja di dalam area canvas.",
    "Re-Scatter Tokens": "Acak Ulang Token",
    "SMKN 5 Kab. Tangerang": "SMKN 5 Kab. Tangerang",
    "Institut Teknologi dan Bisnis Bina Sarana Global": "Institut Teknologi dan Bisnis Bina Sarana Global",
    "Portfolio Home": "Beranda Portofolio",
    "Main Portfolio ↑": "Portofolio Utama ↑",
    "Project Details": "Detail Proyek",
    "INTERACTIVE DRAG CANVAS • FREELY MOVABLE TOKENS": "KANVAS INTERAKTIF • GESER & TUMPUK BEBAS",
    "Career Ledger": "Catatan Karier",
    "Career Ledger.": "Catatan Karier.",
    "Chronological record of employment, mentorship, and degree attainment.": "Catatan kronologis pengalaman kerja profesional, mentorship, dan riwayat pendidikan formal.",
    "Professional Track": "Jalur Profesional",
    "Work Experience & Technical Roles.": "Pengalaman Kerja & Peran Teknis.",
    "Academic Foundation": "Fondasi Akademik",
    "Education History & Qualifications.": "Riwayat Pendidikan & Gelar Akademik.",
    "Security Intern": "Intern Keamanan Siber",
    "UI/UX Design Mentor": "Mentor Desain UI/UX",
    "Production Intern": "Intern Produksi",
    "Bachelor of Informatics Engineering": "Sarjana Komputer (S.Kom) Teknik Informatika",
    "PT Secunity Mitra Teknologi • Jakarta": "PT Secunity Mitra Teknologi • Jakarta",
    "SMK Mitra Permata • Tangerang": "SMK Mitra Permata • Tangerang",
    "PT Interkayu Nusantara • Tangerang": "PT Interkayu Nusantara • Tangerang",
    "S.Kom. • University Level": "S.Kom. • Jenjang Strata 1",
    "S.Kom. • Institut Teknologi dan Bisnis Bina Sarana Global": "S.Kom. • Institut Teknologi dan Bisnis Bina Sarana Global",
    "Conducted web application penetration testing, vulnerability discovery, and authored remediation audit reports prioritizing OWASP threat mitigation.": "Melakukan penetration testing aplikasi web, identifikasi celah keamanan, dan menyusun laporan audit remediasi dengan prioritas mitigasi ancaman OWASP.",
    "Instructed 10th-grade vocational computing students in foundational UX research, wireframing workflows, and interactive prototype delivery using Figma.": "Mengajar siswa SMK jurusan komputer dalam riset UX dasar, pembuatan wireframe sistematis, dan pengembangan prototipe interaktif menggunakan Figma.",
    "Collaborated on production lines covering material selection, quality control, and standard operational procedures in industrial manufacturing.": "Bekerja sama dalam lini produksi industri manufaktur yang mencakup pemilihan material, kontrol kualitas, dan prosedur operasional standar.",
    "Comprehensive curriculum focused on Software Engineering, Relational Database Systems, Network Architecture, and Defensive Cyber Systems.": "Kurikulum komprehensif yang berfokus pada Rekayasa Perangkat Lunak, Sistem Basis Data Relasional, Arsitektur Jaringan, dan Sistem Keamanan Siber Defensif.",
    "Vocational High School Diploma": "Sekolah Menengah Kejuruan (SMK)",
    "Computer & Network Engineering • SMKN 5 Kab. Tangerang": "Teknik Komputer & Jaringan • SMKN 5 Kab. Tangerang",
    "Computer and Network Engineering vocational diploma with technical competencies in Linux server administration, TCP/IP networking, and hardware diagnostics.": "Ijazah kejuruan Teknik Komputer dan Jaringan dengan kompetensi teknis dalam administrasi server Linux, jaringan TCP/IP, dan pemeliharaan perangkat keras.",
    "DIRECT CONTACT": "KONTAK LANGSUNG",
    "Let's Build Something Exceptional.": "Mari Membangun Karya Luar Biasa.",
    "Available for full-time frontend and full-stack software development positions, UI/UX systems design contracts, and technical collaborations.": "Terbuka untuk posisi full-time software developer, kontrak desain sistem UI/UX, serta kolaborasi rekayasa teknis.",
    "Direct Communication Channel": "Saluran Komunikasi Langsung",
    "Copy Address": "Salin Email",
    "Copied!": "Tersalin!",
    "Send Mail →": "Kirim Email →",
    "GITHUB REPOSITORIES": "REPOSITORI GITHUB",
    "LINKEDIN NETWORK": "JARINGAN LINKEDIN",
    "INSTAGRAM PROFILE": "PROFIL INSTAGRAM",
    "DOSSIER SPECIFICATION • ARCHIVE RECORD": "SPESIFIKASI DOSSIER • REKOR ARSIP",
    "VERIFIED PRODUCTION SYSTEM": "SISTEM PRODUKSI TERVERIFIKASI",
    "VERIFIED PRODUCTION SYSTEM • DEFENSIF SECURE CODING": "SISTEM PRODUKSI TERVERIFIKASI • PENGKODEAN AMAN DEFENSIF",
    "ESC KEY TO CLOSE": "TEKAN ESC UNTUK MENUTUP",
    "Close Dossier": "Tutup Dossier",
    "Key Technical Highlights": "Sorotan Teknis Utama",
    "Verification & Links": "Verifikasi & Tautan",
    "Verification & External Links": "Tautan Eksternal & Verifikasi",
    "Launch Live Project": "Jalankan Proyek Live",
    "Inspect Repository": "Periksa Repositori",
    "Open Live Deployment": "Kunjungi Web Live",
    "View Source Repository": "Buka Repositori GitHub",
    "Open Figma Prototype": "Buka Prototipe Figma",
    "Download APK Release": "Unduh Rilis APK",
    "Live Preview / Deployed": "Pratinjau Live / Terpasang",
    "View Project Details": "Lihat Detail Proyek"
  };

  const languageCopy = {
    ...masterIdDictionary,
    "Agung Rizki Saputra | Creative Developer & UI/UX Designer": "Agung Rizki Saputra | Developer Kreatif & Desainer UI/UX",
    "Portfolio of Agung Rizki Saputra — Creative Developer and UI/UX Designer. Informatics Engineering graduate crafting clean, secure, and user-centric web applications.": "Portofolio Agung Rizki Saputra — Developer Kreatif dan Desainer UI/UX. Lulusan Teknik Informatika yang membangun aplikasi web yang rapi, aman, dan berpusat pada pengguna.",
    "All Projects | Agung Rizki Saputra": "Semua Proyek | Agung Rizki Saputra",
    "Explore web and mobile projects by Agung Rizki Saputra, including learning platforms, mobile apps, and responsive websites.": "Jelajahi proyek web dan aplikasi mobile Agung Rizki Saputra, termasuk platform pembelajaran, aplikasi mobile, dan situs web responsif.",
    "Main Navigation": "Navigasi Utama",
    "Home": "Beranda",
    "About": "Tentang",
    "About Me": "Tentang Saya",
    "Skills": "Keahlian",
    "Skills & Tech": "Keahlian & Teknologi",
    "Projects": "Proyek",
    "Capabilities": "Kemampuan",
    "Works": "Karya",
    "Profile": "Profil",
    "Experience": "Pengalaman",
    "Re-Scatter Stack": "Acak Ulang Stack",
    "Interactive stack arena. Drag and scatter tokens anywhere across the canvas.": "Arena stack interaktif. Geser dan acak token ke mana saja di dalam area canvas.",
    "Core Competencies & Toolchain": "Kompetensi Utama & Alat Kerja",
    "INTERACTIVE DRAG CANVAS • FREELY MOVABLE TOKENS": "KANVAS GESER INTERAKTIF • TOKEN BEBAS DIGERAKKAN",
    "Re-Scatter Tokens": "Acak Ulang Token",
    "Interactive Physics Arena: Click, drag, and fling any technology token freely across the canvas": "Arena Fisika Interaktif: Klik, geser, dan lemparkan token teknologi secara bebas di atas kanvas",
    "Let's Build Something Exceptional.": "Mari Membangun Karya Luar Biasa.",
    "Direct Contact": "Kontak Langsung",
    "Selected Works": "Karya Pilihan",
    "Slide left/right or click blurred adjacent cards to bring into center focus": "Geser kiri/kanan atau klik kartu di samping untuk memindahkannya ke fokus tengah",
    "Inspect Specs": "Lihat Spesifikasi",
    "Selected Work": "Karya Pilihan",
    "Experience": "Pengalaman",
    "Contact": "Kontak",
    "Let's Talk": "Mari Berbicara",
    "Toggle Navigation Menu": "Buka/Tutup Menu Navigasi",
    "Mobile Navigation": "Navigasi Mobile",
    "Close Mobile Menu": "Tutup Menu Mobile",
    "All Projects Archive (16)": "Arsip Semua Proyek (16)",
    "All Projects Archive (12)": "Arsip Semua Proyek (16)",
    "All Projects Archive (9)": "Arsip Semua Proyek (16)",
    "Available for Full-Time & Freelance • 2026": "Terbuka untuk Kerja Penuh Waktu & Freelance • 2026",
    "Specializing in": "Berfokus pada",
    "Informatics Engineering graduate with a strong focus on": "Lulusan Teknik Informatika dengan fokus kuat pada",
    "Web Development": "Pengembangan Web",
    "UI/UX Design": "Desain UI/UX",
    "Secure Coding principles": "Prinsip Secure Coding",
    ". Building functional, responsive web experiences with deliberate visual poise.": ". Membangun pengalaman web yang fungsional, responsif, dan dirancang dengan cermat.",
    "View Featured Work": "Lihat Karya Pilihan",
    "Download CV": "Unduh CV",
    "Get in Touch": "Hubungi Saya",
    "Projects Built": "Proyek Dibuat",
    "B.Sc. Graduate": "Lulusan S.Kom.",
    "Work Experiences": "Pengalaman Kerja",
    "Creative Dev • 2026": "Developer Kreatif • 2026",
    "Scroll to About section": "Gulir ke bagian Tentang",
    "Scroll to explore": "Gulir untuk menjelajah",
    "// 01 • Profile & Philosophy": "// 01 • Profil & Filosofi",
    "Crafting digital products where aesthetic poise meets secure, functional engineering.": "Menciptakan produk digital yang memadukan estetika, keamanan, dan rekayasa yang fungsional.",
    "Agung Rizki Saputra Profile": "Profil Agung Rizki Saputra",
    "Informatics Eng. '26": "Teknik Informatika '26",
    "I am a Bachelor’s degree holder in": "Saya merupakan pemegang gelar Sarjana",
    "I am a graduate of a bachelor’s degree program in the field of": "Saya adalah lulusan program sarjana di bidang",
    "Informatics Engineering": "Teknik Informatika",
    "with a deep passion for Web Development, UI/UX Design, and Cybersecurity. My work centers on creating web applications that are not merely interactive and aesthetically refined, but also performant, responsive, and grounded in secure coding principles.": "dengan minat besar pada Pengembangan Web, Desain UI/UX, dan Keamanan Siber. Saya berfokus menciptakan aplikasi web yang interaktif dan menarik, sekaligus berkinerja baik, responsif, serta menerapkan prinsip secure coding.",
    "Having conducted vulnerability testing and web penetration testing during my security internship, I approach every frontend architecture with heightened awareness of user data integrity, robust validation, and clean information hierarchy.": "Pengalaman menguji kerentanan dan melakukan penetration testing web selama magang keamanan membuat saya lebih memperhatikan integritas data pengguna, validasi yang kuat, dan hierarki informasi yang jelas dalam setiap arsitektur frontend.",
    "I am experienced in turning complex workflows into intuitive wireframes and interactive prototypes with": "Saya berpengalaman mengubah alur kerja yang kompleks menjadi wireframe intuitif dan prototipe interaktif menggunakan",
    ", and translating them into responsive code using": ", lalu menerjemahkannya menjadi kode responsif menggunakan",
    "Deliberate UI/UX": "UI/UX yang Terencana",
    "User-first wireframes, interactive prototypes, and design systems built in Figma.": "Wireframe yang mengutamakan pengguna, prototipe interaktif, dan sistem desain yang dibuat di Figma.",
    "Modern Web Craft": "Kreasi Web Modern",
    "Responsive layouts, clean semantic code, and lightweight DOM interactions.": "Tata letak responsif, kode semantik yang rapi, dan interaksi DOM yang ringan.",
    "Security Mindset": "Pola Pikir Keamanan",
    "Practical penetration testing foundations and defensive coding standards.": "Dasar penetration testing praktis dan standar defensive coding.",
    "// 02 • Technical Capabilities": "// 02 • Kemampuan Teknis",
    "Tools, technologies &": "Perangkat, teknologi &",
    "engineering stack.": "stack rekayasa perangkat lunak.",
    "Proficiencies categorized by development lifecycle, from visual research and user flow prototyping to frontend execution and security testing.": "Keahlian dikelompokkan berdasarkan siklus pengembangan, mulai dari riset visual dan prototipe alur pengguna hingga implementasi frontend dan pengujian keamanan.",
    "01 • Proficiency": "01 • Kemahiran",
    "02 • Proficiency": "02 • Kemahiran",
    "03 • Proficiency": "03 • Kemahiran",
    "04 • Proficiency": "04 • Kemahiran",
    "Advanced": "Mahir",
    "Intermediate": "Menengah",
    "01 • Frontend": "01 • Frontend",
    "Frontend Development": "Pengembangan Frontend",
    "03 • Mobile": "03 • Mobile",
    "Mobile Development": "Pengembangan Mobile",
    "Cross-Platform": "Lintas Platform",
    "Mobile UX": "UX Mobile",
    "02 • Systems": "02 • Sistem",
    "Backend & Database": "Backend & Basis Data",
    "RESTful APIs": "API RESTful",
    "Web Servers": "Server Web",
    "Local Persistence & Sync": "Penyimpanan Lokal & Sinkronisasi",
    "04 • Design & Security": "04 • Desain & Keamanan",
    "Design & Security": "Desain & Keamanan",
    "Wireframing": "Pembuatan Wireframe",
    "Pentesting": "Penetration Testing",
    "Secure Coding": "Secure Coding",
    "// 03 • Selected Work": "// 03 • Karya Pilihan",
    "Featured": "Pilihan",
    "Projects.": "Proyek.",
    "LMS Pintar dashboards for admin, teacher, and student": "Dashboard LMS Pintar untuk admin, guru, dan siswa",
    "LMS Pintar teacher dashboard": "Dashboard guru LMS Pintar",
    "LMS Pintar student dashboard": "Dashboard siswa LMS Pintar",
    "LMS Pintar administrator dashboard": "Dashboard administrator LMS Pintar",
    "01 / Featured Web": "01 / Web Pilihan",
    "LMS Pintar": "LMS Pintar",
    "An integrated academic portal with dedicated dashboards for administrators, teachers, and students to manage courses, classes, assignments, exams, and learning progress.": "Portal akademik terpadu dengan dashboard khusus bagi administrator, guru, dan siswa untuk mengelola mata pelajaran, kelas, tugas, ujian, dan perkembangan belajar.",
    "View LMS Pintar project details": "Lihat detail proyek LMS Pintar",
    "View Project Details": "Lihat Detail Proyek",
    "QurbanQu mobile app screens": "Layar aplikasi mobile QurbanQu",
    "QurbanQu livestock browsing screen": "Layar penelusuran hewan ternak QurbanQu",
    "QurbanQu payment details screen": "Layar detail pembayaran QurbanQu",
    "QurbanQu welcome screen": "Layar sambutan QurbanQu",
    "02 / Mobile": "02 / Aplikasi Mobile",
    "QurbanQu Livestock": "QurbanQu Livestock",
    "A livestock marketplace concept with verified weights, quality filters, transparent pricing, and a clear booking flow.": "Konsep marketplace hewan kurban dengan bobot terverifikasi, filter kualitas, harga transparan, dan alur pemesanan yang jelas.",
    "View QurbanQu Livestock project details": "Lihat detail proyek QurbanQu Livestock",
    "View Details": "Lihat Detail",
    "Headline Hub news app screens": "Layar aplikasi berita Headline Hub",
    "03 / Mobile": "03 / Aplikasi Mobile",
    "Headline Hub": "Headline Hub",
    "A Flutter news app concept with clear typography, category browsing, and a smooth reading experience.": "Konsep aplikasi berita Flutter dengan tipografi yang jelas, penelusuran kategori, dan pengalaman membaca yang nyaman.",
    "View Headline Hub project details": "Lihat detail proyek Headline Hub",
    "Explore more selected projects.": "Jelajahi karya pilihan lainnya.",
    "Browse all 16 web, mobile, and UI/UX projects, with filters to explore each category.": "Jelajahi 16 proyek web, mobile, dan UI/UX, gunakan filter untuk melihat setiap kategori.",
    "Browse all 12 web, mobile, and UI/UX projects, with filters to explore each category.": "Jelajahi 16 proyek web, mobile, dan UI/UX, gunakan filter untuk melihat setiap kategori.",
    "Browse all 9 web and mobile projects, with filters to explore each category.": "Jelajahi 16 proyek web, mobile, dan UI/UX, gunakan filter untuk melihat setiap kategori.",
    "Explore All 16 Projects": "Jelajahi Semua 16 Proyek",
    "Explore All 12 Projects": "Jelajahi Semua 16 Proyek",
    "Explore All 9 Projects": "Jelajahi Semua 16 Proyek",
    "// 04 • Milestones & Background": "// 04 • Perjalanan & Latar Belakang",
    "Career path &": "Perjalanan karier &",
    "academic journey.": "akademik.",
    "Experiences": "Pengalaman",
    "Study Levels": "Jenjang Pendidikan",
    "Work History": "Riwayat Kerja",
    "Professional Experience": "Pengalaman Profesional",
    "Feb 2026 — Jun 2026 • Fulltime Internship": "Feb 2026 — Jun 2026 • Magang Penuh Waktu",
    "Security Intern": "Intern Keamanan Siber",
    "Cybersecurity": "Keamanan Siber",
    "Conducted penetration testing and vulnerability analysis on web applications and systems. Identified potential attack vectors and authored actionable risk reports with remediation recommendations.": "Melakukan penetration testing dan analisis kerentanan pada aplikasi web dan sistem. Mengidentifikasi potensi jalur serangan serta menyusun laporan risiko dan rekomendasi perbaikan yang dapat ditindaklanjuti.",
    "Penetration Testing": "Penetration Testing",
    "Vulnerability Analysis": "Analisis Kerentanan",
    "Web Security": "Keamanan Web",
    "Risk Reporting": "Pelaporan Risiko",
    "Sep 2025 — Nov 2025 • Mentorship": "Sep 2025 — Nov 2025 • Mentoring",
    "UI/UX Design Mentor": "Mentor Desain UI/UX",
    "Formulated curriculum and guided Grade 10 vocational students in foundational UI/UX methodologies using Figma. Mentored through wireframing, component structuring, and interactive prototype delivery.": "Menyusun kurikulum dan membimbing siswa SMK kelas 10 dalam dasar metodologi UI/UX menggunakan Figma, mulai dari wireframing, penyusunan komponen, hingga pembuatan prototipe interaktif.",
    "Figma Mentoring": "Mentoring Figma",
    "Design Systems": "Sistem Desain",
    "Curriculum Design": "Perancangan Kurikulum",
    "May 2022 — Jul 2022 • Industrial Internship": "Mei 2022 — Jul 2022 • Magang Industri",
    "Production Intern": "Intern Produksi",
    "Manufacturing": "Manufaktur",
    "Actively participated in manufacturing operations from raw timber selection to quality finishing and coating, collaborating with floor teams to maintain target output and production standards.": "Berpartisipasi dalam operasional manufaktur, mulai dari pemilihan kayu hingga finishing dan pelapisan, serta berkolaborasi menjaga target produksi dan standar kualitas.",
    "Operations": "Operasional",
    "Quality Control": "Kontrol Kualitas",
    "Team Coordination": "Koordinasi Tim",
    "Academic Background": "Latar Belakang Akademik",
    "Education History": "Riwayat Pendidikan",
    "Bachelor of Informatics Engineering": "Sarjana Teknik Informatika",
    "S.Kom. • University Level": "S.Kom. • Tingkat Universitas",
    "Highest Degree": "Pendidikan Tertinggi",
    "Focus": "Fokus",
    "Web Dev": "Pengembangan Web",
    "Mobile Dev": "Pengembangan Mobile",
    "Vocational High (SMK)": "Sekolah Menengah Kejuruan (SMK)",
    "Programming languages, web authoring, algorithmic problem solving, dan interface design foundations.": "Dasar bahasa pemrograman, pembuatan web, pemecahan masalah algoritmik, dan desain antarmuka.",
    "Web Authoring": "Pembuatan Web",
    "Algorithms": "Algoritma",
    "Junior High (SMP)": "Sekolah Menengah Pertama (SMP)",
    "Digital Media": "Media Digital",
    "Elementary School (SD)": "Sekolah Dasar (SD)",
    "Get in Touch • Open for Collaboration": "Hubungi Saya • Terbuka untuk Kolaborasi",
    "Have a project or opportunity?": "Punya proyek atau peluang?",
    "Let's build something remarkable.": "Mari ciptakan sesuatu yang istimewa.",
    "Currently available for full-time frontend and web development positions, UI/UX design contracts, or interesting technical collaborations.": "Saat ini terbuka untuk posisi frontend dan pengembangan web penuh waktu, kontrak desain UI/UX, atau kolaborasi teknis yang menarik.",
    "Fast response • typically within 24 hours": "Respons cepat • biasanya dalam 24 jam",
    "Send a Direct Message": "Kirim Pesan Langsung",
    "Click to copy email address or open directly in your mail client:": "Klik untuk menyalin alamat email atau membukanya di aplikasi email:",
    "Email Address": "Alamat Email",
    "Copy": "Salin",
    "Send": "Kirim",
    "Location: Indonesia 🇮🇩": "Lokasi: Indonesia 🇮🇩",
    "Timezone: GMT+7": "Zona Waktu: GMT+7",
    "Repositories & code projects": "Repositori & proyek kode",
    "Professional network & profile": "Jaringan & profil profesional",
    "Creative visuals & updates": "Karya visual & pembaruan",
    "All rights reserved.": "Hak cipta dilindungi.",
    "Back to top ↑": "Kembali ke atas ↑",
    "Scroll back to top": "Gulir kembali ke atas",
    "Project Preview": "Pratinjau Proyek",
    "Close Project Modal": "Tutup Jendela Proyek",
    "Live Preview / Deployed": "Pratinjau Langsung / Terpasang",
    "View on GitHub": "Lihat di GitHub",
    "Agung Rizki Saputra • Portfolio 2026": "Agung Rizki Saputra • Portofolio 2026",
    "Close Preview": "Tutup Pratinjau",
    "Project Showcase": "Sorotan Proyek",
    "Featured Project": "Proyek Pilihan",
    "View Repository": "Lihat Repositori",
    "Open Figma Prototype": "Buka Prototipe Figma",
    "Live Deployed Web": "Situs Web Aktif",
    "Download APK Release": "Unduh Rilis APK",
    "Flutter Repository": "Repositori Flutter",
    "GitHub Repository": "Repositori GitHub",
    "GitHub Profile": "Profil GitHub",
    "View Project Screen": "Lihat Tampilan Proyek",
    "Web Development": "Pengembangan Web",
    "Mobile Development": "Pengembangan Mobile",
    "Learning Management System": "Sistem Manajemen Pembelajaran",
    "Livestock Marketplace": "Marketplace Hewan Ternak",
    "Cross-Platform": "Lintas Platform",
    "News App": "Aplikasi Berita",
    "Academic Management": "Manajemen Akademik",
    "Digital Voting": "Pemungutan Suara Digital",
    "Restaurant Ordering": "Pemesanan Restoran",
    "Fragrance Storefront": "Etalase Parfum",
    "Accommodation Finder": "Pencari Hunian",
    "Digital Invitation": "Undangan Digital",
    "Learning Platform": "Platform Pembelajaran",
    "Marketplace": "Marketplace",
    "Interface Design": "Desain Antarmuka",
    "A school learning management platform with dedicated dashboards for administrators, teachers, and students to manage classes, coursework, exams, and learning progress.": "Platform manajemen pembelajaran sekolah dengan dashboard khusus bagi administrator, guru, dan siswa untuk mengelola kelas, materi, ujian, dan perkembangan belajar.",
    "A school learning management platform with dedicated dashboards for administrators, teachers, and students. Administrators manage users, classes, subjects, schedules, exams, and announcements; teachers organize learning materials, assignments, and grades; students access lessons, coursework, exams, and learning progress in one portal.": "Platform manajemen pembelajaran sekolah dengan dashboard khusus bagi administrator, guru, dan siswa. Administrator mengelola pengguna, kelas, mata pelajaran, jadwal, ujian, dan pengumuman; guru mengatur materi, tugas, dan nilai; siswa mengakses pelajaran, tugas, ujian, serta perkembangan belajar dalam satu portal.",
    "A mobile livestock marketplace concept designed around a clear purchasing journey, with livestock discovery, transparent product details, and a focused booking experience.": "Konsep marketplace hewan ternak dengan alur pembelian yang jelas, pencarian ternak, detail produk transparan, dan pengalaman pemesanan yang terarah.",
    "A cross-platform news app concept developed with Flutter, designed around clear typography, category browsing, and an easy-to-follow reading experience.": "Konsep aplikasi berita lintas platform yang dibuat dengan Flutter, dengan tipografi jelas, penelusuran kategori, dan pengalaman membaca yang mudah diikuti.",
    "A digital voting app concept that helps voters explore candidates, review election information, and move through a clear ballot selection flow.": "Konsep aplikasi pemungutan suara digital yang membantu pemilih mengenal kandidat, meninjau informasi pemilu, dan memilih melalui alur yang jelas.",
    "A mobile interface for managing semester learning plans (RPS), including approval tracking, course plan lists, and an overview of program learning outcomes.": "Antarmuka mobile untuk mengelola Rencana Pembelajaran Semester (RPS), termasuk pelacakan persetujuan, daftar rencana mata kuliah, dan ringkasan capaian pembelajaran program.",
    "A restaurant ordering app concept with a welcoming entry screen, account access, and a streamlined dining experience.": "Konsep aplikasi pemesanan restoran dengan layar pembuka yang ramah, akses akun, dan pengalaman bersantap yang praktis.",
    "A fragrance storefront concept showcasing perfume products, brand storytelling, and a polished browsing experience.": "Konsep etalase parfum yang menampilkan produk, cerita merek, dan pengalaman penelusuran yang menarik.",
    "A boarding house recommendation website that helps people compare accommodation using practical criteria and the Weight Product method.": "Situs rekomendasi kos yang membantu pengguna membandingkan hunian berdasarkan kriteria praktis dan metode Weighted Product.",
    "A responsive digital wedding invitation featuring an elegant visual theme, couple profiles, and event information.": "Undangan pernikahan digital responsif dengan tema visual elegan, profil pasangan, dan informasi acara.",
    "LMS Pintar — Academic Management Portal": "LMS Pintar — Portal Manajemen Akademik",
    "QurbanQu mobile app screens": "Layar aplikasi mobile QurbanQu",
    "Headline Hub news app mockup": "Mockup aplikasi berita Headline Hub",
    "Global Vote mobile app screens": "Layar aplikasi mobile Global Vote",
    "Global Vote candidate selection screen": "Layar pemilihan kandidat Global Vote",
    "Global Vote voting screen": "Layar pemungutan suara Global Vote",
    "Global Vote home screen": "Layar beranda Global Vote",
    "RPS academic management app screens": "Layar aplikasi manajemen akademik RPS",
    "RPS course approval overview": "Ringkasan persetujuan mata kuliah RPS",
    "RPS course plan list": "Daftar rencana mata kuliah RPS",
    "RPS academic dashboard": "Dashboard akademik RPS",
    "RzResto mobile app screens": "Layar aplikasi mobile RzResto",
    "RzResto sign-in screen": "Layar masuk RzResto",
    "RzResto restaurant menu screen": "Layar menu restoran RzResto",
    "RzResto welcome screen": "Layar sambutan RzResto",
    "Fragrance Point website screens": "Layar situs web Fragrance Point",
    "Fragrance Point product page": "Halaman produk Fragrance Point",
    "Fragrance Point website content section": "Bagian konten situs Fragrance Point",
    "Fragrance Point home page": "Halaman utama Fragrance Point",
    "Rekos boarding recommendation website screens": "Layar situs rekomendasi kos Rekos",
    "Rekos accommodation recommendations": "Rekomendasi hunian Rekos",
    "Rekos accommodation information": "Informasi hunian Rekos",
    "Rekos home page": "Halaman utama Rekos",
    "Wedding invitation website screens": "Layar situs undangan pernikahan",
    "Wedding invitation details section": "Bagian detail undangan pernikahan",
    "Wedding invitation event information": "Informasi acara undangan pernikahan",
    "Wedding invitation opening screen": "Layar pembuka undangan pernikahan",
    "All Projects | Agung Rizki Saputra": "Semua Proyek | Agung Rizki Saputra",
    "Archive Navigation": "Navigasi Arsip",
    "Back to Portfolio": "Kembali ke Portofolio",
    "Back to Main Portfolio": "Kembali ke Halaman Utama",
    "Portfolio": "Portofolio",
    "Curated Works Archive • 2026": "Arsip Karya Pilihan • 2026",
    "// Curated Works Catalogue": "// Katalog Karya Pilihan",
    "All": "Semua",
    "All.": "Semua.",
    "[ Total: 16 Web, Mobile & UI/UX Projects ]": "[ Total: 16 Proyek Web, Mobile & UI/UX ]",
    "[ Total: 12 Web, Mobile & UI/UX Projects ]": "[ Total: 16 Proyek Web, Mobile & UI/UX ]",
    "[ Total: 09 Web, Mobile & UI/UX Projects ]": "[ Total: 16 Proyek Web, Mobile & UI/UX ]",
    "Explore web development, cross-platform mobile apps, and UI/UX design work with the technology foundation behind each project.": "Jelajahi karya pengembangan web, aplikasi mobile lintas platform, dan desain UI/UX beserta teknologi yang digunakan.",
    "Filter By:": "Filter:",
    "All Projects (16)": "Semua Proyek (16)",
    "All Projects (12)": "Semua Proyek (16)",
    "All Projects (9)": "Semua Proyek (16)",
    "Web Development (9)": "Pengembangan Web (9)",
    "Web Development (6)": "Pengembangan Web (9)",
    "Web Development (4)": "Pengembangan Web (9)",
    "Mobile Apps (5)": "Aplikasi Mobile (5)",
    "Mobile Apps (4)": "Aplikasi Mobile (5)",
    "Mobile Apps (3)": "Aplikasi Mobile (5)",
    "UI/UX Design (2)": "Desain UI/UX (2)",
    "React Server/Client": "React Server/Client",
    "Supabase & PostgreSQL": "Supabase & PostgreSQL",
    "Flutter": "Flutter",
    "Dart": "Dart",
    "Mobile UI": "UI Mobile",
    "News API": "API Berita",
    "Figma": "Figma",
    "Next.js App Router": "Next.js App Router",
    "Tailwind CSS": "Tailwind CSS",
    "TypeScript": "TypeScript",
    "Local Persistence & Sync": "Penyimpanan Lokal & Sinkronisasi",
    "HTML": "HTML",
    "CSS": "CSS",
    "JavaScript": "JavaScript",
    "MySQL": "MySQL",
    "Laravel": "Laravel",
    "PHP": "PHP",
    "Bootstrap": "Bootstrap",
    "Composer": "Composer",
    "Project interface previews": "Pratinjau antarmuka proyek",
    "Main Portfolio": "Portofolio Utama",
    "Choose language": "Pilih bahasa",
    "Archive Navigation": "Navigasi Arsip",
    "Open Figma": "Buka Figma",
    "Web Development • Learning Management System": "Pengembangan Web • Sistem Manajemen Pembelajaran",
    "Mobile Development • Livestock Marketplace": "Pengembangan Mobile • Marketplace Hewan Ternak",
    "Mobile Development • Cross-Platform": "Pengembangan Mobile • Lintas Platform",
    "Mobile Development • News App": "Pengembangan Mobile • Aplikasi Berita",
    "Mobile Development • Digital Voting": "Pengembangan Mobile • Pemungutan Suara Digital",
    "Mobile Development • Academic Planning": "Pengembangan Mobile • Perencanaan Akademik",
    "Mobile Development • Restaurant App": "Pengembangan Mobile • Aplikasi Restoran",
    "Web Development • Fragrance Storefront": "Pengembangan Web • Etalase Parfum",
    "Web Development • Accommodation Recommendation": "Pengembangan Web • Rekomendasi Hunian",
    "Web Development • Digital Invitation": "Pengembangan Web • Undangan Digital",
    "Academic Planning": "Perencanaan Akademik",
    "Restaurant App": "Aplikasi Restoran",
    "Fragrance Storefront": "Etalase Parfum",
    "Accommodation Recommendation": "Rekomendasi Hunian",
    "A mobile restaurant app concept that introduces the RzResto brand and provides a simple path from sign-in to browsing the restaurant experience.": "Konsep aplikasi restoran mobile yang memperkenalkan merek RzResto dan menyediakan alur sederhana dari masuk hingga menjelajahi pengalaman restoran.",
    "A responsive fragrance storefront concept that presents perfume products through editorial imagery, clear brand messaging, and intuitive website navigation.": "Konsep etalase parfum responsif yang menampilkan produk melalui visual editorial, pesan merek yang jelas, dan navigasi situs yang intuitif.",
    "A boarding house discovery and recommendation website that helps users compare accommodation options based on criteria such as price, comfort, location, and facilities, using the Weight Product method.": "Situs pencarian dan rekomendasi kos yang membantu pengguna membandingkan hunian berdasarkan harga, kenyamanan, lokasi, dan fasilitas menggunakan metode Weighted Product.",
    "A responsive digital wedding invitation website with a refined visual theme, couple profiles, and event details presented in a simple, guest-friendly layout.": "Situs undangan pernikahan digital responsif dengan tema visual elegan, profil pasangan, dan detail acara dalam tata letak sederhana yang ramah bagi tamu.",
    "Rekos — Boarding House Finder": "Rekos — Pencari Hunian Kos",
    "The Global Vote": "The Global Vote",
    "RPS Academic Management": "Manajemen Akademik RPS",
    "RzResto": "RzResto",
    "Fragrance Point": "Fragrance Point",
    "Wedding Invitation Website": "Situs Undangan Pernikahan",
    "A digital voting app concept that helps voters explore candidates, review election information, and move through a clear ballot selection flow.": "Konsep aplikasi pemungutan suara digital yang membantu pemilih menjelajahi kandidat, meninjau informasi pemilu, dan memilih melalui alur surat suara yang jelas.",
    "A cross-platform news app concept developed with Flutter, designed around clear typography, category browsing, and an easy-to-follow reading experience.": "Konsep aplikasi berita lintas platform yang dikembangkan dengan Flutter, dengan tipografi yang jelas, penelusuran kategori, dan pengalaman membaca yang mudah diikuti.",
    "A mobile livestock marketplace concept designed around a clear purchasing journey, with livestock discovery, transparent product details, and a focused booking experience.": "Konsep marketplace hewan ternak dengan alur pembelian yang jelas, pencarian ternak, detail produk transparan, dan pengalaman pemesanan yang terarah.",
    "Project screen previews": "Pratinjau layar proyek",
    "Academic Management": "Manajemen Akademik",
    "Digital Voting": "Pemungutan Suara Digital",
    "Restaurant Ordering": "Pemesanan Restoran",
    "Accommodation Finder": "Pencari Hunian",
    "Fragrance Storefront": "Etalase Parfum",
    "Digital Invitation": "Undangan Digital",
    "01 / Featured Web": "01 / Web Pilihan",
    "02 / Mobile": "02 / Aplikasi Mobile",
    "03 / Mobile": "03 / Aplikasi Mobile",
    "04 / Featured Web": "04 / Web Pilihan",
    "05 / UI/UX Design": "05 / Desain UI/UX",
    "06 / Featured Web": "06 / Web Pilihan",
    "07 / Mobile & AI": "07 / Mobile & AI",
    "08 / Featured Mobile": "08 / Mobile Pilihan",
    "09 / Featured Web": "09 / Web Pilihan",
    "10 / Mobile": "10 / Aplikasi Mobile",
    "10 / UI/UX Design": "10 / Desain UI/UX",
    "11 / Mobile & AI": "11 / Mobile & AI",
    "11 / Featured Web": "11 / Web Pilihan",
    "12 / Mobile": "12 / Aplikasi Mobile",
    "12 / Featured Web": "12 / Web Pilihan",
    "13 / Featured Mobile": "13 / Mobile Pilihan",
    "14 / Mobile": "14 / Aplikasi Mobile",
    "15 / UI/UX Design": "15 / Desain UI/UX",
    "16 / UI/UX Design": "16 / Desain UI/UX",
    "Total: 16 Web, Mobile & UI/UX Projects": "Total: 16 Proyek Web, Mobile & UI/UX",
    "Total: 12 Web, Mobile & UI/UX Projects": "Total: 16 Proyek Web, Mobile & UI/UX",
    "Total: 09 Web, Mobile & UI/UX Projects": "Total: 16 Proyek Web, Mobile & UI/UX",
    "Pockiva": "Pockiva",
    "Pockiva — Personal Savings & Finance Tracker": "Pockiva — Pelacak Tabungan & Finansial Pribadi",
    "Savings Tracker": "Pelacak Tabungan",
    "Mobile Development • Personal Savings & Finance": "Pengembangan Mobile • Tabungan & Finansial Pribadi",
    "A Flutter personal savings tracker app engineered with Riverpod and Supabase to manage goal-based saving pockets, cash inflows, and disciplined targets.": "Aplikasi pelacak tabungan pribadi berbasis Flutter dengan Riverpod dan Supabase untuk mengelola kantong tabungan terarah, pencatatan arus kas, dan target finansial yang terukur.",
    "View Pockiva project details": "Lihat detail proyek Pockiva",
    "Qoro": "Qoro",
    "Qoro — AI Product Assistant & Workspace": "Qoro — Asisten Produk AI & Workspace",
    "Product Assistant": "Asisten Produk",
    "Mobile & Product Architecture • AI Assistant Ecosystem": "Mobile & Arsitektur Produk • Ekosistem Asisten AI",
    "An intelligent product architecture assistant combining an Expo / React Native Web PWA with a Telegram bot for automated PRD generation and sprint planning.": "Ekosistem asisten arsitektur produk cerdas yang memadukan PWA Expo / React Native Web dengan bot Telegram untuk pembuatan PRD otomatis dan perencanaan sprint.",
    "View Qoro project details": "Lihat detail proyek Qoro",
    "JokiSkripsiku": "JokiSkripsiku",
    "JokiSkripsiku — Campus Dev Lab & Mentorship Platform": "JokiSkripsiku — Platform Konsultasi & Mentoring Kampus",
    "Academic Marketplace": "Marketplace Edukasi",
    "Web Development • Academic Consultation & Marketplace": "Pengembangan Web • Konsultasi Akademik & Marketplace",
    "An academic assistance marketplace connecting students with verified mentors, featuring escrow rekber payments, live order tracking, and consultation workflows.": "Platform marketplace bantuan akademik yang menghubungkan mahasiswa dengan mentor terverifikasi, dilengkapi pembayaran rekber escrow, pelacakan pesanan, dan alur konsultasi.",
    "View JokiSkripsiku project details": "Lihat detail proyek JokiSkripsiku",
    "Loopa": "Loopa",
    "Loopa — C2C Fashion & Thrift Marketplace": "Loopa — Marketplace Fashion & Thrift C2C",
    "Fashion E-Commerce": "E-Commerce Fashion",
    "Web Development • C2C Fashion Marketplace": "Pengembangan Web • Marketplace Fashion C2C",
    "A playful C2C fashion and thrift marketplace platform featuring dynamic catalog feeds, seller storefronts, secure checkout, and interactive product exploration.": "Platform marketplace fashion dan thrift C2C yang dinamis dengan katalog produk interaktif, etalase penjual, checkout aman, dan eksplorasi produk yang mulus.",
    "View Loopa project details": "Lihat detail proyek Loopa",
    "Nikahku": "Nikahku",
    "Nikahku — Digital Wedding Invitation Platform": "Nikahku — Platform Undangan Digital",
    "Invitation Platform": "Platform Undangan",
    "Web Development • Digital Wedding Invitation Platform": "Pengembangan Web • Platform Undangan Digital",
    "A digital wedding invitation SaaS platform with customizable themes, personalized guest link generation, real-time RSVP tracking, and instant gift registry.": "Platform SaaS undangan pernikahan digital dengan berbagai tema pilihan, generator tautan tamu, pengelolaan buku tamu/RSVP, dan amplop digital terintegrasi.",
    "View Nikahku project details": "Lihat detail proyek Nikahku",
    "EventKu": "EventKu",
    "Event Platform": "Platform Event",
    "A modern event discovery and instant ticketing platform featuring curated category filters, interactive schedules, and official QR-code e-ticketing.": "Platform penelusuran event modern dan pemesanan tiket instan dengan filter kategori terkurasi, jadwal interaktif, dan e-ticket resmi berbasis kode QR.",
    "EventKu — Event Discovery & Ticketing Platform": "EventKu — Platform Penelusuran & Tiket Event",
    "Web Development • Event Discovery & Ticketing": "Pengembangan Web • Penelusuran & Tiket Event",
    "An event discovery and ticketing web platform where users can browse music festivals, concerts, creative workshops, and seminars. Features instant category filtering, venue information, ticket selection, and digital e-ticket generation.": "Platform web penelusuran dan tiket event untuk menjelajahi festival musik, konser, workshop kreatif, dan seminar. Dilengkapi filter kategori instan, informasi lokasi, pemilihan tiket, dan pembuatan e-ticket digital.",
    "EventKu ticketing and event discovery website screens": "Layar situs web penelusuran event dan tiket EventKu",
    "EventKu event category search screen": "Layar pencarian kategori event EventKu",
    "EventKu ticket booking and schedule screen": "Layar pemesanan tiket dan jadwal EventKu",
    "EventKu discovery home page": "Halaman utama penelusuran EventKu",
    "View EventKu project details": "Lihat detail proyek EventKu",
    "Velmora Niaga": "Velmora Niaga",
    "B2B Procurement": "Pengadaan B2B",
    "A corporate B2B procurement portal connecting industrial clients with verified suppliers through structured catalog browsing and digital Request for Quotation (RFQ) workflows.": "Portal pengadaan barang B2B korporat yang menghubungkan klien industri dengan pemasok terverifikasi melalui katalog terstruktur dan alur Request for Quotation (RFQ) digital.",
    "Velmora Niaga — B2B Procurement Portal": "Velmora Niaga — Portal Pengadaan B2B",
    "Web Development • B2B Procurement & Corporate Portal": "Pengembangan Web • Pengadaan B2B & Portal Korporat",
    "A multi-category B2B procurement and corporate profile platform built for PT Velmora Niaga Nusantara. Enables corporate clients to explore verified industrial catalogs across mechanical, electrical, and facility supplies, with automated Request for Quotation (RFQ) drafting and corporate transparency.": "Platform profil korporat dan pengadaan B2B multi-kategori yang dibangun untuk PT Velmora Niaga Nusantara. Memungkinkan klien korporat menjelajahi katalog industri terverifikasi di bidang mekanikal, elektrikal, dan pasokan fasilitas dengan pembuatan draft Request for Quotation (RFQ) otomatis dan transparansi perusahaan.",
    "Velmora Niaga B2B procurement website screens": "Layar situs web pengadaan B2B Velmora Niaga",
    "Velmora Niaga corporate governance and profile screen": "Layar tata kelola dan profil korporat Velmora Niaga",
    "Velmora Niaga Request for Quotation RFQ screen": "Layar Request for Quotation RFQ Velmora Niaga",
    "Velmora Niaga B2B overview home page": "Halaman utama ikhtisar B2B Velmora Niaga",
    "View Velmora Niaga project details": "Lihat detail proyek Velmora Niaga",
    "Personal Product Assistant": "Personal Product Assistant",
    "AI Telegram Bot": "Bot Telegram AI",
    "An AI conversational assistant bot on Telegram that guides product discovery from spontaneous ideas to complete, industry-standard Product Requirement Documents (PRD .md).": "Bot asisten percakapan AI di Telegram yang memandu discovery produk dari ide spontan hingga menjadi dokumen Product Requirement Document (PRD .md) lengkap berstandar industri.",
    "Personal Product Assistant — AI Product Discovery Bot": "Personal Product Assistant — Bot AI Discovery Produk",
    "Mobile Development • AI Conversational Assistant": "Pengembangan Mobile • Asisten Percakapan AI",
    "An AI conversational assistant for Telegram that helps developers and product managers capture spontaneous concepts, refine them through guided product discovery Q&A, and generate comprehensive, industry-standard Product Requirement Documents (PRD .md) with smart pocket allocations and technical specifications.": "Asisten percakapan AI di Telegram yang membantu pengembang dan product manager menangkap konsep spontan, mematangkannya lewat tanya-jawab discovery terarah, dan menghasilkan dokumen PRD (.md) komprehensif berstandar industri lengkap dengan spesifikasi teknis.",
    "Personal Product Assistant Telegram bot screens": "Layar bot Telegram Personal Product Assistant",
    "Personal Product Assistant PRD generation message": "Pesan pembuatan PRD Personal Product Assistant",
    "Personal Product Assistant generated PRD preview": "Pratinjau PRD yang dihasilkan Personal Product Assistant",
    "Personal Product Assistant main conversational menu": "Menu percakapan utama Personal Product Assistant",
    "View Personal Product Assistant project details": "Lihat detail proyek Personal Product Assistant",
    "View The Global Vote project details": "Lihat detail proyek The Global Vote",
    "View RPS Academic Management project details": "Lihat detail proyek RPS Academic Management",
    "View Rekos project details": "Lihat detail proyek Rekos",
    "View RzResto project details": "Lihat detail proyek RzResto",
    "View Fragrance Point project details": "Lihat detail proyek Fragrance Point",
    "View Wedding Invitation Website project details": "Lihat detail proyek Wedding Invitation Website",
    "All rights reserved.": "Hak cipta dilindungi.",
    "Repositories & code projects": "Repositori & proyek kode",
    "Professional network & profile": "Jaringan & profil profesional",
    "Creative visuals & updates": "Karya visual & pembaruan",
    "Copied!": "Tersalin!",
    "A cross-platform news app concept developed with Flutter. Designed around clear typography, category browsing, and a smooth reading experience.": "Konsep aplikasi berita lintas platform yang dikembangkan dengan Flutter. Dirancang dengan tipografi jelas, penelusuran kategori, dan pengalaman membaca yang nyaman.",
    "A mobile interface for managing semester learning plans (RPS), including approval tracking, course plan lists, and an overview of program learning outcomes.": "Antarmuka mobile untuk mengelola Rencana Pembelajaran Semester (RPS), termasuk pelacakan persetujuan, daftar rencana mata kuliah, dan ringkasan capaian pembelajaran program.",
    "A digital voting app concept that helps voters explore candidates, review election information, and move through a clear ballot selection flow.": "Konsep aplikasi pemungutan suara digital yang membantu pemilih menjelajahi kandidat, meninjau informasi pemilu, dan memilih melalui alur surat suara yang jelas.",
    "A mobile restaurant app concept that introduces the RzResto brand and provides a simple path from sign-in to browsing the restaurant experience.": "Konsep aplikasi restoran mobile yang memperkenalkan merek RzResto dan menyediakan alur sederhana dari masuk hingga menjelajahi pengalaman restoran.",
    "A responsive fragrance storefront concept that presents perfume products through editorial imagery, clear brand messaging, and intuitive website navigation.": "Konsep etalase parfum responsif yang menampilkan produk melalui visual editorial, pesan merek yang jelas, dan navigasi situs yang intuitif.",
    "A boarding house discovery and recommendation website that helps users compare accommodation options based on criteria such as price, comfort, location, and facilities, using the Weight Product method.": "Situs pencarian dan rekomendasi kos yang membantu pengguna membandingkan hunian berdasarkan harga, kenyamanan, lokasi, dan fasilitas menggunakan metode Weighted Product.",
    "A responsive digital wedding invitation website with a refined visual theme, couple profiles, and event details presented in a simple, guest-friendly layout.": "Situs undangan pernikahan digital responsif dengan tema visual elegan, profil pasangan, dan detail acara dalam tata letak sederhana yang ramah bagi tamu.",
    "Web Development • Learning Management System": "Pengembangan Web • Sistem Manajemen Pembelajaran",
    "Mobile Development • Livestock Marketplace": "Pengembangan Mobile • Marketplace Hewan Ternak",
    "Mobile Development • Cross-Platform": "Pengembangan Mobile • Lintas Platform",
    "Mobile Development • News App": "Pengembangan Mobile • Aplikasi Berita",
    "Mobile Development • Digital Voting": "Pengembangan Mobile • Pemungutan Suara Digital",
    "Mobile Development • Academic Planning": "Pengembangan Mobile • Perencanaan Akademik",
    "Mobile Development • Restaurant App": "Pengembangan Mobile • Aplikasi Restoran",
    "Web Development • Fragrance Storefront": "Pengembangan Web • Etalase Parfum",
    "Web Development • Accommodation Recommendation": "Pengembangan Web • Rekomendasi Hunian",
    "Web Development • Digital Invitation": "Pengembangan Web • Undangan Digital",
    "screen preview": "pratinjau layar",
    "Choose language": "Pilih bahasa"
  };
  const translations = {
    id: languageCopy,
    en: {
      ...Object.fromEntries(Object.entries(languageCopy).map(([english, indonesian]) => [indonesian, english])),
      "Programming languages, web authoring, algorithmic problem solving, dan interface design foundations.": "Programming languages, web authoring, algorithmic problem solving, and interface design foundations.",
      "Membangun antarmuka client yang semantic, responsif, dan aksesibel dengan teknologi web modern.": "Building semantic, responsive, and accessible client interfaces with modern web technologies.",
      "Mengembangkan aplikasi mobile cross-platform dengan Flutter dan Dart untuk Android & iOS.": "Developing cross-platform mobile apps with Flutter and Dart for Android & iOS.",
      "Mengelola logika aplikasi, database, API, serta alur penyimpanan lokal dan cloud.": "Managing application logic, databases, APIs, and local and cloud persistence workflows.",
      "Prototyping visual di Figma yang dipadukan dengan kesadaran uji penetrasi dan secure coding.": "Visual prototyping in Figma combined with penetration testing awareness and secure coding.",
      "Rasa ingin tahu awal di komputer, digital media, dan eksplorasi teknologi kreatif dimulai di sini.": "My early curiosity about computers, digital media, and creative technology exploration began here.",
      "Disiplin, analytical thinking, dan semangat belajar yang dibangun sejak dini — fondasi dari segala hal yang datang berikutnya.": "Discipline, analytical thinking, and a love of learning built early — a foundation for everything that followed."
    }
  };
  let currentLanguage = localStorage.getItem("portfolio-language") === "id" ? "id" : "en";
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  let activeProjectTrigger = null;

  const translateValue = (value, language) => {
    const normalized = value.trim().replace(/\s+/g, " ");
    const translated = translations[language][normalized];
    if (!translated) return value;
    const leadingSpace = value.match(/^\s*/)?.[0] || "";
    const trailingSpace = value.match(/\s*$/)?.[0] || "";
    return `${leadingSpace}${translated}${trailingSpace}`;
  };

  const applyLanguage = (language) => {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.title = translateValue(
      document.querySelector("title")?.textContent || document.title,
      language
    );

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const original = description.dataset.originalContent || description.content;
      description.dataset.originalContent = original;
      description.content = translateValue(original, language);
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode = walker.nextNode();
    while (textNode) {
      const parentTag = textNode.parentElement?.tagName;
      if (parentTag !== "SCRIPT" && parentTag !== "STYLE" && parentTag !== "NOSCRIPT") {
        if (!originalTextNodes.has(textNode)) originalTextNodes.set(textNode, textNode.nodeValue || "");
        textNode.nodeValue = translateValue(originalTextNodes.get(textNode), language);
      }
      textNode = walker.nextNode();
    }

    document.querySelectorAll("[aria-label], img[alt], input[placeholder], button[title]").forEach((element) => {
      ["aria-label", "alt", "placeholder", "title"].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        let originals = originalAttributes.get(element);
        if (!originals) {
          originals = {};
          originalAttributes.set(element, originals);
        }
        if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
        element.setAttribute(attribute, translateValue(originals[attribute], language));
      });
    });

    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageToggle === language));
      button.classList.toggle("active", button.dataset.languageToggle === language);
    });

    const openModal = document.querySelector("#modal:not(.hidden)");
    if (activeProjectTrigger && openModal) {
      openProjectModal(activeProjectTrigger);
    }
  };

  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.languageToggle;
      localStorage.setItem("portfolio-language", language);
      applyLanguage(language);
      document.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: { language } }));
    });
  });
  applyLanguage(currentLanguage);

  // --------------------------------------------------------------------------
  // 1. Navigation & Scrollspy
  // --------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id], header[id='home']");

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
      navbar.classList.add("is-collapsed");
    } else {
      navbar.classList.remove("scrolled");
      navbar.classList.remove("is-collapsed");
      navbar.classList.remove("is-hovered");
    }
  };

  // Hover and interaction listeners for scroll-morph navbar
  if (navbar) {
    navbar.addEventListener("mouseenter", () => {
      if (navbar.classList.contains("is-collapsed")) {
        navbar.classList.add("is-hovered");
      }
    });

    navbar.addEventListener("mouseleave", () => {
      navbar.classList.remove("is-hovered");
    });

    navbar.addEventListener("click", (e) => {
      if (navbar.classList.contains("is-collapsed") && !navbar.classList.contains("is-hovered")) {
        e.preventDefault();
        navbar.classList.add("is-hovered");
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (navbar && navbar.classList.contains("is-hovered") && !navbar.contains(e.target)) {
      navbar.classList.remove("is-hovered");
    }
  });

  let scrollProgressFrame = 0;
  const updatePageScrollProgress = () => {
    if (scrollProgressFrame) return;
    scrollProgressFrame = requestAnimationFrame(() => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      document.documentElement.style.setProperty("--page-scroll-progress", `${(progress * 100).toFixed(2)}%`);
      scrollProgressFrame = 0;
    });
  };

  window.addEventListener("scroll", handleNavbarScroll, { passive: true });
  window.addEventListener("scroll", updatePageScrollProgress, { passive: true });
  handleNavbarScroll();
  updatePageScrollProgress();

  // Scrollspy to highlight active nav link
  if (sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${id}`) {
              link.classList.add("is-active");
            } else {
              link.classList.remove("is-active");
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // --------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenu = document.getElementById("close-menu");
  const mobileBackdrop = document.getElementById("mobile-backdrop");

  const setMobileMenuOpen = (isOpen) => {
    if (!mobileMenu) return;
    if (isOpen) {
      mobileMenu.classList.add("mobile-menu-open");
      if (mobileBackdrop) mobileBackdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.classList.remove("mobile-menu-open");
      if (mobileBackdrop) mobileBackdrop.classList.remove("open");
      document.body.style.overflow = "";
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu && mobileMenu.classList.contains("mobile-menu-open");
      setMobileMenuOpen(!isOpen);
    });
  }

  if (closeMenu) {
    closeMenu.addEventListener("click", () => setMobileMenuOpen(false));
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", () => setMobileMenuOpen(false));
  }

  document.querySelectorAll("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMobileMenuOpen(false);
      closeProjectModal();
    }
  });

  // --------------------------------------------------------------------------
  // 3. Dynamic Headline Ticker
  // --------------------------------------------------------------------------
  const dynamicText = document.getElementById("dynamic-text");
  if (dynamicText) {
    const roles = [
      "Web Developer",
      "UI/UX Designer",
      "Creative Frontend Engineer",
      "Informatics Graduate"
    ];
    const localizedRoles = {
      en: roles,
      id: ["Pengembang Web", "Desainer UI/UX", "Insinyur Frontend Kreatif", "Lulusan Teknik Informatika"]
    };
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;
    let typingTimer;

    const typeRole = () => {
      const currentRole = localizedRoles[currentLanguage][roleIndex];
      if (isDeleting) {
        dynamicText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        dynamicText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 85;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2200; // Pause when word is complete
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % localizedRoles[currentLanguage].length;
        typeSpeed = 400; // Pause before typing new word
      }

      typingTimer = setTimeout(typeRole, typeSpeed);
    };

    document.addEventListener("portfolio-language-change", () => {
      roleIndex = 0;
      charIndex = 0;
      isDeleting = false;
      clearTimeout(typingTimer);
      dynamicText.textContent = "";
      typeRole();
    });

    typeRole();
  }

  const heroEntranceSection = document.getElementById("home");
  if (heroEntranceSection && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const heroEntranceElements = [
      heroEntranceSection.querySelector(".editorial-badge"),
      heroEntranceSection.querySelector(".hero-editorial-title"),
      heroEntranceSection.querySelector("#dynamic-text")?.parentElement,
      heroEntranceSection.querySelector(".hero-editorial-title")?.parentElement?.querySelector("p"),
      heroEntranceSection.querySelector(".btn-primary")?.parentElement,
      heroEntranceSection.querySelector(".hero-editorial-title")?.parentElement?.querySelector(".grid.grid-cols-3"),
      heroEntranceSection.querySelector("#heroPhotoStage")
    ].filter(Boolean);

    heroEntranceElements.forEach((element, index) => {
      element.style.setProperty("--hero-entrance-delay", `${index * 110}ms`);
      element.classList.add("hero-entrance");
    });

    requestAnimationFrame(() => heroEntranceSection.classList.add("hero-is-ready"));
  }

  // --------------------------------------------------------------------------
  // 4. About Me Scroll Expansion Media Engine (Inspired by ScrollExpandMedia)
  // --------------------------------------------------------------------------
  const aboutSection = document.getElementById("about");
  const scrollExpandMedia = document.getElementById("scrollExpandMedia");
  const floatingBadgeTop = document.getElementById("blobBadgeTop");
  const floatingBadgeBottom = document.getElementById("blobBadgeBottom");

  if (aboutSection && scrollExpandMedia) {
    let ticking = false;

    const updateScrollExpansion = () => {
      const rect = aboutSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start calculating when the section approaches viewport center
      const startTrigger = windowHeight * 0.85;
      const endTrigger = windowHeight * 0.15;

      const current = startTrigger - rect.top;
      const total = startTrigger - endTrigger;
      let progress = current / total;
      progress = Math.max(0, Math.min(1, progress));

      const isMobile = window.innerWidth < 768;
      // Controlled progressive scale: from 0.90 to 1.14 on desktop, 0.96 to 1.05 on mobile
      const minScale = isMobile ? 0.96 : 0.90;
      const maxScale = isMobile ? 1.05 : 1.14;
      const currentScale = minScale + (maxScale - minScale) * progress;

      // Apply transform smoothly
      scrollExpandMedia.style.transform = `scale(${currentScale.toFixed(3)}) translateZ(0)`;

      // Subtle parallax for floating badges
      if (floatingBadgeTop) {
        const moveX = isMobile ? progress * 6 : progress * 16;
        const moveY = isMobile ? -progress * 4 : -progress * 12;
        floatingBadgeTop.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      }

      if (floatingBadgeBottom) {
        const moveX = isMobile ? -progress * 6 : -progress * 14;
        const moveY = isMobile ? progress * 5 : progress * 10;
        floatingBadgeBottom.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      }

      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollExpansion);
        ticking = true;
      }
    }, { passive: true });

    updateScrollExpansion();
  }

  // --------------------------------------------------------------------------
  // 5. Project Modal Controller
  // --------------------------------------------------------------------------
  const modal = document.getElementById("modal");
  const modalDialog = modal && modal.querySelector(".modal-dialog");
  const modalPreview = document.getElementById("modalPreview");
  const modalMockupStage = modalPreview && modalPreview.querySelector(".modal-mockup-stage");
  const modalImage = document.getElementById("modalImage");
  const modalMockupImages = document.querySelectorAll(".modal-mockup-window img");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalCategory = document.getElementById("modalCategory");
  const modalTech = document.getElementById("modalTech");
  const modalGithubBtn = document.getElementById("modalGithubBtn");
  const modalGithubText = document.getElementById("modalGithubText");
  const modalLiveBtn = document.getElementById("modalLiveBtn");
  const modalLiveText = document.getElementById("modalLiveText");
  const closeModalBtn = document.getElementById("closeModal");


  const openProjectModal = (button) => {
    if (!modal) return;
    activeProjectTrigger = button;
    const title = translateValue(button.getAttribute("data-title") || "Project Showcase", currentLanguage);
    const desc = translateValue(button.getAttribute("data-description") || "", currentLanguage);
    const image = button.getAttribute("data-image") || "";
    const category = translateValue(button.getAttribute("data-category") || "Featured Project", currentLanguage);
    const tech = button.getAttribute("data-tech") || "";
    const mockupLeft = button.getAttribute("data-mockup-left");
    const mockupRight = button.getAttribute("data-mockup-right");
    const isMobileMockup = button.getAttribute("data-mockup-type") === "mobile";
    const github = button.getAttribute("data-github");
    const live = button.getAttribute("data-live");
    const githubLabel = translateValue(button.getAttribute("data-github-label") || "View Repository", currentLanguage);
    const originalCategory = button.getAttribute("data-category") || "Featured Project";
    const originalLiveLabel = button.getAttribute("data-live-label") ||
      (originalCategory.toLowerCase().includes("figma") ? "Open Figma Prototype" : "Live Preview / Deployed");
    const liveLabel = translateValue(originalLiveLabel, currentLanguage);

    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = desc;
    if (modalImage) {
      modalImage.src = image;
      modalImage.alt = title;
    }
    if (modalPreview) {
      const hasMockup = Boolean(mockupLeft && mockupRight);
      modalPreview.classList.toggle("has-mockup", hasMockup);
      modalPreview.classList.toggle("has-mobile-mockup", hasMockup && isMobileMockup);

      if (hasMockup) {
        const mockupScreens = [
          { image: mockupLeft, label: `${title} - ${translateValue("screen preview", currentLanguage)}` },
          { image: mockupRight, label: `${title} - ${translateValue("screen preview", currentLanguage)}` },
          { image, label: `${title} - ${translateValue("screen preview", currentLanguage)}` }
        ];

        if (modalMockupStage) {
          modalMockupStage.setAttribute("aria-label", translateValue("Project screen previews", currentLanguage));
        }
        modalMockupImages.forEach((screen, index) => {
          const mockupScreen = mockupScreens[index];
          if (!mockupScreen) return;
          screen.src = mockupScreen.image;
          screen.alt = mockupScreen.label;
        });
      } else {
        if (modalMockupStage) {
          modalMockupStage.setAttribute("aria-label", "Project interface previews");
        }
        modalMockupImages.forEach((screen) => {
          screen.removeAttribute("src");
          screen.alt = "";
        });
      }
    }
    if (modalCategory) modalCategory.textContent = category;
    if (modalTech) modalTech.textContent = tech;

    // Wire GitHub Source Link — determine icon dynamically
    if (modalGithubBtn) {
      if (github) {
        modalGithubBtn.href = github;
        modalGithubBtn.style.display = "inline-flex";
        if (modalGithubText) modalGithubText.textContent = githubLabel;
        // Update icon: use GitHub icon always for github links
        const ghIcon = modalGithubBtn.querySelector("i");
        if (ghIcon) ghIcon.className = "fab fa-github text-sm";
      } else {
        modalGithubBtn.style.display = "none";
      }
    }

    // Wire Live Deployed / Figma / APK Link — choose icon dynamically
    if (modalLiveBtn) {
      if (live) {
        modalLiveBtn.href = live;
        modalLiveBtn.style.display = "inline-flex";
        if (modalLiveText) modalLiveText.textContent = liveLabel;
        // Pick icon based on link type
        const liveIcon = modalLiveBtn.querySelector("i");
        if (liveIcon) {
          if (live.includes("figma.com")) {
            liveIcon.className = "fab fa-figma text-[11px]";
          } else if (originalLiveLabel.toLowerCase().includes("apk") || originalLiveLabel.toLowerCase().includes("release") || originalLiveLabel.toLowerCase().includes("download")) {
            liveIcon.className = "fas fa-download text-[11px]";
          } else {
            liveIcon.className = "fas fa-arrow-up-right-from-square text-[11px]";
          }
        }
      } else {
        modalLiveBtn.style.display = "none";
      }
    }

    if (modal) modal.scrollTop = 0;
    if (modalDialog) modalDialog.scrollTop = 0;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (window.portfolioLenis) window.portfolioLenis.stop();
  };

  const closeProjectModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (window.portfolioLenis) window.portfolioLenis.start();
  };

  document.querySelectorAll(".project-view-trigger, .eye-icon, .project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openProjectModal(btn);
    });
  });

  const featureCards = document.querySelectorAll(".project-feature-card");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reducedMotion.matches) {
    const enableMockupTilt = (card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const bounds = card.getBoundingClientRect();
        const horizontalPosition = (event.clientX - bounds.left) / bounds.width - 0.5;
        const verticalPosition = (event.clientY - bounds.top) / bounds.height - 0.5;

        card.style.setProperty("--mockup-tilt-x", `${-verticalPosition * 5}deg`);
        card.style.setProperty("--mockup-tilt-y", `${horizontalPosition * 6}deg`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--mockup-tilt-x");
        card.style.removeProperty("--mockup-tilt-y");
      });
    };

    featureCards.forEach(enableMockupTilt);
    if (modalPreview) enableMockupTilt(modalPreview);
  }

  if (modal) {
    modal.addEventListener("wheel", (e) => {
      // Allow native scrolling inside modal container
      e.stopPropagation();
    }, { passive: true });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. Scroll to Top Floating Button
  // --------------------------------------------------------------------------
  const scrollTopBtn = document.querySelector(".scroll-top");
  if (scrollTopBtn) {
    const handleScrollTopVisibility = () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add("active");
      } else {
        scrollTopBtn.classList.remove("active");
      }
    };

    window.addEventListener("scroll", handleScrollTopVisibility, { passive: true });
    handleScrollTopVisibility();

    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --------------------------------------------------------------------------
  // 7. Section Reveal on Scroll
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(
    "section[id], main.archive-page-main > .border-b, " +
    "main.archive-page-main > .archive-featured-layout, " +
    "main.archive-page-main > .archive-project-grid, " +
    ".skills-category-card, .timeline-item, .contact-card-main, " +
    ".social-action-card, .project-card, .reveal-on-scroll"
  );
  if (revealElements.length > 0 && (reducedMotion.matches || !("IntersectionObserver" in window))) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else if (revealElements.length > 0) {
    const revealDelays = new Map();
    revealElements.forEach((el) => {
      const parent = el.parentElement;
      const siblingIndex = revealDelays.get(parent) || 0;
      revealDelays.set(parent, siblingIndex + 1);
      el.style.setProperty("--reveal-delay", `${(siblingIndex % 4) * 75}ms`);
      el.classList.add("reveal-on-scroll");
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // 8. All Projects Interactive Filter (Fixed & Animated Counter)
  // --------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const archiveCards = document.querySelectorAll(".archive-card, .archive-project-card");
  const filterCountDisplay = document.getElementById("filterCountDisplay");

  if (filterButtons.length > 0 && archiveCards.length > 0) {
    const totalCount = archiveCards.length;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const targetCategory = btn.getAttribute("data-filter");
        let visibleCount = 0;

        archiveCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow = targetCategory === "all" || cardCategory === targetCategory;

          if (shouldShow) {
            visibleCount++;
            card.classList.remove("is-filtered-out");
            card.style.display = "";
            card.style.opacity = "1";
            card.style.transform = "translateY(0) scale(1)";
          } else {
            card.classList.add("is-filtered-out");
            card.style.display = "none";
            card.style.opacity = "0";
            card.style.transform = "translateY(12px) scale(0.96)";
          }
        });

        // Update live counter badge
        if (filterCountDisplay) {
          const isId = document.documentElement.lang === "id";
          const countText = isId 
            ? `[ Menampilkan ${visibleCount} dari ${totalCount} Proyek ]`
            : `[ Showing ${visibleCount} of ${totalCount} Projects ]`;
          filterCountDisplay.textContent = countText;
        }

        // Inform Lenis to update scroll dimensions
        if (window.portfolioLenis) {
          setTimeout(() => {
            window.portfolioLenis.resize();
          }, 300);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8b. Hero Arch Portal 3D Parallax Tilt Motion
  // --------------------------------------------------------------------------
  const heroPhotoStage = document.getElementById("heroPhotoStage");
  const heroPhotoWrapper = document.getElementById("heroBlobWrapper") ||
    document.getElementById("heroArchWrapper") ||
    document.getElementById("heroFacetedWrapper");
  if (heroPhotoStage && heroPhotoWrapper && !reducedMotion.matches) {
    heroPhotoStage.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = heroPhotoStage.getBoundingClientRect();
      const horizontalPosition = (event.clientX - rect.left) / rect.width - 0.5;
      const verticalPosition = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateX = -verticalPosition * 10;
      const rotateY = horizontalPosition * 10;
      heroPhotoWrapper.style.transform =
        `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(12px)`;
    });

    heroPhotoStage.addEventListener("pointerleave", () => {
      heroPhotoWrapper.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  }

  // --------------------------------------------------------------------------
  // 8c. Interactive Constellation ("Rasi Bintang") Engine (Supports Multi-Grid Sections)
  // --------------------------------------------------------------------------
  const setupConstellationEngine = (canvas, container) => {
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;
    let stars = [];
    let shootingStars = [];
    let mouse = { x: null, y: null, radius: 170 };
    let isVisible = true;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    class CelestialStar {
      constructor() {
        this.reset(true);
      }
      reset(randomPos = false) {
        this.x = randomPos ? Math.random() * width : (Math.random() > 0.5 ? 0 : width);
        this.y = randomPos ? Math.random() * height : Math.random() * height;
        this.baseRadius = Math.random() * 1.6 + 1.1;
        this.radius = this.baseRadius;
        this.vx = (Math.random() - 0.5) * 0.38;
        this.vy = (Math.random() - 0.5) * 0.38;
        this.baseAlpha = Math.random() * 0.45 + 0.35;
        this.alpha = this.baseAlpha;
        this.twinkleSpeed = Math.random() * 0.025 + 0.012;
        this.twinklePhase = Math.random() * Math.PI * 2;
        const colors = [
          "159, 18, 57",   // Signature cobalt blue
          "124, 58, 237",  // Violet
          "56, 189, 248",  // Cyan
          "79, 70, 229"    // Indigo
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.twinklePhase += this.twinkleSpeed;
        this.alpha = this.baseAlpha + Math.sin(this.twinklePhase) * 0.22;
        this.radius = this.baseRadius + Math.sin(this.twinklePhase * 1.4) * 0.35;

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -15) this.x = width + 15;
        if (this.x > width + 15) this.x = -15;
        if (this.y < -15) this.y = height + 15;
        if (this.y > height + 15) this.y = -15;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 1) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 1.25;
            this.y += (dy / dist) * force * 1.25;
          }
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0.6, this.radius), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${Math.max(0.12, this.alpha)})`;
        ctx.shadowColor = `rgba(${this.color}, 0.6)`;
        ctx.shadowBlur = this.radius * 3.5;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * (width * 0.7);
        this.y = Math.random() * (height * 0.4);
        this.length = Math.random() * 85 + 75;
        this.speed = Math.random() * 8 + 8;
        this.angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.3;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.opacity = 1;
        this.fade = Math.random() * 0.02 + 0.015;
        this.active = true;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.opacity -= this.fade;
        if (this.opacity <= 0 || this.x > width || this.y > height) {
          this.active = false;
        }
      }
      draw() {
        if (!this.active || this.opacity <= 0) return;
        const tailX = this.x - Math.cos(this.angle) * this.length;
        const tailY = this.y - Math.sin(this.angle) * this.length;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.85 * this.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = "rgba(52, 87, 213, 0.9)";
        ctx.shadowBlur = 9;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
      }
    }

    const init = () => {
      resize();
      stars = [];
      const starDensity = window.innerWidth < 768 ? 24000 : 16000;
      const count = Math.min(85, Math.max(30, Math.floor((width * height) / starDensity)));
      for (let i = 0; i < count; i++) {
        stars.push(new CelestialStar());
      }
    };

    const drawWeb = () => {
      const maxDist = 118;
      const count = stars.length;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.32;
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(52, 87, 213, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - stars[i].x;
          const dy = mouse.y - stars[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.58;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(stars[i].x, stars[i].y);
            ctx.strokeStyle = `rgba(52, 87, 213, ${alpha})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();
          }
        }
      }
    };

    let nextMeteorTime = Date.now() + 2200;

    const animate = () => {
      if (!isVisible) {
        requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      drawWeb();

      for (let i = 0; i < stars.length; i++) {
        stars[i].update();
        stars[i].draw();
      }

      if (Date.now() > nextMeteorTime) {
        shootingStars.push(new ShootingStar());
        nextMeteorTime = Date.now() + Math.random() * 4500 + 3500;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        shootingStars[i].update();
        shootingStars[i].draw();
        if (!shootingStars[i].active) {
          shootingStars.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);

    container.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    container.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    if ("IntersectionObserver" in window && container !== document.body) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      }, { threshold: 0.05 });
      observer.observe(container);
    }

    init();
    requestAnimationFrame(animate);
  };

  // Initialize Constellation Engine on Home, Skills, and Contact (All Grid Sections)
  const heroCanvas = document.getElementById("constellationCanvas");
  const heroSection = document.getElementById("home") || document.body;
  if (heroCanvas) {
    setupConstellationEngine(heroCanvas, heroSection);
  }

  const skillsCanvas = document.getElementById("skillsConstellationCanvas");
  const skillsSection = document.getElementById("skills");
  if (skillsCanvas && skillsSection) {
    setupConstellationEngine(skillsCanvas, skillsSection);
  }

  const contactCanvas = document.getElementById("contactConstellationCanvas");
  const contactSection = document.getElementById("contact");
  if (contactCanvas && contactSection) {
    setupConstellationEngine(contactCanvas, contactSection);
  }

  const archiveCanvas = document.getElementById("archiveConstellationCanvas");
  const archiveSection = document.querySelector(".archive-page-main");
  if (archiveCanvas && archiveSection) {
    setupConstellationEngine(archiveCanvas, archiveSection);
  }

  // --------------------------------------------------------------------------
  // 9. Particle Canvas for Intro Page (index.html) — Tuned for Clean White
  // --------------------------------------------------------------------------
  const particleCanvas = document.getElementById("particleCanvas");
  if (particleCanvas) {
    const ctx = particleCanvas.getContext("2d");
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };

    const resizeCanvas = () => {
      particleCanvas.width = window.innerWidth;
      particleCanvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    class MinimalDust {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;
        this.size = Math.random() * 1.6 + 0.6;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.alpha = Math.random() * 0.35 + 0.1;
        // Tuned for clean white: subtle cobalt (#3457D5) and dark slate (#171717)
        this.color = Math.random() > 0.4 ? "52, 87, 213" : "100, 116, 139";
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > particleCanvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > particleCanvas.height) this.vy *= -1;

        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.hypot(dx, dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * 1.8;
            this.y -= (dy / distance) * force * 1.8;
          }
        }
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 18000));
      for (let i = 0; i < count; i++) {
        particles.push(new MinimalDust());
      }
    };

    let animationFrameId;
    const animate = () => {
      ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    initParticles();
    animate();
  }
});

// ----------------------------------------------------------------------------
// 10. Global Copy To Clipboard Utility
// ----------------------------------------------------------------------------
function copyToClipboard(text, btnElement) {
  if (!navigator.clipboard) {
    fallbackCopyText(text, btnElement);
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showCopiedFeedback(btnElement);
  }).catch((err) => {
    console.error("Clipboard copy failed, using fallback:", err);
    fallbackCopyText(text, btnElement);
  });
}

function fallbackCopyText(text, btnElement) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand("copy");
    showCopiedFeedback(btnElement);
  } catch (err) {
    console.error("Fallback execCommand failed:", err);
  }
  document.body.removeChild(textArea);
}

function showCopiedFeedback(btnElement) {
  if (!btnElement) return;
  const originalHTML = btnElement.innerHTML;
  const copiedLabel = document.documentElement.lang === "id" ? "Tersalin!" : "Copied!";
  btnElement.innerHTML = `<i class="fas fa-check text-emerald-600"></i> <span class="text-emerald-700 font-bold">${copiedLabel}</span>`;
  btnElement.style.borderColor = "#10b981";
  btnElement.style.backgroundColor = "#ecfdf5";

  setTimeout(() => {
    btnElement.innerHTML = originalHTML;
    btnElement.style.borderColor = "";
    btnElement.style.backgroundColor = "";
  }, 2200);
}

// ----------------------------------------------------------------------------
// 11. Lenis Smooth Scroll & GSAP ScrollTrigger Motion Engine
// ----------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. Initialize Lenis Smooth Scrolling with Premium Momentum Damping
  let lenisInstance = null;
  if (typeof Lenis !== "undefined" && !reducedMotionQuery.matches) {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.8,
    });

    window.portfolioLenis = lenisInstance;

    // Direct synchronization between Lenis and GSAP ScrollTrigger
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      lenisInstance.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Lenis Smooth Navigation Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#" && targetId.startsWith("#")) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenisInstance.scrollTo(targetEl, { offset: -70, duration: 1.4 });
          }
        }
      });
    });
  }

  // 2. Word-by-Word ScrollTrigger Typography Reveal Engine
  const initWordByWordHeadings = () => {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || reducedMotionQuery.matches) return;

    // Animate hero monument headline words directly on page load
    const heroWords = document.querySelectorAll(".monument-headline .split-word");
    if (heroWords.length > 0) {
      gsap.to(heroWords, {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.15
      });
    }

    // Process all other section headings safely with textContent (never innerHTML regex)
    const headings = document.querySelectorAll("[data-scroll-heading]:not(.monument-headline)");
    headings.forEach((heading) => {
      if (!heading.dataset.cleanHtml) {
        heading.dataset.cleanHtml = heading.innerHTML;
      } else {
        heading.innerHTML = heading.dataset.cleanHtml;
      }

      let splitHtml = "";
      Array.from(heading.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const words = node.textContent.split(/\s+/).filter(Boolean);
          words.forEach((word) => {
            splitHtml += `<span class="split-mask"><span class="split-word">${word}</span></span> `;
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const classes = node.className || "";
          const words = node.textContent.split(/\s+/).filter(Boolean);
          words.forEach((word) => {
            splitHtml += `<span class="split-mask"><span class="split-word ${classes}">${word}</span></span> `;
          });
        }
      });

      if (splitHtml.trim()) {
        heading.innerHTML = splitHtml.trim();
        const words = heading.querySelectorAll(".split-word");
        if (words.length > 0) {
          gsap.to(words, {
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              toggleActions: "play none none none"
            },
            y: "0%",
            opacity: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: "power4.out"
          });
        }
      }
    });
  };

  initWordByWordHeadings();

  // Re-split and refresh animations whenever user toggles language
  document.addEventListener("portfolio-language-change", () => {
    document.querySelectorAll("[data-scroll-heading]:not(.monument-headline)").forEach((h) => {
      delete h.dataset.cleanHtml;
    });
    setTimeout(() => {
      initWordByWordHeadings();
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 20);
  });

  // 3. Elements Entering One-by-One Staggered Motion Engine
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotionQuery.matches) {
    // A. Section Editorial Badges Micro-Entrance
    gsap.utils.toArray(".editorial-badge").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 18,
        duration: 0.6,
        ease: "power2.out"
      });
    });

    // B. Hero Section Elements Sequenced Entrance on Load
    const homeSection = document.getElementById("home");
    if (homeSection) {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      const telemetryBar = homeSection.querySelector(".border-b.border-\\[\\#22222a\\]");
      const heroBio = homeSection.querySelector(".max-w-2xl");
      const heroActions = homeSection.querySelectorAll(".flex.flex-wrap.items-center.gap-4 a");
      const metricsBoxes = homeSection.querySelectorAll(".grid.grid-cols-3 > div");
      const heroPhoto = homeSection.querySelector(".sculpted-portrait-stage, .sculpted-portrait-wrapper");

      if (telemetryBar) heroTl.from(telemetryBar, { y: -16, opacity: 0, duration: 0.7 }, 0.05);
      if (heroPhoto) heroTl.from(heroPhoto, { scale: 0.94, opacity: 0, duration: 0.9 }, 0.15);
      if (heroBio) heroTl.from(heroBio, { y: 22, opacity: 0, duration: 0.75 }, 0.3);
      if (heroActions.length > 0) heroTl.from(heroActions, { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.45);
      if (metricsBoxes.length > 0) heroTl.from(metricsBoxes, { y: 24, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.55);
    }

    // C. Featured Works Carousel Stage & Controls Stagger
    const arcStageEl = document.getElementById("arcCarouselStage");
    if (arcStageEl) {
      gsap.from(arcStageEl, {
        scrollTrigger: {
          trigger: arcStageEl,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        scale: 0.97,
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out"
      });

      const workControls = document.querySelectorAll("#arcPrevBtn, #arcNextBtn, #arcIndicators, #work .pl-3.sm\\:pl-4");
      if (workControls.length > 0) {
        gsap.from(workControls, {
          scrollTrigger: {
            trigger: arcStageEl,
            start: "top 78%",
            toggleActions: "play none none none"
          },
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }

    // D. About Section: Sculpted Portrait & Architectural Pillars Stagger
    const aboutPhotoStage = document.getElementById("aboutPhotoStage");
    if (aboutPhotoStage) {
      gsap.from(aboutPhotoStage, {
        scrollTrigger: {
          trigger: aboutPhotoStage,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: -35,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out"
      });
    }

    const aboutParagraphs = document.querySelectorAll("#about .space-y-6 p");
    if (aboutParagraphs.length > 0) {
      gsap.from(aboutParagraphs, {
        scrollTrigger: {
          trigger: "#about .space-y-6",
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out"
      });
    }

    const pillarCards = document.querySelectorAll("#about .grid.grid-cols-1.sm\\:grid-cols-3 > div");
    if (pillarCards.length > 0) {
      gsap.from(pillarCards, {
        scrollTrigger: {
          trigger: pillarCards[0],
          start: "top 88%",
          toggleActions: "play none none none"
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out"
      });
    }

    // E. Technology Stack: 26 Interactive Tokens Cascading Entrance
    const stackArena = document.getElementById("stackArena");
    const stackTokens = document.querySelectorAll("#stackArena .draggable-stack-token");
    if (stackArena && stackTokens.length > 0) {
      gsap.from(stackTokens, {
        scrollTrigger: {
          trigger: stackArena,
          start: "top 82%",
          toggleActions: "play none none none"
        },
        scale: 0.85,
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.035,
        ease: "back.out(1.4)"
      });
    }

    // F. Career Trajectory: Split Roles & Education Rows Stagger
    const workRoles = document.querySelectorAll("#experience .mb-20 .divide-y > div");
    if (workRoles.length > 0) {
      gsap.from(workRoles, {
        scrollTrigger: {
          trigger: workRoles[0],
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: -30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out"
      });
    }

    const eduRoles = document.querySelectorAll("#experience .divide-y > div.border-l-2");
    if (eduRoles.length > 0) {
      gsap.from(eduRoles, {
        scrollTrigger: {
          trigger: eduRoles[0],
          start: "top 85%",
          toggleActions: "play none none none"
        },
        x: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out"
      });
    }

    // G. Contact Section: Card & Action Channels Stagger
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const contactCard = contactSection.querySelector(".p-8.bg-\\[\\#121216\\]");
      const contactSubtitle = contactSection.querySelector("p.text-lg");
      const contactChannels = contactSection.querySelectorAll(".grid.grid-cols-1.sm\\:grid-cols-3 a");

      if (contactSubtitle) {
        gsap.from(contactSubtitle, {
          scrollTrigger: {
            trigger: contactSubtitle,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out"
        });
      }

      if (contactCard) {
        gsap.from(contactCard, {
          scrollTrigger: {
            trigger: contactCard,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 35,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out"
        });
      }

      if (contactChannels.length > 0) {
        gsap.from(contactChannels, {
          scrollTrigger: {
            trigger: contactChannels[0],
            start: "top 88%",
            toggleActions: "play none none none"
          },
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }

    // H. All Projects Archive: Filter Buttons & 16 Project Cards Cascading Grid Reveal
    const filterButtons = document.querySelectorAll(".filter-btn");
    if (filterButtons.length > 0) {
      gsap.from(filterButtons, {
        scrollTrigger: {
          trigger: filterButtons[0],
          start: "top 90%",
          toggleActions: "play none none none"
        },
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out"
      });
    }

    const archiveCards = document.querySelectorAll(".archive-project-card");
    if (archiveCards.length > 0) {
      gsap.from(archiveCards, {
        scrollTrigger: {
          trigger: "#archiveProjectsContainer",
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 45,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out"
      });
    }
  }

  // --------------------------------------------------------------------------
  // 12. 3D Card Arc Carousel & Curved Track Controller
  // --------------------------------------------------------------------------
  const arcStage = document.getElementById("arcCarouselStage");
  const arcTrack = document.getElementById("arcCarouselTrack");
  const arcCards = Array.from(document.querySelectorAll("#arcCarouselTrack .arc-card"));
  const arcPrevBtn = document.getElementById("arcPrevBtn");
  const arcNextBtn = document.getElementById("arcNextBtn");
  const arcActiveIndexEl = document.getElementById("carouselActiveIndex");
  const arcTotalCountEl = document.getElementById("carouselTotalCount");
  const arcIndicators = Array.from(document.querySelectorAll("#arcIndicators [data-indicator]"));

  if (arcTrack && arcCards.length > 0) {
    let currentArcIndex = 0;
    const totalArcCards = arcCards.length;
    if (arcTotalCountEl) {
      arcTotalCountEl.textContent = String(totalArcCards).padStart(2, "0");
    }

    const updateArcCarousel = (index, immediate = false) => {
      currentArcIndex = (index + totalArcCards) % totalArcCards;

      if (arcActiveIndexEl) {
        arcActiveIndexEl.textContent = String(currentArcIndex + 1).padStart(2, "0");
      }

      // Update indicators
      arcIndicators.forEach((ind, i) => {
        if (i === currentArcIndex) {
          ind.className = "w-8 h-2 rounded-full bg-[#9f1239] transition-all duration-300";
        } else {
          ind.className = "w-2.5 h-2 rounded-full bg-white/20 hover:bg-white/50 transition-all duration-300";
        }
      });

      // Compute card width + gap for centering
      const cardRect = arcCards[0].getBoundingClientRect();
      const cardWidth = cardRect.width || 420;
      const gap = 36;
      const step = cardWidth + gap;

      // Track offset to center the active card
      const targetTrackX = -currentArcIndex * step;

      if (typeof gsap !== "undefined" && !immediate) {
        gsap.to(arcTrack, {
          x: targetTrackX,
          duration: 0.7,
          ease: "power3.out"
        });
      } else {
        arcTrack.style.transform = `translateX(${targetTrackX}px)`;
      }

      // 3D cylindrical perspective on each card
      arcCards.forEach((card, i) => {
        const offset = i - currentArcIndex;
        const isActive = i === currentArcIndex;

        card.classList.toggle("is-active", isActive);

        if (typeof gsap !== "undefined") {
          const rotY = Math.max(-28, Math.min(28, offset * 12));
          const transZ = isActive ? 50 : -Math.min(180, Math.abs(offset) * 45);
          const cardScale = isActive ? 1.04 : Math.max(0.88, 1 - Math.abs(offset) * 0.05);
          const opacity = isActive ? 1 : Math.max(0.45, 1 - Math.abs(offset) * 0.22);

          gsap.to(card, {
            rotationY: rotY,
            z: transZ,
            scale: cardScale,
            opacity: opacity,
            duration: 0.65,
            ease: "power2.out",
            overwrite: "auto"
          });
        }
      });
    };

    // Initialize position
    updateArcCarousel(0, true);

    if (arcPrevBtn) {
      arcPrevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        updateArcCarousel(currentArcIndex - 1);
      });
    }

    if (arcNextBtn) {
      arcNextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        updateArcCarousel(currentArcIndex + 1);
      });
    }

    // Direct card click jumps to card
    arcCards.forEach((card, idx) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".project-view-trigger") || e.target.closest("a")) return;
        if (idx !== currentArcIndex) {
          e.preventDefault();
          updateArcCarousel(idx);
        }
      });
    });

    // Indicator clicks
    arcIndicators.forEach((btn, idx) => {
      btn.addEventListener("click", () => updateArcCarousel(idx));
    });

    // Touch / Pointer Drag
    let isDragging = false;
    let startX = 0;
    const dragThreshold = 45;

    arcTrack.addEventListener("pointerdown", (e) => {
      isDragging = true;
      startX = e.clientX;
    });

    window.addEventListener("pointerup", (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diffX = e.clientX - startX;
      if (diffX < -dragThreshold) {
        updateArcCarousel(currentArcIndex + 1);
      } else if (diffX > dragThreshold) {
        updateArcCarousel(currentArcIndex - 1);
      }
    });

    if (arcStage) {
      arcStage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") updateArcCarousel(currentArcIndex - 1);
        if (e.key === "ArrowRight") updateArcCarousel(currentArcIndex + 1);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 13. Magnetic Cursor Attraction Engine ([data-magnetic])
  // --------------------------------------------------------------------------
  if (typeof gsap !== "undefined" && !reducedMotionQuery.matches) {
    const magneticElements = document.querySelectorAll("[data-magnetic]");
    magneticElements.forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (e.clientX - centerX) * 0.35;
        const dy = (e.clientY - centerY) * 0.35;
        xTo(dx);
        yTo(dy);
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 14. Layered Parallax Depth Engine (Ambient Orbs & Hero Viewport)
  // --------------------------------------------------------------------------
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotionQuery.matches) {
    gsap.utils.toArray(".arc-ambient-orb").forEach((orb) => {
      gsap.to(orb, {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: orb.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2
        }
      });
    });

    const heroPhotoStage = document.getElementById("heroPhotoStage");
    if (heroPhotoStage) {
      gsap.to(heroPhotoStage, {
        y: 45,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });
    }
  }

  // Initialize Horizontal Focus Carousel & Studio Clock
  initFocusCarousel();
  initStudioClock();
});

// --------------------------------------------------------------------------
// 15. Horizontal Focus Coverflow Carousel Engine (Depth-of-Field Stage)
// --------------------------------------------------------------------------
function initFocusCarousel() {
  const track = document.getElementById("focusCarouselTrack");
  const viewport = document.querySelector(".focus-carousel-viewport");
  const slides = document.querySelectorAll(".focus-carousel-slide");
  const prevBtn = document.getElementById("sliderPrevBtn");
  const nextBtn = document.getElementById("sliderNextBtn");
  const currentIndexEl = document.getElementById("sliderCurrentIndex");
  const totalCountEl = document.getElementById("sliderTotalCount");
  const dotsContainer = document.getElementById("sliderDotsContainer");

  if (!track || !slides.length) return;

  let currentIndex = 0;
  const total = slides.length;

  if (totalCountEl) {
    totalCountEl.textContent = String(total).padStart(2, "0");
  }

  // Generate Pagination Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `slider-dot ${idx === 0 ? "is-active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= total) index = total - 1;
    currentIndex = index;

    // Calculate center offset
    const activeSlide = slides[currentIndex];
    const viewportWidth = viewport.offsetWidth;
    const slideOffset = activeSlide.offsetLeft;
    const slideWidth = activeSlide.offsetWidth;
    const translateX = (viewportWidth / 2) - (slideOffset + slideWidth / 2);

    track.style.transform = `translateX(${translateX}px)`;

    // Update active / blurred states
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add("is-active");
      } else {
        slide.classList.remove("is-active");
      }
    });

    // Update numeric counter
    if (currentIndexEl) {
      currentIndexEl.textContent = String(currentIndex + 1).padStart(2, "0");
    }

    // Update dots
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll(".slider-dot");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentIndex);
      });
    }
  }

  // Allow clicking on any blurred side slide to bring it to center
  slides.forEach((slide, idx) => {
    slide.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button.project-detail-btn")) return;
      if (idx !== currentIndex) {
        e.preventDefault();
        goToSlide(idx);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide((currentIndex - 1 + total) % total);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide((currentIndex + 1) % total);
      resetAutoplay();
    });
  }

  // --------------------------------------------------------------------------
  // Auto-play / Carousel Rotation
  // Automatically rotates Featured Projects slides every 4.5 seconds
  // --------------------------------------------------------------------------
  let autoplayTimer = null;
  const AUTOPLAY_INTERVAL = 4500;

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide((currentIndex + 1) % total);
    }, AUTOPLAY_INTERVAL);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  startAutoplay();

  // Pause autoplay on mouse hover over viewport or navigation arrows
  viewport.addEventListener("mouseenter", stopAutoplay);
  viewport.addEventListener("mouseleave", startAutoplay);
  if (prevBtn) {
    prevBtn.addEventListener("mouseenter", stopAutoplay);
    prevBtn.addEventListener("mouseleave", startAutoplay);
    prevBtn.addEventListener("click", resetAutoplay);
  }
  if (dotsContainer) {
    dotsContainer.addEventListener("mouseenter", stopAutoplay);
    dotsContainer.addEventListener("mouseleave", startAutoplay);
    dotsContainer.addEventListener("click", resetAutoplay);
  }

  // Pause when browser tab is inactive / hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;

    if (e.key === "ArrowLeft") {
      goToSlide((currentIndex - 1 + total) % total);
    } else if (e.key === "ArrowRight") {
      goToSlide((currentIndex + 1) % total);
    }
  });

  // Touch & Swipe gestures
  let touchStartX = 0;
  let touchEndX = 0;

  viewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  viewport.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const deltaX = touchStartX - touchEndX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        goToSlide((currentIndex + 1) % total);
      } else {
        goToSlide((currentIndex - 1 + total) % total);
      }
    }
  }, { passive: true });

  // Recalculate on window resize
  window.addEventListener("resize", () => {
    goToSlide(currentIndex);
  });

  // Start with Slide 0 centered
  setTimeout(() => {
    goToSlide(0);
  }, 100);
}

// --------------------------------------------------------------------------
// 16. Live Studio Telemetry Clock
// --------------------------------------------------------------------------
function initStudioClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;

  function update() {
    const now = new Date();
    const options = { timeZone: "Asia/Jakarta", hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" };
    clockEl.textContent = `${now.toLocaleTimeString("en-GB", options)} WIB`;
  }
  update();
  setInterval(update, 1000);
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------
// 17. Draggable Technology Stack Physics Arena (Chaotic Overlapping & Clustered Stacks)
// --------------------------------------------------------------------------
function initDraggableStack() {
  const arena = document.getElementById("stackArena");
  const tokens = document.querySelectorAll(".draggable-stack-token");
  const resetBtn = document.getElementById("resetStackBtn");
  if (!arena || !tokens.length) return;

  function scatterTokens() {
    const arenaWidth = arena.clientWidth || 800;
    const arenaHeight = arena.clientHeight || 620;

    tokens.forEach((token, idx) => {
      // Natural chaotic distribution: allow overlapping coordinates across arena
      const maxW = Math.max(100, arenaWidth - 140);
      const maxH = Math.max(100, arenaHeight - 110);

      // Random position with clustering
      const x = Math.floor(Math.random() * maxW) + 15;
      const y = Math.floor(Math.random() * maxH) + 15;

      // Random expressive rotation between -28deg and +28deg
      const rot = ((Math.random() - 0.5) * 56).toFixed(1);

      // Natural vertical stacking (z-index between 1 and 35)
      const zIndex = Math.floor(Math.random() * 35) + 1;

      token.style.left = `${x}px`;
      token.style.top = `${y}px`;
      token.style.transform = `rotate(${rot}deg)`;
      token.style.zIndex = zIndex;
      token.dataset.currentRot = rot;
    });
  }

  scatterTokens();
  if (resetBtn) resetBtn.addEventListener("click", scatterTokens);

  tokens.forEach((token) => {
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    token.addEventListener("pointerdown", (e) => {
      isDragging = true;
      token.classList.add("is-dragging");
      token.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = parseFloat(token.style.left) || token.offsetLeft;
      initialTop = parseFloat(token.style.top) || token.offsetTop;
      
      // Elevate dragged token to highest layer
      token.style.zIndex = "9999";
      const currentRot = token.dataset.currentRot || 0;
      token.style.transform = `scale(1.15) rotate(${currentRot}deg)`;
    });

    token.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const arenaRect = arena.getBoundingClientRect();
      const tokenWidth = token.offsetWidth;
      const tokenHeight = token.offsetHeight;

      let newX = initialLeft + dx;
      let newY = initialTop + dy;

      // Keep within arena bounds with buffer
      newX = Math.max(6, Math.min(arenaRect.width - tokenWidth - 6, newX));
      newY = Math.max(6, Math.min(arenaRect.height - tokenHeight - 6, newY));

      token.style.left = `${newX}px`;
      token.style.top = `${newY}px`;
    });

    const stopDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      token.classList.remove("is-dragging");
      try { token.releasePointerCapture(e.pointerId); } catch (_) {}
      
      const currentRot = token.dataset.currentRot || 0;
      token.style.transform = `scale(1) rotate(${currentRot}deg)`;
      token.style.zIndex = "50";
    };

    token.addEventListener("pointerup", stopDrag);
    token.addEventListener("pointercancel", stopDrag);
  });
}

// --------------------------------------------------------------------------
// 18. Sculpted Photo 3D Mouse Parallax Tilt (Item 9)
// --------------------------------------------------------------------------
function initSculptedPhotoTilt() {
  const stages = document.querySelectorAll(".sculpted-portrait-stage");
  stages.forEach((stage) => {
    const wrapper = stage.querySelector(".sculpted-portrait-wrapper");
    if (!wrapper) return;

    stage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      wrapper.style.transform = `perspective(1000px) rotateX(${-y * 14}deg) rotateY(${x * 16}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    stage.addEventListener("pointerleave", () => {
      wrapper.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

// Attach Draggable Stack and Sculpted Tilt initialization
document.addEventListener("DOMContentLoaded", () => {
  initDraggableStack();
  initSculptedPhotoTilt();
  
  // Guarantee archive cards are visible immediately
  document.querySelectorAll(".archive-project-card").forEach((card) => {
    card.style.opacity = "1";
    card.style.display = "flex";
    card.style.visibility = "visible";
  });
});
