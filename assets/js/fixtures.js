/*
 * fixtures.js — renders the groups, the venue list, key dates and the full
 * group-stage match list on the Fixtures page from window.WC.
 */
(function () {
  "use strict";
  var WC = window.WC;

  function renderGroups() {
    var mount = document.getElementById("fx-groups");
    if (!mount) return;
    mount.innerHTML = '<div class="group-grid">' + WC.GROUPS.map(function (g) {
      var rows = g.teams.map(function (t) {
        return '<div class="team-row"><span class="team-flag">' + WC.flag(t) +
          '</span><span class="team-name">' + t + "</span></div>";
      }).join("");
      return '<div class="card group-card"><h3><span>Group ' + g.id +
        '</span><span class="group-badge">' + g.id + "</span></h3>" + rows + "</div>";
    }).join("") + "</div>";
  }

  function renderMatches() {
    var mount = document.getElementById("fx-matches");
    if (!mount) return;
    var byDay = { 1: [], 2: [], 3: [] };
    WC.groupMatches().forEach(function (m) { byDay[m.matchday].push(m); });
    mount.innerHTML = [1, 2, 3].map(function (d) {
      var rows = byDay[d].map(function (m) {
        return "<tr><td>" + m.group + "</td><td>" + WC.flag(m.home) + " " + m.home +
          '</td><td class="muted">v</td><td>' + WC.flag(m.away) + " " + m.away + "</td></tr>";
      }).join("");
      return "<h3>Matchday " + d + "</h3><table><thead><tr><th>Grp</th><th>Home</th><th></th><th>Away</th></tr></thead><tbody>" +
        rows + "</tbody></table>";
    }).join("");
  }

  function renderVenues() {
    var mount = document.getElementById("fx-venues");
    if (!mount) return;
    var rows = WC.VENUES.map(function (v) {
      return "<tr><td>" + WC.flag(v.country) + " " + v.city + "</td><td>" + v.stadium +
        '</td><td class="muted">' + v.country + "</td></tr>";
    }).join("");
    mount.innerHTML = "<table><thead><tr><th>City</th><th>Stadium</th><th>Country</th></tr></thead><tbody>" +
      rows + "</tbody></table>";
  }

  function renderDates() {
    var mount = document.getElementById("fx-dates");
    if (!mount) return;
    var rows = WC.KEY_DATES.map(function (k) {
      return "<tr><td>" + k.label + "</td><td>" + k.date + '</td><td class="muted">' +
        (k.note || "") + "</td></tr>";
    }).join("");
    mount.innerHTML = "<table><thead><tr><th>Stage</th><th>Dates</th><th>Notes</th></tr></thead><tbody>" +
      rows + "</tbody></table>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.WC) return;
    renderGroups();
    renderMatches();
    renderVenues();
    renderDates();
  });
})();
