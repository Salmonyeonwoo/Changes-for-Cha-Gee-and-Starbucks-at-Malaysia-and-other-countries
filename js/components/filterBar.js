(function () {
  var LANGS = [
    { code: 'ko', label: '한국어 (KO)' },
    { code: 'zh', label: '中文 (ZH)' },
    { code: 'en', label: 'English (EN)' },
    { code: 'ja', label: '日本語 (JA)' }
  ];

  var VIEW_LABELS = {
    ko: { view: '보기 모드', report: '시각화 리포트', compare: '4개국어 번역 대조' },
    zh: { view: '视图模式', report: '可视化报告', compare: '四国语言翻译对照' },
    en: { view: 'View Mode', report: 'Visual Report', compare: '4-Lang Translation Audit' },
    ja: { view: '表示モード', report: '可視化レポート', compare: '4言語翻訳対照表' }
  };

  function renderFilterBar(container, data, state, handlers) {
    var ui = data.core.ui;
    var vl = VIEW_LABELS[state.lang] || VIEW_LABELS.ko;

    var langButtons = LANGS.map(function (l) {
      var active = state.lang === l.code && state.viewMode === 'report';
      return '<button type="button" class="pill-btn lang-btn' + (active ? ' active' : '') +
        '" data-lang="' + l.code + '" aria-pressed="' + active + '">' + l.label + '</button>';
    }).join('');

    var topicButtons = ui.topics.map(function (t) {
      var active = state.topic === t.id;
      return '<button type="button" class="pill-btn topic-btn' + (active ? ' active' : '') +
        '" data-topic="' + t.id + '" aria-pressed="' + active + '">' + t.label + '</button>';
    }).join('');

    container.innerHTML =
      '<div class="filter-row">' +
        '<div class="filter-group" role="group" aria-label="' + ui.langLabel + '">' +
          '<span class="filter-label">' + ui.langLabel + '</span>' +
          '<div class="seg-track">' + langButtons + '</div>' +
        '</div>' +
        '<div class="filter-group" role="group" aria-label="' + vl.view + '">' +
          '<span class="filter-label">' + vl.view + '</span>' +
          '<div class="seg-track">' +
            '<button type="button" class="pill-btn' + (state.viewMode === 'report' ? ' active' : '') + '" data-view="report">' + vl.report + '</button>' +
            '<button type="button" class="pill-btn compare-btn' + (state.viewMode === 'compare' ? ' active' : '') + '" data-view="compare">' + vl.compare + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="filter-row">' +
        '<div class="filter-group" role="group" aria-label="' + ui.topicLabel + '">' +
          '<span class="filter-label">' + ui.topicLabel + '</span>' +
          topicButtons +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlers.onLangChange(btn.getAttribute('data-lang'));
      });
    });
    container.querySelectorAll('[data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlers.onViewModeChange(btn.getAttribute('data-view'));
      });
    });
    container.querySelectorAll('[data-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handlers.onTopicChange(btn.getAttribute('data-topic'));
      });
    });
  }

  function initProgressBar() {
    var bar = document.getElementById('reading-progress');
    if (!bar) return;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  window.ChageeApp.components.filterBar = {
    render: renderFilterBar,
    initProgressBar: initProgressBar
  };
})();
