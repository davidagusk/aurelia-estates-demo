/**
 * Aurelia Estates — Modular Property & Company Data
 * Pisahkan data properti dari komponen tampilan agar mudah menambahkan proyek baru.
 */

(function () {
window.AureliaApp = window.AureliaApp || {};

const COMPANY_CONFIG = {
  brandName: 'Aurelia Estates',
  tagline: 'Contemporary Architecture & Sustainable Living',
  whatsappNumber: '6281995964041', // Ganti dengan nomor WhatsApp resmi perusahaan (format 62...)
  displayPhone: '+62 819-9596-4041',
  email: 'davidigol10@gmail.com',
  officeAddress: '-',
};

const PROPERTIES_DATA = [
  {
    id: 'serene-pavilion',
    name: 'The Serene Pavilion',
    cluster: 'Aurelia Kemang',
    location: 'Kemang, Jakarta Selatan',
    price: 3850000000,
    priceDisplay: 'Rp 3,85 M',
    landArea: 180,
    buildingArea: 220,
    bedrooms: 4,
    bathrooms: 4,
    carport: 2,
    electricity: '4.400 VA',
    certificate: 'SHM & IMB Lengkap',
    status: 'Ready Stock',
    statusSlug: 'ready-stock',
    badgeTone: 'green',
    heroImage: 'assets/images/project_serene.jpg',
    gallery: [
      { src: 'assets/images/project_serene.jpg', label: 'Fasad Utama' },
      { src: 'assets/images/interior_living.jpg', label: 'Ruang Keluarga' },
      { src: 'assets/images/floorplan_modern.jpg', label: 'Denah Lantai' },
      { src: 'assets/images/siteplan_estate.jpg', label: 'Site Plan' }
    ],
    floorplanImage: 'assets/images/floorplan_modern.jpg',
    siteplanImage: 'assets/images/siteplan_estate.jpg',
    description:
      'Hunian dua lantai berkonsep tropical modernism dengan pencahayaan alami maksimal, taman privat, dan sirkulasi udara silang yang sejuk di jantung Kemang.',
    highlights: [
      'Double-height living room dengan bukaan kaca penuh ke taman belakang',
      'Smart home system terintegrasi (smart lock, CCTV, lighting control)',
      'Material marmer lokal premium dan lantai kayu engineered oak',
      '5 menit menuju sekolah internasional dan area kuliner Kemang'
    ],
    facilities: [
      'One Gate System & 24/7 Security',
      'Private Clubhouse & Lap Pool',
      'Underground Utilities',
      'Jogging Track & Taman Tematik'
    ],
    brochureCode: 'AUR-KMG-2026'
  },
  {
    id: 'verdant-courtyard',
    name: 'Verdant Courtyard Residence',
    cluster: 'Aurelia Bintaro',
    location: 'Bintaro Jaya Sektor 9, Tangerang Selatan',
    price: 2650000000,
    priceDisplay: 'Rp 2,65 M',
    landArea: 144,
    buildingArea: 175,
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    electricity: '3.500 VA',
    certificate: 'SHM & PBG',
    status: 'Ready Stock',
    statusSlug: 'ready-stock',
    badgeTone: 'green',
    heroImage: 'assets/images/project_verdant.jpg',
    gallery: [
      { src: 'assets/images/project_verdant.jpg', label: 'Fasad Courtyard' },
      { src: 'assets/images/interior_living.jpg', label: 'Living Area' },
      { src: 'assets/images/floorplan_modern.jpg', label: 'Denah Rumah' },
      { src: 'assets/images/siteplan_estate.jpg', label: 'Master Site Plan' }
    ],
    floorplanImage: 'assets/images/floorplan_modern.jpg',
    siteplanImage: 'assets/images/siteplan_estate.jpg',
    description:
      'Dirancang mengelilingi inner courtyard hijau yang menghadirkan ketenangan alam ke dalam setiap ruang keluarga modern Anda.',
    highlights: [
      'Inner courtyard privat yang terhubung langsung dengan ruang makan',
      'Akses 7 menit ke Tol Pondok Aren dan Stasiun Jurangmangu',
      'Sistem pengolahan air hujan (rainwater harvesting) ramah lingkungan',
      'Row jalan lebar 10 meter dengan pepohonan peneduh'
    ],
    facilities: [
      '24-Hour Security & Access Card',
      'Children Playground & Green Park',
      'Community Pavilion',
      'Dedicated Visitor Parking'
    ],
    brochureCode: 'AUR-BNT-2026'
  },
  {
    id: 'atelier-townhouse',
    name: 'L’Atelier Urban Townhouse',
    cluster: 'Aurelia Menteng',
    location: 'Cilandak Barat, Jakarta Selatan',
    price: 4950000000,
    priceDisplay: 'Rp 4,95 M',
    landArea: 160,
    buildingArea: 265,
    bedrooms: 4,
    bathrooms: 5,
    carport: 2,
    electricity: '5.500 VA',
    certificate: 'SHM Pecah per Unit',
    status: 'Under Construction',
    statusSlug: 'under-construction',
    badgeTone: 'gold',
    heroImage: 'assets/images/project_atelier.jpg',
    gallery: [
      { src: 'assets/images/project_atelier.jpg', label: 'Tampak Depan' },
      { src: 'assets/images/interior_living.jpg', label: 'Interior Suite' },
      { src: 'assets/images/floorplan_modern.jpg', label: 'Denah 3 Lantai' },
      { src: 'assets/images/siteplan_estate.jpg', label: 'Site Plan Cluster' }
    ],
    floorplanImage: 'assets/images/floorplan_modern.jpg',
    siteplanImage: 'assets/images/siteplan_estate.jpg',
    description:
      'Townhouse eksklusif tiga lantai hanya 12 unit dengan fasad batu kapur alami, detail perunggu, dan rooftop terrace pribadi.',
    highlights: [
      'Eksklusif hanya 12 unit untuk privasi dan ketenangan maksimal',
      'Dilengkapi area lift shaft siap pasang dan sky terrace',
      'Dekat MRT Fatmawati & RS Pondok Indah',
      'Skema pembayaran bertahap 24x tanpa bunga'
    ],
    facilities: [
      'Private Gate & Biometric Access',
      'Concierge & Parcel Locker',
      'EV Charging Ready Carport',
      'Landscaped Pocket Garden'
    ],
    brochureCode: 'AUR-CLD-2026'
  },
  {
    id: 'horizon-villa',
    name: 'The Horizon Glass Villa',
    cluster: 'Aurelia Sentul Highlands',
    location: 'Sentul City, Bogor',
    price: 3200000000,
    priceDisplay: 'Rp 3,20 M',
    landArea: 240,
    buildingArea: 210,
    bedrooms: 4,
    bathrooms: 4,
    carport: 2,
    electricity: '4.400 VA',
    certificate: 'SHM & IMB Lengkap',
    status: 'Coming Soon',
    statusSlug: 'coming-soon',
    badgeTone: 'charcoal',
    heroImage: 'assets/images/project_horizon.jpg',
    gallery: [
      { src: 'assets/images/project_horizon.jpg', label: 'Perspektif Senja' },
      { src: 'assets/images/interior_living.jpg', label: 'Open Living' },
      { src: 'assets/images/floorplan_modern.jpg', label: 'Denah Villa' },
      { src: 'assets/images/siteplan_estate.jpg', label: 'Masterplan' }
    ],
    floorplanImage: 'assets/images/floorplan_modern.jpg',
    siteplanImage: 'assets/images/siteplan_estate.jpg',
    description:
      'Villa modern berkontur dengan panorama perbukitan hijau, atap kantilever ikonik, dan udara pegunungan yang sejuk sepanjang hari.',
    highlights: [
      'Pemandangan langsung ke perbukitan hijau Sentul tanpa halangan',
      'Early-bird priority pricing dengan nilai investasi tinggi',
      'Desain open-plan dengan teras kayu luas untuk menjamu tamu',
      '10 menit dari exit Tol Sentul Selatan'
    ],
    facilities: [
      '24/7 Gated Security',
      'Hillside Wellness Park',
      'Jogging & Cycling Trail',
      'Outdoor Amphitheater & Café'
    ],
    brochureCode: 'AUR-SNT-2026'
  }
];

const TESTIMONIALS_DATA = [
  {
    name: 'Arif & Nadya Pratama',
    unit: 'Pemilik Unit — The Serene Pavilion',
    avatar: 'assets/images/avatar_3.jpg',
    rating: 5,
    quote:
      'Dari survei pertama hingga serah terima kunci, tim Aurelia sangat transparan dan detail. Pencahayaan alami di ruang keluarga benar-benar membuat rumah terasa hidup setiap pagi.'
  },
  {
    name: 'Budi Santoso',
    unit: 'Pemilik Unit — Verdant Courtyard',
    avatar: 'assets/images/avatar_1.jpg',
    rating: 5,
    quote:
      'Legalitas SHM langsung jelas sejak awal, proses KPR dibantu penuh oleh tim konsultan hingga akad. Lingkungannya tenang, rapi, dan sangat aman untuk anak-anak.'
  },
  {
    name: 'Clarissa Wijaya',
    unit: 'Investor & Pemilik — L’Atelier Townhouse',
    avatar: 'assets/images/avatar_2.jpg',
    rating: 5,
    quote:
      'Kualitas material dan proporsi arsitekturnya setara proyek butik internasional. Nilai properti di cluster ini terus naik karena lokasi dan manajemen lingkungannya terjaga.'
  }
];

const FAQ_DATA = [
  {
    question: 'Bagaimana proses pembelian rumah?',
    answer:
      'Proses dimulai dari konsultasi kebutuhan dan survei lokasi bersama tim kami, pemilihan unit kavling, pembayaran Booking Fee (NUP/UTJ) untuk mengunci unit, penandatanganan PPJB, lalu pelunasan melalui KPR bank rekanan atau cash bertahap hingga serah terima kunci.'
  },
  {
    question: 'Apakah tersedia KPR?',
    answer:
      'Ya, kami bekerja sama dengan bank nasional terkemuka (BCA, Mandiri, BRI, CIMB Niaga, dan BSI) dengan pilihan suku bunga kompetitif mulai 4,75% fixed 3 tahun serta pendampingan penuh hingga proses akad kredit.'
  },
  {
    question: 'Bagaimana cara booking unit?',
    answer:
      'Anda dapat mengisi formulir konsultasi di halaman ini atau langsung menghubungi tim sales via WhatsApp. Setelah menentukan unit yang tersedia, Anda cukup melakukan reservasi Booking Fee sebesar Rp 25 juta (refundable sesuai syarat & ketentuan) untuk mengunci harga dan unit.'
  },
  {
    question: 'Apakah legalitas rumah lengkap?',
    answer:
      'Seluruh proyek Aurelia Estates memiliki legalitas yang lengkap dan terverifikasi: Sertifikat Hak Milik (SHM) yang telah dipecah per kavling, Persetujuan Bangunan Gedung (PBG/IMB), serta dokumen pendukung yang dapat diperiksa langsung oleh notaris Anda.'
  },
  {
    question: 'Apakah bisa melakukan survei lokasi?',
    answer:
      'Tentu saja. Show unit dan kawasan proyek kami buka setiap hari pukul 09.00 – 17.30 WIB. Anda dapat menjadwalkan private viewing melalui tombol Schedule a Visit agar tim arsitek & sales kami siap menyambut Anda secara eksklusif.'
  }
];

window.AureliaApp.COMPANY_CONFIG = COMPANY_CONFIG;
window.AureliaApp.PROPERTIES_DATA = PROPERTIES_DATA;
window.AureliaApp.TESTIMONIALS_DATA = TESTIMONIALS_DATA;
window.AureliaApp.FAQ_DATA = FAQ_DATA;
})();

