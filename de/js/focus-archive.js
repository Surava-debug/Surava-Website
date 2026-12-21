/* ===================================================================
   COMPANY IN FOCUS: ARCHIVE. This is the ONLY place you edit.
   Add a new entry at the top whenever a new company goes into focus,
   and set the old one to status "past" with an end date and outcome.
   Newest entries are shown first automatically.

   Fields:
     company   name shown in bold
     ticker    e.g. "NASDAQ: MRNA"
     status    "current" or "past"
     from      "YYYY-MM" when it went into focus
     to        "YYYY-MM" when it left focus ("" while current)
     until     optional, current only: "YYYY-MM-DD" planned end of the focus.
               Shows "Time frame" on the card and an "Event ends soon" tag
               in the last 14 days. The "why" text is not shown on the current card.
     why       1-2 sentences: why it caught our attention
     homeTitle / homeText  optional: shorter wording for the homepage card
     chart     optional, for past companies: frozen chart image of the focus period,
               e.g. "/assets/charts/de/moderna-support-levels.png". Current companies
               get a live chart automatically.
     outcome   1-2 sentences: what happened. Facts, never a buy/sell view.
               Leave "" while it is still current.
     link      page to read more (markets.html while current,
               an Insights article later), or ""
     analysis  optional "Explore our analysis" box next to the card, one
               entry per key date (opens on click):
               [{ date: "Sat, 24 Oct", event: "...", text: "...",
                  url: "/insights/..." or "" for not written yet,
                  conclusion: true once the article's conclusion is published
                              (button then reads "Read the analysis & the conclusion") }]
   =================================================================== */
const focusArchive = [
  {
    company: "Moderna",
    ticker: "NASDAQ: MRNA",
    priceData: "/data/prices/mrna-1d.json",
    status: "past",
    from: "2026-10",
    to: "2026-11",
    chart: "/assets/charts/de/moderna-q3-earnings.png",
    why: "Sein Krebsimpfstoff senkte das Risiko, dass das Melanom zurückkehrt. Die Aktie verdoppelte sich an einem Tag.",
    homeTitle: "Eine Aktie, die sich mit einer einzigen Schlagzeile zweistellig bewegen kann.",
    homeText: "Ihr Kurs hängt an der Krebsimpfstoff-Pipeline, deshalb können Studiendaten und Quartalszahlen ihn stark in beide Richtungen bewegen.",
    outcome: "Starke Studiendaten und ein überraschender Q3-Gewinn, doch nach dem Analyst Day fiel die Aktie zurück.",
    link: "/de/insights/insight-07-moderna-q3-earnings.html",
    analysis: [
      {
        id: "analysis-esmo-2026",
        date: "Sa, 24. Okt.",
        event: "Phase-3-Melanomdaten am ESMO",
        text: "Der Impfstoff wirkt, aber wie gut? Unser verständlicher Blick vor den Daten.",
        url: "/de/insights/insight-05-moderna-hazard-ratio.html"
      },
      {
        id: "analysis-leak-2026",
        date: "Fr, 30. Okt.",
        event: "Unser Fazit zum Daten-Leak",
        text: "Die Daten sickerten zwei Tage zu früh durch, und der Ausverkauf kam früher. Was die Zahlen zeigten und wo die Aktie Halt fand.",
        url: "/de/insights/insight-06-moderna-conclusion.html"
      },
      {
        id: "analysis-q3-2026",
        date: "Fr, 6. Nov.",
        event: "Q3-2026-Ergebnisse",
        text: "Ein überraschender Gewinn, eine höhere Prognose und eine Aktie, die trotzdem fiel. Unser Blick auf das Quartal.",
        url: "/de/insights/insight-07-moderna-q3-earnings.html"
      }
    ]
  }
];

(function () {
  var grid = document.getElementById('focus-archive-grid');
  if (!grid) return;
  var MF = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  var TO = ' bis ', SINCE = 'Seit ', CLOSED = '. Berichterstattung abgeschlossen.';
  function month(ym) { var p = ym.split('-'); return { m: MF[+p[1] - 1], y: p[0] }; }
  function period(f) {
    var a = month(f.from);
    if (f.status === 'current' || !f.to) return SINCE + a.m + ' ' + a.y;
    var b = month(f.to);
    return (a.y === b.y ? a.m : a.m + ' ' + a.y) + TO + b.m + ' ' + b.y + CLOSED;
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }

  var items = focusArchive.slice().sort(function (a, b) {
    if (a.status !== b.status) return a.status === 'current' ? -1 : 1;
    return (b.from || '').localeCompare(a.from || '');
  });

  // One block per company: name, period, why / what happened, then its articles by key date
  grid.innerHTML = items.map(function (f) {
    var slug = String(f.company).toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return '' +
      '<article class="fa-company" id="focus-' + slug + '">' +
        '<h3>' + esc(f.company) + ' <span class="focus-ticker">' + esc(f.ticker) + '</span></h3>' +
        '<p class="fa-period">' + period(f) + '</p>' +
        '<div class="fa-cols">' +
          '<div><p class="fa-k">Warum wir hingeschaut haben</p><p>' + esc(f.why) + '</p></div>' +
          (f.outcome ? '<div><p class="fa-k">Was passiert ist</p><p>' + esc(f.outcome) + '</p></div>' : '') +
        '</div>' +
        (f.analysis && f.analysis.length ? '<ol class="fa-dates">' + f.analysis.map(function (a) {
          return '<li' + (a.id ? ' id="' + esc(a.id) + '"' : '') + '>' +
            '<span class="fa-d">' + esc(a.date) + '</span>' +
            '<div><p class="fa-ev">' + (a.url ? '<a href="' + esc(a.url) + '">' + esc(a.event) + '</a>' : esc(a.event)) + '</p>' +
            '<p>' + esc(a.text) + '</p>' +
            (a.url ? '' : '<span class="fa-soon">Demnächst</span>') + '</div>' +
          '</li>';
        }).join('') + '</ol>' : '') +
      '</article>';
  }).join('') +
  '<div class="fa-next"><p>Das nächste Unternehmen erscheint hier, sobald uns etwas auffällt.</p></div>';
})();
