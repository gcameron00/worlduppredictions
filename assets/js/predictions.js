/*
 * predictions.js — renders the prediction form, validates it, and persists
 * answers to localStorage. Because this is a static site (Cloudflare Pages) with
 * no backend yet, players export their picks as a JSON file to submit. A future
 * iteration can POST `collect()` to a Cloudflare Pages Function / Worker.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "wc2026.predictions.v1";
  var WC = window.WC;

  // -------- persistence --------
  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  var state = load();
  state.player = state.player || { name: "", email: "" };
  state.groups = state.groups || {};   // { A: { "Mexico": 1, ... } }
  state.knockout = state.knockout || {}; // champion, runnerUp, third, sf1..sf4
  state.bonus = state.bonus || {};       // goldenBoot, totalGoals
  state.meta = state.meta || {};

  // -------- helpers --------
  function teamOptions(selected) {
    var opts = '<option value="">— select —</option>';
    WC.allTeams().slice().sort().forEach(function (t) {
      var sel = t === selected ? " selected" : "";
      opts += '<option value="' + t + '"' + sel + ">" + WC.flag(t) + " " + t + "</option>";
    });
    return opts;
  }

  function setStatus(msg, ok) {
    var s = document.getElementById("save-status");
    if (!s) return;
    s.textContent = msg;
    s.className = "save-status" + (ok ? " ok" : "");
  }

  function persist() {
    state.meta.updatedAt = new Date().toISOString();
    save(state);
    setStatus("Saved ✓ " + completeness(), true);
  }

  function completeness() {
    var groupsDone = WC.GROUPS.filter(function (g) {
      var picks = state.groups[g.id] || {};
      return Object.keys(picks).length === 4 && validGroup(g.id);
    }).length;
    return "(" + groupsDone + "/12 groups ranked)";
  }

  // -------- group rendering --------
  function validGroup(gid) {
    var picks = state.groups[gid] || {};
    var vals = WC.GROUPS.find(function (g) { return g.id === gid; }).teams
      .map(function (t) { return picks[t]; })
      .filter(Boolean);
    return new Set(vals).size === vals.length;
  }

  function renderGroups() {
    var mount = document.getElementById("groups");
    if (!mount) return;
    var html = WC.GROUPS.map(function (g) {
      var rows = g.teams.map(function (t) {
        var cur = (state.groups[g.id] || {})[t] || "";
        var sel = [1, 2, 3, 4].map(function (n) {
          return '<option value="' + n + '"' + (cur == n ? " selected" : "") + ">" +
            (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : "4th") + "</option>";
        }).join("");
        return '<div class="team-row">' +
          '<span class="team-flag">' + WC.flag(t) + "</span>" +
          '<span class="team-name">' + t + "</span>" +
          '<select class="pos-select" data-group="' + g.id + '" data-team="' + t + '">' +
          '<option value="">Position</option>' + sel + "</select>" +
          "</div>";
      }).join("");
      return '<div class="card group-card" id="group-' + g.id + '">' +
        "<h3><span>Group " + g.id + '</span><span class="group-badge">' + g.id + "</span></h3>" +
        rows + "</div>";
    }).join("");
    mount.innerHTML = '<div class="group-grid">' + html + "</div>";

    mount.querySelectorAll(".pos-select").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var gid = sel.getAttribute("data-group");
        var team = sel.getAttribute("data-team");
        state.groups[gid] = state.groups[gid] || {};
        if (sel.value) state.groups[gid][team] = Number(sel.value);
        else delete state.groups[gid][team];
        flagDuplicates(gid);
        persist();
      });
    });
    WC.GROUPS.forEach(function (g) { flagDuplicates(g.id); });
  }

  function flagDuplicates(gid) {
    var counts = {};
    var selects = document.querySelectorAll('.pos-select[data-group="' + gid + '"]');
    selects.forEach(function (s) { if (s.value) counts[s.value] = (counts[s.value] || 0) + 1; });
    selects.forEach(function (s) {
      s.classList.toggle("dup", s.value && counts[s.value] > 1);
    });
  }

  // -------- knockout + bonus rendering --------
  function bindSelect(id, store, key) {
    var sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = teamOptions(store[key]);
    sel.addEventListener("change", function () {
      store[key] = sel.value;
      persist();
    });
  }

  function bindInput(id, store, key) {
    var inp = document.getElementById(id);
    if (!inp) return;
    if (store[key] != null) inp.value = store[key];
    inp.addEventListener("input", function () {
      store[key] = inp.value;
      persist();
    });
  }

  function renderKnockout() {
    if (!document.getElementById("champion")) return;
    bindSelect("champion", state.knockout, "champion");
    bindSelect("runnerUp", state.knockout, "runnerUp");
    bindSelect("third", state.knockout, "third");
    bindSelect("sf1", state.knockout, "sf1");
    bindSelect("sf2", state.knockout, "sf2");
    bindSelect("sf3", state.knockout, "sf3");
    bindSelect("sf4", state.knockout, "sf4");
    bindSelect("goldenBoot", state.bonus, "goldenBoot");
    bindInput("totalGoals", state.bonus, "totalGoals");
    bindInput("playerName", state.player, "name");
    bindInput("playerEmail", state.player, "email");
  }

  // -------- export / import / clear --------
  function collect() {
    return {
      schema: "wc2026.predictions.v1",
      player: state.player,
      groups: state.groups,
      knockout: state.knockout,
      bonus: state.bonus,
      meta: state.meta
    };
  }

  function download() {
    var data = JSON.stringify(collect(), null, 2);
    var blob = new Blob([data], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var who = (state.player.name || "player").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    a.href = url;
    a.download = "wc2026-predictions-" + who + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        state.player = data.player || state.player;
        state.groups = data.groups || {};
        state.knockout = data.knockout || {};
        state.bonus = data.bonus || {};
        persist();
        renderGroups();
        renderKnockout();
        setStatus("Imported ✓ " + completeness(), true);
      } catch (e) {
        setStatus("Could not read that file.", false);
      }
    };
    reader.readAsText(file);
  }

  function wireActions() {
    var exp = document.getElementById("export-btn");
    if (exp) exp.addEventListener("click", download);

    var imp = document.getElementById("import-input");
    if (imp) imp.addEventListener("change", function () {
      if (imp.files && imp.files[0]) importFile(imp.files[0]);
    });

    var clr = document.getElementById("clear-btn");
    if (clr) clr.addEventListener("click", function () {
      if (!confirm("Clear all your predictions on this device? This cannot be undone.")) return;
      localStorage.removeItem(STORAGE_KEY);
      state.player = { name: "", email: "" };
      state.groups = {}; state.knockout = {}; state.bonus = {}; state.meta = {};
      renderGroups();
      renderKnockout();
      setStatus("Cleared.", false);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.WC) return;
    renderGroups();
    renderKnockout();
    wireActions();
    setStatus(state.meta.updatedAt ? "Loaded saved picks " + completeness() : "No picks saved yet.",
      !!state.meta.updatedAt);
  });
})();