/**
 * Aurelia Estates — Animation System
 * Vanta.js ambient hero, Rough Notation, Lottie, IntersectionObserver reveal,
 * staggered animations, count-up counters, and subtle parallax.
 */

{window.AureliaApp = window.AureliaApp || {};

function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Vanta.js Subtle Ambient Fog in Hero
  if (!prefersReducedMotion && window.VANTA && window.VANTA.FOG) {
    try {
      window.VANTA.FOG({
        el: '#hero-vanta',
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        highlightColor: 0xb89b65,
        midtoneColor: 0x344c3d,
        lowlightColor: 0x20211f,
        baseColor: 0x20211f,
        blurFactor: 0.72,
        speed: 0.85,
        zoom: 0.9
      });
    } catch (err) {
      // Fallback gracefully if WebGL is unavailable
    }
  }

  // 2. Subtle Parallax on Hero Image
  const heroImg = document.querySelector('.hero__image');
  if (heroImg && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight * 1.2) {
              heroImg.style.transform = `scale(1.04) translateY(${scrollY * 0.14}px)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 3. Scroll Reveal & Staggered Elements
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion) {
    revealItems.forEach((el) => el.classList.add('revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || '0';
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // 4. Count-Up Animation for Trust & Statistics
  const counterEls = document.querySelectorAll('[data-count-to]');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.countTo);
    const suffix = el.dataset.countSuffix || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString('id-ID') + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('id-ID') + suffix;
      }
    };
    requestAnimationFrame(step);
  };

  if (prefersReducedMotion) {
    counterEls.forEach((el) => {
      el.textContent =
        parseFloat(el.dataset.countTo).toLocaleString('id-ID') + (el.dataset.countSuffix || '');
    });
  } else {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  // 5. Rough Notation Annotations on Key Words
  if (window.RoughNotation) {
    const rnEls = document.querySelectorAll('[data-rn]');
    const rnObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const type = el.dataset.rn || 'underline';
            const color = el.dataset.rnColor || '#B89B65';
            const annotation = window.RoughNotation.annotate(el, {
              type,
              color,
              strokeWidth: 2,
              padding: type === 'circle' ? 6 : 3,
              multiline: true,
              animate: !prefersReducedMotion
            });
            annotation.show();
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    rnEls.forEach((el) => rnObserver.observe(el));
  }
}

function playSuccessLottie(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !window.lottie) return;
  container.innerHTML = '';
  window.lottie.loadAnimation({
    container,
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: 'assets/animations/success-check.json'
  });
}

window.AureliaApp.initAnimations = initAnimations;
window.AureliaApp.playSuccessLottie = playSuccessLottie;

}

/**
 * Aurelia Estates — Interactive KPR Mortgage Calculator
 * Smart Rupiah input formatting + real-time amortization calculation.
 */

{
const formatIDR = (num) => {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
};

const parseDigits = (str) => {
  const digits = String(str).replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
};

let kprPriceEl, kprPriceRangeEl, kprDpPercentEl, kprDpRangeEl, kprRateEl, kprRateRangeEl;
let kprTenor = 15;

function setKprPrice(price) {
  if (!kprPriceEl || !kprPriceRangeEl) return;
  kprPriceEl.value = price.toLocaleString('id-ID');
  kprPriceRangeEl.value = Math.min(Math.max(price, 1000000000), 10000000000);
  calculateKPR();
}

function calculateKPR() {
  const price = parseDigits(kprPriceEl.value);
  const dpPercent = Math.min(Math.max(parseFloat(kprDpPercentEl.value) || 0, 5), 80);
  const annualRate = Math.min(Math.max(parseFloat(kprRateEl.value) || 0, 1), 20);

  const dpAmount = price * (dpPercent / 100);
  const loanAmount = Math.max(price - dpAmount, 0);

  const monthlyRate = annualRate / 100 / 12;
  const months = kprTenor * 12;

  let monthlyInstallment = 0;
  if (loanAmount > 0 && monthlyRate > 0) {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyInstallment = (loanAmount * monthlyRate * factor) / (factor - 1);
  } else if (loanAmount > 0) {
    monthlyInstallment = loanAmount / months;
  }

  document.getElementById('kpr-monthly-output').textContent = formatIDR(monthlyInstallment);
  document.getElementById('kpr-dp-output').textContent = `${formatIDR(dpAmount)} (${dpPercent}%)`;
  document.getElementById('kpr-loan-output').textContent = formatIDR(loanAmount);
  document.getElementById('kpr-tenor-output').textContent = `${kprTenor} Tahun (${months} bulan)`;
}

function initCalculator() {
  kprPriceEl = document.getElementById('kpr-price');
  kprPriceRangeEl = document.getElementById('kpr-price-range');
  kprDpPercentEl = document.getElementById('kpr-dp');
  kprDpRangeEl = document.getElementById('kpr-dp-range');
  kprRateEl = document.getElementById('kpr-rate');
  kprRateRangeEl = document.getElementById('kpr-rate-range');

  if (!kprPriceEl) return;

  // Smart Rupiah formatting on text input
  kprPriceEl.addEventListener('input', (e) => {
    const raw = parseDigits(e.target.value);
    e.target.value = raw ? raw.toLocaleString('id-ID') : '';
    if (raw >= 500000000 && raw <= 10000000000) {
      kprPriceRangeEl.value = raw;
    }
    calculateKPR();
  });

  kprPriceRangeEl.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    kprPriceEl.value = val.toLocaleString('id-ID');
    calculateKPR();
  });

  kprDpPercentEl.addEventListener('input', (e) => {
    kprDpRangeEl.value = e.target.value;
    calculateKPR();
  });

  kprDpRangeEl.addEventListener('input', (e) => {
    kprDpPercentEl.value = e.target.value;
    calculateKPR();
  });

  kprRateEl.addEventListener('input', (e) => {
    kprRateRangeEl.value = e.target.value;
    calculateKPR();
  });

  kprRateRangeEl.addEventListener('input', (e) => {
    kprRateEl.value = e.target.value;
    calculateKPR();
  });

  // Tenor pills
  const tenorPills = document.querySelectorAll('.tenor-pill');
  tenorPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      tenorPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      kprTenor = parseInt(pill.dataset.tenor, 10);
      calculateKPR();
    });
  });

  calculateKPR();
}

window.AureliaApp = window.AureliaApp || {};
window.AureliaApp.initCalculator = initCalculator;
window.AureliaApp.setKprPrice = setKprPrice;
}
/**
 * Aurelia Estates — Lead Generation Form Validation & WhatsApp Integration
 * Real-time inline validation, Indonesian WhatsApp auto-formatting,
 * progressive disclosure, and automated WhatsApp message builder.
 */

(function () {
window.AureliaApp = window.AureliaApp || {};
const { COMPANY_CONFIG, playSuccessLottie } = window.AureliaApp;

function formatIndonesianPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('62')) {
    digits = '0' + digits.slice(2);
  }
  digits = digits.slice(0, 13);

  // Format as 0812-3456-7890
  if (digits.length > 8) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  if (digits.length > 4) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return digits;
}

function setFieldState(group, isValid, message = '') {
  const feedback = group.querySelector('.field-feedback');
  group.classList.remove('is-valid', 'is-invalid');
  if (isValid === true) {
    group.classList.add('is-valid');
    if (feedback) feedback.textContent = message;
  } else if (isValid === false) {
    group.classList.add('is-invalid');
    if (feedback) feedback.textContent = message;
  } else {
    if (feedback) feedback.textContent = '';
  }
}

function validateName(input) {
  const group = input.closest('.form-group');
  const val = input.value.trim();
  if (!val) {
    setFieldState(group, false, 'Nama lengkap wajib diisi.');
    return false;
  }
  if (val.length < 3) {
    setFieldState(group, false, 'Masukkan minimal 3 karakter.');
    return false;
  }
  setFieldState(group, true, '');
  return true;
}

function validateWhatsApp(input) {
  const group = input.closest('.form-group');
  const digits = input.value.replace(/\D/g, '');
  if (!digits) {
    setFieldState(group, false, 'Nomor WhatsApp wajib diisi.');
    return false;
  }
  const normalized = digits.startsWith('62') ? '0' + digits.slice(2) : digits;
  if (!/^08[1-9][0-9]{7,10}$/.test(normalized)) {
    setFieldState(group, false, 'Gunakan nomor WhatsApp Indonesia aktif (contoh: 0812-3456-7890).');
    return false;
  }
  setFieldState(group, true, 'Nomor WhatsApp valid');
  return true;
}

function validateEmail(input) {
  const group = input.closest('.form-group');
  const val = input.value.trim();
  if (!val) {
    setFieldState(group, false, 'Alamat email wajib diisi.');
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
    setFieldState(group, false, 'Format email belum valid (contoh: nama@email.com).');
    return false;
  }
  setFieldState(group, true, '');
  return true;
}

function validateSelect(select, label) {
  const group = select.closest('.form-group');
  if (!select.value) {
    select.dataset.hasValue = 'false';
    setFieldState(group, false, `Pilih ${label} terlebih dahulu.`);
    return false;
  }
  select.dataset.hasValue = 'true';
  setFieldState(group, true, '');
  return true;
}

function selectProjectInForm(projectName) {
  const select = document.getElementById('lead-project');
  if (!select) return;
  for (const opt of select.options) {
    if (opt.value === projectName) {
      select.value = projectName;
      select.dataset.hasValue = 'true';
      validateSelect(select, 'proyek');
      break;
    }
  }
}

function initValidation() {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const nameInput = document.getElementById('lead-name');
  const waInput = document.getElementById('lead-wa');
  const emailInput = document.getElementById('lead-email');
  const projectSelect = document.getElementById('lead-project');
  const budgetSelect = document.getElementById('lead-budget');
  const paymentSelect = document.getElementById('lead-payment');
  const visitInput = document.getElementById('lead-visit');
  const progressiveToggle = document.getElementById('progressive-toggle');
  const progressiveSection = document.getElementById('progressive-section');

  // Initialize floating label state for pre-selected defaults
  [projectSelect, budgetSelect, paymentSelect].forEach((sel) => {
    if (sel && sel.value) sel.dataset.hasValue = 'true';
  });

  // Real-time inline validation
  nameInput.addEventListener('input', () => validateName(nameInput));
  waInput.addEventListener('input', (e) => {
    e.target.value = formatIndonesianPhone(e.target.value);
    validateWhatsApp(waInput);
  });
  emailInput.addEventListener('input', () => validateEmail(emailInput));

  projectSelect.addEventListener('change', () => validateSelect(projectSelect, 'proyek'));
  budgetSelect.addEventListener('change', () => validateSelect(budgetSelect, 'kisaran budget'));
  paymentSelect.addEventListener('change', () => validateSelect(paymentSelect, 'metode pembayaran'));

  // Progressive disclosure for optional visit schedule
  if (progressiveToggle && progressiveSection) {
    progressiveToggle.addEventListener('click', () => {
      const isOpen = progressiveSection.classList.toggle('open');
      progressiveToggle.setAttribute('aria-expanded', String(isOpen));
      progressiveToggle.querySelector('span').textContent = isOpen
        ? 'Sembunyikan jadwal survei'
        : '+ Tambah preferensi jadwal survei lokasi (opsional)';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const validName = validateName(nameInput);
    const validWa = validateWhatsApp(waInput);
    const validEmail = validateEmail(emailInput);
    const validProject = validateSelect(projectSelect, 'proyek');
    const validBudget = validateSelect(budgetSelect, 'kisaran budget');
    const validPayment = validateSelect(paymentSelect, 'metode pembayaran');

    if (!(validName && validWa && validEmail && validProject && validBudget && validPayment)) {
      const firstInvalid = form.querySelector('.is-invalid input, .is-invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Build automated WhatsApp message
    const visitText = visitInput && visitInput.value ? visitInput.value : 'Fleksibel / Konsultasi Online';
    const message = [
      `Halo Tim ${COMPANY_CONFIG.brandName}, saya tertarik dengan hunian Anda.`,
      ``,
      `*Data Calon Pembeli:*`,
      `• Nama: ${nameInput.value.trim()}`,
      `• WhatsApp: ${waInput.value.trim()}`,
      `• Email: ${emailInput.value.trim()}`,
      `• Proyek Diminati: ${projectSelect.value}`,
      `• Kisaran Budget: ${budgetSelect.value}`,
      `• Metode Pembayaran: ${paymentSelect.value}`,
      `• Rencana Kunjungan: ${visitText}`,
      ``,
      `Mohon informasi ketersediaan unit dan brosur lengkapnya. Terima kasih.`
    ].join('\n');

    const waUrl = `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Show Success State + Lottie
    form.style.display = 'none';
    const successBox = document.getElementById('form-success');
    successBox.classList.add('active');
    playSuccessLottie('lottie-success');

    const waDirectBtn = document.getElementById('wa-direct-btn');
    if (waDirectBtn) {
      waDirectBtn.href = waUrl;
    }
  });

  const resetBtn = document.getElementById('form-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('form-success').classList.remove('active');
      form.style.display = 'block';
    });
  }
}

