const fs = require('fs');

console.log('=== Step 1: Update css/style.css ===');
let css = fs.readFileSync('css/style.css', 'utf8');

// Replace the navbar collapsed and hover section in css/style.css
const oldCollapsedStart = css.indexOf('/* --------------------------------------------------------------------------\n   Scroll-Morph State: Collapses into compact ARS logo badge on scroll');
const oldHoverEnd = css.indexOf('/* Brand Identity */', oldCollapsedStart);

if (oldCollapsedStart === -1 || oldHoverEnd === -1) {
  console.error('Could not find collapsed section in css/style.css');
  process.exit(1);
}

const newNavbarCss = `/* --------------------------------------------------------------------------
   Scroll-Morph State: Collapses into ultra-luxury Dynamic Island capsule pill
   -------------------------------------------------------------------------- */
#navbar.is-collapsed {
  width: auto;
  min-width: 132px;
  max-width: 148px;
  height: 2.75rem;
  padding: 0 0.75rem 0 0.45rem;
  border-radius: 9999px;
  background-color: rgba(9, 9, 12, 0.96);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 32px -4px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(159, 18, 57, 0.2);
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  gap: 0.4rem;
}

#navbar.is-collapsed .brand-mark {
  margin: 0;
  padding: 0;
  justify-content: flex-start;
  gap: 0;
}

#navbar.is-collapsed .brand-emblem {
  width: 2rem;
  height: 2rem;
  background-color: #121216;
  border-color: #2a2a34;
  font-size: 0.68rem;
}

#navbar.is-collapsed .brand-title-wrap,
#navbar.is-collapsed .nav-links-cluster,
#navbar.is-collapsed .nav-action-cluster,
#navbar.is-collapsed .archive-status-cluster {
  opacity: 0;
  pointer-events: none;
  max-width: 0;
  max-height: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
  position: absolute;
  visibility: hidden;
  display: none !important;
  transition: opacity 0.2s ease;
}

/* Luxury Scrolled Pill Cue (Divider + Dot + "NAV" + Chevron) */
.nav-collapsed-cue {
  display: none;
  align-items: center;
  gap: 0.45rem;
  user-select: none;
}

#navbar.is-collapsed .nav-collapsed-cue {
  display: flex;
}

.nav-collapsed-divider {
  width: 1px;
  height: 14px;
  background-color: rgba(255, 255, 255, 0.14);
}

.nav-collapsed-badge {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: #e4e4e7;
  letter-spacing: 0.08em;
}

.nav-collapsed-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #9f1239;
  box-shadow: 0 0 8px rgba(159, 18, 57, 0.8);
  animation: pulse-burgundy 2s infinite ease-in-out;
}

.nav-collapsed-arrow {
  font-size: 9px;
  color: #8b8b9e;
  transition: transform 0.25s ease, color 0.25s ease;
}

#navbar.is-collapsed:hover .nav-collapsed-arrow,
#navbar.is-collapsed.is-hovered .nav-collapsed-arrow {
  color: #ffffff;
  transform: translateY(1px);
}

/* --------------------------------------------------------------------------
   Hover / Interaction Expansion: Smoothly expands into full navbar dock
   -------------------------------------------------------------------------- */
#navbar.is-collapsed:hover,
#navbar.is-collapsed.is-hovered {
  width: min(94%, 1160px);
  max-width: 1160px;
  height: 3.5rem;
  padding: 0 0.65rem 0 0.85rem;
  justify-content: space-between;
  border-radius: 9999px;
  background-color: rgba(8, 8, 11, 0.98);
  border-color: rgba(159, 18, 57, 0.55);
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.95);
  cursor: default;
}

#navbar.is-collapsed:hover .nav-collapsed-cue,
#navbar.is-collapsed.is-hovered .nav-collapsed-cue {
  display: none !important;
  opacity: 0;
  pointer-events: none;
}

#navbar.is-collapsed:hover .brand-mark,
#navbar.is-collapsed.is-hovered .brand-mark {
  justify-content: flex-start;
  gap: 0.75rem;
}

#navbar.is-collapsed:hover .brand-emblem,
#navbar.is-collapsed.is-hovered .brand-emblem {
  width: 2.15rem;
  height: 2.15rem;
  border: 1px solid #282832;
  background-color: #14141a;
  font-size: 0.72rem;
}

#navbar.is-collapsed:hover .brand-title-wrap,
#navbar.is-collapsed:hover .nav-action-cluster,
#navbar.is-collapsed.is-hovered .brand-title-wrap,
#navbar.is-collapsed.is-hovered .nav-action-cluster {
  opacity: 1;
  pointer-events: auto;
  max-width: 100%;
  max-height: none;
  margin: 0;
  overflow: visible;
  position: static;
  visibility: visible;
  display: flex !important;
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0.08s;
}

/* Desktop-only elements inside expanded navbar: ONLY show on screen >= 768px */
@media (min-width: 768px) {
  #navbar.is-collapsed:hover .nav-links-cluster,
  #navbar.is-collapsed:hover .archive-status-cluster,
  #navbar.is-collapsed.is-hovered .nav-links-cluster,
  #navbar.is-collapsed.is-hovered .archive-status-cluster {
    opacity: 1;
    pointer-events: auto;
    max-width: 100%;
    max-height: none;
    margin: 0;
    overflow: visible;
    position: static;
    visibility: visible;
    display: flex !important;
    transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0.08s;
  }
}

/* Mobile Responsive Optimization for Navbar */
@media (max-width: 767px) {
  #navbar,
  .studio-luxury-navbar,
  .studio-architectural-header {
    top: 0.75rem;
    height: 3.25rem;
    padding: 0 0.55rem 0 0.75rem;
  }

  #navbar.is-collapsed {
    top: 0.75rem;
    height: 2.65rem;
  }

  #navbar.is-collapsed:hover,
  #navbar.is-collapsed.is-hovered {
    height: 3.25rem;
    padding: 0 0.55rem 0 0.75rem;
  }

  .nav-links-cluster,
  .archive-status-cluster {
    display: none !important;
  }

  .brand-name {
    font-size: 0.78rem !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 135px;
  }

  .brand-subtitle {
    display: none !important;
  }

  .brand-mark {
    gap: 0.5rem;
    min-width: 0;
    flex-shrink: 1;
  }

  .nav-action-cluster {
    gap: 0.35rem;
    flex-shrink: 0;
  }

  .language-switch,
  .language-switch-studio {
    padding: 0.12rem;
  }

  .language-switch button,
  .language-switch .lang-btn,
  .language-switch-studio button,
  .language-switch-studio .lang-btn {
    min-width: 1.65rem;
    padding: 0.24rem 0.42rem;
    font-size: 0.6rem;
  }

  .mobile-menu-trigger {
    width: 2rem;
    height: 2rem;
  }
}

@media (max-width: 380px) {
  .brand-name {
    max-width: 105px;
    font-size: 0.72rem !important;
  }
}

`;

