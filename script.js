document.addEventListener("DOMContentLoaded", () => {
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
