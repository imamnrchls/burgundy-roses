/**
 * LAYER 3 — THEME: BURGUNDY ROSES ("Velvet Botanical Stationery")
 * Editorial Luxury Stationery — Deep Velvet Burgundy, Warm Cotton Ivory,
 * Sage Olive & Brushed Antique Gold with Bespoke Watercolor Botanicals.
 */
(function () {
  "use strict";

  var ASSETS = {
    floralDivider: "img/burgundy-floral-divider.webp",
    waxSeal: "img/burgundy-wax-seal.webp",
    callaCascade: "img/calla-cascade.webp",
    stationeryEnvelope: "img/stationery-envelope.webp",
    heroPortrait: "img/hero.jpg"
  };

  var PETAL_COLORS = ["#6E1628", "#580E1D", "#B84D58", "#D6AEB5", "#E5D3B8"];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function imgEl(src, className, alt) {
    var img = document.createElement("img");
    img.src = src;
    if (className) img.className = className;
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function svgEl(viewBox, markup, className, width, height) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", viewBox);
    if (className) svg.setAttribute("class", className);
    if (width) svg.setAttribute("width", String(width));
    if (height) svg.setAttribute("height", String(height));
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = markup;
    return svg;
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function getPairNames(data) {
    var mempelai = (data && data.mempelai) || {};
    var wanita = (mempelai.wanita && mempelai.wanita.nama_panggilan) || "Alya";
    var pria = (mempelai.pria && mempelai.pria.nama_panggilan) || "Rafa";
    return {
      first: wanita,
      second: pria,
      combined: wanita + " & " + pria
    };
  }

  function formatWeddingDate(data) {
    if (data && data.tanggal_teks) return data.tanggal_teks;
    var iso =
      (data && data.tanggal_utama) ||
      (data && Array.isArray(data.acara) && data.acara[0] && (data.acara[0].tanggal_iso || data.acara[0].mulai));
    if (!iso) return "";
    var d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta"
    });
  }

  function buildNamesHeading(tagName, className, data, id) {
    var pair = getPairNames(data);
    var heading = el(tagName, className);
    if (id) heading.id = id;
    heading.setAttribute("data-pf-names", "");
    heading.append(
      el("span", "pf-name-first", pair.first),
      el("span", "pf-name-amp", " & "),
      el("span", "pf-name-second", pair.second)
    );
    return heading;
  }

  function splitLetters(target) {
    if (!target || target.dataset.pfSplit === "1") return;
    var fullText = (target.textContent || "").replace(/\s+/g, " ").trim();
    if (!fullText) return;
    target.setAttribute("aria-label", fullText);
    target.dataset.pfSplit = "1";

    var walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null);
    var textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    var idx = 0;
    textNodes.forEach(function (textNode) {
      var raw = textNode.textContent;
      if (!raw) return;
      var frag = document.createDocumentFragment();
      var chars = Array.from(raw);
      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        var span = document.createElement("span");
        span.className = ch === " " ? "ch ch--space" : "ch";
        span.style.setProperty("--i", idx++);
        span.setAttribute("aria-hidden", "true");
        span.textContent = ch;
        frag.appendChild(span);
      }
      textNode.replaceWith(frag);
    });
  }

  /* Long names (e.g. "Sebastian") must stay on one line: shrink each names heading until its names fit. */
  function textWidth(node) {
    var range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect().width;
  }
  /* The heading can be shrink-to-fit, so measure the room its parent leaves, not the heading itself. */
  function availableWidth(heading) {
    var parent = heading.parentElement || heading;
    var cs = getComputedStyle(parent);
    return parent.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
  }
  function fitNameHeading(heading) {
    heading.style.fontSize = "";
    var size = parseFloat(getComputedStyle(heading).fontSize);
    var names = heading.querySelectorAll(".pf-name-first, .pf-name-second");
    for (var n = 0; n < 14 && size > 20; n++) {
      var over = false;
      for (var i = 0; i < names.length; i++) {
        if (textWidth(names[i]) > availableWidth(heading) * 0.94) over = true;
      }
      if (!over) break;
      size = Math.floor(size * 0.92);
      heading.style.fontSize = size + "px";
    }
  }
  function fitHeroNames() {
    document.querySelectorAll("[data-pf-names]").forEach(fitNameHeading);
  }
  window.addEventListener("resize", fitHeroNames);
  /* Names can be set after load (preview names, RSVP link) and the script font loads late: refit on both. */
  var fitQueued = false;
  function queueFit() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(function () { fitQueued = false; fitHeroNames(); });
  }
  window.addEventListener("load", queueFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFit);
  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var t = records[i].target;
        var node = t.nodeType === 1 ? t : t.parentElement;
        if (node && node.closest && node.closest("[data-pf-names]") && !(records[i].attributeName === "style")) { queueFit(); return; }
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  }

  function updateAllCoupleNames(detail) {
    var first = (detail && detail.wanita) || "Alya";
    var second = (detail && detail.pria) || "Rafa";

    document.querySelectorAll("[data-pf-names]").forEach(function (node) {
      var a = node.querySelector(".pf-name-first");
      var b = node.querySelector(".pf-name-second");
      if (a && b) {
        a.textContent = first;
        b.textContent = second;
      } else {
        node.textContent = first + " & " + second;
      }
    });

    var heroNames = document.getElementById("pf-hero-names");
    if (heroNames && !prefersReducedMotion()) {
      delete heroNames.dataset.pfSplit;
      splitLetters(heroNames);
    }
    fitHeroNames();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeroNames);
  }

  /* ---------- Ornaments (Unified Bespoke Watercolor & Artisanal Stationery Media) ---------- */
  var ornaments = {
    botanicalScene: function (placement) {
      var scene = el("div", "pf-botanical-scene pf-botanical-scene--" + placement);
      scene.setAttribute("aria-hidden", "true");

      if (placement === "hero") {
        var portrait = imgEl(ASSETS.heroPortrait, "br-stationery-portrait", "");
        portrait.loading = "eager";
        scene.appendChild(portrait);
      }

      var frame = svgEl(
        "0 0 400 600",
        '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
          '<path class="br-frame-outer" pathLength="100" d="M200 2 C220 2 223 10 247 10 H351 Q351 35 384 39 V561 Q351 565 351 590 H247 C223 590 220 598 200 598" stroke-width="1.6"/>' +
          '<path class="br-frame-outer" pathLength="100" d="M200 2 C180 2 177 10 153 10 H49 Q49 35 16 39 V561 Q49 565 49 590 H153 C177 590 180 598 200 598" stroke-width="1.6"/>' +
          '<path class="br-frame-inner" pathLength="100" d="M200 10 C216 10 223 18 247 18 H343 Q347 40 376 46 V554 Q347 560 343 582 H247 C223 582 216 590 200 590" stroke-width=".75"/>' +
          '<path class="br-frame-inner" pathLength="100" d="M200 10 C184 10 177 18 153 18 H57 Q53 40 24 46 V554 Q53 560 57 582 H153 C177 582 184 590 200 590" stroke-width=".75"/>' +
          '<path class="br-frame-scroll br-frame-scroll--top" pathLength="100" d="M32 79 Q34 54 63 45 Q76 40 73 32 Q70 27 64 32" stroke-width="1.1"/>' +
          '<path class="br-frame-scroll br-frame-scroll--top" pathLength="100" d="M368 79 Q366 54 337 45 Q324 40 327 32 Q330 27 336 32" stroke-width="1.1"/>' +
          '<path class="br-frame-scroll br-frame-scroll--bottom" pathLength="100" d="M32 521 Q34 546 63 555 Q76 560 73 568 Q70 573 64 568" stroke-width="1.1"/>' +
          '<path class="br-frame-scroll br-frame-scroll--bottom" pathLength="100" d="M368 521 Q366 546 337 555 Q324 560 327 568 Q330 573 336 568" stroke-width="1.1"/>' +
        '</g>',
        "pf-scene-frame br-stationery-frame"
      );
      frame.setAttribute("preserveAspectRatio", "none");

      var floral = imgEl(ASSETS.callaCascade, "br-stationery-floral", "");
      floral.loading = "eager";
      scene.append(frame, floral);
      return scene;
    },

    /* Bespoke Watercolor Burgundy Rose & Hellebore Botanical Divider */
    dividerImg: function () {
      var img = imgEl(ASSETS.floralDivider, "pf-divider-img", "");
      img.setAttribute("aria-hidden", "true");
      return img;
    },

    cornerFloral: function (pos) {
      var safePos = pos === "tr" || pos === "bl" || pos === "br" ? pos : "tl";
      var img = imgEl(ASSETS.callaCascade, "pf-corner pf-corner--" + safePos, "");
      img.setAttribute("aria-hidden", "true");
      return img;
    },

    /* Artisanal Studio-Macro Hand-Poured Crimson & Gold Rose Wax Seal */
    waxSealImg: function () {
      var img = imgEl(ASSETS.waxSeal, "pf-wax-seal", "");
      img.loading = "eager";
      img.setAttribute("aria-hidden", "true");
      return img;
    },

    /* Arched Cameo fallback if a couple photo is omitted */
    portraitCameo: function (arg1, arg2, arg3) {
      var role = "couple";
      var initial = "A";
      if (arg3 !== undefined) {
        initial = arg1;
        role = arg3;
      } else if (/^(pria|wanita|bride|groom|couple|guest)$/i.test(String(arg1 || ""))) {
        role = arg1;
        initial = arg2 || "A";
      } else if (String(arg1 || "").length <= 3 && arg2) {
        initial = arg1;
        role = arg2;
      } else {
        role = arg1 || "couple";
        initial = arg2 || "A";
      }

      var safeRole = String(role).toLowerCase().replace(/[^a-z0-9_-]/g, "") || "couple";
      var safeInitial = String(initial || "A").trim().slice(0, 3).toUpperCase();
      var cameo = el("div", "pf-cameo pf-cameo--" + safeRole);
      cameo.setAttribute("aria-hidden", "true");

      var crestSvg = svgEl(
        "0 0 180 220",
        '<path d="M90 14 C132 14, 166 48, 166 94 L166 202 L14 202 L14 94 C14 48, 48 14, 90 14 Z" fill="none" stroke="#C4A168" stroke-width="1" opacity="0.7"/>' +
        '<path d="M90 22 C127 22, 158 53, 158 94 L158 194 L22 194 L22 94 C22 53, 53 22, 90 22 Z" fill="none" stroke="#580E1D" stroke-width="0.65" opacity="0.28"/>' +
        '<path d="M46 176 Q90 168 134 176" fill="none" stroke="#C4A168" stroke-width="0.8" opacity="0.55"/>',
        "pf-cameo-crest"
      );

      var roleLabel =
        safeRole === "pria" || safeRole === "groom"
          ? "The Groom"
          : (safeRole === "wanita" || safeRole === "bride" ? "The Bride" : "Beloved");

      cameo.append(
        crestSvg,
        el("span", "pf-cameo-initial", safeInitial),
        el("span", "pf-cameo-tag", roleLabel)
      );
      return cameo;
    },

    laceFrame: function (contentEl) {
      var frame = el("div", "pf-lace-frame" + (contentEl ? " pf-lace-frame--wrapped" : ""));
      var divider = ornaments.dividerImg();
      divider.classList.add("pf-closing-divider");
      frame.appendChild(divider);
      if (contentEl) {
        var inner = el("div", "pf-lace-inner");
        inner.appendChild(contentEl);
        frame.appendChild(inner);
      }
      return frame;
    },

    divider: function () {
      return ornaments.dividerImg();
    },

    /* Clean Editorial Monogram flanked by whisper-thin antique gold hairlines */
    monogram: function (initials) {
      var box = el("div", "pf-monogram");
      box.setAttribute("aria-label", "Monogram " + (initials || ""));
      var letters = el("span", "pf-monogram-letters", initials || "A & R");
      letters.setAttribute("data-lk-initials", "");
      box.append(letters);
      return box;
    },

    photoFrame: function (contentEl) {
      var wrap = el("div", "pf-arch-card pf-frame-wrap");
      if (contentEl) wrap.append(contentEl);
      return wrap;
    },

    portraitPlaceholder: function (initial, nickname) {
      return ornaments.portraitCameo(initial, nickname, "couple");
    },

    closingEmblem: function (initials) {
      var wrap = el("div", "pf-closing-emblem");
      var seal = el("span", "pf-closing-seal");
      seal.appendChild(ornaments.waxSealImg());
      var letters = el("span", "pf-closing-initials", initials || "A & R");
      letters.setAttribute("data-lk-initials", "");
      wrap.append(seal, letters);
      return wrap;
    }
  };

  /* ---------- Opener (Cover & Gate) ---------- */
  var opener = {
    render: function (container, data, guestOrLabels, onOpenOrHooks) {
      if (!container) return;

      var guestName = "Tamu Undangan";
      var onOpen = typeof onOpenOrHooks === "function" ? onOpenOrHooks : null;

      if (typeof guestOrLabels === "string") {
        guestName = guestOrLabels.trim() || "Tamu Undangan";
      } else if (onOpenOrHooks && typeof onOpenOrHooks === "object") {
        guestName = (onOpenOrHooks.guestName && String(onOpenOrHooks.guestName).trim()) || "Tamu Undangan";
        onOpen = onOpenOrHooks.onOpen;
      }

      var backdrop = el("div", "pf-cover-backdrop");
      backdrop.setAttribute("aria-hidden", "true");

      var envelope = imgEl(ASSETS.stationeryEnvelope, "br-cover-envelope", "");
      envelope.loading = "eager";
      backdrop.appendChild(envelope);

      var card = el("div", "pf-cover-card");
      var scene = ornaments.botanicalScene("cover");
      var content = el("div", "pf-cover-content");

      var names = buildNamesHeading("h1", "pf-cover-names", data);
      var dateStr = formatWeddingDate(data);
      var dateEl = el("p", "pf-cover-date", dateStr);

      var guestBox = el("div", "pf-cover-guest");
      guestBox.append(
        el("p", "pf-cover-to", "Kepada Yth. Bapak/Ibu/Saudara/i"),
        el("p", "pf-cover-guest-name", guestName)
      );

      var actions = el("div", "pf-cover-actions");
      var openBtn = el("button", "pf-open-btn pf-shine");
      openBtn.type = "button";
      openBtn.setAttribute("aria-label", "Buka Undangan");

      var sealWrap = el("span", "pf-open-seal");
      sealWrap.setAttribute("aria-hidden", "true");
      var initials = el("span", "br-cover-initials", (data && data.inisial) || "A & R");
      initials.setAttribute("data-lk-initials", "");
      sealWrap.append(ornaments.waxSealImg(), initials);

      var openLabel = el("span", "pf-open-label", "Buka Undangan");
      openBtn.append(sealWrap, openLabel);
      if (typeof onOpen === "function") {
        openBtn.addEventListener("click", onOpen);
      }

      actions.append(openBtn);
      content.appendChild(names);
      if (dateStr) content.appendChild(dateEl);

      var flourish = ornaments.dividerImg();
      flourish.classList.add("pf-cover-flourish");
      flourish.loading = "eager";
      content.appendChild(flourish);
      content.append(guestBox, actions);

      card.append(scene, content);
      container.replaceChildren(backdrop, card);
    },

    open: function (container, doneOrOpts) {
      var done = typeof doneOrOpts === "function"
        ? doneOrOpts
        : (doneOrOpts && typeof doneOrOpts.onComplete === "function" ? doneOrOpts.onComplete : function () {});

      if (!container) {
        done();
        return;
      }
      if (container.dataset.opening === "1") return;
      container.dataset.opening = "1";

      container.querySelectorAll("button").forEach(function (btn) {
        btn.disabled = true;
      });

      if (prefersReducedMotion()) {
        done();
        return;
      }

      container.classList.add("is-opening");

      var settled = false;
      var timer = null;
      function finish() {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        container.removeEventListener("animationend", onAnimEnd);
        done();
      }

      function onAnimEnd(e) {
        if (e.target === container) {
          finish();
        }
      }

      container.addEventListener("animationend", onAnimEnd);
      timer = setTimeout(finish, 750);
    }
  };

  /* ---------- Desktop Sticky Aside (>=960px) ---------- */
  var aside = {
    render: function (container, data) {
      if (!container) return;

      var velvet = el("div", "pf-aside-velvet");
      velvet.setAttribute("aria-hidden", "true");

      var filigreeSvg =
        '<path d="M4 44 C4 18, 18 4, 44 4" fill="none" stroke="#EADBC3" stroke-width="0.9" opacity="0.48"/>' +
        '<path d="M10 32 C10 17, 17 10, 32 10" fill="none" stroke="#C4A168" stroke-width="0.7" opacity="0.34"/>';

      ["tl", "tr", "bl", "br"].forEach(function (pos) {
        velvet.appendChild(svgEl("0 0 48 48", filigreeSvg, "pf-aside-filigree pf-aside-filigree--" + pos));
      });

      var card = el("div", "pf-aside-card");
      var scene = ornaments.botanicalScene("aside");

      var copy = el("div", "pf-aside-copy");
      var envelope = imgEl(ASSETS.stationeryEnvelope, "br-aside-envelope", "");
      envelope.loading = "eager";
      var names = buildNamesHeading("h2", "pf-aside-names", data);

      var dateStr = formatWeddingDate(data);
      var cityStr = (data && data.kota) || "";
      var dateEl = el("p", "pf-aside-meta", dateStr);
      var cityEl = el("p", "pf-aside-city", cityStr);

      copy.append(envelope, names);
      if (dateStr) copy.appendChild(dateEl);
      if (cityStr) copy.appendChild(cityEl);

      card.append(scene, copy);
      container.replaceChildren(velvet, card);
    }
  };

  /* ---------- Motion Enhancements ---------- */
  var activeParallaxCleanup = null;

  function enhanceMotion(root, reducedMotion) {
    var scope = root && typeof root.querySelector === "function" ? root : document;
    var isReduced = typeof reducedMotion === "boolean" ? reducedMotion : prefersReducedMotion();

    if (isReduced) return;

    // 1. Letter-by-letter Hero Name Reveal
    var heroNames =
      scope.querySelector("#pf-hero-names") ||
      document.getElementById("pf-hero-names") ||
      scope.querySelector("#pembuka .lk-couple-headline");
    if (heroNames) {
      splitLetters(heroNames);
    }

    // 2. Refined Hero Ambient Layers: Glasshouse Sunlight, Champagne Gold Motes & Outer-Margin Petals
    var heroEl =
      scope.querySelector(".pf-hero") ||
      scope.querySelector("#pembuka") ||
      document.getElementById("pembuka");
    if (heroEl) {
      if (!heroEl.querySelector(".br-hero-ambient")) {
        var ambient = el("div", "br-hero-ambient");
        ambient.setAttribute("aria-hidden", "true");

        ambient.appendChild(el("span", "br-sunbeam"));

        var moteSpecs = [
          { x: "18%", y: "26%", s: "4px", dur: "12s", delay: "-2s", dx: "16px", dy: "-38px" },
          { x: "82%", y: "22%", s: "3.5px", dur: "14s", delay: "-6s", dx: "-18px", dy: "-42px" },
          { x: "14%", y: "62%", s: "3px", dur: "15s", delay: "-9s", dx: "22px", dy: "-48px" },
          { x: "86%", y: "54%", s: "4.5px", dur: "13s", delay: "-4s", dx: "-14px", dy: "-36px" },
          { x: "72%", y: "78%", s: "3.5px", dur: "16s", delay: "-11s", dx: "-20px", dy: "-44px" }
        ];
        moteSpecs.forEach(function (m) {
          var mote = el("i", "br-mote");
          mote.style.setProperty("--x", m.x);
          mote.style.setProperty("--y", m.y);
          mote.style.setProperty("--s", m.s);
          mote.style.setProperty("--dur", m.dur);
          mote.style.setProperty("--delay", m.delay);
          mote.style.setProperty("--dx", m.dx);
          mote.style.setProperty("--dy", m.dy);
          ambient.appendChild(mote);
        });

        var heroPetalSpecs = [
          { x: "11%", s: "10px", dur: "15s", delay: "-3s", drift: "26px", c: "#8B263B" },
          { x: "86%", s: "9px", dur: "17s", delay: "-9s", drift: "-28px", c: "#B84D58" },
          { x: "20%", s: "8px", dur: "19s", delay: "-13s", drift: "22px", c: "#D6AEB5" },
          { x: "78%", s: "10px", dur: "16s", delay: "-6s", drift: "-22px", c: "#6E1628" }
        ];
        heroPetalSpecs.forEach(function (hp) {
          var pEl = el("i", "br-hero-petal");
          pEl.style.setProperty("--x", hp.x);
          pEl.style.setProperty("--s", hp.s);
          pEl.style.setProperty("--dur", hp.dur);
          pEl.style.setProperty("--delay", hp.delay);
          pEl.style.setProperty("--drift", hp.drift);
          pEl.style.setProperty("--c", hp.c);
          ambient.appendChild(pEl);
        });

        heroEl.insertBefore(ambient, heroEl.firstChild);
      }

      // 3. Hero Scroll Parallax
      var depthNodes = Array.prototype.slice.call(heroEl.querySelectorAll("[data-depth]"));
      if (depthNodes.length) {
        if (typeof activeParallaxCleanup === "function") {
          activeParallaxCleanup();
        }
        var ticking = false;
        var updateParallax = function () {
          ticking = false;
          var maxH = heroEl.offsetHeight || window.innerHeight || 700;
          var y = Math.max(0, Math.min(window.scrollY || window.pageYOffset || 0, maxH));
          for (var i = 0; i < depthNodes.length; i++) {
            var node = depthNodes[i];
            var depth = parseFloat(node.getAttribute("data-depth")) || 0;
            node.style.transform = "translate3d(0, " + (y * depth).toFixed(1) + "px, 0)";
          }
        };
        var onScroll = function () {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateParallax);
          }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        activeParallaxCleanup = function () {
          window.removeEventListener("scroll", onScroll);
        };
      }
    }

    // 4. Falling Velvet Rose Petals in #penutup
    var penutup = scope.querySelector("#penutup") || document.getElementById("penutup");
    if (penutup) {
      var petalsHost = penutup.querySelector(".pf-petals");
      if (!petalsHost) {
        petalsHost = el("div", "pf-petals");
        petalsHost.setAttribute("aria-hidden", "true");
        penutup.appendChild(petalsHost);
      }
      if (!petalsHost.children.length) {
        for (var p = 0; p < 14; p++) {
          var petal = el("i");
          petal.style.setProperty("--x", Math.round(Math.random() * 94 + 3) + "%");
          petal.style.setProperty("--s", (8 + Math.random() * 8).toFixed(1) + "px");
          petal.style.setProperty("--dur", (8 + Math.random() * 6).toFixed(1) + "s");
          petal.style.setProperty("--delay", (-Math.random() * 12).toFixed(1) + "s");
          petal.style.setProperty("--drift", Math.round(Math.random() * 72 - 36) + "px");
          petal.style.setProperty("--c", PETAL_COLORS[p % PETAL_COLORS.length]);
          petalsHost.appendChild(petal);
        }
      }
    }

    // 5. Shared Viewport Observer — pause off-screen ambient animations for 60fps
    var ambientSections = [
      heroEl,
      scope.querySelector("#acara") || document.getElementById("acara"),
      scope.querySelector("#galeri") || document.getElementById("galeri"),
      penutup
    ].filter(Boolean);

    ambientSections.forEach(function (sec) {
      if (typeof IntersectionObserver === "function") {
        if (sec.dataset.brAmbientObs === "1") return;
        sec.dataset.brAmbientObs = "1";
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            sec.classList.toggle("is-live", entry.isIntersecting);
            if (sec === penutup) {
              sec.classList.toggle("live", entry.isIntersecting);
            }
          });
        }, { threshold: 0.05 });
        obs.observe(sec);
      } else {
        sec.classList.add("is-live");
        if (sec === penutup) sec.classList.add("live");
      }
    });
  }

  document.addEventListener("lk:names-updated", function (e) {
    updateAllCoupleNames(e && e.detail);
  });

  window.LKThemes.register("burgundy-roses", {
    id: "burgundy-roses",
    name: "Burgundy Roses",
    assets: ASSETS,

    tokens: {
      bg: "#F5EFE6",
      surface: "#FAF7F2",
      burgundy: "#580E1D",
      burgundyMid: "#6E1628",
      burgundyDeep: "#320610",
      burgundyNight: "#180308",
      olive: "#566348",
      oliveDeep: "#3D4832",
      ink: "#2A1B1D",
      inkMuted: "#614D50",
      rose: "#B54D58",
      blush: "#D6AEB5",
      gold: "#B89458",
      goldLight: "#E8D7BC",
      fontDidone: '"Bodoni Moda", "Didot", Georgia, serif',
      fontDisplay: '"Cormorant Garamond", Georgia, serif',
      fontScript: '"Pinyon Script", cursive',
      fontBody: '"Plus Jakarta Sans", system-ui, sans-serif'
    },

    labels: {
      credit_line: "Dirangkai, ditulis, dan disegel dengan sepenuh hati oleh",
      open_button: "Buka Undangan",
      skip_button: "Lewati",
      couple_title: "Mempelai",
      events_title: "Waktu & Tempat",
      dress_code_title: "Dress Code",
      story_title: "Kisah Kami",
      gallery_title: "Galeri",
      rsvp_title: "Konfirmasi Kehadiran",
      wishes_title: "Doa & Ucapan",
      gift_title: "Tanda Kasih",
      closing_title: "Terima Kasih",
      closing: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
      closing_signoff: "Kami yang berbahagia,",
      to_prefix: "Kepada Yth. Bapak/Ibu/Saudara/i"
    },

    section_order: [
      "pembuka",
      "ayat",
      "mempelai",
      "acara",
      "dresscode",
      "cerita",
      "galeri",
      "hadiah",
      "rsvp",
      "penutup"
    ],

    opener: opener,
    aside: aside,
    ornaments: ornaments,
    enhanceMotion: enhanceMotion
  });
})();
