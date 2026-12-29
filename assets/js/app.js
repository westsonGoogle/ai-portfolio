/* ============================================================
   老林 · AI 作品集 —— 交互脚本（无依赖）
   ============================================================ */
(function () {
  "use strict";

  var PROJECTS = window.PORTFOLIO_PROJECTS || [];
  var CATEGORIES = window.PORTFOLIO_CATEGORIES || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- icons ---------------- */
  var ICON = {
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------------- card media ---------------- */
  function browserHTML(p) {
    return (
      '<div class="browser">' +
        '<div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">' + esc(p.browserUrl || "") + '</span></div>' +
        '<img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" decoding="async">' +
      '</div>'
    );
  }

  function mediaHTML(p) {
    var open = ' class="media media-click" data-open="' + esc(p.id) + '"';
    if (p.layout === "browser") {
      return "<div" + open + ">" + browserHTML(p) + "</div>";
    }
    if (p.layout === "plain") {
      return (
        '<div class="media media-click" data-open="' + esc(p.id) + '">' +
          '<img class="media-plain" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" decoding="async">' +
        "</div>"
      );
    }
    if (p.layout === "duo") {
      return (
        "<div" + open + ">" +
          browserHTML(p) +
          '<div class="duo-phone"><img src="' + esc(p.phone.src) + '" alt="' + esc(p.phone.alt) + '" loading="lazy" decoding="async"></div>' +
        "</div>"
      );
    }
    // phones
    var phones = (p.phones || []).map(function (ph) {
      return '<div class="phone"><img src="' + esc(ph.src) + '" alt="' + esc(ph.alt) + '" loading="lazy" decoding="async"></div>';
    }).join("");
    return (
      "<div" + open + ">" +
        '<div class="phones"><span class="ghost" aria-hidden="true">' + esc(p.phonesGhost || "") + "</span>" + phones + "</div>" +
      "</div>"
    );
  }

  function linkBtnHTML(l) {
    var isGh = l.type === "github";
    var cls = "link-btn ext" + (l.type === "demo" ? " primary-link" : "");
    return (
      '<a class="' + cls + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        (isGh ? ICON.github : ICON.external) + "<span>" + esc(l.label) + "</span>" +
      "</a>"
    );
  }

  function cardHTML(p, index) {
    var cat = CATEGORIES[p.cat] || { name: p.cat };
    var wide = p.span === 7;
    var hl = (p.highlights || []).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("");
    var tech = (p.tech || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    var links = (p.links || []).map(linkBtnHTML).join("");
    return (
      '<article class="card span-' + (wide ? 7 : 5) + " layout-" + esc(p.layout) + (wide ? " is-wide" : "") + ' reveal" ' +
        'data-cat="' + esc(p.cat) + '" data-id="' + esc(p.id) + '" data-delay="' + (index % 2) * 90 + '" ' +
        'style="--accent:' + esc(p.accent || "#d2f45c") + '">' +
        mediaHTML(p) +
        '<div class="card-body">' +
          '<div class="card-head">' +
            '<div class="card-meta"><span class="cat">' + esc(cat.name) + '</span><span class="status">' + esc(p.status) + "</span></div>" +
            '<h3 class="card-title">' + esc(p.title) + "<small>" + esc(p.sub) + "</small></h3>" +
          "</div>" +
          '<div class="card-main">' +
            '<p class="tagline">' + esc(p.tagline) + "</p>" +
            '<p class="desc">' + esc(p.desc) + "</p>" +
            '<div class="tech" aria-label="技术栈">' + tech + "</div>" +
          "</div>" +
          '<div class="card-side">' +
            '<ul class="hl">' + hl + "</ul>" +
          "</div>" +
          '<div class="card-foot">' +
            '<button type="button" class="link-btn detail" data-open="' + esc(p.id) + '" aria-label="查看 ' + esc(p.title) + ' 的详细案例">' +
              '<span class="arr" aria-hidden="true">' + ICON.arrow + "</span>查看详情" +
            "</button>" +
            links +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ---------------- render grid & filters ---------------- */
  var grid = $("#projectGrid");
  var filterBar = $("#filterBar");
  var activeFilter = "all";

  function renderFilters() {
    var cats = [{ id: "all", name: "全部" }].concat(Object.keys(CATEGORIES).map(function (k) {
      return { id: k, name: CATEGORIES[k].name };
    }));
    var html = cats.map(function (c) {
      var n = c.id === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cat === c.id; }).length;
      return (
        '<button type="button" class="filter-btn' + (c.id === "all" ? " active" : "") + '" role="tab" aria-selected="' + (c.id === "all") + '" ' +
          'data-filter="' + c.id + '">' + esc(c.name) + " <sup>" + n + "</sup></button>"
      );
    }).join("");
    html += '<span class="filter-note" id="filterNote"></span>';
    filterBar.innerHTML = html;
    updateNote();
  }

  function updateNote() {
    var note = $("#filterNote");
    if (!note) return;
    var visible = activeFilter === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cat === activeFilter; }).length;
    note.textContent = "显示 " + visible + " / " + PROJECTS.length + " 个项目";
  }

  function applyFilter(id) {
    activeFilter = id;
    $$(".filter-btn", filterBar).forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === id;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    $$(".card", grid).forEach(function (card, i) {
      var show = id === "all" || card.getAttribute("data-cat") === id;
      if (show) {
        var wasHidden = card.hidden;
        card.hidden = false;
        if (wasHidden || !prefersReduced) {
          card.classList.remove("appear");
          void card.offsetWidth;
          card.style.animationDelay = (i % 4) * 45 + "ms";
          card.classList.add("appear");
        }
      } else {
        card.hidden = true;
      }
    });
    updateNote();
  }

  function renderProjects() {
    grid.innerHTML = PROJECTS.map(cardHTML).join("");
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealObserver = null;
  function finishReveal(el) {
    el.classList.remove("reveal", "in");
    el.style.transitionDelay = "";
  }
  function initReveal() {
    var items = $$(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(finishReveal);
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        revealObserver.unobserve(el);
        var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
        el.style.transitionDelay = delay + "ms";
        el.classList.add("in");
        window.setTimeout(function () { finishReveal(el); }, 860 + delay);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------- modal ---------------- */
  var modal = $("#modal");
  var modalPanel = $("#modalPanel");
  var lastFocused = null;
  var lightboxItems = [];
  var lightboxIndex = 0;

  function projectGallery(p) {
    if (p.layout === "phones") {
      return (p.phones || []).map(function (ph) { return { src: ph.src, cap: ph.alt }; });
    }
    return (p.detail && p.detail.gallery) || [];
  }

  function openModal(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var cat = CATEGORIES[p.cat] || { name: p.cat };
    var detail = p.detail || { intro: p.desc, points: [] };
    var heroSrc = p.heroImg || (p.layout === "phones" && p.phones && p.phones[1] ? p.phones[1].src : p.cover);
    var gallery = projectGallery(p);

    lightboxItems = [{ src: heroSrc, cap: p.coverAlt || p.title }].concat(gallery);

    var meta =
      '<span class="cat">' + esc(cat.name) + "</span>" +
      '<span class="status">' + esc(p.status) + "</span>";

    var actions = (p.links || []).map(function (l) {
      var cls = l.type === "demo" ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm";
      return (
        '<a class="' + cls + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
          (l.type === "github" ? ICON.github : ICON.external) + "<span>" + esc(l.label) + "</span>" +
        "</a>"
      );
    }).join("");

    var points = (detail.points || []).map(function (pt, i) {
      return (
        '<div class="point">' +
          '<span class="pn" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" +
          "<div><h5>" + esc(pt.t) + "</h5><p>" + esc(pt.d) + "</p></div>" +
        "</div>"
      );
    }).join("");

    var metrics = (p.metrics || []).map(function (m) {
      return "<div><b>" + esc(m.v) + "</b><span>" + esc(m.l) + "</span></div>";
    }).join("");

    var tech = (p.tech || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

    var galleryHTML = gallery.length
      ? '<div class="m-gallery">' +
          '<h4 class="m-h4">界面与成品</h4>' +
          '<div class="gallery-grid cols-' + Math.min(gallery.length, 4) + '">' +
            gallery.map(function (g, i) {
              return (
                '<figure data-lb="' + (i + 1) + '" tabindex="0" role="button" aria-label="放大查看：' + esc(g.cap || p.title) + '">' +
                  '<img src="' + esc(g.src) + '" alt="' + esc(g.cap || p.title) + '" loading="lazy" decoding="async">' +
                  "<figcaption>" + esc(g.cap || "") + "</figcaption>" +
                "</figure>"
              );
            }).join("") +
          "</div>" +
        "</div>"
      : "";

    modalPanel.style.setProperty("--accent", p.accent || "#d2f45c");
    modalPanel.innerHTML =
      '<div class="m-topbar"><button type="button" class="m-close" data-close-modal aria-label="关闭详情">' + ICON.close + "</button></div>" +
      '<div class="m-hero' + (p.layout === "phones" ? " is-tall" : "") + '" style="background-image:url(\'' + esc(heroSrc) + '\')">' +
        '<img src="' + esc(heroSrc) + '" alt="' + esc(p.coverAlt || p.title) + '">' +
        '<div class="m-hero-glow" aria-hidden="true"></div>' +
      "</div>" +
      '<div class="m-body">' +
        '<div class="m-meta">' + meta + "</div>" +
        '<h3 id="modalTitle">' + esc(p.title) + "<small>" + esc(p.sub) + "</small></h3>" +
        '<div class="m-en">' + esc(p.en || "") + "</div>" +
        '<p class="m-tagline">' + esc(p.tagline) + "</p>" +
        (actions ? '<div class="m-actions">' + actions + "</div>" : "") +
        '<div class="m-grid">' +
          '<div class="m-main">' +
            '<p class="m-intro">' + esc(detail.intro) + "</p>" +
            (points ? '<h4 class="m-h4">关键做法</h4><div class="points">' + points + "</div>" : "") +
          "</div>" +
          '<aside class="m-side" aria-label="项目数据">' +
            '<div class="m-metrics">' + metrics + "</div>" +
            '<div class="m-panel"><h6>技术栈</h6><div class="tech">' + tech + "</div></div>" +
            '<div class="m-panel"><h6>项目信息</h6><div class="tech">' +
              "<span>" + esc(cat.name) + "</span><span>" + esc(p.status) + "</span>" +
              (p.metrics && p.metrics[0] ? "<span>" + esc(p.metrics[0].l) + " " + esc(p.metrics[0].v) + "</span>" : "") +
            "</div></div>" +
          "</aside>" +
        "</div>" +
        galleryHTML +
      "</div>";

    // mark tall gallery images so they are not cropped
    $$(".gallery-grid img", modalPanel).forEach(function (img) {
      var mark = function () {
        if (img.naturalHeight > img.naturalWidth) {
          var fig = img.closest("figure");
          if (fig) fig.classList.add("tall");
        }
      };
      if (img.complete && img.naturalWidth) mark();
      else img.addEventListener("load", mark, { once: true });
    });

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.scrollTop = 0;
    var closeBtn = $(".m-close", modalPanel);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    if (modal.hidden) return;
    if (!lightbox.hidden) closeLightbox();
    modal.hidden = true;
    modalPanel.innerHTML = "";
    document.body.classList.remove("no-scroll");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  /* ---------------- lightbox ---------------- */
  var lightbox = $("#lightbox");
  var lbImg = $("#lbImg");
  var lbCap = $("#lbCap");
  var lbCount = $("#lbCount");

  function renderLightbox() {
    var it = lightboxItems[lightboxIndex];
    if (!it) return;
    lbImg.src = it.src;
    lbImg.alt = it.cap || "";
    lbCap.textContent = it.cap || "";
    var many = lightboxItems.length > 1;
    lbCount.textContent = many ? (lightboxIndex + 1) + " / " + lightboxItems.length : "";
    $("#lbPrev").hidden = !many;
    $("#lbNext").hidden = !many;
  }

  function openLightbox(index) {
    if (!lightboxItems.length) return;
    lightboxIndex = ((index % lightboxItems.length) + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
    lightbox.hidden = false;
    $("#lbClose").focus({ preventScroll: true });
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.removeAttribute("src");
    var closeBtn = $(".m-close", modalPanel);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function stepLightbox(dir) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + dir + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  /* ---------------- events ---------------- */
  filterBar.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) return;
    applyFilter(btn.getAttribute("data-filter"));
  });

  grid.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-open]");
    if (!opener) return;
    if (e.target.closest("a")) return;
    openModal(opener.getAttribute("data-open"));
  });

  modalPanel.addEventListener("click", function (e) {
    if (e.target.closest("[data-close-modal]")) { closeModal(); return; }
    var fig = e.target.closest("[data-lb]");
    if (fig) { openLightbox(parseInt(fig.getAttribute("data-lb"), 10) || 0); }
  });

  modalPanel.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var fig = e.target.closest("[data-lb]");
    if (fig && e.target === fig) {
      e.preventDefault();
      openLightbox(parseInt(fig.getAttribute("data-lb"), 10) || 0);
    }
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", function () { stepLightbox(-1); });
  $("#lbNext").addEventListener("click", function () { stepLightbox(1); });

  // focus trap inside modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!lightbox.hidden) { closeLightbox(); return; }
      if (!modal.hidden) { closeModal(); return; }
      closeMenu();
      return;
    }
    if (!lightbox.hidden) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
      return;
    }
    if (e.key === "Tab" && !modal.hidden) {
      var focusables = $$('a[href], button:not([disabled]), [tabindex="0"]', modalPanel).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modalPanel.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  /* ---------------- copy to clipboard + toast ---------------- */
  var toast = $("#toast");
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 1900);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      copyText(text).then(function () {
        showToast("已复制：" + text);
        var tag = $(".cr", btn);
        if (tag) {
          var old = tag.textContent;
          tag.textContent = "已复制 ✓";
          window.setTimeout(function () { tag.textContent = old; }, 1800);
        }
      }).catch(function () {
        showToast("复制失败，请手动复制：" + text);
      });
    });
  });

  /* ---------------- nav: scroll state, progress, active link, mobile menu ---------------- */
  var nav = $("#nav");
  var progress = $("#progress");
  var navToggle = $("#navToggle");
  var mobileMenu = $("#mobileMenu");

  function closeMenu() {
    if (!mobileMenu.classList.contains("open")) return;
    mobileMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开菜单");
  }
  navToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  });
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", function (e) {
    if (!mobileMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
  });

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    nav.classList.toggle("scrolled", y > 12);
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progress.style.width = (pct * 100).toFixed(2) + "%";
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });

  // active nav link
  var navLinks = $$("[data-nav]");
  var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute("data-nav")); }).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === id); });
  }
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.id);
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- boot ---------------- */
  renderFilters();
  renderProjects();
  initReveal();
  onScroll();
})();
