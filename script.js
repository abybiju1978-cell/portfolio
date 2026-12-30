/* ==========================================================================
   Portfolio Interactive Behavior — Vanilla JavaScript (ES6+)
   Zero external dependencies. Safe for offline file:// opening.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     EDIT: Project modal details (keeps cards and detail dialog in sync)
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    "campus-nexus": {
      title: "Campus Nexus",
      badge: "Featured Project",
      image: "assets/campus-nexus.jpg",
      alt: "Campus Nexus interface preview",
      description:
        "A centralized college campus platform designed to bring student announcements, event schedules, club updates, and academic resources together in one clean interface. Edit this overview to describe the exact features you built and the challenges you solved.",
      highlights: [
        "Unified dashboard layout organizing notices, upcoming events, and quick links.",
        "Responsive interface tailored for both desktop browsers and student smartphones.",
        "Structured database schema planned for maintainable updates and expansion."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "SQL"],
      github: "https://github.com/your-username/campus-nexus",
      demo: "https://your-demo-url.example/campus-nexus"
    },
    studyflow: {
      title: "StudyFlow",
      badge: "Sample Project",
      image: "assets/project-studyflow.jpg",
      alt: "StudyFlow task planner interface preview",
      description:
        "A distraction-free semester task and assignment tracker built with pure web technologies. Students can organize coursework into columns, filter upcoming deadlines, and retain their board state locally in the browser.",
      highlights: [
        "Three-column board layout separating planned, active, and completed tasks.",
        "Browser localStorage persistence requiring no login or backend server.",
        "Clean keyboard-accessible controls with minimal visual clutter."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "localStorage"],
      github: "https://github.com/your-username/studyflow",
      demo: "https://your-demo-url.example/studyflow"
    },
    snippetvault: {
      title: "SnippetVault",
      badge: "Sample Project",
      image: "assets/project-snippetvault.jpg",
      alt: "SnippetVault code organizer preview",
      description:
        "A lightweight code snippet library created for quick reference during programming labs and study sessions. Group snippets by language, search by title or tag, and copy code fragments in a single click.",
      highlights: [
        "Instant client-side filtering across categories and programming languages.",
        "Structured JSON format for straightforward import, editing, and backup.",
        "Clipboard integration with inline copy confirmation feedback."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "JSON"],
      github: "https://github.com/your-username/snippetvault",
      demo: ""
    },
    "atlas-climate": {
      title: "Atlas Climate",
      badge: "Sample Project",
      image: "assets/project-atlas.jpg",
      alt: "Atlas Climate weather dashboard preview",
      description:
        "A minimalist weather forecast interface focused on crisp readability. Presents daily temperatures, wind direction, and key atmospheric conditions through balanced cards and responsive typography.",
      highlights: [
        "Clean metric layout emphasizing scannable temperature and wind data.",
        "Designed to consume structured REST API responses with graceful error states.",
        "Adapts fluidly across desktop monitors, tablets, and mobile viewports."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "REST API"],
      github: "https://github.com/your-username/atlas-climate",
      demo: "https://your-demo-url.example/atlas-climate"
    }
  };

  /* ------------------------------------------------------------------------
     EDIT: Recipient email used for the mailto fallback in the contact form
     ------------------------------------------------------------------------ */
  const CONTACT_EMAIL = "your.email@example.com";

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const backToTopBtn = document.getElementById("back-to-top");
  const currentYearEl = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     Utility: Safe localStorage access
     ------------------------------------------------------------------------ */
  function getStoredTheme() {
    try {
      return window.localStorage.getItem("portfolio-theme");
    } catch {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors (e.g. restricted private contexts)
    }
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark default + Light toggle + persistent preference)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", validTheme);

    if (themeToggle) {
      const isLight = validTheme === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", validTheme === "light" ? "#f6f6f3" : "#0b0d0e");
    }
  }

  const savedTheme = getStoredTheme();
  applyTheme(savedTheme || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      storeTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav || !navBackdrop) return;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    primaryNav.classList.toggle("is-open", isOpen);
    navBackdrop.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", () => setMenuOpen(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        setMenuOpen(false);
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && primaryNav?.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     4. Active Navigation Link Highlighting (Intersection Observer)
     ------------------------------------------------------------------------ */
  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", matches);
      if (matches) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-42% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations (Intersection Observer)
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectElements = Array.from(document.querySelectorAll("[data-category]"));
  const emptyStateEl = document.getElementById("projects-empty");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      projectElements.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const shouldShow = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-filtered-out", !shouldShow);
        if (shouldShow) {
          card.classList.add("is-visible");
          visibleCount += 1;
        }
      });

      if (emptyStateEl) {
        emptyStateEl.hidden = visibleCount > 0;
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Project Detail Modal (Accessible Dialog)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTech = document.getElementById("modal-tech");
  const modalLinks = document.getElementById("modal-links");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS_DATA[projectId];
    if (!modal || !data) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    data.tech.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalTech.appendChild(li);
    });

    modalLinks.innerHTML = "";
    if (data.github) {
      const ghLink = document.createElement("a");
      ghLink.className = "btn btn-primary btn-sm";
      ghLink.href = data.github;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.textContent = "GitHub Repository";
      modalLinks.appendChild(ghLink);
    }

    if (data.demo) {
      const demoLink = document.createElement("a");
      demoLink.className = "btn btn-secondary btn-sm";
      demoLink.href = data.demo;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "Live Demo";
      modalLinks.appendChild(demoLink);
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.openModal, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Global Escape handler for both modal and mobile menu + basic modal focus trap
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) {
        closeProjectModal();
      } else if (primaryNav?.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle?.focus();
      }
    }

    if (event.key === "Tab" && modal && !modal.hidden) {
      const focusable = Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     8. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  let copyTimer = null;

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || CONTACT_EMAIL;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        // Fallback for file:// or non-secure browser contexts
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      if (copyTimer) window.clearTimeout(copyTimer);
      copyEmailBtn.classList.add("is-copied");
      copyEmailLabel.textContent = copied ? "Copied to clipboard" : email;

      copyTimer = window.setTimeout(() => {
        copyEmailBtn.classList.remove("is-copied");
        copyEmailLabel.textContent = "Copy address";
      }, 2400);
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation (Frontend-Only Demo)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formResult = document.getElementById("form-result");
  const resultPreview = document.getElementById("result-preview");
  const mailtoFallback = document.getElementById("mailto-fallback");
  const resetFormBtn = document.getElementById("reset-form-btn");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;

    errorEl.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function validateForm() {
    const nameVal = document.getElementById("contact-name").value.trim();
    const emailVal = document.getElementById("contact-email").value.trim();
    const subjectVal = document.getElementById("contact-subject").value.trim();
    const messageVal = document.getElementById("contact-message").value.trim();

    let isValid = true;

    if (nameVal.length < 2) {
      setFieldError("contact-name", "error-name", "Please enter Aby Biju (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError("contact-name", "error-name", "");
    }

    if (!emailPattern.test(emailVal)) {
      setFieldError("contact-email", "error-email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError("contact-email", "error-email", "");
    }

    if (subjectVal.length < 3) {
      setFieldError("contact-subject", "error-subject", "Please add a brief subject.");
      isValid = false;
    } else {
      setFieldError("contact-subject", "error-subject", "");
    }

    if (messageVal.length < 10) {
      setFieldError("contact-message", "error-message", "Please enter a message of at least 10 characters.");
      isValid = false;
    } else {
      setFieldError("contact-message", "error-message", "");
    }

    return { isValid, nameVal, emailVal, subjectVal, messageVal };
  }

  if (contactForm && formResult && resultPreview) {
    contactForm.addEventListener("input", (event) => {
      if (event.target.hasAttribute("aria-invalid")) {
        validateForm();
      }
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validateForm();

      if (!result.isValid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      // Render validated message preview safely using textContent
      resultPreview.innerHTML = "";
      const fields = [
        ["From", `${result.nameVal} <${result.emailVal}>`],
        ["Subject", result.subjectVal],
        ["Message", result.messageVal]
      ];

      fields.forEach(([label, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        resultPreview.appendChild(dt);
        resultPreview.appendChild(dd);
      });

      if (mailtoFallback) {
        const bodyText = `Hi,\n\n${result.messageVal}\n\n— ${result.nameVal} (${result.emailVal})`;
        const href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(
          result.subjectVal
        )}&body=${encodeURIComponent(bodyText)}`;
        mailtoFallback.setAttribute("href", href);
      }

      contactForm.hidden = true;
      formResult.hidden = false;
    });

    resetFormBtn?.addEventListener("click", () => {
      formResult.hidden = true;
      contactForm.hidden = false;
      document.getElementById("contact-name")?.focus();
    });
  }

  /* ------------------------------------------------------------------------
     10. Footer Year & Back-to-Top
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
