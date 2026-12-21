(function () {
  var COLORS = { local: '#145348', china: '#B8791E', us: '#637871' };

  function renderMarketChart(container, data, state, handlers) {
    var m = data.market;
    var cfg = m.marketChart;
    var list = cfg.chains.filter(function (c) {
      return state.chainFilter === 'all' || c.type === state.chainFilter;
    });

    var rowH = 48;
    var topY = 48;
    var svgH = topY + list.length * rowH + 44;
    var x0 = 158;
    var scale = 0.4; // 1000 stores = 400px

    var grid = [0, 250, 500, 750, 1000].map(function (v) {
      var x = x0 + v * scale;
      var stroke = v === 0 ? '#0F1D19' : '#C5D3CE';
      var dash = v === 0 ? '' : ' stroke-dasharray="4 4"';
      var lbl = v === 1000 ? '1,000' + cfg.unitSuffix : String(v);
      return (
        '<line x1="' + x + '" y1="' + (topY - 8) + '" x2="' + x + '" y2="' + (svgH - 36) + '" stroke="' + stroke + '" stroke-width="' + (v === 0 ? 1.5 : 1) + '"' + dash + '/>' +
        '<text x="' + x + '" y="' + (svgH - 14) + '" text-anchor="middle" class="tick-label">' + lbl + '</text>'
      );
    }).join('');

    var bars = list.map(function (c, i) {
      var y = topY + i * rowH;
      var w = c.count * scale;
      var ghost = '';
      var lblX = x0 + w + 10;
      if (c.peak) {
        var pw = c.peak * scale;
        ghost = '<rect x="' + x0 + '" y="' + y + '" width="' + pw.toFixed(1) + '" height="28" rx="5" fill="none" stroke="#637871" stroke-width="1.5" stroke-dasharray="4 3"/>';
        lblX = x0 + pw + 10;
      }
      return (
        '<g class="bar-group" data-tip-title="' + c.name + ' · ' + c.label + '" data-tip-body="' + c.tip + '">' +
          '<text x="' + (x0 - 12) + '" y="' + (y + 19) + '" text-anchor="end" class="cat-label">' + c.name + '</text>' +
          ghost +
          '<rect x="' + x0 + '" y="' + y + '" width="' + w.toFixed(1) + '" height="28" rx="5" fill="' + COLORS[c.type] + '"/>' +
          '<text x="' + lblX.toFixed(1) + '" y="' + (y + 19) + '" class="val-label">' + c.label + '</text>' +
        '</g>'
      );
    }).join('');

    var filterBtns = cfg.filters.map(function (f) {
      var cls = 'pill-btn' + (state.chainFilter === f.id ? ' active' : '');
      return '<button type="button" class="' + cls + '" data-chain-filter="' + f.id + '">' + f.label + '</button>';
    }).join('');

    container.innerHTML =
      '<div class="col-wide measure" style="margin-top: 40px;"><p>' + m.marketPara + '</p></div>' +
      '<figure class="chart-card">' +
        '<div class="chart-head">' +
          '<div class="fig-title" style="margin:0;">' + cfg.title + '</div>' +
          '<div class="chart-controls">' + filterBtns + '</div>' +
        '</div>' +
        '<svg class="chart-svg" viewBox="0 0 700 ' + svgH + '" role="img" aria-label="' + cfg.title + '">' +
          '<rect x="158" y="8" width="13" height="13" rx="3" fill="#145348"/>' +
          '<text x="176" y="19" class="legend-label">' + cfg.legendLocal + '</text>' +
          '<rect x="305" y="8" width="13" height="13" rx="3" fill="#B8791E"/>' +
          '<text x="323" y="19" class="legend-label">' + cfg.legendChina + '</text>' +
          '<rect x="448" y="8" width="13" height="13" rx="3" fill="#637871"/>' +
          '<text x="466" y="19" class="legend-label">' + cfg.legendUs + '</text>' +
          grid + bars +
        '</svg>' +
        '<figcaption>' + cfg.caption + '</figcaption>' +
      '</figure>';

    container.querySelectorAll('[data-chain-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlers.onChainFilterChange(btn.getAttribute('data-chain-filter'));
      });
    });
  }

  window.ChageeApp.components.marketChart = { render: renderMarketChart };
})();