css = css.substring(0, oldCollapsedStart) + newNavbarCss + css.substring(oldHoverEnd);
fs.writeFileSync('css/style.css', css, 'utf8');
console.log('Updated css/style.css successfully.');

console.log('=== Step 2: Update main.html and all-projects.html with collapsed cue ===');
const cueHtml = `    <!-- Scrolled Dynamic Island Pill Cue -->
    <div class="nav-collapsed-cue" aria-hidden="true">
      <span class="nav-collapsed-divider"></span>
      <div class="nav-collapsed-badge">
        <span class="nav-collapsed-dot"></span>
        <span class="nav-collapsed-text">NAV</span>
        <i class="fas fa-chevron-down nav-collapsed-arrow"></i>
      </div>
    </div>\n`;

let mainHtml = fs.readFileSync('main.html', 'utf8');
if (!mainHtml.includes('nav-collapsed-cue')) {
  mainHtml = mainHtml.replace('    <!-- Minimalist Architectural Nav Links Cluster (Desktop) -->', cueHtml + '    <!-- Minimalist Architectural Nav Links Cluster (Desktop) -->');
  fs.writeFileSync('main.html', mainHtml, 'utf8');
  console.log('Added nav-collapsed-cue to main.html');
}

let allProjectsHtml = fs.readFileSync('all-projects.html', 'utf8');
if (!allProjectsHtml.includes('nav-collapsed-cue')) {
  allProjectsHtml = allProjectsHtml.replace('    <!-- Center Catalogue Status Badge -->', cueHtml + '    <!-- Center Catalogue Status Badge -->');
  fs.writeFileSync('all-projects.html', allProjectsHtml, 'utf8');
  console.log('Added nav-collapsed-cue to all-projects.html');
}

