/* Annie's Nails & Spa — Shared Luxury Backdrop, Navigation, Gallery Lightbox & Menu Tabs */
(function () {
  "use strict";

  // 1. Inject GPU-composited NumberFarm-inspired 3D architectural backdrop
  function mountBackdrop() {
    if (document.querySelector(".annie-backdrop")) return;
    var motes = [
      { x: "78%", y: "18%", size: "2.5px", dur: "16s", delay: "-2s", peak: "0.78" },
      { x: "83%", y: "24%", size: "2px", dur: "19s", delay: "-7s", peak: "0.62" },
      { x: "74%", y: "27%", size: "1.5px", dur: "15s", delay: "-11s", peak: "0.52" },
      { x: "88%", y: "31%", size: "3px", dur: "21s", delay: "-4s", peak: "0.74" },
      { x: "81%", y: "14%", size: "2px", dur: "18s", delay: "-9s", peak: "0.66" },
      { x: "69%", y: "21%", size: "1.5px", dur: "17s", delay: "-5s", peak: "0.48" },
      { x: "14%", y: "74%", size: "2.5px", dur: "18s", delay: "-3s", peak: "0.72" },
      { x: "19%", y: "81%", size: "2px", dur: "20s", delay: "-8s", peak: "0.60" },
      { x: "9%", y: "69%", size: "3px", dur: "22s", delay: "-13s", peak: "0.68" },
      { x: "23%", y: "86%", size: "1.5px", dur: "16s", delay: "-6s", peak: "0.50" },
      { x: "16%", y: "63%", size: "2px", dur: "19s", delay: "-1s", peak: "0.54" },
      { x: "91%", y: "58%", size: "2px", dur: "23s", delay: "-10s", peak: "0.46" },
      { x: "32%", y: "16%", size: "1.5px", dur: "24s", delay: "-12s", peak: "0.42" },
      { x: "64%", y: "78%", size: "2px", dur: "20s", delay: "-15s", peak: "0.44" }
    ];

    var backdrop = document.createElement("div");
    backdrop.className = "annie-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML =
      '<div class="annie-radial"></div>' +
      '<div class="annie-facet annie-facet--tr-back"></div>' +
      '<div class="annie-facet annie-facet--tr-front"><span class="annie-facet-glint annie-facet-glint--tr"></span></div>' +
      '<div class="annie-facet annie-facet--mid-bevel"></div>' +
      '<div class="annie-facet annie-facet--bl-back"></div>' +
      '<div class="annie-facet annie-facet--bl-front"><span class="annie-facet-glint annie-facet-glint--bl"></span></div>' +
      '<div class="annie-dust-layer">' +
      motes
        .map(function (m, i) {
          return (
            '<span class="annie-dust-mote' +
            (i % 2 === 1 ? " annie-dust-mote--desktop" : "") +
            '" style="left:' +
            m.x +
            ";top:" +
            m.y +
            ";width:" +
            m.size +
            ";height:" +
            m.size +
            ";--mote-dur:" +
            m.dur +
            ";--mote-delay:" +
            m.delay +
            ";--mote-peak:" +
            m.peak +
            '"></span>'
          );
        })
        .join("") +
      "</div>" +
      '<div class="annie-vignette"></div>';

    document.body.insertBefore(backdrop, document.body.firstChild);
  }

  // 2. Accessible Mobile Navigation Drawer
  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggle.focus();
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 3. Interactive Photo Gallery Filter & Lightbox (photo.html)
  function initGallery() {
    var grid = document.getElementById("gallery-grid");
    var lightbox = document.getElementById("gallery-lightbox");
    if (!grid) return;

    var items = Array.prototype.slice.call(grid.querySelectorAll(".gallery-item"));
    var filters = document.querySelectorAll("[data-gallery-filter]");

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-gallery-filter");
        filters.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        items.forEach(function (item) {
          var tags = (item.getAttribute("data-category") || "").split(" ");
          var show = cat === "all" || tags.indexOf(cat) !== -1;
          item.hidden = !show;
        });
      });
    });

    if (!lightbox) return;
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbTag = document.getElementById("lb-tag");
    var lbDesc = document.getElementById("lb-desc");
    var lbClose = document.getElementById("lb-close");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    var visibleItems = [];
    var currentIndex = 0;
    var lastFocused = null;

    function renderSlide(idx) {
      if (!visibleItems.length) return;
      currentIndex = (idx + visibleItems.length) % visibleItems.length;
      var el = visibleItems[currentIndex];
      var img = el.querySelector("img");
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt");
      lbTitle.textContent = el.getAttribute("data-title") || "";
      lbTag.textContent = el.getAttribute("data-label") || "";
      lbDesc.textContent = el.getAttribute("data-desc") || "";
    }

    function openLightbox(item) {
      visibleItems = items.filter(function (el) {
        return !el.hidden;
      });
      var idx = visibleItems.indexOf(item);
      if (idx === -1) idx = 0;
      lastFocused = document.activeElement;
      renderSlide(idx);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        openLightbox(item);
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { renderSlide(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { renderSlide(currentIndex + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (e.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  // 4. Menu Sticky Category Tab Active Sync
  function initMenuTabs() {
    var tabs = document.querySelectorAll(".sticky-tabs .tab-pill[href^='#']");
    if (!tabs.length || !("IntersectionObserver" in window)) return;

    var sections = [];
    tabs.forEach(function (tab) {
      var id = tab.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) sections.push({ tab: tab, sec: sec });
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sections.forEach(function (pair) {
              pair.tab.classList.toggle("is-active", pair.sec === entry.target);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (pair) {
      observer.observe(pair.sec);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountBackdrop();
    initNav();
    initGallery();
    initMenuTabs();
  });
})();
