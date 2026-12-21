(function () {
  function buildYouthBarsSvg(lb) {
    var rowH = 42;
    var topY = 18;
    var svgH = topY + lb.vizBars.length * rowH + 12;
    var barX = 248;
    var maxW = 360; // 100% = 360px

    var rows = lb.vizBars.map(function (b, idx) {
      var y = topY + idx * rowH;
      var w = (b.val / 100) * maxW;
      return (
        '<g class="bar-group" data-tip-title="' + b.label + '" data-tip-body="' + b.val.toFixed(1) + '% (DOSM 2026)">' +
          '<text x="' + (barX - 12) + '" y="' + (y + 16) + '" text-anchor="end" font-size="13" font-weight="600" fill="#F4F8F6">' + b.label + '</text>' +
          '<rect x="' + barX + '" y="' + y + '" width="' + maxW + '" height="22" rx="6" fill="rgba(255,255,255,0.08)"/>' +
          '<rect x="' + barX + '" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="6" fill="' + b.color + '"/>' +
          '<text x="' + (barX + w + 10).toFixed(1) + '" y="' + (y + 16) + '" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#E8B056">' + b.val.toFixed(1) + '%</text>' +
        '</g>'
      );
    }).join('');

    return '<svg class="chart-svg" viewBox="0 0 680 ' + svgH + '" role="img" aria-label="' + lb.vizTitle + '">' + rows + '</svg>';
  }

  function renderLabourBand(container, data) {
    var lb = data.impact.labour;
    var statsHtml = lb.stats.map(function (s) {
      return (
        '<div class="band-stat-box">' +
          '<div class="band-stat-val">' + s.val + '</div>' +
          '<div class="band-stat-desc">' + s.desc + '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="band-grid">' +
        '<div class="band-left">' +
          '<div class="hero-numeral">' + lb.heroNum + '</div>' +
          '<p style="font-size: 16.5px; color: var(--band-ink); font-weight: 700; margin-bottom: 6px;">' + lb.heroSub + '</p>' +
          '<p style="font-size: 14px;">' + lb.heroNote + '</p>' +
        '</div>' +
        '<div class="band-right">' +
          '<h2>' + lb.heading + '</h2>' +
          '<p>' + lb.body + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="band-viz-card">' +
        '<div style="font-size: 15px; font-weight: 700; color: var(--band-ink); margin-bottom: 10px;">' + lb.vizTitle + '</div>' +
        buildYouthBarsSvg(lb) +
      '</div>' +
      '<div class="band-stat-row">' + statsHtml + '</div>' +
      '<figure style="margin-top: 36px;">' +
        '<div class="img-wrap workforce-crop">' +
          '<img src="' + window.ChageeApp.assetBase + 'assets/workforce.jpg" alt="' + lb.heading + '" loading="lazy">' +
        '</div>' +
        '<figcaption>' + lb.photoCaption + '</figcaption>' +
      '</figure>';
  }

  window.ChageeApp.components.labourBand = { render: renderLabourBand };
})();
