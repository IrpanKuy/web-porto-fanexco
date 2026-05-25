// Section Loader
async function loadSections() {
  const sections = [
    { id: "navbar-placeholder", url: "section/navbar.html" },
    { id: "hero-placeholder", url: "section/heroSection.html" },
    { id: "services-placeholder", url: "section/services.html" },
    { id: "whychooseus-placeholder", url: "section/whyChooseUs.html" },
    { id: "about-placeholder", url: "section/bisnisButuhWebsite.html" },
    { id: "pricing-placeholder", url: "section/pricing.html" },
    { id: "portfolio-placeholder", url: "section/portofolio.html" },
    { id: "footer-placeholder", url: "section/ctaFooter.html" },
  ];

  for (const section of sections) {
    try {
      const response = await fetch(section.url);
      if (response.ok) {
        const html = await response.text();
        document.getElementById(section.id).innerHTML = html;
      }
    } catch (error) {
      console.error(`Error loading section ${section.url}:`, error);
    }
  }

  // After all sections are loaded, initialize everything
  initComponents();
}

function initComponents() {
  // Elements
  const navbar = document.getElementById("navbar");
  const mobileMenuBtn = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

  // Mobile Menu Toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const icon = mobileMenuBtn.querySelector("i");
      if (mobileMenu.classList.contains("hidden")) {
        icon.setAttribute("data-lucide", "menu");
      } else {
        icon.setAttribute("data-lucide", "x");
      }
      lucide.createIcons();
    });
  }

  // Close mobile menu when clicking links
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.setAttribute("data-lucide", "menu");
      }
      lucide.createIcons();
    });
  });

  // Navbar scroll effects
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        navbar.classList.add("shadow-md", "bg-white/98");
        navbar.classList.remove("bg-white/95");
      } else {
        navbar.classList.remove("shadow-md", "bg-white/98");
        navbar.classList.add("bg-white/95");
      }
    });
  }

  renderWhyChooseUs();
  renderPortfolio();
  renderPricing();
  initLucide();
  initSwiper();
}

// Data Arrays
const whyChooseUsData = [
  {
    icon: "layout",
    title: "Desain Modern UI/UX",
    desc: "Antarmuka yang estetik, bersih, dan memanjakan mata yang dirancang khusus untuk kenyamanan pengguna.",
  },
  {
    icon: "smartphone",
    title: "Responsif di Semua Perangkat",
    desc: "Website tampil sempurna baik saat dibuka melalui Smartphone, Tablet, maupun Desktop.",
  },
  {
    icon: "zap",
    title: "Performa Super Cepat",
    desc: "Kode yang dioptimasi dan server handal memastikan website memuat halaman dalam hitungan detik.",
  },
  {
    icon: "search",
    title: "SEO Friendly",
    desc: "Struktur website dibuat sesuai standar Google untuk memudahkan Anda memenangkan halaman pertama pencarian.",
  },
  {
    icon: "shield",
    title: "Keamanan Terjamin",
    desc: "Integrasi SSL (HTTPS) dan proteksi firewall untuk menjaga data penting Anda dan pengguna dari peretasan.",
  },
  {
    icon: "headset",
    title: "Dukungan Berkelanjutan",
    desc: "Kami tidak meninggalkan Anda setelah rilis. Nikmati maintenance dan garansi error gratis setelah proyek selesai.",
  },
];

const portfolioData = [
  {
    image: "/photo-web/JogjaTrip.webp",
    title: "Jogja Trip",
    link: "https://jogja-trip.netlify.app/",
  },
  {
    image: "/photo-web/Rental Mobil Malang.webp",
    title: "Rental Mobil Malang",
    link: "https://rental-mobil-malang.netlify.app/",
  },
  {
    image: "/photo-web/SMK Negeri 1 Nusantara.webp",
    title: "SMK Negeri 1 Nusantara",
    link: "https://smkn-1-nusantara.netlify.app/",
  },
  {
    image: "/photo-web/Bimbel Cerdas Indonesia.webp",
    title: "Bimbel Cerdas Indonesia",
    link: "https://bimbel-cerdas-indonesia.netlify.app/",
  },
];

// Rendering Functions
function renderWhyChooseUs() {
  const container = document.getElementById("whychooseus-container");
  if (!container) return;

  container.innerHTML = whyChooseUsData
    .map(
      (item) => `
    <div class="swiper-slide h-auto">
      <div class="bg-white p-8 rounded-3xl border border-gray-100 transition-colors duration-300 hover:border-primary/50 h-full flex flex-col group">
        <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-primary mb-6 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          <i data-lucide="${item.icon}" class="w-7 h-7"></i>
        </div>
        <h4 class="text-xl font-bold text-gray-900 mb-3">${item.title}</h4>
        <p class="text-gray-600 flex-grow">${item.desc}</p>
      </div>
    </div>
  `,
    )
    .join("");
}

function renderPortfolio() {
  const container = document.getElementById("portfolio-container");
  if (!container) return;

  container.innerHTML = portfolioData
    .map(
      (item) => `
    <div class="swiper-slide h-auto">
      <div class="bg-white rounded-[12px] overflow-hidden border border-gray-100 hover:border-primary/50 transition-all duration-300 group h-full flex flex-col">
        <div class="overflow-hidden aspect-video">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" />
        </div>
        <div class="p-6 flex-grow flex flex-col text-center">
          <h4 class="text-xl font-bold text-gray-900 mb-4">${item.title}</h4>
          <div class="mt-auto">
            <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors">
              Kunjungi Website
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

// Initialize Lucide Icons
function initLucide() {
  lucide.createIcons();
}

// Initialize Swiper
function initSwiper() {
  // Why Choose Us Swiper
  new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 30 },
    },
  });

  // Portfolio Swiper
  new Swiper(".portfolioSwiper", {
    slidesPerView: 1.2,
    spaceBetween: 20,
    loop: true,
    speed: 600,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".portfolio-next",
      prevEl: ".portfolio-prev",
    },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 30 },
    },
  });
}

// Run loader on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  loadSections();
});