window.AureliaApp.initValidation = initValidation;
window.AureliaApp.selectProjectInForm = selectProjectInForm;
})();

/**
 * Aurelia Estates — Main Application Controller
 * Navbar, mobile drawer, property showcase + filtering, property detail modal,
 * testimonial carousel, FAQ accordion, and toast notifications.
 */

(function () {
const {
  PROPERTIES_DATA,
  TESTIMONIALS_DATA,
  FAQ_DATA,
  COMPANY_CONFIG,
  initAnimations,
  initCalculator,
  setKprPrice,
  initValidation,
  selectProjectInForm,
} = window.AureliaApp;

let currentToastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(currentToastTimer);
  currentToastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* 1. Navbar & Mobile Menu */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggleBtn = document.getElementById('mobile-toggle');
  const closeBtn = document.getElementById('mobile-close');
  const mobileMenu = document.getElementById('mobile-menu');

  const onScroll = () => {
    if (window.scrollY > 48) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggleBtn && mobileMenu && closeBtn) {
    const closeDrawer = () => {
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    };
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
    });
    closeBtn.addEventListener('click', closeDrawer);
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }
}

/* 2. Render & Filter Properties */
function renderProperties(filterSlug = 'all') {
  const grid = document.getElementById('properties-grid');
  if (!grid) return;

  const filtered =
    filterSlug === 'all'
      ? PROPERTIES_DATA
      : PROPERTIES_DATA.filter((p) => p.statusSlug === filterSlug);

  grid.innerHTML = filtered
    .map(
      (prop) => `
      <article class="property-card" data-id="${prop.id}">
        <div class="property-card__media">
          <img
            src="${prop.heroImage}"
            alt="${prop.name} di ${prop.location}"
            class="property-card__img"
          />
          <span class="property-card__status property-card__status--${prop.badgeTone}">
            ${prop.status}
          </span>
        </div>
        <div class="property-card__body">
          <span class="property-card__cluster">${prop.cluster}</span>
          <h3 class="property-card__title">${prop.name}</h3>
          <p class="property-card__location">
            <i data-lucide="map-pin" width="15" height="15"></i>
            ${prop.location}
          </p>
          <div class="property-card__specs">
            <div>
              <span class="spec-cell__label">Luas Tanah</span>
              <span class="spec-cell__val">${prop.landArea} m²</span>
            </div>
            <div>
              <span class="spec-cell__label">Bangunan</span>
              <span class="spec-cell__val">${prop.buildingArea} m²</span>
            </div>
            <div>
              <span class="spec-cell__label">K. Tidur</span>
              <span class="spec-cell__val">${prop.bedrooms} KT</span>
            </div>
            <div>
              <span class="spec-cell__label">K. Mandi</span>
              <span class="spec-cell__val">${prop.bathrooms} KM</span>
            </div>
          </div>
          <div class="property-card__footer">
            <div>
              <span class="property-card__price-label">Harga Mulai</span>
              <strong class="property-card__price">${prop.priceDisplay}</strong>
            </div>
            <button type="button" class="btn btn--dark btn--sm js-open-detail" data-id="${prop.id}">
              Lihat Detail
              <i data-lucide="arrow-up-right" width="16" height="16"></i>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }

  grid.querySelectorAll('.js-open-detail').forEach((btn) => {
    btn.addEventListener('click', () => openPropertyModal(btn.dataset.id));
  });
}

function initFeaturedShowcase() {
  const container = document.getElementById('projects-showcase');
  if (!container || !PROPERTIES_DATA.length) return;

  let activeId = PROPERTIES_DATA[0].id;

  const render = () => {
    const active = PROPERTIES_DATA.find((p) => p.id === activeId) || PROPERTIES_DATA[0];
    container.innerHTML = `
      <div class="showcase-spotlight__tabs" role="tablist" aria-label="Pilih Proyek Unggulan">
        ${PROPERTIES_DATA.map(
          (p) => `
          <button type="button" class="showcase-tab ${p.id === active.id ? 'active' : ''}" data-id="${p.id}" role="tab" aria-selected="${p.id === active.id}">
            <span class="showcase-tab__cluster">${p.cluster}</span>
            <span class="showcase-tab__name">${p.name}</span>
          </button>
        `
        ).join('')}
      </div>
      <div class="showcase-spotlight__body">
        <div class="showcase-spotlight__media">
          <img src="${active.heroImage}" alt="${active.name} — ${active.cluster}" />
          <span class="showcase-spotlight__badge">${active.status} • ${active.certificate}</span>
        </div>
        <div class="showcase-spotlight__content">
          <div>
            <span class="eyebrow">${active.cluster}</span>
            <h3 class="section-title" style="font-size: 2.1rem; margin-bottom: 0.4rem;">${active.name}</h3>
            <p class="property-card__location" style="margin-bottom: 1rem;">
              <i data-lucide="map-pin" width="15" height="15"></i>
              ${active.location}
            </p>
            <p style="font-size: 0.94rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
              ${active.description}
            </p>
            <ul class="detail-list">
              ${active.highlights
                .slice(0, 3)
                .map(
                  (h) =>
                    `<li><i data-lucide="check" width="16" height="16" style="color: var(--accent-green); flex-shrink:0; margin-top:3px;"></i><span>${h}</span></li>`
                )
                .join('')}
            </ul>
          </div>
          <div>
            <div class="showcase-spotlight__meta" style="margin-bottom: 1rem;">
              <span>Mulai dari <strong>${active.priceDisplay}</strong></span>
              <span>LT ${active.landArea} m² / LB ${active.buildingArea} m²</span>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
              <button type="button" class="btn btn--primary" id="showcase-detail-btn" data-id="${active.id}">
                Lihat Detail &amp; Denah
                <i data-lucide="arrow-up-right" width="16" height="16"></i>
              </button>
              <a href="#contact" class="btn btn--outline" id="showcase-visit-btn">
                Jadwalkan Survei
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    container.querySelectorAll('.showcase-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeId = tab.dataset.id;
        render();
      });
    });

    const detailBtn = document.getElementById('showcase-detail-btn');
    if (detailBtn) {
      detailBtn.addEventListener('click', () => openPropertyModal(detailBtn.dataset.id));
    }

    const visitBtn = document.getElementById('showcase-visit-btn');
    if (visitBtn) {
      visitBtn.addEventListener('click', () => {
        selectProjectInForm(`${active.name} (${active.cluster})`);
      });
    }
  };

  render();
}

function initPropertyFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProperties(btn.dataset.filter);
    });
  });

  // Populate lead form project dropdown from PROPERTIES_DATA
  const projectSelect = document.getElementById('lead-project');
  if (projectSelect) {
    PROPERTIES_DATA.forEach((prop) => {
      const opt = document.createElement('option');
      opt.value = `${prop.name} (${prop.cluster})`;
      opt.textContent = `${prop.name} — ${prop.priceDisplay}`;
      projectSelect.appendChild(opt);
    });
  }
}

/* 3. Property Detail Modal */
function openPropertyModal(propertyId) {
  const prop = PROPERTIES_DATA.find((p) => p.id === propertyId);
  const modal = document.getElementById('property-modal');
  const body = document.getElementById('modal-body');
  if (!prop || !modal || !body) return;

  body.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-gallery__main">
          <img id="detail-main-img" src="${prop.gallery[0].src}" alt="${prop.name}" />
        </div>
        <div class="detail-gallery__thumbs">
          ${prop.gallery
            .map(
              (img, idx) => `
            <button type="button" class="detail-thumb ${idx === 0 ? 'active' : ''}" data-src="${img.src}" aria-label="${img.label}">
              <img src="${img.src}" alt="${img.label}" />
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <span class="eyebrow">${prop.cluster} • ${prop.status}</span>
        <h2 class="section-title" style="font-size: 2.25rem; margin-bottom: 0.4rem;">${prop.name}</h2>
        <p class="property-card__location" style="margin-bottom: 1rem;">
          <i data-lucide="map-pin" width="16" height="16"></i> ${prop.location}
        </p>
        <p style="font-family: var(--font-mono); font-size: 1.45rem; font-weight: 600; color: var(--accent-green); margin-bottom: 1rem;">
          Mulai ${prop.priceDisplay}
        </p>
        <p style="font-size: 0.94rem; color: var(--text-secondary); margin-bottom: 1rem;">
          ${prop.description}
        </p>

        <div class="detail-tabs" role="tablist">
          <button type="button" class="detail-tab active" data-tab="specs">Spesifikasi & Keunggulan</button>
          <button type="button" class="detail-tab" data-tab="floorplan">Denah Rumah</button>
          <button type="button" class="detail-tab" data-tab="siteplan">Site Plan</button>
        </div>

        <div id="tab-specs" class="detail-tab-panel">
          <div class="property-card__specs" style="margin-bottom: 1rem;">
            <div><span class="spec-cell__label">LT / LB</span><span class="spec-cell__val">${prop.landArea}/${prop.buildingArea} m²</span></div>
            <div><span class="spec-cell__label">Kamar</span><span class="spec-cell__val">${prop.bedrooms} KT • ${prop.bathrooms} KM</span></div>
            <div><span class="spec-cell__label">Listrik</span><span class="spec-cell__val">${prop.electricity}</span></div>
            <div><span class="spec-cell__label">Legalitas</span><span class="spec-cell__val">${prop.certificate}</span></div>
          </div>
          <ul class="detail-list">
            ${prop.highlights.map((h) => `<li><i data-lucide="check" width="16" height="16" style="color: var(--accent-green); flex-shrink:0; margin-top:3px;"></i><span>${h}</span></li>`).join('')}
          </ul>
          <p style="font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 0.4rem;">Fasilitas Cluster</p>
          <ul class="detail-list">
            ${prop.facilities.map((f) => `<li><i data-lucide="shield-check" width="16" height="16" style="color: var(--accent-gold); flex-shrink:0; margin-top:3px;"></i><span>${f}</span></li>`).join('')}
          </ul>
        </div>

        <div id="tab-floorplan" class="detail-tab-panel" style="display:none;">
          <img src="${prop.floorplanImage}" alt="Denah Rumah ${prop.name}" style="border-radius: var(--radius-md); border: 1px solid var(--border-subtle);" />
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 0.5rem;">Tata ruang fungsional dengan pencahayaan alami & sirkulasi udara silang.</p>
        </div>

        <div id="tab-siteplan" class="detail-tab-panel" style="display:none;">
          <img src="${prop.siteplanImage}" alt="Site Plan ${prop.cluster}" style="border-radius: var(--radius-md); border: 1px solid var(--border-subtle);" />
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 0.5rem;">Masterplan kawasan dengan one-gate system dan taman tematik.</p>
        </div>

        <div class="detail-actions">
          <button type="button" class="btn btn--primary" id="modal-contact-btn">
            Hubungi Sales
          </button>
          <button type="button" class="btn btn--outline" id="modal-kpr-btn">
            Simulasi KPR Unit Ini
          </button>
          <button type="button" class="btn btn--outline" id="modal-brochure-btn">
            <i data-lucide="file-text" width="16" height="16"></i>
            Download Brosur
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (window.lucide) window.lucide.createIcons();

  // Gallery thumbnails
  const mainImg = document.getElementById('detail-main-img');
  body.querySelectorAll('.detail-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      body.querySelectorAll('.detail-thumb').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.src = thumb.dataset.src;
    });
  });

  // Tabs
  body.querySelectorAll('.detail-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      body.querySelectorAll('.detail-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      body.querySelectorAll('.detail-tab-panel').forEach((p) => (p.style.display = 'none'));
      document.getElementById(`tab-${tab.dataset.tab}`).style.display = 'block';
    });
  });

  // Modal CTAs
  document.getElementById('modal-contact-btn').addEventListener('click', () => {
    closePropertyModal();
    selectProjectInForm(`${prop.name} (${prop.cluster})`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('modal-kpr-btn').addEventListener('click', () => {
    closePropertyModal();
    setKprPrice(prop.price);
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
    showToast(`Harga ${prop.name} (${prop.priceDisplay}) diterapkan ke kalkulator KPR.`);
  });

  document.getElementById('modal-brochure-btn').addEventListener('click', () => {
    showToast(`Brosur Digital ${prop.name} (${prop.brochureCode}) siap dikirim ke WhatsApp atau Email Anda.`);
  });
}

function closePropertyModal() {
  const modal = document.getElementById('property-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModal() {
  const modal = document.getElementById('property-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', closePropertyModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePropertyModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closePropertyModal();
    }
  });

  // Hero floating card detail button
  const heroDetailBtn = document.getElementById('hero-detail-btn');
  if (heroDetailBtn) {
    heroDetailBtn.addEventListener('click', () => openPropertyModal('serene-pavilion'));
  }
}

/* 4. Testimonial Carousel */
function initTestimonials() {
  const track = document.getElementById('testimonial-track');
  const dotsWrap = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  if (!track || !dotsWrap) return;

  let currentIndex = 0;

  track.innerHTML = TESTIMONIALS_DATA.map(
    (t, idx) => `
    <div class="testimonial-slide ${idx === 0 ? 'active' : ''}">
      <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar" />
      <div>
        <div class="testimonial-stars" aria-label="Rating ${t.rating} dari 5">
          ${Array(t.rating).fill('<i data-lucide="star" width="16" height="16" fill="currentColor"></i>').join('')}
        </div>
        <blockquote class="testimonial-quote">“${t.quote}”</blockquote>
        <div class="testimonial-author">
          <strong>${t.name}</strong>
          <span>${t.unit}</span>
        </div>
      </div>
    </div>
  `
  ).join('');

  dotsWrap.innerHTML = TESTIMONIALS_DATA.map(
    (_, idx) =>
      `<button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Testimonial ${idx + 1}"></button>`
  ).join('');

  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = dotsWrap.querySelectorAll('.carousel-dot');

  const goTo = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  };

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  dots.forEach((d) => d.addEventListener('click', () => goTo(parseInt(d.dataset.index, 10))));

  if (window.lucide) window.lucide.createIcons();
}

/* 5. FAQ Accordion */
function initFAQ() {
  const list = document.getElementById('faq-list');
  if (!list) return;

  list.innerHTML = FAQ_DATA.map(
    (item, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
        <span>${item.question}</span>
        <i data-lucide="plus" width="18" height="18"></i>
      </button>
      <div class="faq-panel" style="${idx === 0 ? 'max-height: 260px;' : ''}">
        <div class="faq-panel__inner">${item.answer}</div>
      </div>
    </div>
  `
  ).join('');

  list.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const isOpen = item.classList.contains('open');

      list.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

/* Bootstrap */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFeaturedShowcase();
  initPropertyFilters();
  renderProperties('all');
  initModal();
  initCalculator();
  initTestimonials();
  initFAQ();
  initValidation();
  initAnimations();

  // Populate dynamic footer WhatsApp link
  const footerWa = document.getElementById('footer-wa-link');
  if (footerWa) {
    footerWa.href = `https://wa.me/${COMPANY_CONFIG.whatsappNumber}`;
    footerWa.textContent = COMPANY_CONFIG.displayPhone;
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
})();