console.log('=== Step 3: Extend Dictionary in js/style.js ===');
let js = fs.readFileSync('js/style.js', 'utf8');

const newTranslations = {
  // About section split fragments
  "holding a bachelor’s degree in": "yang meraih gelar sarjana dalam",
  ". My focus spans modern web ecosystems, cross-platform mobile engineering, and design systems execution.": ". Fokus saya mencakup ekosistem web modern, rekayasa mobile lintas platform, dan implementasi sistem desain.",
  "that are performant, accessible, and grounded in clean architectural principles.": "yang berkinerja tinggi, aksesibel, dan berlandaskan prinsip arsitektur yang bersih.",
  "Bridging conceptual interface design with production engineering, I build digital experiences in": "Menjembatani desain antarmuka konseptual dengan rekayasa produksi, saya membangun pengalaman digital dalam",
  "With hands-on security assessment experience from vulnerability auditing and penetration testing during professional internships, I engineer frontend architectures with an innate defense-in-depth mindset — ensuring robust input verification, resilient data flows, and uncompromised DOM integrity.": "Dengan pengalaman langsung dalam asesmen keamanan dari audit kerentanan dan penetration testing selama magang profesional, saya merekayasa arsitektur frontend dengan pola pikir pertahanan berlapis (defense-in-depth) — memastikan verifikasi input yang kokoh, aliran data yang tangguh, dan integritas DOM yang terjamin.",
  
  // Card descriptions in main.html
  "Multi-tenant digital wedding invitation SaaS allowing couples to select responsive templates, generate unique guest URLs, and track live RSVP submissions.": "SaaS undangan pernikahan digital multi-tenant yang memungkinkan pasangan memilih template responsif, membuat URL tamu unik, dan memantau konfirmasi kehadiran RSVP secara langsung.",
  "Cross-platform mobile personal finance application built with Flutter and Riverpod state architecture, enabling pocket-based savings segmentation and telemetry.": "Aplikasi keuangan pribadi mobile cross-platform yang dibangun dengan Flutter dan arsitektur state Riverpod, menyediakan segmentasi tabungan berbasis kantong dan analitik.",
  "Dual-tier product workspace integrating an Expo / React Native Web PWA with a conversational Telegram bot for rapid Product Requirement Document (PRD) generation.": "Workspace produk dual-tier yang mengintegrasikan PWA Expo / React Native Web dengan bot percakapan Telegram untuk penyusunan Dokumen Kebutuhan Produk (PRD) secara cepat.",
  "Corporate industrial procurement web portal connecting enterprise clients with certified industrial distributors via automated digital Request for Quotation (RFQ).": "Portal web pengadaan industri korporat yang menghubungkan klien enterprise dengan distributor industri tersertifikasi melalui Permintaan Penawaran Harga (RFQ) digital otomatis.",
  "Event curation and instant digital ticketing portal engineered with responsive dynamic category filters, real-time schedule grids, and QR-code issuance.": "Portal kurasi acara dan tiket digital instan yang dirancang dengan filter kategori dinamis yang responsif, jadwal real-time, dan penerbitan tiket berformat QR-code.",

  // Card descriptions in all-projects.html
  "A school learning management platform with dedicated dashboards for administrators, teachers, and students to manage classes, coursework, exams, and progress.": "Platform manajemen pembelajaran sekolah dengan dasbor khusus untuk administrator, guru, dan siswa dalam mengelola kelas, materi pelajaran, ujian, dan progres belajar.",
  "A corporate B2B procurement portal connecting industrial clients with verified suppliers through structured catalog browsing and digital RFQ workflows.": "Portal pengadaan B2B korporat yang menghubungkan klien industri dengan pemasok terverifikasi melalui katalog terstruktur dan alur kerja RFQ digital.",
  "A responsive digital wedding invitation featuring an elegant visual theme, couple profiles, soundtrack player, and RSVP event information.": "Undangan pernikahan digital responsif yang menampilkan tema visual elegan, profil pasangan, pemutar musik latar, dan informasi acara RSVP.",
  "A livestock marketplace concept with verified animal weights, quality health filters, transparent pricing, and a clear booking flow.": "Konsep marketplace hewan ternak dengan bobot hewan terverifikasi, filter kesehatan berkualitas, harga transparan, dan alur pemesanan yang jelas.",
  "A mobile academic planning app for managing semester course plans, approval status, and program-level learning outcomes.": "Aplikasi perencanaan akademik mobile untuk mengelola rencana perkuliahan semester, status persetujuan, dan capaian pembelajaran program.",
  "A Flutter news application designed around clean typography, multi-category feed browsing, and a smooth reading experience.": "Aplikasi berita Flutter yang dirancang dengan tipografi bersih, penjelajahan feed multi-kategori, dan pengalaman membaca yang nyaman.",
  "A mobile voting experience focused on candidate discovery, clear ballot choices, accessible voting flows, and election info.": "Pengalaman pemungutan suara mobile yang berfokus pada pengenalan kandidat, pilihan surat suara yang jelas, alur voting yang aksesibel, dan informasi pemilihan.",
  "A restaurant ordering app concept with a welcoming entry screen, streamlined menu browsing, dish customization, and reservation flow.": "Konsep aplikasi pemesanan restoran dengan layar pembuka yang menarik, penjelajahan menu yang ringkas, kustomisasi hidangan, dan alur reservasi.",

  // Long modal specs
  "Campus Dev Lab — JokiSkripsiku is a full-featured academic and software consultation marketplace built with Next.js 14 App Router, TypeScript, and Supabase PostgreSQL. It provides a secure escrow settlement system (Rekber Direct Settlement), dynamic order status tracking, mentor service catalogs across engineering disciplines, and direct consultation channels to ensure academic project success.": "Campus Dev Lab — JokiSkripsiku adalah marketplace konsultasi akademik dan perangkat lunak lengkap yang dibangun dengan Next.js 14 App Router, TypeScript, dan Supabase PostgreSQL. Platform ini menyediakan sistem penyelesaian escrow aman (Rekber Direct Settlement), pelacakan status pesanan dinamis, katalog layanan mentor lintas disiplin teknik, dan saluran konsultasi langsung untuk menjamin keberhasilan proyek akademik.",
  "Loopa is an expressive, modern consumer-to-consumer fashion marketplace platform developed using Next.js 14, React 18, TypeScript, Tailwind CSS, and Supabase SSR. It incorporates playful, tactile UI motion, instant search and categorization, multi-image product showcases, and a streamlined transaction flow designed for the next generation of online fashion buyers and sellers.": "Loopa adalah platform marketplace fashion antarkonsumen (C2C) yang ekspresif dan modern, dikembangkan menggunakan Next.js 14, React 18, TypeScript, Tailwind CSS, dan Supabase SSR. Platform ini memadukan animasi UI interaktif, pencarian dan kategorisasi instan, showcase produk multiberkas gambar, serta alur transaksi yang ringkas bagi generasi baru pembeli dan penjual fashion online.",
  "Nikahku is a multi-tenant digital wedding invitation SaaS platform built with Next.js, React, TypeScript, Tailwind CSS, and Supabase. Couples can select from an elegant catalog of responsive wedding templates, customize bride & groom profiles, generate personalized guest attendance invitations, track RSVPs with real-time greetings, and manage digital gift registries effortlessly.": "Nikahku adalah platform SaaS undangan pernikahan digital multi-tenant yang dibangun menggunakan Next.js, React, TypeScript, Tailwind CSS, dan Supabase. Pasangan dapat memilih dari katalog template pernikahan responsif yang elegan, menyesuaikan profil kedua mempelai, membuat undangan kehadiran tamu yang dipersonalisasi, memantau RSVP beserta ucapan selamat secara langsung, dan mengelola amplop digital secara praktis.",
  "Pockiva is a modern mobile finance and savings tracking application engineered with Flutter, Dart, Riverpod state management, Supabase cloud sync, and GoRouter. Users can allocate savings into separate purpose-driven 'pockets', track transaction history, monitor progress towards saving goals with dynamic visual charts, and manage daily cash flow seamlessly.": "Pockiva adalah aplikasi pelacak keuangan dan tabungan mobile modern yang dirancang dengan Flutter, Dart, manajemen state Riverpod, sinkronisasi cloud Supabase, dan GoRouter. Pengguna dapat mengalokasikan tabungan ke dalam kantong-kantong terpisah sesuai tujuan finansial, mencatat riwayat transaksi, memantau kemajuan target tabungan dengan diagram visual dinamis, serta mengelola arus kas harian secara rapi.",
  "Qoro is a dual-tier mobile and product discovery platform built using Expo, React Native Web, TypeScript, and Node.js. It bridges idea conception with development execution by allowing creators to converse through a Telegram assistant bot, automatically compiling unstructured feature thoughts into industry-standard Product Requirement Documents (PRD .md) and synchronizing them directly to a live cross-platform web workspace.": "Qoro adalah platform penemuan produk dan mobile dual-tier yang dibangun menggunakan Expo, React Native Web, TypeScript, dan Node.js. Platform ini menjembatani gagasan ide dengan eksekusi pengembangan melalui bot asisten percakapan Telegram, secara otomatis menyusun pemikiran fitur yang tidak terstruktur menjadi Dokumen Kebutuhan Produk (PRD .md) berstandar industri dan menyinkronkannya langsung ke workspace web cross-platform yang aktif.",

  // Badges, labels, and aria attributes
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
  "RzResto restaurant reservation screens": "Tampilan layar reservasi restoran RzResto"
};

// Add to masterIdDictionary
const dictInsertPoint = js.indexOf('const masterIdDictionary = {') + 'const masterIdDictionary = {'.length;
let dictAddition = '\n';
for (const [en, id] of Object.entries(newTranslations)) {
  dictAddition += `    ${JSON.stringify(en)}: ${JSON.stringify(id)},\n`;
}

js = js.substring(0, dictInsertPoint) + dictAddition + js.substring(dictInsertPoint);

// Update navbar click & outside click interaction in js/style.js
const oldClickStart = js.indexOf('navbar.addEventListener("click", (e) => {');
const oldClickEnd = js.indexOf('let scrollProgressFrame = 0;', oldClickStart);

if (oldClickStart !== -1 && oldClickEnd !== -1) {
  const newClickJs = `navbar.addEventListener("click", (e) => {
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
  });\n\n  `;
  js = js.substring(0, oldClickStart) + newClickJs + js.substring(oldClickEnd);
  console.log('Updated navbar click and outside-click interaction in js/style.js');
}

fs.writeFileSync('js/style.js', js, 'utf8');
console.log('Updated js/style.js successfully.');
