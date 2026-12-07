/**
 * ============================================================================
 * MAIN APPLICATION SCRIPT (main.js)
 * ============================================================================
 * Mengelola render konten aman (textContent), navigasi sticky & mobile drawer,
 * dark/light mode, IntersectionObserver reveal, galeri filter & lightbox.
 * ============================================================================
 */

(function () {
  "use strict";

  var THEME_STORAGE_KEY = "iqbal-theme";
  var FALLBACK_IMAGE = "assets/images/profile-placeholder.svg";

  /* ------------------------------------------------------------------------
     DOM Helpers (Aman dari XSS, tanpa innerHTML untuk data personal)
     ------------------------------------------------------------------------ */
  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var el = byId(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createLucideIcon(name) {
    var icon = document.createElement("i");
    icon.setAttribute("data-lucide", name || "circle-dot");
    icon.setAttribute("aria-hidden", "true");
    return icon;
  }

  function createSocialIcon(name) {
    var svgNS = "http://www.w3.org/2000/svg";
    var paths = {
      github: [
        "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        "M9 18c-4.51 2-5-2-7-2"
      ],
      linkedin: [
        "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        "M2 9h4v12H2z"
      ]
    };

    if (!paths[name]) {
      return createLucideIcon(name);
    }

    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths[name].forEach(function (d) {
      var p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });

    if (name === "linkedin") {
      var circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", "4");
      circle.setAttribute("cy", "4");
      circle.setAttribute("r", "2");
      svg.appendChild(circle);
    }

    return svg;
  }

  function applyImageFallback(imgEl) {
    imgEl.addEventListener("error", function handleErr() {
      if (imgEl.dataset.fallbackApplied === "true") return;
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = FALLBACK_IMAGE;
    });
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  /* ------------------------------------------------------------------------
     1. RENDER KONTEN DARI window.PROFILE_DATA
     ------------------------------------------------------------------------ */
  function renderProfileContent(data) {
    if (!data) return;

    // Brand & Meta
    setText("brand-text", data.brandLogo);
    setText("footer-logo", data.brandLogo);
    setText("footer-fullname", data.fullName);
    setText("footer-copy-name", data.fullName);
    setText("footer-course-info", data.courseInfo);

    // Hero Section
    if (data.hero) {
      setText("hero-eyebrow", data.hero.eyebrow);
      setText("hero-greeting", data.hero.greeting);
      setText("hero-name", data.hero.name);
      setText("hero-subtitle", data.hero.subtitle);
      setText("hero-description", data.hero.description);
      setText("hero-badge-text", data.hero.badgeText);

      var primaryBtn = byId("hero-btn-primary");
      if (primaryBtn && primaryBtn.firstElementChild) {
        primaryBtn.firstElementChild.textContent = data.hero.primaryButtonText;
      }
      var secondaryBtn = byId("hero-btn-secondary");
      if (secondaryBtn && secondaryBtn.firstElementChild) {
        secondaryBtn.firstElementChild.textContent = data.hero.secondaryButtonText;
      }

      var heroPhoto = byId("hero-photo");
      if (heroPhoto && data.hero.photo) {
        heroPhoto.src = data.hero.photo;
        heroPhoto.alt = data.hero.photoAlt || "Foto profil";
        applyImageFallback(heroPhoto);
      }
    }

    // Tentang Saya
    if (data.about) {
      setText("about-title", data.about.title);
      setText("about-context-note", data.about.contextNote);

      var aboutParas = byId("about-paragraphs");
      if (aboutParas && Array.isArray(data.about.paragraphs)) {
        clearNode(aboutParas);
        data.about.paragraphs.forEach(function (text) {
          aboutParas.appendChild(createEl("p", "", text));
        });
      }

      var factsList = byId("about-facts-list");
      if (factsList && Array.isArray(data.about.facts)) {
        clearNode(factsList);
        data.about.facts.forEach(function (item) {
          var row = createEl("div", "fact-item");
          var dt = createEl("dt", "fact-item__label", item.label);
          var dd = createEl("dd", "fact-item__value", item.value);
          row.appendChild(dt);
          row.appendChild(dd);
          factsList.appendChild(row);
        });
      }
    }

    // Konsep Diri
    if (data.selfConcept) {
      var sc = data.selfConcept;
      setText("self-concept-title", sc.title);
      setText("self-concept-lead", sc.lead);

      if (sc.howISeeMyself) {
        setText("how-see-title", sc.howISeeMyself.title);
        var howSeeBody = byId("how-see-body");
        if (howSeeBody && Array.isArray(sc.howISeeMyself.paragraphs)) {
          clearNode(howSeeBody);
          sc.howISeeMyself.paragraphs.forEach(function (p) {
            howSeeBody.appendChild(createEl("p", "", p));
          });
        }
      }

      if (sc.myPersonality) {
        setText("personality-title", sc.myPersonality.title);
        var persBody = byId("personality-body");
        if (persBody && Array.isArray(sc.myPersonality.paragraphs)) {
          clearNode(persBody);
          sc.myPersonality.paragraphs.forEach(function (p) {
            persBody.appendChild(createEl("p", "", p));
          });
        }
      }

      renderTraitList("strengths-title", "strengths-subtitle", "strengths-list", sc.strengths);
      renderTraitList("improvement-title", "improvement-subtitle", "improvement-list", sc.improvements);

      if (sc.values) {
        setText("values-title", sc.values.title);
        setText("values-subtitle", sc.values.subtitle);
        var valuesGrid = byId("values-grid");
        if (valuesGrid && Array.isArray(sc.values.items)) {
          clearNode(valuesGrid);
          sc.values.items.forEach(function (val) {
            var card = createEl("article", "value-pillar");
            var top = createEl("div", "value-pillar__top");
            var iconWrap = createEl("span", "value-pillar__icon");
            iconWrap.setAttribute("aria-hidden", "true");
            iconWrap.appendChild(createLucideIcon(val.icon));
            var title = createEl("h4", "value-pillar__title", val.title);
            top.appendChild(iconWrap);
            top.appendChild(title);

            var desc = createEl("p", "value-pillar__desc", val.desc);
            card.appendChild(top);
            card.appendChild(desc);
            valuesGrid.appendChild(card);
          });
        }
      }
    }

    // Komunikasi Profesional
    if (data.communication) {
      setText("comm-title", data.communication.title);
      setText("comm-lead", data.communication.lead);
      setText("comm-highlight", data.communication.highlightQuote);

      var commGrid = byId("comm-grid");
      if (commGrid && Array.isArray(data.communication.items)) {
        clearNode(commGrid);
        data.communication.items.forEach(function (entry) {
          var cardClass = entry.featured
            ? "comm-entry comm-entry--featured reveal"
            : "comm-entry reveal";
          var card = createEl("article", cardClass);

          var head = createEl("div", "comm-entry__head");
          var iconWrap = createEl("span", "comm-entry__icon");
          iconWrap.setAttribute("aria-hidden", "true");
          iconWrap.appendChild(createLucideIcon(entry.icon));
          var title = createEl("h3", "comm-entry__title", entry.title);
          head.appendChild(iconWrap);
          head.appendChild(title);

          var text = createEl("p", "comm-entry__text", entry.text);
          card.appendChild(head);
          card.appendChild(text);
          commGrid.appendChild(card);
        });
      }
    }

    // My Journey
    if (data.journey) {
      setText("journey-title", data.journey.title);
      setText("journey-lead", data.journey.lead);

      var timeline = byId("journey-timeline");
      if (timeline && Array.isArray(data.journey.items)) {
        clearNode(timeline);
        data.journey.items.forEach(function (step) {
          var item = createEl("article", "timeline-item reveal");
          item.appendChild(createEl("span", "timeline-item__dot"));

          var meta = createEl("div", "timeline-item__meta");
          meta.appendChild(createEl("span", "timeline-item__category", step.category));
          meta.appendChild(createEl("span", "timeline-item__period", step.period));

          var title = createEl("h3", "timeline-item__title", step.title);
          var desc = createEl("p", "timeline-item__desc", step.description);

          item.appendChild(meta);
          item.appendChild(title);
          item.appendChild(desc);
          timeline.appendChild(item);
        });
      }
    }

    // Skills & Interests
    if (data.skills) {
      setText("skills-title", data.skills.title);
      setText("skills-lead", data.skills.lead);

      var skillsGrid = byId("skills-grid");
      if (skillsGrid && Array.isArray(data.skills.items)) {
        clearNode(skillsGrid);
        data.skills.items.forEach(function (skill) {
          var card = createEl("article", "skill-item reveal");
          var iconWrap = createEl("span", "skill-item__icon");
          iconWrap.setAttribute("aria-hidden", "true");
          iconWrap.appendChild(createLucideIcon(skill.icon));

          var body = createEl("div");
          body.appendChild(createEl("h4", "skill-item__title", skill.title));
          body.appendChild(createEl("p", "skill-item__desc", skill.desc));

          card.appendChild(iconWrap);
          card.appendChild(body);
          skillsGrid.appendChild(card);
        });
      }
    }

    // Future Goals
    if (data.goals) {
      setText("goals-title", data.goals.title);
      setText("goals-lead", data.goals.lead);
      setText("goals-motto-label", data.goals.mottoLabel);
      setText("goals-quote", data.goals.quote);

      var goalsGrid = byId("goals-grid");
      if (goalsGrid && Array.isArray(data.goals.items)) {
        clearNode(goalsGrid);
        data.goals.items.forEach(function (goal) {
          var card = createEl("article", "goal-item reveal");
          var head = createEl("div", "goal-item__head");
          var iconWrap = createEl("span", "goal-item__icon");
          iconWrap.setAttribute("aria-hidden", "true");
          iconWrap.appendChild(createLucideIcon(goal.icon));
          head.appendChild(iconWrap);
          head.appendChild(createEl("h3", "goal-item__title", goal.title));

          card.appendChild(head);
          card.appendChild(createEl("p", "goal-item__desc", goal.desc));
          goalsGrid.appendChild(card);
        });
      }
    }

    // Social Links in Footer
    var socialContainer = byId("footer-socials");
    if (socialContainer && Array.isArray(data.socials)) {
      clearNode(socialContainer);
      data.socials.forEach(function (social) {
        if (social.show === false || !social.url) return;
        var link = createEl("a", "social-link");
        link.href = social.url;
        link.setAttribute("aria-label", social.name);
        link.title = social.name;
        if (social.url.indexOf("http") === 0) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.appendChild(createSocialIcon(social.icon));
        socialContainer.appendChild(link);
      });
    }

    // Copyright Year
    setText("current-year", String(new Date().getFullYear()));
  }

  function renderTraitList(titleId, subtitleId, listId, block) {
    if (!block) return;
    setText(titleId, block.title);
    setText(subtitleId, block.subtitle);
    var listEl = byId(listId);
    if (!listEl || !Array.isArray(block.items)) return;

    clearNode(listEl);
    block.items.forEach(function (entry) {
      var li = createEl("li", "trait-item");
      var iconWrap = createEl("span", "trait-item__icon");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(createLucideIcon(entry.icon));

      var content = createEl("div");
      content.appendChild(createEl("h4", "trait-item__title", entry.title));
      content.appendChild(createEl("p", "trait-item__desc", entry.desc));

      li.appendChild(iconWrap);
      li.appendChild(content);
      listEl.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     2. DARK / LIGHT MODE TOGGLE
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    var toggleBtn = byId("theme-toggle");
    if (!toggleBtn) return;

    function syncThemeAria(theme) {
      var isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
      );
    }

    var current = document.documentElement.getAttribute("data-theme") || "light";
    syncThemeAria(current);

    toggleBtn.addEventListener("click", function () {
      var active = document.documentElement.getAttribute("data-theme") || "light";
      var next = active === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeAria(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        /* Abaikan jika storage dibatasi */
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. STICKY HEADER, SCROLL PROGRESS & COMPACT MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var header = byId("site-header");
    var progressBar = byId("scroll-progress-bar");
    var menuToggle = byId("menu-toggle");
    var drawer = byId("mobile-drawer");
    var backdrop = byId("drawer-backdrop");
    var mobileLinks = document.querySelectorAll(".mobile-nav-link");
    var desktopLinks = document.querySelectorAll(".nav-link");

    function updateScrollEffects() {
      var scrollY = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 24);
      }

      if (progressBar) {
        var docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        var ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = ratio.toFixed(1) + "%";
      }
    }

    function openDrawer() {
      if (!drawer || !menuToggle || !backdrop) return;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Tutup menu navigasi");
      backdrop.hidden = false;
      requestAnimationFrame(function () {
        backdrop.classList.add("is-open");
      });
    }

    function closeDrawer() {
      if (!drawer || !menuToggle || !backdrop) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      backdrop.classList.remove("is-open");
      setTimeout(function () {
        if (!drawer.classList.contains("is-open")) {
          backdrop.hidden = true;
        }
      }, 220);
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }

    // Tutup drawer saat klik di luar area drawer dan tombol menu
    document.addEventListener("click", function (e) {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      if (!drawer.contains(e.target) && menuToggle && !menuToggle.contains(e.target)) {
        closeDrawer();
      }
    });

    // Tutup otomatis setelah memilih menu navigasi
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        closeDrawer();
        if (menuToggle) menuToggle.focus();
      }
    });

    // Scrollspy active indicator
    function setActiveSection(sectionId) {
      desktopLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.section === sectionId);
      });
      mobileLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.section === sectionId);
      });
    }

    var sectionIds = [
      "home",
      "tentang",
      "konsep-diri",
      "komunikasi",
      "perjalanan",
      "galeri",
      "tujuan"
    ];
    var sections = sectionIds
      .map(function (id) {
        return byId(id);
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0
        }
      );

      sections.forEach(function (sec) {
        spyObserver.observe(sec);
      });
    }

    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    updateScrollEffects();
  }

  /* ------------------------------------------------------------------------
     4. INTERSECTION OBSERVER REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  function initRevealAnimations() {
    var revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    revealEls.forEach(function (el, idx) {
      el.style.transitionDelay = (idx % 4) * 55 + "ms";
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. GALLERY FILTER & LIGHTBOX (KEYBOARD + SWIPE)
     ------------------------------------------------------------------------ */
  function initGallery(galleryData) {
    if (!galleryData) return;

    setText("gallery-title", galleryData.title);
    setText("gallery-lead", galleryData.lead);

    var filtersEl = byId("gallery-filters");
    var gridEl = byId("gallery-grid");
    var lightbox = byId("lightbox");
    var lbBackdrop = byId("lightbox-backdrop");
    var lbClose = byId("lightbox-close");
    var lbPrev = byId("lightbox-prev");
    var lbNext = byId("lightbox-next");
    var lbImg = byId("lightbox-img");
    var lbCat = byId("lightbox-category");
    var lbCaption = byId("lightbox-caption");
    var lbCounter = byId("lightbox-counter");
    var lbFigure = byId("lightbox-figure");

    if (!filtersEl || !gridEl) return;

    var allItems = Array.isArray(galleryData.items) ? galleryData.items : [];
    var categories = Array.isArray(galleryData.categories)
      ? galleryData.categories
      : ["Semua"];
    var activeCategory = categories[0] || "Semua";
    var visibleItems = allItems.slice();
    var currentIndex = 0;
    var lastFocusedEl = null;

    function renderFilterButtons() {
      clearNode(filtersEl);
      categories.forEach(function (cat) {
        var isActive = cat === activeCategory;
        var btn = createEl(
          "button",
          isActive ? "filter-btn is-active" : "filter-btn",
          cat
        );
        btn.type = "button";
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        btn.addEventListener("click", function () {
          activeCategory = cat;
          renderFilterButtons();
          renderGrid();
        });
        filtersEl.appendChild(btn);
      });
    }

    function renderGrid() {
      clearNode(gridEl);
      visibleItems =
        activeCategory === "Semua"
          ? allItems.slice()
          : allItems.filter(function (item) {
              return item.category === activeCategory;
            });

      visibleItems.forEach(function (item, idx) {
        var card = createEl("article", "gallery-card");
        var trigger = createEl("button", "gallery-card__trigger");
        trigger.type = "button";
        trigger.setAttribute(
          "aria-label",
          "Lihat foto: " + (item.caption || item.category)
        );

        var media = createEl("div", "gallery-card__media");
        var img = createEl("img", "gallery-card__img");
        img.src = item.src;
        img.alt = item.alt || item.caption || "Foto galeri";
        img.loading = "lazy";
        img.width = 800;
        img.height = 600;
        applyImageFallback(img);
        media.appendChild(img);

        var body = createEl("div", "gallery-card__body");
        body.appendChild(createEl("span", "gallery-card__cat", item.category));
        body.appendChild(createEl("p", "gallery-card__caption", item.caption));

        trigger.appendChild(media);
        trigger.appendChild(body);
        trigger.addEventListener("click", function () {
          openLightbox(idx);
        });

        card.appendChild(trigger);
        gridEl.appendChild(card);
      });
    }

    function updateLightboxSlide() {
      var item = visibleItems[currentIndex];
      if (!item || !lbImg) return;

      lbImg.dataset.fallbackApplied = "false";
      lbImg.src = item.src;
      lbImg.alt = item.alt || item.caption || "Pratinjau galeri";
      applyImageFallback(lbImg);

      if (lbCat) lbCat.textContent = item.category;
      if (lbCaption) lbCaption.textContent = item.caption;
      if (lbCounter) {
        lbCounter.textContent = currentIndex + 1 + " / " + visibleItems.length;
      }
    }

    function openLightbox(index) {
      if (!lightbox || !visibleItems.length) return;
      lastFocusedEl = document.activeElement;
      currentIndex = index;
      updateLightboxSlide();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    function showPrev() {
      if (!visibleItems.length) return;
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      updateLightboxSlide();
    }

    function showNext() {
      if (!visibleItems.length) return;
      currentIndex = (currentIndex + 1) % visibleItems.length;
      updateLightboxSlide();
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", showPrev);
    if (lbNext) lbNext.addEventListener("click", showNext);

    document.addEventListener("keydown", function (e) {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        showPrev();
      } else if (e.key === "ArrowRight") {
        showNext();
      }
    });

    // Touch swipe support pada perangkat mobile
    if (lbFigure) {
      var touchStartX = 0;
      var touchEndX = 0;

      lbFigure.addEventListener(
        "touchstart",
        function (e) {
          if (e.changedTouches && e.changedTouches.length) {
            touchStartX = e.changedTouches[0].screenX;
          }
        },
        { passive: true }
      );

      lbFigure.addEventListener(
        "touchend",
        function (e) {
          if (e.changedTouches && e.changedTouches.length) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 45) {
              if (diff > 0) {
                showNext();
              } else {
                showPrev();
              }
            }
          }
        },
        { passive: true }
      );
    }

    renderFilterButtons();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    var data = window.PROFILE_DATA || {};
    renderProfileContent(data);
    initThemeToggle();
    initNavigation();
    initGallery(data.gallery);
    initRevealAnimations();

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  });
})();
