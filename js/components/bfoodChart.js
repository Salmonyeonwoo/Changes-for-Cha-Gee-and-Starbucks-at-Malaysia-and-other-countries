(function () {
  function buildAnnualSvg(cfg) {
    var baseY = 310;
    var scale = 0.31; // 800 * 0.31 = 248px
    var grid = [0, 200, 400, 600, 800].map(function (v) {
      var y = baseY - v * scale;
      var stroke = v === 0 ? '#0F1D19' : '#C5D3CE';
      var dash = v === 0 ? '' : ' stroke-dasharray="4 4"';
      return '<line x1="72" y1="' + y + '" x2="670" y2="' + y + '" stroke="' + stroke + '" stroke-width="' + (v === 0 ? 1.5 : 1) + '"' + dash + '/>' +
        '<text x="62" y="' + (y + 4) + '" text-anchor="end" class="tick-label">' + v + '</text>';
    }).join('');

    var groups = cfg.annual.map(function (d, idx) {
      var gx = 128 + idx * 190;
      var revH = d.rev * scale;
      var lossH = d.loss * scale;
      return (
        '<g class="bar-group" data-tip-title="' + d.label + ' (' + d.sub + ')" data-tip-body="' + d.tip + '">' +
          '<rect x="' + gx + '" y="' + (baseY - revH).toFixed(1) + '" width="52" height="' + revH.toFixed(1) + '" rx="5" fill="#145348"/>' +
          '<text x="' + (gx + 26) + '" y="' + (baseY - revH - 8).toFixed(1) + '" text-anchor="middle" class="val-label">' + d.rev.toFixed(1) + '</text>' +
          '<rect x="' + (gx + 60) + '" y="' + (baseY - lossH).toFixed(1) + '" width="52" height="' + lossH.toFixed(1) + '" rx="5" fill="#B8791E"/>' +
          '<text x="' + (gx + 86) + '" y="' + (baseY - lossH - 8).toFixed(1) + '" text-anchor="middle" class="val-label" fill="#7A4B08">−' + d.loss.toFixed(1) + '</text>' +
          '<text x="' + (gx + 56) + '" y="338" text-anchor="middle" class="cat-label">' + d.label + '</text>' +
          '<text x="' + (gx + 56) + '" y="358" text-anchor="middle" class="tick-label">' + d.sub + '</text>' +
        '</g>'
      );
    }).join('');

    return (
      '<svg class="chart-svg" viewBox="0 0 700 375" role="img" aria-label="' + cfg.title + '">' +
        '<rect x="382" y="10" width="13" height="13" rx="3" fill="#145348"/>' +
        '<text x="401" y="21" class="legend-label">' + cfg.legendRev + '</text>' +
        '<rect x="546" y="10" width="13" height="13" rx="3" fill="#B8791E"/>' +
        '<text x="565" y="21" class="legend-label">' + cfg.legendLoss + '</text>' +
        '<text x="16" y="38" class="tick-label">' + cfg.unit + '</text>' +
        grid + groups +
      '</svg>'
    );
  }

  function buildQuarterSvg(cfg) {
    var zeroY = 148;
    var scale = 11.5; // -15 -> +172.5px below zero
    var ticks = [5, 0, -5, -10, -15].map(function (v) {
      var y = zeroY - v * scale;
      var stroke = v === 0 ? '#0F1D19' : '#C5D3CE';
      var dash = v === 0 ? '' : ' stroke-dasharray="4 4"';
      return '<line x1="80" y1="' + y + '" x2="660" y2="' + y + '" stroke="' + stroke + '" stroke-width="' + (v === 0 ? 1.8 : 1) + '"' + dash + '/>' +
        '<text x="68" y="' + (y + 4) + '" text-anchor="end" class="tick-label">' + (v > 0 ? '+' + v : v) + '</text>';
    }).join('');

    var groups = cfg.quarterly.map(function (d, idx) {
      var gx = 195 + idx * 240;
      var opH = Math.abs(d.op) * scale;
      var opY = d.op >= 0 ? zeroY - opH : zeroY;
      var opColor = d.op >= 0 ? '#145348' : '#637871';
      var netH = Math.abs(d.net) * scale;
      var opLblY = d.op >= 0 ? opY - 8 : opY + opH + 16;
      return (
        '<g class="bar-group" data-tip-title="' + d.label + ' (' + d.sub + ')" data-tip-body="' + d.tip + '">' +
          '<rect x="' + gx + '" y="' + opY.toFixed(1) + '" width="58" height="' + opH.toFixed(1) + '" rx="5" fill="' + opColor + '"/>' +
          '<text x="' + (gx + 29) + '" y="' + opLblY.toFixed(1) + '" text-anchor="middle" class="val-label">' + (d.op > 0 ? '+' : '') + d.op.toFixed(2) + '</text>' +
          '<rect x="' + (gx + 70) + '" y="' + zeroY + '" width="58" height="' + netH.toFixed(1) + '" rx="5" fill="#B8791E"/>' +
          '<text x="' + (gx + 99) + '" y="' + (zeroY + netH + 16).toFixed(1) + '" text-anchor="middle" class="val-label" fill="#7A4B08">' + d.net.toFixed(2) + '</text>' +
          '<text x="' + (gx + 64) + '" y="352" text-anchor="middle" class="cat-label">' + d.label + '</text>' +
          '<text x="' + (gx + 64) + '" y="370" text-anchor="middle" class="tick-label">' + d.sub + '</text>' +
        '</g>'
      );
    }).join('');

    return (
      '<svg class="chart-svg" viewBox="0 0 700 385" role="img" aria-label="' + cfg.title + '">' +
        '<rect x="372" y="10" width="13" height="13" rx="3" fill="#145348"/>' +
        '<text x="391" y="21" class="legend-label">' + cfg.legendOp + '</text>' +
        '<rect x="542" y="10" width="13" height="13" rx="3" fill="#B8791E"/>' +
        '<text x="561" y="21" class="legend-label">' + cfg.legendLoss + '</text>' +
        '<text x="16" y="38" class="tick-label">' + cfg.unit + '</text>' +
        ticks + groups +
      '</svg>'
    );
  }

  function renderBfoodSection(container, data, state, handlers) {
    var m = data.market;
    var cfg = m.bfoodChart;
    var parasHtml = m.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    var chartSvg = state.chartMode === 'quarter' ? buildQuarterSvg(cfg) : buildAnnualSvg(cfg);

    container.innerHTML =
      '<div class="col-wide measure"><h2>' + m.heading + '</h2>' + parasHtml + '</div>' +
      '<figure class="chart-card">' +
        '<div class="chart-head">' +
          '<div class="fig-title" style="margin:0;">' + cfg.title + '</div>' +
          '<div class="chart-controls">' +
            '<button type="button" class="pill-btn' + (state.chartMode === 'annual' ? ' active' : '') + '" data-bfood-mode="annual">' + cfg.modeAnnual + '</button>' +
            '<button type="button" class="pill-btn' + (state.chartMode === 'quarter' ? ' active' : '') + '" data-bfood-mode="quarter">' + cfg.modeQuarter + '</button>' +
          '</div>' +
        '</div>' +
        chartSvg +
        '<figcaption>' + cfg.caption + '</figcaption>' +
      '</figure>' +
      '<div id="market-chart-slot"></div>';

    container.querySelectorAll('[data-bfood-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlers.onChartModeChange(btn.getAttribute('data-bfood-mode'));
      });
    });

    window.ChageeApp.components.marketChart.render(
      container.querySelector('#market-chart-slot'), data, state, handlers
    );
  }

  window.ChageeApp.components.bfoodChart = { render: renderBfoodSection };
})();
