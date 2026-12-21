(function () {
  function renderTimelineAndMacro(container, data) {
    var tl = data.impact.timeline;
    var mc = data.impact.macro;

    var stepsHtml = tl.steps.map(function (s) {
      var cls = 'timeline-step' + (s.tone === 'amber' ? ' amber' : '');
      return (
        '<article class="' + cls + '">' +
          '<div class="timeline-date">' + s.date + '</div>' +
          '<h4>' + s.title + '</h4>' +
          '<p>' + s.desc + '</p>' +
        '</article>'
      );
    }).join('');

    var cardsHtml = mc.cards.map(function (c) {
      return (
        '<article class="open-col">' +
          '<h4>' + c.title + '</h4>' +
          '<p>' + c.desc + '</p>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="col-wide measure">' +
        '<h2>' + tl.heading + '</h2>' +
        '<p>' + tl.intro + '</p>' +
      '</div>' +
      '<div class="timeline-grid">' + stepsHtml + '</div>' +
      '<div class="col-wide measure" style="margin-top: 48px;">' +
        '<h3>' + mc.heading + '</h3>' +
        '<p>' + mc.intro + '</p>' +
      '</div>' +
      '<div class="open-strip-3">' + cardsHtml + '</div>';
  }

  window.ChageeApp.components.timelineAndMacro = { render: renderTimelineAndMacro };
})();
