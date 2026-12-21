(function () {
  var LANG_TAG = { ko: 'KO · 한국어', zh: 'ZH · 中文', en: 'EN · English', ja: 'JA · 日本語' };

  function renderHero(container, data, state) {
    var h = data.core.hero;
    var kpiHtml = h.kpis.map(function (k) {
      var cls = 'kpi-card' + (k.tone === 'amber' ? ' amber' : '');
      return (
        '<article class="' + cls + '">' +
          '<span class="kpi-badge">' + k.badge + '</span>' +
          '<div class="metric-val">' + k.val + '</div>' +
          '<div class="metric-label">' + k.label + '</div>' +
          '<div class="metric-note">' + k.note + '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div style="max-width: 960px;">' +
        '<div class="hero-kicker-row">' +
          '<span class="hero-kicker">' + h.kicker + '</span>' +
          '<span class="hero-kicker amber">' + (LANG_TAG[state.lang] || 'KO') + '</span>' +
        '</div>' +
        '<h1>' + h.title + '</h1>' +
        '<p class="deck">' + h.deck + '</p>' +
      '</div>' +
      '<figure style="margin-top: 24px;">' +
        '<div class="img-wrap">' +
          '<img src="' + window.ChageeApp.assetBase + 'assets/hero-teahouse.jpg" alt="' + h.title + '">' +
        '</div>' +
        '<figcaption>' + h.heroCaption + '</figcaption>' +
      '</figure>' +
      '<div class="verdict-grid">' + kpiHtml + '</div>';
  }

  window.ChageeApp.components.heroAndKpi = { render: renderHero };
})();
