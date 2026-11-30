/* Shared site chrome and page renderers.
   Content lives in /assets/data/*.json; edit those (or run scripts/build-photos.py) to update the site. */
(function () {
  "use strict";

  // ---- Edit these ----------------------------------------------------------
  var CONFIG = {
    name: "Fisher Madsen",
    linkedin: "https://www.linkedin.com/in/fisher-madsen-2390692a5/",
    instagram: "https://www.instagram.com/fishermadsenmedia/",
    // Free key from https://web3forms.com (enter the email you want inquiries sent to)
    formKey: "YOUR_ACCESS_KEY_HERE"
  };
  var NAV = [
    ["/", "Home", "home"],
    ["/photography/", "Photography", "photography"],
    ["/writing/", "Writing", "writing"],
    ["/media/", "Other work", "media"],
    ["/about/", "About", "about"],
    ["/resume/", "Résumé", "resume"]
  ];
  // --------------------------------------------------------------------------

  var ICON = {
    camera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>'
  };
  var GRADS = [
    "linear-gradient(135deg,#5cc6f5,#0e7fc9)",
    "linear-gradient(135deg,#8be04e,#2f9a38)",
    "linear-gradient(135deg,#6fe0d6,#0a8a9a)",
    "linear-gradient(135deg,#7aa8ff,#3b57c4)",
    "linear-gradient(135deg,#9be7ff,#3aa0e6)",
    "linear-gradient(135deg,#b6ec6a,#4fb946)"
  ];
  var RATIOS = ["4/5", "3/2", "1/1", "3/4", "5/4", "2/3"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function getJSON(path) {
    return fetch(path).then(function (r) { if (!r.ok) throw new Error(path); return r.json(); });
  }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(iso || "");
    if (!m) return "";
    return new Date(+m[1], +m[2] - 1, +(m[3] || 1)).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }
  function bestSrc(p) { return p.thumb || p.src || ""; }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var k = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[k];
      a[k] = t;
    }
    return a;
  }

  // ---- Chrome --------------------------------------------------------------
  var page = document.body.getAttribute("data-page") || "";

  function buildChrome() {
    var h = $("#site-header");
    if (h) {
      h.className = "site-header";
      h.innerHTML =
        '<a class="skip" href="#main">Skip to content</a>' +
        '<div class="wrap"><div class="chrome glass">' +
        '<a class="brand" href="/"><span class="orb"></span>' + esc(CONFIG.name) + "</a>" +
        '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
        '<nav id="nav" aria-label="Main">' +
        NAV.map(function (n) {
          return '<a href="' + n[0] + '"' + (n[2] === (page === "article" ? "writing" : page) ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
        }).join("") +
        '</nav>' +
        '<div class="social">' +
        '<a href="' + CONFIG.linkedin + '" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.55h.06c.53-.95 1.82-1.95 3.75-1.95 4 0 4.75 2.5 4.75 5.8V21h-4v-5.2c0-1.25-.02-2.85-1.8-2.85s-2.06 1.36-2.06 2.76V21h-4z"/></svg></a>' +
        '<a href="' + CONFIG.instagram + '" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none"/></svg></a>' +
        '</div></div></div>';
      var btn = $(".menu-btn", h), nav = $("#nav", h);
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open);
      });
    }
    var f = $("#site-footer");
    if (f) {
      f.className = "site-footer";
      f.innerHTML =
        '<div class="wrap"><div class="chrome glass"><div><strong>' + esc(CONFIG.name) + "</strong><br><small>Journalist · Photographer<br>© " +
        new Date().getFullYear() + "</small></div><nav aria-label=\"Footer\">" +
        NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("") +
        '</nav></div></div>';
    }
    var b = document.createElement("div");
    b.className = "bubbles";
    b.setAttribute("aria-hidden", "true");
    [[64, 8, 28], [30, 24, 22], [96, 44, 36], [44, 62, 26], [72, 84, 32]].forEach(function (s, i) {
      var el = document.createElement("span");
      el.style.cssText = "width:" + s[0] + "px;height:" + s[0] + "px;left:" + s[1] + "%;animation-duration:" + s[2] + "s;animation-delay:-" + (i * 3.7) + "s";
      b.appendChild(el);
    });
    document.body.insertBefore(b, document.body.firstChild);

    watch(document);
  }

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 }) : null;
  // Fade elements in as they scroll into view (call again after rendering new content)
  function watch(root) {
    root.querySelectorAll(".reveal:not(.in)").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  // ---- Shared renderers ----------------------------------------------------
  function placeholder(i, label) {
    return '<div class="ph" style="background:' + GRADS[i % GRADS.length] + ";aspect-ratio:" + RATIOS[i % RATIOS.length] + '">' +
      ICON.camera + (label ? "<span>" + esc(label) + "</span>" : "") + "</div>";
  }
  function storyCard(s) {
    var thumb = s.thumb ? '<a class="shot" href="' + esc(s.url) + '" rel="noopener" tabindex="-1" aria-hidden="true"><img loading="lazy" src="' + esc(imgPath(s.thumb)) + '" alt=""></a>' : "";
    var title = s.url ? '<a href="' + esc(s.url) + '" rel="noopener">' + esc(s.title) + "</a>" : esc(s.title);
    return '<article class="story glass reveal' + (thumb ? " has-shot" : "") + '">' + thumb + '<div class="text"><div class="top">' +
      '<span class="pill">' + esc(s.outlet) + "</span>" +
      (s.type ? "<span>" + esc(s.type) + "</span>" : "") +
      (s.date ? "<span>" + fmtDate(s.date) + "</span>" : "") +
      (s.sample ? '<span class="pill sample">Sample</span>' : "") +
      "</div><h3>" + title + "</h3>" +
      (s.summary ? "<p>" + esc(s.summary) + "</p>" : "") +
      '<div class="links">' + (s.url ? '<a class="go" href="' + esc(s.url) + '" rel="noopener">Read the story →</a>' : "") +
      (s.also || []).map(function (a) { return '<a class="go also" href="' + esc(a.url) + '" rel="noopener">' + esc(a.text || "Also on " + a.label) + " →</a>"; }).join("") + "</div></div></article>";
  }
  function galleryCard(g, i) {
    var cover = (g.photos || []).filter(function (p) { return bestSrc(p); })[0];
    var count = (g.photos || []).filter(function (p) { return p.src; }).length;
    return '<a class="card glass gallery-card reveal" href="/photography/#' + esc(g.slug) + '"><div class="cover">' +
      (cover ? '<img loading="lazy" src="/' + esc(bestSrc(cover).replace(/^\//, "")) + '" alt="' + esc(cover.alt || g.title) + '">' : placeholder(i)) +
      '</div><div class="body"><h3>' + esc(g.title) + "</h3>" +
      (g.blurb ? "<p>" + esc(g.blurb) + "</p>" : "") +
      '<p class="more">' + (count ? count + " photos" : "Coming soon") + " →</p></div></a>";
  }
  // One entry per section (Sports, Other), combining any sub-galleries inside it
  function sectionsOf(gs) {
    var out = [];
    gs.forEach(function (g) {
      var name = g.section || g.title;
      var s = out.filter(function (x) { return x.title === name; })[0];
      if (!s) { s = { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: name, section: name, photos: [], subs: [] }; out.push(s); }
      s.photos = s.photos.concat(g.photos || []);
      if (g.title !== name) s.subs.push(g);
    });
    return out;
  }
  function imgPath(p) { return "/" + String(p).replace(/^\//, ""); }

  function mediaCard(m, i) {
    var icons = { Podcast: ICON.mic, Video: ICON.play, Social: ICON.share, "Published photos": ICON.camera };
    var thumb = m.embed ? '<iframe loading="lazy" src="' + esc(m.embed) + '" title="' + esc(m.title) + '" allowfullscreen></iframe>'
      : m.thumb ? '<img loading="lazy" src="' + esc(imgPath(m.thumb)) + '" alt="">'
      : (icons[m.kind] || ICON.play);
    var head = m.url ? '<a href="' + esc(m.url) + '" rel="noopener">' + esc(m.title) + "</a>" : esc(m.title);
    return '<article class="card glass media-card reveal in"><div class="thumb" style="background:' + GRADS[i % GRADS.length] + '">' + thumb + "</div>" +
      '<div class="body"><div class="top"><span class="pill">' + esc(m.kind) + "</span></div>" +
      "<h3>" + head + "</h3>" + (m.description ? "<p>" + esc(m.description) + "</p>" : "") + "</div></article>";
  }

  // ---- Scrolling strips ----------------------------------------------------
  // Nothing moves on its own: visitors swipe, drag or use the arrows.
  // Each strip starts at a random item and loops in both directions.
  function reel(el, items) {
    if (!el || !items.length) return;
    var from = Math.floor(Math.random() * items.length);
    var cycle = items.slice(from).concat(items.slice(0, from)).join("");
    // Three copies in a row; we stay in the middle one so there is always more on both sides.
    // The outer copies are hidden from keyboards and screen readers.
    var spare = cycle.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');
    el.innerHTML = spare + cycle + spare;
    var drag = null, dragged = false;
    function copyWidth() { return el.children[items.length].offsetLeft - el.children[0].offsetLeft; }
    // Jump by exactly one copy: looks identical, so the visitor never reaches an end
    function recentre(low, high) {
      var w = copyWidth(), x = el.scrollLeft, shift = 0;
      if (w <= 0) return;
      if (x < w * low) shift = w;
      else if (x >= w * high) shift = -w;
      if (shift) { el.scrollLeft = x + shift; if (drag) drag.from += shift; }
    }

    // Click and drag with a mouse (touch screens and trackpads scroll natively)
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, from: el.scrollLeft };
      dragged = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) { dragged = true; el.classList.add("dragging"); }
      if (dragged) { el.scrollLeft = drag.from - dx; recentre(0.5, 2.5); }
    });
    window.addEventListener("pointerup", function () { drag = null; el.classList.remove("dragging"); });
    el.addEventListener("click", function (e) { if (dragged) { e.preventDefault(); dragged = false; } }, true);
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });

    // Arrow buttons
    [["prev", -1, "‹", "Scroll back"], ["next", 1, "›", "Scroll forward"]].map(function (a) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "reel-arrow " + a[0];
      b.textContent = a[2];
      b.setAttribute("aria-label", a[3] + ": " + el.getAttribute("aria-label"));
      b.addEventListener("click", function () {
        recentre(1, 2); // back to the middle copy before gliding
        el.scrollBy({ left: a[1] * el.clientWidth * 0.7, behavior: "smooth" });
      });
      el.parentNode.appendChild(b);
    });
    el.addEventListener("scroll", function () { recentre(0.5, 2.5); }, { passive: true });
    // Start at the beginning of the middle copy, once widths are known
    el.scrollLeft = copyWidth();
    window.addEventListener("load", function () { el.scrollLeft = copyWidth(); });
  }

  // ---- Pages ---------------------------------------------------------------
  function home() {
    getJSON("/assets/data/media.json").then(function (d) {
      var el = $("#home-other");
      if (!el) return;
      var picks = ["Podcast", "Video", "Published photos"].map(function (k) {
        return (d.items || []).filter(function (m) { return m.kind === k; })[0];
      }).filter(Boolean);
      el.insertAdjacentHTML("afterbegin", picks.map(mediaCard).join(""));
    }).catch(function () {});
    getJSON("/assets/data/photos.json").then(function (d) {
      var gs = d.galleries || [];
      // The homepage shows sports only; everything else stays on the Photography page
      var sports = sectionsOf(gs).filter(function (s) { return s.title === "Sports"; });
      var mixed = [];
      sports.forEach(function (s) {
        s.photos.forEach(function (p) { if (bestSrc(p)) mixed.push({ p: p, s: s }); });
      });
      mixed = shuffle(mixed);
      reel($("#reel-photos"), mixed.map(function (x) {
        return '<a class="shot" href="/photography/#' + esc(x.s.slug) + '"><img loading="lazy" src="' + esc(imgPath(bestSrc(x.p))) + '"' +
          (x.p.w ? ' width="' + x.p.w + '" height="' + x.p.h + '"' : "") + ' alt="' + esc(x.p.alt || x.s.title + " photo") + '"></a>';
      }));
      var el = $("#home-galleries");
      if (el) { el.innerHTML = sports.reduce(function (a, s) { return a.concat(s.subs.length ? s.subs : [s]); }, []).map(galleryCard).join(""); watch(el); }
    }).catch(function () {});
    getJSON("/assets/data/writing.json").then(function (d) {
      reel($("#reel-writing"), (d.items || []).filter(function (s) { return s.thumb && s.url; }).map(function (s) {
        return '<a class="tile" href="' + esc(s.url) + '" rel="noopener"><img loading="lazy" src="' + esc(imgPath(s.thumb)) + '" alt="">' +
          "<span><small>" + esc(s.outlet) + "</small><b>" + esc(s.title) + "</b></span></a>";
      }));
      var el = $("#home-writing");
      if (el) { el.innerHTML = (d.items || []).slice().slice(0, 3).map(storyCard).join(""); watch(el); }
    }).catch(function () {});
  }

  function photography() {
    var chipsEl = $("#chips"), grid = $("#grid"), intro = $("#intro");
    getJSON("/assets/data/photos.json").then(function (d) {
      var gs = d.galleries || [];
      var current = "all";
      var shown = [];
      var orders = {};
      var secs = sectionsOf(gs);
      // Section chips first, then any sub-galleries made from folders inside a section
      var views = secs.concat(secs.reduce(function (a, s) { return a.concat(s.subs); }, []));

      function total(g) { return (g.photos || []).filter(function (p) { return p.src; }).length; }
      function chip(slug, label, n) {
        return '<li><button class="chip" data-slug="' + esc(slug) + '" aria-pressed="' + (slug === current) + '">' + esc(label) + (n ? "<small>" + n + "</small>" : "") + "</button></li>";
      }
      function render() {
        var chosen = views.filter(function (x) { return x.slug === current; })[0];
        var from = chosen ? [chosen] : secs;
        var list = orders[current];
        if (!list) {
          list = [];
          from.forEach(function (g) { (g.photos || []).forEach(function (p) { list.push({ p: p, g: g }); }); });
          list = orders[current] = shuffle(list);
        }
        shown = list;
        intro.textContent = (chosen && chosen.blurb) || "";
        grid.innerHTML = list.map(function (x, i) {
          var src = bestSrc(x.p);
          return '<button class="photo reveal in" data-i="' + i + '" aria-label="Open photo' + (x.p.caption ? ": " + esc(x.p.caption) : "") + '">' +
            (src ? '<img loading="lazy" src="' + esc(imgPath(src)) + '"' + (x.p.w ? ' width="' + x.p.w + '" height="' + x.p.h + '"' : "") + ' alt="' + esc(x.p.alt || x.p.caption || x.g.title) + '">' : placeholder(i, "Photo coming soon")) +
            (x.p.caption ? '<div class="cap">' + esc(x.p.caption) + "</div>" : "") + "</button>";
        }).join("") || '<p class="empty glass">Photos coming soon.</p>';
        Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (c) {
          c.setAttribute("aria-pressed", c.getAttribute("data-slug") === current);
        });
      }
      function pick(slug) {
        current = slug;
        history.replaceState(null, "", slug === "all" ? location.pathname : "#" + slug);
        render();
      }

      var everything = secs.reduce(function (n, g) { return n + total(g); }, 0);
      chipsEl.innerHTML = chip("all", "All", everything) + secs.map(function (g) { return chip(g.slug, g.title, total(g)); }).join("") +
        secs.filter(function (s) { return s.subs.length; }).map(function (s) {
          return '<li class="chip-break" aria-hidden="true"></li><li class="chip-label">' + esc(s.title) + "</li>" +
            s.subs.map(function (g) { return chip(g.slug, g.title, total(g)); }).join("");
        }).join("");
      chipsEl.addEventListener("click", function (e) {
        var b = e.target.closest(".chip");
        if (b) pick(b.getAttribute("data-slug"));
      });
      var h = location.hash.slice(1);
      if (views.some(function (g) { return g.slug === h; })) current = h;
      render();

      // Lightbox
      var lb = $("#lightbox"), lbFig = $("#lb-fig"), idx = 0, opener = null;
      function show(i) {
        idx = (i + shown.length) % shown.length;
        var x = shown[idx], src = bestSrc(x.p);
        var full = x.p.src || src;
        lbFig.innerHTML = (full ? '<img src="' + esc(imgPath(full)) + '" alt="' + esc(x.p.alt || x.p.caption || x.g.title) + '">'
          : '<div class="ph-big" style="background:' + GRADS[idx % GRADS.length] + '">Photo coming soon</div>') +
          '<figcaption>' + esc(x.p.caption || x.g.title) + "</figcaption>";
      }
      function open(i) { opener = document.activeElement; show(i); lb.classList.add("open"); $(".close", lb).focus(); document.body.style.overflow = "hidden"; }
      function close() { lb.classList.remove("open"); document.body.style.overflow = ""; if (opener) opener.focus(); }
      grid.addEventListener("click", function (e) {
        var b = e.target.closest(".photo");
        if (b) open(+b.getAttribute("data-i"));
      });
      $(".close", lb).addEventListener("click", close);
      $(".prev", lb).addEventListener("click", function () { show(idx - 1); });
      $(".next", lb).addEventListener("click", function () { show(idx + 1); });
      lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(idx - 1);
        if (e.key === "ArrowRight") show(idx + 1);
      });
    }).catch(function () { grid.innerHTML = '<p class="empty glass">Couldn\'t load the galleries. Try refreshing.</p>'; });
  }

  function writing() {
    var chipsEl = $("#chips"), list = $("#list");
    getJSON("/assets/data/writing.json").then(function (d) {
      var items = (d.items || []).slice();
      var types = [];
      items.forEach(function (s) { if (s.outlet && types.indexOf(s.outlet) < 0) types.push(s.outlet); });
      var current = "All";
      function render() {
        var shown = items.filter(function (s) { return current === "All" || s.outlet === current; });
        list.innerHTML = shown.map(storyCard).join("") || '<p class="empty glass">Nothing here yet.</p>';
        watch(list);
        Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-t") === current); });
      }
      chipsEl.innerHTML = ["All"].concat(types).map(function (t) { return '<li><button class="chip" data-t="' + esc(t) + '" aria-pressed="' + (t === current) + '">' + esc(t) + "</button></li>"; }).join("");
      chipsEl.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) { current = b.getAttribute("data-t"); render(); } });
      render();
    }).catch(function () { list.innerHTML = '<p class="empty glass">Couldn\'t load the stories. Try refreshing.</p>'; });
  }

  function media() {
    var chipsEl = $("#chips"), grid = $("#grid");
    getJSON("/assets/data/media.json").then(function (d) {
      var items = d.items || [];
      var kinds = [];
      items.forEach(function (m) { if (m.kind && kinds.indexOf(m.kind) < 0) kinds.push(m.kind); });
      var current = "All";
      function render() {
        grid.innerHTML = items.filter(function (m) { return current === "All" || m.kind === current; }).map(mediaCard).join("") || '<p class="empty glass">Nothing here yet.</p>';
        Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-t") === current); });
      }
      chipsEl.innerHTML = ["All"].concat(kinds).map(function (t) { return '<li><button class="chip" data-t="' + esc(t) + '" aria-pressed="' + (t === current) + '">' + esc(t) + "</button></li>"; }).join("");
      chipsEl.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) { current = b.getAttribute("data-t"); render(); } });
      render();
    }).catch(function () { grid.innerHTML = '<p class="empty glass">Couldn\'t load media. Try refreshing.</p>'; });
  }

  function book() {
    var form = $("#book-form"), note = $("#note");
    function say(kind, msg) { note.className = "notice show " + kind; note.textContent = msg; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (CONFIG.formKey === "YOUR_ACCESS_KEY_HERE") {
        say("info", "This form isn't connected yet. Add your Web3Forms access key in assets/site.js and it will start sending inquiries to your email.");
        return;
      }
      var data = new FormData(form);
      data.append("access_key", CONFIG.formKey);
      data.append("subject", "New photo inquiry from " + (data.get("name") || "the website"));
      var btn = $("button[type=submit]", form);
      btn.disabled = true;
      fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.success) { form.reset(); say("ok", "Thanks! Your request is in, and you'll hear back soon."); }
          else say("err", "Something went wrong sending that. Please try again in a moment.");
        })
        .catch(function () { say("err", "Couldn't reach the server. Please check your connection and try again."); })
        .then(function () { btn.disabled = false; });
    });
  }

  buildChrome();
  var pages = { home: home, photography: photography, writing: writing, media: media, book: book };
  if (pages[page]) pages[page]();
})();
