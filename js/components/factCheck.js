(function () {
  function renderFactCheck(container, data) {
    var fc = data.core.factCheck;
    var parasHtml = fc.paras.map(function (p) {
      return '<p>' + p + '</p>';
    }).join('');

    var headersHtml = fc.tableHeaders.map(function (th, i) {
      var widths = ['22%', '20%', '22%', '36%'];
      return '<th style="width:' + widths[i] + ';">' + th + '</th>';
    }).join('');

    var rowsHtml = fc.rows.map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + r[0] + '</strong></td>' +
          '<td class="num">' + r[1] + '</td>' +
          '<td class="num">' + r[2] + '</td>' +
          '<td>' + r[3] + '</td>' +
        '</tr>'
      );
    }).join('');

    var landmarksHtml = fc.landmarks.map(function (l) {
      var tagCls = 'status-tag' + (l.tone === 'amber' ? ' amber' : '');
      return (
        '<article class="open-col">' +
          '<span class="' + tagCls + '">' + l.tag + '</span>' +
          '<h4>' + l.name + '</h4>' +
          '<p>' + l.desc + '</p>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="split-wrap">' +
        '<div class="split-left"><h2>' + fc.heading + '</h2></div>' +
        '<div class="split-right measure">' + parasHtml + '</div>' +
      '</div>' +
      '<div class="table-wrap" style="margin-top: 32px;">' +
        '<table><thead><tr>' + headersHtml + '</tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
      '</div>' +
      '<figure style="margin-top: 36px;">' +
        '<div class="fig-title">' + fc.photoTitle + '</div>' +
        '<div class="img-wrap wide-crop">' +
          '<img src="' + window.ChageeApp.assetBase + 'assets/price-comparison.jpg" alt="' + fc.photoTitle + '" loading="lazy">' +
        '</div>' +
        '<figcaption>' + fc.photoCaption + '</figcaption>' +
      '</figure>' +
      '<h3 style="margin-top: 44px;">' + fc.landmarksTitle + '</h3>' +
      '<div class="open-strip-4">' + landmarksHtml + '</div>';
  }

  window.ChageeApp.components.factCheck = { render: renderFactCheck };
})();
