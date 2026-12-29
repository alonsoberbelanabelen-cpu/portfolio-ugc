document.addEventListener("DOMContentLoaded", () => {
  // Automatic 3-month seasonal palette rotation
  const applySeasonalPalette = () => {
    const month = new Date().getMonth(); // 0=Jan ... 11=Dec
    const palettes = {
      // Dic-Feb: Nude Rosado / Blush (femenina y luminosa)
      winter: {
        "--bg": "#f7ece9",
        "--bg-alt": "#edd9d3",
        "--surface": "#fffbfa",
        "--ink": "#2d1b20",
        "--ink-muted": "#6f535a",
        "--accent": "#a94d60",
        "--accent-dark": "#873748",
        "--accent-soft": "#f4dbe0",
        "--border": "rgba(45, 27, 32, 0.13)"
      },
      // Mar-May: Arena & Verde Salvia (fresca y natural)
      spring: {
        "--bg": "#f4f1ea",
        "--bg-alt": "#e6e3d5",
        "--surface": "#fdfcf9",
        "--ink": "#242923",
        "--ink-muted": "#586156",
        "--accent": "#5e7a5a",
        "--accent-dark": "#455c42",
        "--accent-soft": "#dfe9dc",
        "--border": "rgba(36, 41, 35, 0.13)"
      },
      // Jun-Ago: Nude Melocotón & Terracota Solar (cálida de verano)
      summer: {
        "--bg": "#f8efe6",
        "--bg-alt": "#eedbc9",
        "--surface": "#fffcf8",
        "--ink": "#2b1d15",
        "--ink-muted": "#6d5345",
        "--accent": "#b8623d",
        "--accent-dark": "#934929",
        "--accent-soft": "#f5dfd3",
        "--border": "rgba(43, 29, 21, 0.13)"
      },
      // Sep-Nov: Mocca & Nude Tostado (sofisticada de otoño)
      autumn: {
        "--bg": "#f3e9e1",
        "--bg-alt": "#e5d3c5",
        "--surface": "#fcf8f5",
        "--ink": "#261a16",
        "--ink-muted": "#655048",
        "--accent": "#8c5243",
        "--accent-dark": "#6d3d31",
        "--accent-soft": "#ecd8d1",
        "--border": "rgba(38, 26, 22, 0.14)"
      }
    };

    let season = "winter";
    if (month >= 2 && month <= 4) season = "spring";
    else if (month >= 5 && month <= 7) season = "summer";
    else if (month >= 8 && month <= 10) season = "autumn";

    const root = document.documentElement;
    Object.entries(palettes[season]).forEach(([prop, val]) => {
      root.style.setProperty(prop, val);
    });
  };

  applySeasonalPalette();

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero video sound toggle
  const heroVideo = document.getElementById("hero-video");
  const heroSoundBtn = document.getElementById("hero-sound-btn");
  if (heroVideo && heroSoundBtn) {
    heroSoundBtn.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      heroSoundBtn.textContent = heroVideo.muted ? "Activar sonido" : "Silenciar";
    });
  }

  // Sample category filter (#muestras-ugc)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const sampleCards = document.querySelectorAll(".sample-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      sampleCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const show = filter === "all" || categories.includes(filter);
        card.hidden = !show;
      });
    });
  });

  // Sector tabs (#gestion-mensual)
  const sectorTabs = document.querySelectorAll(".sector-tab");
  const sectorPanels = document.querySelectorAll(".sector-panel");
  sectorTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.sector;
      sectorTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      sectorPanels.forEach((panel) => {
        const isMatch = target === "all" || panel.id === `sector-${target}`;
        panel.hidden = !isMatch;
        panel.classList.toggle("is-active", isMatch);
      });
    });
  });

  // Lightbox modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
  };

  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightbox) return;
      lightboxImg.src = trigger.dataset.src || "";
      lightboxImg.alt = trigger.dataset.title || "";
      lightboxTitle.textContent = trigger.dataset.title || "";
      lightboxDesc.textContent = trigger.dataset.desc || "";
      lightbox.hidden = false;
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "anabelenalonso.b@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "¡Email copiado!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copiar email";
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Contact form fallback when hosted outside Netlify (e.g. GitHub Pages)
  const contactForm = document.querySelector(".contact-form");
  if (contactForm && !window.location.hostname.endsWith("netlify.app")) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("cf-nombre")?.value.trim() || "";
      const email = document.getElementById("cf-email")?.value.trim() || "";
      const servicio = document.getElementById("cf-servicio")?.value || "";
      const mensaje = document.getElementById("cf-mensaje")?.value.trim() || "";
      const subject = encodeURIComponent(`Consulta UGC (${servicio}) — ${nombre}`);
      const body = encodeURIComponent(
        `Nombre / Marca: ${nombre}\nEmail: ${email}\nPack o servicio: ${servicio}\n\nMensaje:\n${mensaje}`
      );
      window.location.href = `mailto:anabelenalonso.b@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
