(function () {
  var app = window.ChageeApp;
  var tooltipEl = document.getElementById('chart-tooltip');

  function bindTooltips() {
    document.querySelectorAll('[data-tip-title]').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        tooltipEl.innerHTML = '<strong>' + (el.getAttribute('data-tip-title') || '') + '</strong>' + (el.getAttribute('data-tip-body') || '');
        tooltipEl.hidden = false;
      });
      el.addEventListener('mousemove', function (e) {
        var x = Math.min(window.innerWidth - 296, e.clientX + 14);
        var y = Math.min(window.innerHeight - 96, e.clientY + 14);
        tooltipEl.style.left = Math.max(8, x) + 'px';
        tooltipEl.style.top = Math.max(8, y) + 'px';
      });
      el.addEventListener('mouseleave', function () { tooltipEl.hidden = true; });
    });
  }

  function applyVisibility() {
    var isCompare = app.state.viewMode === 'compare';
    var cmpSec = document.getElementById('sec-compare');
    if (cmpSec) cmpSec.classList.toggle('is-hidden', !isCompare);

    var topic = app.state.topic;
    document.querySelectorAll('#report-root > [data-topic]').forEach(function (sec) {
      if (isCompare) { sec.classList.add('is-hidden'); return; }
      var secTopic = sec.getAttribute('data-topic');
      var show = topic === 'all' || secTopic === topic || secTopic === 'overview' || secTopic === 'sources';
      sec.classList.toggle('is-hidden', !show);
    });
  }

  function renderAll(preserveFocus) {
    var data = app.i18n[app.state.lang];
    document.documentElement.lang = app.state.lang;
    document.title = data.core.docTitle;

    var handlers = {
      onLangChange: function (lang) {
        if (!app.i18n[lang]) return;
        app.state.lang = lang;
        app.state.viewMode = 'report';
        try { localStorage.setItem('chagee_lang', lang); } catch (e) {}
        renderAll();
      },
      onViewModeChange: function (mode) {
        app.state.viewMode = mode;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onTopicChange: function (topic) {
        app.state.topic = topic;
        renderAll();
        if (app.state.viewMode === 'report' && topic !== 'all') {
          var target = document.querySelector('[data-topic="' + topic + '"]');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      onChartModeChange: function (mode) {
        app.state.chartMode = mode;
        app.components.bfoodChart.render(document.getElementById('sec-financials'), data, app.state, handlers);
        bindTooltips();
      },
      onChainFilterChange: function (filter) {
        app.state.chainFilter = filter;
        app.components.marketChart.render(document.getElementById('market-chart-slot'), data, app.state, handlers);
        bindTooltips();
      },
      onToggleCompareLang: function (code, checked) {
        var list = app.state.compareLangs.slice();
        if (checked && list.indexOf(code) === -1) list.push(code);
        if (!checked && list.length > 1) list = list.filter(function (c) { return c !== code; });
        app.state.compareLangs = list;
        app.components.translationCompare.render(document.getElementById('sec-compare'), app.i18n, app.state, handlers);
      },
      onCompareSearch: function (q) {
        app.state.compareQuery = q;
        app.components.translationCompare.render(document.getElementById('sec-compare'), app.i18n, app.state, handlers);
        var inp = document.getElementById('compare-search-input');
        if (inp) { inp.focus(); inp.setSelectionRange(q.length, q.length); }
      }
    };

    app.components.filterBar.render(document.getElementById('filter-bar'), data, app.state, handlers);
    if (app.state.viewMode === 'compare') {
      app.components.translationCompare.render(document.getElementById('sec-compare'), app.i18n, app.state, handlers);
    } else {
      app.components.heroAndKpi.render(document.getElementById('sec-hero'), data, app.state);
      app.components.factCheck.render(document.getElementById('sec-factcheck'), data);
      app.components.bfoodChart.render(document.getElementById('sec-financials'), data, app.state, handlers);
      app.components.timelineAndMacro.render(document.getElementById('sec-timeline'), data);
      app.components.labourBand.render(document.getElementById('sec-labour'), data);
      app.components.roadmapAndSources.renderRoadmap(document.getElementById('sec-roadmap'), data);
      app.components.roadmapAndSources.renderQuote(document.getElementById('sec-quote'), data);
      app.components.roadmapAndSources.renderSources(document.getElementById('sec-sources'), data);
    }
    applyVisibility();
    bindTooltips();
    if (preserveFocus) return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var saved = localStorage.getItem('chagee_lang');
      if (saved && app.i18n[saved]) app.state.lang = saved;
    } catch (e) {}
    app.components.filterBar.initProgressBar();
    renderAll();
  });
})();
