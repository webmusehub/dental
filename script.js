/**
 * Demo Dental Clinic — Interactive & Animation Controller
 * Designed & Developed by WebMuseHub
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchOrSmallDevice = window.matchMedia("(max-width: 768px)").matches || ("ontouchstart" in window);

  function hydrateFromConfig() {
    if (typeof CLINIC_CONFIG === "undefined") return;
    const cfg = CLINIC_CONFIG;

    const root = document.documentElement.style;
    if (cfg.colors) {
      if (cfg.colors.primary) root.setProperty("--color-primary", cfg.colors.primary);
      if (cfg.colors.secondary) root.setProperty("--color-secondary", cfg.colors.secondary);
      if (cfg.colors.accentSoft) root.setProperty("--color-accent-soft", cfg.colors.accentSoft);
      if (cfg.colors.surface) root.setProperty("--color-surface", cfg.colors.surface);
      if (cfg.colors.surfaceAlt) root.setProperty("--color-surface-alt", cfg.colors.surfaceAlt);
    }

    const metaRobots = document.getElementById("meta-robots");
    const demoBanner = document.getElementById("demoBanner");
    if (metaRobots) {
      metaRobots.setAttribute("content", cfg.demoMode ? "noindex, nofollow" : "index, follow");
    }
    if (!cfg.demoMode) {
      if (demoBanner) demoBanner.style.display = "none";
      document.querySelectorAll("[data-demo-only]").forEach((el) => {
        el.style.display = "none";
      });
    }

    if (cfg.seo) {
      document.title = cfg.seo.title;
      const descEl = document.getElementById("meta-description");
      const ogTitle = document.getElementById("og-title");
      const ogDesc = document.getElementById("og-description");
      if (descEl) descEl.setAttribute("content", cfg.seo.description);
      if (ogTitle) ogTitle.setAttribute("content", cfg.seo.title);
      if (ogDesc) ogDesc.setAttribute("content", cfg.seo.description);
    }

    const resolveKey = (obj, path) => path.split(".").reduce((acc, part) => acc && acc[part], obj);

    document.querySelectorAll("[data-config]").forEach((el) => {
      const val = resolveKey(cfg, el.getAttribute("data-config"));
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const val = resolveKey(cfg.contact, el.getAttribute("data-config-href"));
      if (val) el.setAttribute("href", val);
    });

    document.querySelectorAll("[data-config-src]").forEach((el) => {
      const val = resolveKey(cfg, el.getAttribute("data-config-src"));
      if (val) el.setAttribute("src", val);
    });

    const emailLinks = [document.getElementById("clinicEmailLink"), document.getElementById("footerEmailLink")];
    emailLinks.forEach((link) => {
      if (link && cfg.contact?.email) {
        link.href = `mailto:${cfg.contact.email}`;
        link.textContent = cfg.contact.email;
      }
    });

    const directionsBtn = document.getElementById("directionsBtn");
    if (directionsBtn && cfg.contact?.googleMapsDirectionsUrl) {
      directionsBtn.href = cfg.contact.googleMapsDirectionsUrl;
    }

    const mapIframe = document.getElementById("googleMapIframe");
    if (mapIframe && cfg.contact?.googleMapsEmbedUrl) {
      mapIframe.src = cfg.contact.googleMapsEmbedUrl;
    }

    // The prefilled message follows the language selected on the site
    const updateWhatsappLinks = () => {
      const text = I18N.t("Hello {clinic}, I would like to inquire about a dental appointment.", {
        clinic: cfg.clinicName
      });
      ["floatingWhatsappBtn", "contactWhatsappBtn"].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.href = `https://wa.me/${cfg.contact?.whatsappNumber}?text=${encodeURIComponent(text)}`;
      });
    };
    updateWhatsappLinks();
    document.addEventListener("languagechange", updateWhatsappLinks);

    const ratesList = document.getElementById("ratesList");
    if (ratesList && Array.isArray(cfg.treatmentRates)) {
      ratesList.innerHTML = cfg.treatmentRates
        .map((rate) => `<div class="rate-row"><dt>${rate.name}</dt><dd>${rate.price}</dd></div>`)
        .join("");
    }

    const igLink = document.getElementById("footerInstagram");
    const fbLink = document.getElementById("footerFacebook");
    if (igLink && cfg.social?.instagram) igLink.href = cfg.social.instagram;
    if (fbLink && cfg.social?.facebook) fbLink.href = cfg.social.facebook;

    const galleryGrid = document.getElementById("masonryGallery");
    if (galleryGrid && Array.isArray(cfg.images?.gallery)) {
      galleryGrid.innerHTML = cfg.images.gallery
        .map(
          (item, idx) => `
          <figure class="gallery-item reveal-up" tabindex="0" data-gallery-index="${idx}">
            <img src="${item.src}" alt="${item.caption}" loading="lazy" />
            ${cfg.demoMode ? '<span class="sample-tag">Sample photo</span>' : ""}
            <figcaption class="gallery-overlay">
              <span class="gallery-cat">${item.category}</span>
              <span class="gallery-cap">${item.caption}</span>
            </figcaption>
          </figure>
        `
        )
        .join("");
    }

    const schemaEl = document.getElementById("clinic-schema");
    if (schemaEl) {
      const schemaData = {
        "@context": "https://schema.org",
        "@type": "Dentist",
        name: cfg.clinicName,
        description: cfg.seo?.description || "",
        address: {
          "@type": "PostalAddress",
          streetAddress: cfg.contact?.address || "",
          addressLocality: "Hubballi",
          addressRegion: "Karnataka",
          addressCountry: "IN"
        }
      };
      if (!cfg.demoMode && cfg.contact?.phoneDisplay) {
        schemaData.telephone = cfg.contact.phoneDisplay;
      }
      schemaEl.textContent = JSON.stringify(schemaData);
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  hydrateFromConfig();
  I18N.init();

  // Live Open/Closed status, always calculated in India time (UTC+5:30, no daylight saving)
  function getOpenStatus(now = new Date()) {
    const { openDays, sessions } = CLINIC_CONFIG.openingHours;
    const ist = new Date(now.getTime() + 330 * 60000);
    const day = ist.getUTCDay();
    const minutes = ist.getUTCHours() * 60 + ist.getUTCMinutes();
    const toMinutes = (t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };
    const say = (text, time) => I18N.t(text, time ? { time: I18N.formatTime(time) } : {});

    if (!openDays.includes(day)) return say("Closed • Sunday by appointment");

    const current = sessions.find((s) => minutes >= toMinutes(s.open) && minutes < toMinutes(s.close));
    if (current) return say("Open Now • Until {time}", current.close);

    const next = sessions.find((s) => minutes < toMinutes(s.open));
    if (next) return say("Closed • Opens {time}", next.open);

    const opensTomorrow = openDays.includes((day + 1) % 7);
    return say(opensTomorrow ? "Closed • Opens tomorrow {time}" : "Closed • Opens Monday {time}", sessions[0].open);
  }

  const openStatusEl = document.getElementById("openStatus");
  if (openStatusEl && typeof CLINIC_CONFIG !== "undefined") {
    const refreshOpenStatus = () => {
      const status = getOpenStatus();
      if (openStatusEl.textContent !== status) openStatusEl.textContent = status;
    };
    refreshOpenStatus();
    setInterval(refreshOpenStatus, 15000);
    document.addEventListener("languagechange", refreshOpenStatus);
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add("is-hidden");
      initHeroEntrance();
    }, 350);
  });

  setTimeout(() => {
    if (preloader && !preloader.classList.contains("is-hidden")) {
      preloader.classList.add("is-hidden");
      initHeroEntrance();
    }
  }, 2200);

  // Use native browser scrolling for zero-lag performance
  const lenis = null;

  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  let docHeight = document.documentElement.scrollHeight - window.innerHeight;
  let scrollTicking = false;

  window.addEventListener(
    "resize",
    () => {
      docHeight = document.documentElement.scrollHeight - window.innerHeight;
    },
    { passive: true }
  );

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollY > 24);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("is-visible", scrollY > 520);
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenuBtn || !mobileNavDrawer) return;
    const isOpen = forceClose ? false : mobileMenuBtn.getAttribute("aria-expanded") !== "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileNavDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileNavDrawer.classList.toggle("is-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  }

  document.querySelectorAll(".mobile-nav-link, .mobile-drawer-cta").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  let heroAnimated = false;
  function initHeroEntrance() {
    if (heroAnimated || typeof gsap === "undefined" || prefersReducedMotion) return;
    heroAnimated = true;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".reveal-hero", {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1
    })
      .from(
        ".hero-image-frame",
        {
          clipPath: "inset(8% 8% 8% 8% round 32px)",
          scale: 0.97,
          duration: 1
        },
        "-=0.7"
      )
      .from(
        ".floating-card",
        {
          y: 24,
          opacity: 0,
          duration: 0.7
        },
        "-=0.45"
      );
  }

  // Lightweight, zero-lag staggered scroll reveal using IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal-up, .clip-reveal:not(.hero-image-frame)");
  const timelineProgress = document.getElementById("timelineProgress");
  const timelineContainer = document.getElementById("timelineContainer");

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        let visibleIndex = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Math.min(visibleIndex * 70, 280);
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
            visibleIndex++;
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => {
      el.classList.add("reveal-pending");
      revealObserver.observe(el);
    });

    if (timelineProgress && timelineContainer) {
      const timelineObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              timelineProgress.classList.add("is-filled");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      timelineObserver.observe(timelineContainer);
    }
  } else if (timelineProgress) {
    timelineProgress.classList.add("is-filled");
  }

  const heroSection = document.getElementById("home");
  const heroSpotlight = document.getElementById("heroSpotlight");
  if (heroSection && heroSpotlight && !isTouchOrSmallDevice) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      heroSpotlight.style.left = `${e.clientX - rect.left}px`;
      heroSpotlight.style.top = `${e.clientY - rect.top}px`;
    });
  }

  if (!isTouchOrSmallDevice && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  document.querySelectorAll(".ripple-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const circle = document.createElement("span");
      const diameter = Math.max(this.clientWidth, this.clientHeight);
      const rect = this.getBoundingClientRect();
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
      circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
      circle.classList.add("ripple-circle");
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  const TREATMENT_DETAILS = {
    general: {
      category: "Preventive & Diagnostic Care",
      title: "General Dentistry",
      desc: "Routine oral health evaluations, digital X-rays, and conservative tooth-colored restorations to prevent minor issues from progressing.",
      points: [
        "Comprehensive tooth and gum health screening",
        "Low-radiation digital intraoral imaging",
        "BPA-free composite tooth-colored fillings",
        "Personalized daily oral hygiene guidance"
      ],
      approach: "Focused on early detection and minimally invasive preservation of your natural teeth."
    },
    rootCanal: {
      category: "Endodontic Care",
      title: "Root Canal Treatment",
      desc: "Modern endodontic therapy designed to eliminate deep tooth infection, relieve pain, and preserve your natural tooth structure.",
      points: [
        "Local anesthesia for comfortable treatment",
        "Precision rotary instruments and electronic apex locators",
        "Thorough canal disinfection and biocompatible sealing",
        "Custom protective crown recommendations when indicated"
      ],
      approach: "Performed under strict isolation protocols with step-by-step patient comfort checks."
    },
    implants: {
      category: "Restorative Tooth Replacement",
      title: "Dental Implants",
      desc: "Fixed, natural-feeling replacements for missing teeth that integrate with the jawbone to restore confident chewing and facial support.",
      points: [
        "Detailed clinical and radiographic bone evaluation",
        "Biocompatible titanium implant fixtures",
        "Custom shade-matched ceramic crowns",
        "Long-term maintenance and hygiene follow-up"
      ],
      approach: "Planned carefully around bone health, bite alignment, and surrounding tooth anatomy."
    },
    whitening: {
      category: "Aesthetic Brightening",
      title: "Teeth Whitening",
      desc: "Clinically supervised enamel brightening to safely reduce discoloration caused by tea, coffee, spices, or natural aging.",
      points: [
        "Pre-treatment enamel and gum sensitivity check",
        "Controlled clinical whitening gel application",
        "Gum barrier protection throughout the session",
        "Post-care shade maintenance instructions"
      ],
      approach: "Designed to achieve natural brightness without harsh enamel abrasion."
    },
    orthodontics: {
      category: "Alignment & Bite Correction",
      title: "Orthodontics & Braces",
      desc: "Structured tooth alignment solutions including discreet clear aligners, ceramic braces, and conventional metal brackets.",
      points: [
        "Digital bite and alignment assessment",
        "Options for clear aligners or tooth-colored ceramic brackets",
        "Periodic progress adjustments and comfort monitoring",
        "Custom retainers to maintain final alignment"
      ],
      approach: "Balanced for both aesthetic smile harmony and healthy long-term bite function."
    },
    cosmetic: {
      category: "Smile Aesthetics",
      title: "Cosmetic Dentistry",
      desc: "Tailored aesthetic refinements such as porcelain veneers, composite edge bonding, and gap closures crafted to look naturally yours.",
      points: [
        "Digital smile proportion consultation",
        "Conservative enamel preparation",
        "Natural translucency and shade matching",
        "Repair of chipped, worn, or uneven teeth"
      ],
      approach: "Subtle, proportionate enhancements that respect natural tooth anatomy."
    },
    pediatric: {
      category: "Children's Dental Care",
      title: "Pediatric Dentistry",
      desc: "Gentle, friendly dental visits designed to help children feel safe while protecting growing primary and permanent teeth.",
      points: [
        "Calm, fear-free introduction to dental care",
        "Protective fluoride varnish applications",
        "Pit-and-fissure sealants for cavity prevention",
        "Growth and eruption monitoring"
      ],
      approach: "Patient, encouraging communication tailored for young visitors and parents."
    },
    cleaning: {
      category: "Periodontal & Gum Wellness",
      title: "Dental Cleaning & Scaling",
      desc: "Gentle ultrasonic removal of hardened tartar, bacterial plaque, and surface stains to keep gums healthy and breath fresh.",
      points: [
        "Ultrasonic scaling with fine water irrigation",
        "Smooth enamel polishing to discourage plaque buildup",
        "Gum pocket health screening",
        "Tailored brushing and interdental cleaning tips"
      ],
      approach: "Recommended every six months to prevent gingivitis and periodontal concerns."
    }
  };

  const treatmentModal = document.getElementById("treatmentModal");
  const closeTreatmentModal = document.getElementById("closeTreatmentModal");
  const modalBookBtn = document.getElementById("modalBookBtn");
  const treatmentSelect = document.getElementById("treatmentSelect");

  function openTreatmentModal(key) {
    const data = TREATMENT_DETAILS[key];
    if (!data || !treatmentModal) return;

    document.getElementById("modalTreatmentCategory").textContent = data.category;
    document.getElementById("modalTreatmentTitle").textContent = data.title;
    document.getElementById("modalTreatmentDesc").textContent = data.desc;
    document.getElementById("modalTreatmentApproach").textContent = data.approach;

    const listEl = document.getElementById("modalTreatmentPoints");
    listEl.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join("");

    modalBookBtn.onclick = () => {
      closeModal(treatmentModal);
      if (treatmentSelect) {
        for (const opt of treatmentSelect.options) {
          if (opt.value.toLowerCase().includes(data.title.toLowerCase())) {
            treatmentSelect.value = opt.value;
            break;
          }
        }
      }
    };

    treatmentModal.classList.add("is-open");
    treatmentModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".treatment-modal-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openTreatmentModal(btn.getAttribute("data-treatment")));
  });

  if (closeTreatmentModal) {
    closeTreatmentModal.addEventListener("click", () => closeModal(treatmentModal));
  }

  const privacyModal = document.getElementById("privacyModal");
  const privacyPolicyBtn = document.getElementById("privacyPolicyBtn");
  const closePrivacyModal = document.getElementById("closePrivacyModal");

  if (privacyPolicyBtn && privacyModal) {
    privacyPolicyBtn.addEventListener("click", () => {
      privacyModal.classList.add("is-open");
      privacyModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  }
  if (closePrivacyModal) {
    closePrivacyModal.addEventListener("click", () => closeModal(privacyModal));
  }

  const comparisonSlider = document.getElementById("comparisonSlider");
  const compBeforeOverlay = document.getElementById("compBeforeOverlay");
  const compHandle = document.getElementById("compHandle");

  if (comparisonSlider && compBeforeOverlay && compHandle) {
    let isDragging = false;
    let currentPercent = 50;

    function updateSlider(percent) {
      currentPercent = Math.max(4, Math.min(96, percent));
      compBeforeOverlay.style.clipPath = `inset(0 ${100 - currentPercent}% 0 0)`;
      compHandle.style.left = `${currentPercent}%`;
      compHandle.setAttribute("aria-valuenow", Math.round(currentPercent));
    }

    function handlePointerMove(clientX) {
      const rect = comparisonSlider.getBoundingClientRect();
      const percent = ((clientX - rect.left) / rect.width) * 100;
      updateSlider(percent);
    }

    comparisonSlider.addEventListener("pointerdown", (e) => {
      isDragging = true;
      comparisonSlider.setPointerCapture(e.pointerId);
      handlePointerMove(e.clientX);
    });

    comparisonSlider.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      handlePointerMove(e.clientX);
    });

    comparisonSlider.addEventListener("pointerup", () => {
      isDragging = false;
    });

    compHandle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") updateSlider(currentPercent - 5);
      if (e.key === "ArrowRight") updateSlider(currentPercent + 5);
    });
  }

  const galleryLightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightbox");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const galleryItems = CLINIC_CONFIG?.images?.gallery || [];
  let activeGalleryIndex = 0;

  function showLightboxImage(index) {
    if (!galleryItems.length) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = I18N.t(item.caption);
    const samplePrefix = CLINIC_CONFIG.demoMode ? `${I18N.t("Sample photo")} • ` : "";
    lightboxCaption.textContent = `${samplePrefix}${I18N.t(item.category)} — ${I18N.t(item.caption)}`;
  }

  function openLightbox(index) {
    if (!galleryLightbox) return;
    showLightboxImage(index);
    galleryLightbox.classList.add("is-open");
    galleryLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll(".gallery-item").forEach((el) => {
    const idx = parseInt(el.getAttribute("data-gallery-index"), 10) || 0;
    el.addEventListener("click", () => openLightbox(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", () => closeModal(galleryLightbox));
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightboxImage(activeGalleryIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showLightboxImage(activeGalleryIndex + 1));

  [treatmentModal, privacyModal, galleryLightbox].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(treatmentModal);
      closeModal(privacyModal);
      closeModal(galleryLightbox);
      toggleMobileMenu(true);
    }
    if (galleryLightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") showLightboxImage(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") showLightboxImage(activeGalleryIndex + 1);
    }
  });

  const testimonialTrack = document.getElementById("testimonialTrack");
  const prevTestimonial = document.getElementById("prevTestimonial");
  const nextTestimonial = document.getElementById("nextTestimonial");
  let slideIndex = 0;

  function updateCarousel() {
    if (!testimonialTrack) return;
    const cards = testimonialTrack.children;
    if (!cards.length) return;
    const cardWidth = cards[0].getBoundingClientRect().width + 24;
    const visibleCount = window.innerWidth >= 1100 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const maxIndex = Math.max(0, cards.length - visibleCount);
    slideIndex = Math.max(0, Math.min(slideIndex, maxIndex));
    testimonialTrack.style.transform = `translateX(-${slideIndex * cardWidth}px)`;
  }

  if (prevTestimonial && nextTestimonial) {
    prevTestimonial.addEventListener("click", () => {
      slideIndex--;
      updateCarousel();
    });
    nextTestimonial.addEventListener("click", () => {
      slideIndex++;
      updateCarousel();
    });
    window.addEventListener("resize", updateCarousel);
  }

  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".accordion-item").forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  const appointmentForm = document.getElementById("appointmentForm");
  const preferredDateInput = document.getElementById("preferredDate");

  if (preferredDateInput) {
    const today = new Date().toISOString().split("T")[0];
    preferredDateInput.setAttribute("min", today);
  }

  let lastBooking = null;

  // Builds the booking message in the language selected on the site
  function buildBookingUrl({ name, phone, treatment, date, time }) {
    const { t, formatDate } = I18N;
    const clinicName = CLINIC_CONFIG?.clinicName || "Demo Dental Clinic";
    const waNumber = CLINIC_CONFIG?.contact?.whatsappNumber || "917892489273";
    const message = [
      t("Hello {clinic},", { clinic: clinicName }),
      t("I would like to request a dental appointment:"),
      "",
      `• *${t("Patient Name")}:* ${name}`,
      `• *${t("Phone")}:* ${phone}`,
      `• *${t("Treatment")}:* ${t(treatment)}`,
      `• *${t("Preferred Date")}:* ${formatDate(date)}`,
      `• *${t("Preferred Time")}:* ${t(time)}`,
      "",
      t("Please let me know slot availability. Thank you!")
    ].join("\n");
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  }

  // Keep "Open WhatsApp Again" in step if the language changes after booking
  document.addEventListener("languagechange", () => {
    const manualLink = document.getElementById("manualWhatsappLink");
    if (lastBooking && manualLink) manualLink.href = buildBookingUrl(lastBooking);
  });

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("patientName").value.trim();
      const phone = document.getElementById("patientPhone").value.trim();
      const treatment = document.getElementById("treatmentSelect").value;
      const date = document.getElementById("preferredDate").value;
      const time = document.getElementById("preferredTime").value;

      ["errorName", "errorPhone", "errorTreatment", "errorDate", "errorTime"].forEach((id) => {
        document.getElementById(id).textContent = "";
      });

      let valid = true;
      if (name.length < 2) {
        document.getElementById("errorName").textContent = "Please enter your full name.";
        valid = false;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        document.getElementById("errorPhone").textContent = "Please enter a valid 10-digit phone number.";
        valid = false;
      }

      if (!treatment) {
        document.getElementById("errorTreatment").textContent = "Please select a dental treatment.";
        valid = false;
      }

      if (!date) {
        document.getElementById("errorDate").textContent = "Please choose a preferred date.";
        valid = false;
      }

      if (!time) {
        document.getElementById("errorTime").textContent = "Please choose a preferred time slot.";
        valid = false;
      }

      if (!valid) return;

      lastBooking = { name, phone, treatment, date, time };
      const whatsappUrl = buildBookingUrl(lastBooking);

      const handoffBox = document.getElementById("whatsappHandoffBox");
      const manualLink = document.getElementById("manualWhatsappLink");
      if (handoffBox && manualLink) {
        manualLink.href = whatsappUrl;
        handoffBox.hidden = false;
      }

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
