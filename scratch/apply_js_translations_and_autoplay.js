const fs = require('fs');

console.log('=== Step 1: Updating js/style.js with translations & autoplay ===');
let js = fs.readFileSync('js/style.js', 'utf8');

// 1. Add comprehensive missing translations to masterIdDictionary
const newTranslationsObj = {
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
  "Live →": "Live Web →",
  "Figma →": "Figma →",
  "Prototype →": "Prototipe →",
  "Top ↑": "Ke Atas ↑",
  "Main Portfolio ↑": "Portofolio Utama ↑"
};

let dictSnippet = '';
for (const [k, v] of Object.entries(newTranslationsObj)) {
  dictSnippet += `    ${JSON.stringify(k)}: ${JSON.stringify(v)},\n`;
}

// Insert into masterIdDictionary
const insertMarker = 'const masterIdDictionary = {';
js = js.replace(insertMarker, insertMarker + '\n' + dictSnippet);
console.log('Inserted extended translations into masterIdDictionary');


// 2. Add Autoplay to Featured Projects coverflow slider
const targetSliderEndOfListeners = `  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide((currentIndex + 1) % total);
    });
  }`;

const autoplayCode = `  if (nextBtn) {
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
  });`;

if (js.includes(targetSliderEndOfListeners)) {
  js = js.replace(targetSliderEndOfListeners, autoplayCode);
  console.log('Added auto-play rotation to Featured Projects slider in js/style.js');
} else {
  console.error('ERROR: Could not find targetSliderEndOfListeners in js/style.js');
  process.exit(1);
}

fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Successfully written js/style.js');
