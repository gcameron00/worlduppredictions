/*
 * main.js — shared header/nav/footer rendering and small helpers.
 * Loaded on every page. No framework, no build step.
 */
(function () {
  "use strict";

  var NAV = [
    { href: "/", label: "Home" },
    { href: "/predictions/", label: "Make Predictions" },
    { href: "/fixtures/", label: "Fixtures" },
    { href: "/scoring/", label: "Scoring" },
    { href: "/about/", label: "About" }
  ];

  function currentPath() {
    var p = window.location.pathname;
    if (p.length > 1 && p.charAt(p.length - 1) !== "/") p += "/";
    return p;
  }

  function renderChrome() {
    var path = currentPath();

    var nav = NAV.map(function (item) {
      var active = item.href === path ? ' class="active"' : "";
      return '<a href="' + item.href + '"' + active + ">" + item.label + "</a>";
    }).join("");

    var header =
      '<header class="site-header"><div class="container">' +
      '<a class="brand" href="/">⚽ WC2026 Pool</a>' +
      '<nav class="site-nav" aria-label="Primary">' + nav + "</nav>" +
      "</div></header>";

    var year = "2026";
    var footer =
      '<footer class="site-footer"><div class="container">' +
      "World Cup 2026 Company Prediction Pool · " + year + " · " +
      'Static site on Cloudflare Pages · ' +
      'Predictions are stored in your browser.' +
      "</div></footer>";

    var headerMount = document.getElementById("site-header");
    var footerMount = document.getElementById("site-footer");
    if (headerMount) headerMount.outerHTML = header;
    if (footerMount) footerMount.outerHTML = footer;
  }

  // Show the provisional-draw banner on data-driven pages when not confirmed.
  function renderDrawBanner() {
    var mount = document.getElementById("draw-banner");
    if (!mount || !window.WC) return;
    if (window.WC.DRAW_CONFIRMED) { mount.remove(); return; }
    mount.className = "banner";
    mount.innerHTML =
      "⚠️ <strong>Provisional draw.</strong> Group assignments are placeholders " +
      "built from the official FIFA WC2026 format. Verify against the official " +
      'FIFA draw before the pool opens (see <a href="/about/">About</a>).';
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    renderDrawBanner();
  });

  // Tiny shared helper namespace.
  window.UI = {
    el: function (tag, attrs, html) {
      var node = document.createElement(tag);
      if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
      if (html != null) node.innerHTML = html;
      return node;
    }
  };
})();
