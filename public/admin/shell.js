// The admin frame: sidebar (bottom tabs on phones), top bar with notifications and account menu.
// Loaded with a plain <script> at the top of #app so its buttons exist before the page's own code runs.
(function () {
  "use strict";
  var P = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    tests: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    students: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
    admins: '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 20a2 2 0 0 0 4 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    panel: '<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 14v1M9 19v2M9 3v2M9 9v1"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  };
  function icon(n) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + "</svg>";
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var path = location.pathname.replace(/\.html$/, "");
  var page = /quiz/.test(path) ? "tests" : /students/.test(path) ? "students" : /admins/.test(path) ? "admins" : "home";
  function link(href, key, label) {
    return '<a href="' + href + '" data-tip="' + T(label) + '"' + (key === page ? ' aria-current="page"' : "") + ">" + icon(key) + "<span>" + label + "</span></a>";
  }

  var prefs = window.adminPrefs;
  var MODES = [["expanded", "Expanded"], ["collapsed", "Collapsed"], ["hover", "Expand on hover"]];
  var frame = document.createElement("div");
  frame.innerHTML =
    '<nav class="anav" id="anav" aria-label="Admin"><div class="anav-brand"><span class="logo" data-no-i18n>AM</span><span>Teacher area</span></div>' +
    link("/admin/dashboard", "home", "Home") + link("/admin/quizzes", "tests", "Tests") +
    link("/admin/students", "students", "Students") + link("/admin/admins", "admins", "Admins") +
    '<a class="to-site" href="/" data-tip="' + T("View website") + '">' + icon("website") + "<span>View website</span></a>" +
    '<button type="button" class="side-btn" id="side-btn" aria-label="Sidebar control" aria-haspopup="menu" aria-expanded="false">' + icon("panel") + "</button>" +
    '<div class="side-menu" id="side-menu" role="menu" hidden><p>Sidebar control</p>' +
    MODES.map(function (m) { return '<button type="button" role="menuitemradio" data-mode="' + m[0] + '"><i></i><span>' + m[1] + "</span></button>"; }).join("") + "</div>" +
    '<div class="side-resize" id="side-resize" role="separator" aria-orientation="vertical" aria-label="Resize sidebar" aria-valuemin="200" aria-valuemax="360" tabindex="0"></div></nav>' +
    '<header class="abar"><div class="abar-brand"><span class="logo" data-no-i18n>AM</span><span>Teacher area</span></div><div class="abar-right">' +
    '<button type="button" class="abar-btn" id="lang-btn" data-no-i18n lang="' + (prefs.ar ? "en" : "ar") + '" aria-label="' + (prefs.ar ? "English" : "العربية") + '">' + (prefs.ar ? "EN" : "ع") + "</button>" +
    '<button type="button" class="abar-btn" id="theme-btn"></button>' +
    '<button type="button" class="abar-btn" id="bell" aria-label="Notifications" aria-expanded="false">' + icon("bell") + '<span class="count" id="bell-count" hidden></span></button>' +
    '<button type="button" class="abar-btn account" id="account" aria-label="Account" aria-expanded="false"><span class="avatar" id="avatar" data-no-i18n></span><span class="email" id="account-email" data-no-i18n></span></button>' +
    '</div><div class="pop" id="bell-pop" hidden><div class="pop-head">Notifications</div><div id="bell-list"><p class="pop-empty">Loading…</p></div></div>' +
    '<div class="pop" id="account-pop" hidden><div class="pop-head"><b id="account-name" data-no-i18n></b><small id="account-mail" data-no-i18n></small></div>' +
    '<a class="pop-item" href="/">' + icon("website") + "View website</a>" +
    '<button type="button" class="pop-item" id="signout-btn">' + icon("out") + "Sign out</button></div></header>" +
    '<div class="toast" id="toast" role="status" hidden></div>';
  var here = document.currentScript;
  while (frame.firstChild) here.parentNode.insertBefore(frame.firstChild, here);

  var $ = function (id) { return document.getElementById(id); };
  var pops = [["bell", "bell-pop"], ["account", "account-pop"]];
  function close(except) {
    pops.forEach(function (p) { if (p[0] !== except) { $(p[1]).hidden = true; $(p[0]).setAttribute("aria-expanded", "false"); } });
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".pop,#bell,#account")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  function ago(iso) {
    var m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (m < 1) return T("just now");
    if (m < 60) return T("{0} min ago", m);
    if (m < 1440) return T("{0} h ago", Math.round(m / 60));
    return T("{0} d ago", Math.round(m / 1440));
  }
  function row(n) {
    var score = n.status === "graded" && Number(n.max_score) > 0 ? Math.round((n.score / n.max_score) * 100) + "%" : T("Needs grading");
    return '<a class="note-row' + (n.unread ? " unread" : "") + '" href="/admin/quiz-results?id=' + esc(n.quiz_id) + "&attempt=" + esc(n.id) + '">' +
      "<span><b data-no-i18n>" + esc(n.name) + "</b> " + T("submitted") + " <span data-no-i18n>" + esc(n.title) + "</span><small>" + esc(ago(n.submitted_at)) + "</small></span><em>" + esc(score) + "</em></a>";
  }

  var api = null, items = [], known = null, title = document.title;
  function showCount(n) {
    $("bell-count").hidden = !n;
    $("bell-count").textContent = n > 9 ? "9+" : n;
    document.title = (n ? "(" + n + ") " : "") + title;
  }
  function toast(text) {
    $("toast").textContent = text;
    $("toast").hidden = false;
    setTimeout(function () { $("toast").hidden = true; }, 6000);
  }
  function load() {
    if (document.visibilityState === "hidden" && known) return Promise.resolve();
    return api("/api/admin/notifications").then(function (d) {
      items = d.items || [];
      var fresh = known ? items.filter(function (n) { return n.unread && !known.has(n.id); }) : [];
      if (fresh.length) toast(fresh.length === 1 ? T("{0} just submitted {1}", fresh[0].name, fresh[0].title) : T("{0} new submissions", fresh.length));
      known = new Set(items.map(function (n) { return n.id; }));
      showCount(d.unread || 0);
      $("bell-list").innerHTML = items.length ? items.map(row).join("") : '<p class="pop-empty">No submissions yet.</p>';
      document.dispatchEvent(new CustomEvent("admin:submissions", { detail: { items: items, pending: d.pending || 0, row: row } }));
    }).catch(function () { $("bell-list").innerHTML = '<p class="pop-empty">Could not load notifications.</p>'; });
  }

  pops.forEach(function (p) {
    $(p[0]).addEventListener("click", function () {
      var open = $(p[1]).hidden;
      close(p[0]);
      $(p[1]).hidden = !open;
      $(p[0]).setAttribute("aria-expanded", String(open));
      // Opening the list marks what is shown as read.
      if (p[0] === "bell" && open && items.length && api) {
        api("/api/admin/notifications", { method: "POST", body: { upTo: items[0].submitted_at } }).then(function () { showCount(0); }).catch(function () {});
      }
    });
  });

  // ---------- theme + language ----------
  function paintTheme() {
    var dark = document.documentElement.classList.contains("dark");
    $("theme-btn").innerHTML = icon(dark ? "sun" : "moon");
    $("theme-btn").setAttribute("aria-label", T(dark ? "Switch to light mode" : "Switch to dark mode"));
  }
  paintTheme();
  new MutationObserver(paintTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  $("theme-btn").addEventListener("click", prefs.toggleTheme);
  $("lang-btn").addEventListener("click", prefs.toggleLang);

  sidebar();

  // ---------- desktop sidebar: expanded, icon rail, or rail that opens on hover ----------
  function sidebar() {
    var root = document.documentElement, nav = $("anav"), btn = $("side-btn"), menu = $("side-menu"), handle = $("side-resize");
    var mode = prefs.mode, width = prefs.width, hovering = false, menuOpen = false, frozen = false;
    var items = [].slice.call(menu.querySelectorAll("[data-mode]"));
    function isOpen() { return mode === "expanded" || (mode === "hover" && (menuOpen ? frozen : hovering)); }
    function paint() {
      var open = isOpen();
      root.classList.toggle("side-open", open);
      root.classList.toggle("side-fixed", mode === "expanded");
      root.style.setProperty("--side-w", (open ? width : 64) + "px");
      root.style.setProperty("--side-space", (mode === "expanded" ? width : 64) + "px");
      nav.querySelectorAll("[data-tip]").forEach(function (a) { if (open) a.removeAttribute("title"); else a.title = a.dataset.tip; });
      items.forEach(function (i) { i.setAttribute("aria-checked", String(i.dataset.mode === mode)); });
      handle.setAttribute("aria-valuenow", width);
    }
    function setMode(m) { mode = m; prefs.set("admin-sidebar", m); paint(); }
    function showMenu(show, refocus) {
      if (show) frozen = isOpen();
      menuOpen = show;
      menu.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
      if (!show) hovering = nav.matches(":hover") && matchMedia("(hover:hover)").matches;
      paint();
      if (show) items.filter(function (i) { return i.dataset.mode === mode; })[0].focus();
      else if (refocus) btn.focus();
    }
    nav.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") { hovering = true; paint(); } });
    nav.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") { hovering = false; paint(); } });
    btn.addEventListener("click", function () { showMenu(!menuOpen); });
    items.forEach(function (i) { i.addEventListener("click", function () { mode = i.dataset.mode; prefs.set("admin-sidebar", mode); showMenu(false, true); }); });
    menu.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
    });
    document.addEventListener("pointerdown", function (e) { if (menuOpen && !menu.contains(e.target) && !btn.contains(e.target)) showMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) showMenu(false, true);
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.code === "KeyB" && matchMedia("(min-width:761px)").matches) {
        e.preventDefault();
        setMode(mode === "expanded" ? "collapsed" : "expanded");
      }
    });

    // Resizing writes the width straight to CSS once per frame, with transitions off,
    // so the edge stays under the pointer.
    var frame = 0, x = 0;
    function apply(w) { width = Math.round(Math.min(360, Math.max(200, w))); paint(); }
    function measure() { frame = 0; apply(document.dir === "rtl" ? root.clientWidth - x : x); }
    function move(e) { x = e.clientX; if (!frame) frame = requestAnimationFrame(measure); }
    function stop() {
      if (frame) { cancelAnimationFrame(frame); measure(); }
      root.classList.remove("side-resizing");
      handle.removeEventListener("pointermove", move);
      prefs.set("admin-sidebar-width", width);
    }
    handle.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      x = e.clientX;
      handle.setPointerCapture(e.pointerId);
      root.classList.add("side-resizing");
      handle.addEventListener("pointermove", move);
    });
    handle.addEventListener("lostpointercapture", stop);
    handle.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 16 : e.key === "ArrowLeft" ? -16 : 0;
      if (!step) return;
      e.preventDefault();
      apply(width + (document.dir === "rtl" ? -step : step));
      prefs.set("admin-sidebar-width", width);
    });
    paint();
  }

  window.adminShell = {
    ready: function (admin, apiFn) {
      api = apiFn;
      $("account-name").textContent = admin.name || "";
      $("account-mail").textContent = $("account-email").textContent = admin.email || "";
      $("avatar").textContent = (admin.name || admin.email || "?").charAt(0).toUpperCase();
      load();
      setInterval(load, 30000);
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") load(); });
    },
  };
})();
