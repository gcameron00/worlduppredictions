/*
 * data.js — Tournament data for the World Cup 2026 prediction pool.
 *
 * IMPORTANT: The group assignments below are a PROVISIONAL draw built from the
 * official FIFA World Cup 2026 format (48 teams, 12 groups of 4). They are a
 * best-effort placeholder so the front end is fully functional. Before opening
 * the pool, replace the `teams` in each group with the official FIFA draw from
 * https://www.fifa.com/ and flip DRAW_CONFIRMED to true to hide the banner.
 *
 * This is a plain global (window.WC) so it works with no build step / no modules.
 */
(function () {
  "use strict";

  // Flip to true once the groups below match the official FIFA draw.
  var DRAW_CONFIRMED = false;

  // Host nations (FIFA pre-seeded: Mexico A1, Canada B1, USA D1).
  var HOSTS = ["Mexico", "Canada", "United States"];

  // 16 host venues across the three nations.
  var VENUES = [
    { city: "Mexico City", country: "Mexico", stadium: "Estadio Azteca" },
    { city: "Guadalajara", country: "Mexico", stadium: "Estadio Akron" },
    { city: "Monterrey", country: "Mexico", stadium: "Estadio BBVA" },
    { city: "Toronto", country: "Canada", stadium: "BMO Field" },
    { city: "Vancouver", country: "Canada", stadium: "BC Place" },
    { city: "Atlanta", country: "United States", stadium: "Mercedes-Benz Stadium" },
    { city: "Boston", country: "United States", stadium: "Gillette Stadium" },
    { city: "Dallas", country: "United States", stadium: "AT&T Stadium" },
    { city: "Houston", country: "United States", stadium: "NRG Stadium" },
    { city: "Kansas City", country: "United States", stadium: "Arrowhead Stadium" },
    { city: "Los Angeles", country: "United States", stadium: "SoFi Stadium" },
    { city: "Miami", country: "United States", stadium: "Hard Rock Stadium" },
    { city: "New York / New Jersey", country: "United States", stadium: "MetLife Stadium" },
    { city: "Philadelphia", country: "United States", stadium: "Lincoln Financial Field" },
    { city: "San Francisco Bay Area", country: "United States", stadium: "Levi's Stadium" },
    { city: "Seattle", country: "United States", stadium: "Lumen Field" }
  ];

  // 12 groups, A–L. Each group has 4 teams. Order within a group is the seeded
  // slot (e.g. A1 = Mexico). Flags use ISO country names for the emoji helper.
  var GROUPS = [
    { id: "A", teams: ["Mexico", "Croatia", "Ghana", "Saudi Arabia"] },
    { id: "B", teams: ["Canada", "Belgium", "Ecuador", "Qatar"] },
    { id: "C", teams: ["Argentina", "Norway", "Egypt", "New Zealand"] },
    { id: "D", teams: ["United States", "Switzerland", "Ivory Coast", "Jordan"] },
    { id: "E", teams: ["France", "Uruguay", "Senegal", "Uzbekistan"] },
    { id: "F", teams: ["Brazil", "Netherlands", "Japan", "South Africa"] },
    { id: "G", teams: ["Spain", "Colombia", "South Korea", "Panama"] },
    { id: "H", teams: ["England", "Austria", "Cameroon", "Curacao"] },
    { id: "I", teams: ["Portugal", "Morocco", "Australia", "Cape Verde"] },
    { id: "J", teams: ["Germany", "Paraguay", "Tunisia", "Haiti"] },
    { id: "K", teams: ["Italy", "Iran", "Algeria", "Honduras"] },
    { id: "L", teams: ["Denmark", "Nigeria", "Scotland", "Jamaica"] }
  ];

  // Knockout structure for World Cup 2026: 32 teams advance.
  // Top 2 of each group (24) + 8 best third-placed teams -> Round of 32.
  var KNOCKOUT_ROUNDS = [
    { id: "R32", name: "Round of 32", teams: 32, matches: 16 },
    { id: "R16", name: "Round of 16", teams: 16, matches: 8 },
    { id: "QF", name: "Quarter-finals", teams: 8, matches: 4 },
    { id: "SF", name: "Semi-finals", teams: 4, matches: 2 },
    { id: "F3", name: "Third-place play-off", teams: 2, matches: 1 },
    { id: "F", name: "Final", teams: 2, matches: 1 }
  ];

  var KEY_DATES = [
    { label: "Opening match", date: "2026-06-11", note: "Estadio Azteca, Mexico City" },
    { label: "Group stage", date: "2026-06-11 – 2026-06-27", note: "72 matches" },
    { label: "Round of 32", date: "2026-06-28 – 2026-07-03", note: "" },
    { label: "Round of 16", date: "2026-07-04 – 2026-07-07", note: "" },
    { label: "Quarter-finals", date: "2026-07-09 – 2026-07-11", note: "" },
    { label: "Semi-finals", date: "2026-07-14 – 2026-07-15", note: "" },
    { label: "Third-place play-off", date: "2026-07-18", note: "Miami" },
    { label: "Final", date: "2026-07-19", note: "MetLife Stadium, New York/New Jersey" }
  ];

  // Minimal country -> flag emoji map for the teams used above.
  var FLAGS = {
    "Mexico": "🇲🇽", "Canada": "🇨🇦", "United States": "🇺🇸", "Argentina": "🇦🇷",
    "France": "🇫🇷", "Brazil": "🇧🇷", "Spain": "🇪🇸", "England": "🏴", "Portugal": "🇵🇹",
    "Germany": "🇩🇪", "Italy": "🇮🇹", "Denmark": "🇩🇰", "Croatia": "🇭🇷", "Belgium": "🇧🇪",
    "Norway": "🇳🇴", "Switzerland": "🇨🇭", "Uruguay": "🇺🇾", "Netherlands": "🇳🇱",
    "Colombia": "🇨🇴", "Austria": "🇦🇹", "Morocco": "🇲🇦", "Paraguay": "🇵🇾", "Iran": "🇮🇷",
    "Nigeria": "🇳🇬", "Ghana": "🇬🇭", "Ecuador": "🇪🇨", "Egypt": "🇪🇬", "Ivory Coast": "🇨🇮",
    "Senegal": "🇸🇳", "Japan": "🇯🇵", "South Korea": "🇰🇷", "Cameroon": "🇨🇲",
    "Australia": "🇦🇺", "Tunisia": "🇹🇳", "Algeria": "🇩🇿", "Scotland": "🏴",
    "Saudi Arabia": "🇸🇦", "Qatar": "🇶🇦", "New Zealand": "🇳🇿", "Jordan": "🇯🇴",
    "Uzbekistan": "🇺🇿", "South Africa": "🇿🇦", "Panama": "🇵🇦", "Curacao": "🇨🇼",
    "Cape Verde": "🇨🇻", "Haiti": "🇭🇹", "Honduras": "🇭🇳", "Jamaica": "🇯🇲"
  };

  function flag(team) {
    return FLAGS[team] || "🏳️";
  }

  // Build the flat group-stage match list (each team plays the other 3 in its group).
  function groupMatches() {
    var matches = [];
    GROUPS.forEach(function (g) {
      var t = g.teams;
      var pairs = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2]];
      pairs.forEach(function (p, i) {
        matches.push({
          group: g.id,
          matchday: i < 2 ? 1 : i < 4 ? 2 : 3,
          home: t[p[0]],
          away: t[p[1]]
        });
      });
    });
    return matches;
  }

  window.WC = {
    DRAW_CONFIRMED: DRAW_CONFIRMED,
    HOSTS: HOSTS,
    VENUES: VENUES,
    GROUPS: GROUPS,
    KNOCKOUT_ROUNDS: KNOCKOUT_ROUNDS,
    KEY_DATES: KEY_DATES,
    FLAGS: FLAGS,
    flag: flag,
    groupMatches: groupMatches,
    allTeams: function () {
      return GROUPS.reduce(function (acc, g) { return acc.concat(g.teams); }, []);
    }
  };
})();
