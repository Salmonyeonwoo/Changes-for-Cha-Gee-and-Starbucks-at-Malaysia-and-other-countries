(function () {
  var ALL_LANGS = [
    { code: 'ko', name: '한국어 (KO)' },
    { code: 'zh', name: '中文 (ZH)' },
    { code: 'en', name: 'English (EN)' },
    { code: 'ja', name: '日本語 (JA)' }
  ];

  var UI_TEXT = {
    ko: { title: '4개국어 번역 분류 · 대조 검수표', desc: '언어 체크박스로 비교할 언어를 선택하고, 상단 섹션 필터 또는 검색어로 모든 번역 항목을 정확히 대조·분류할 수 있습니다.', placeholder: '키워드 검색 (예: WOLO, 10.0%, IPO, KRR, 霸王茶姬)...', count: '표시 항목', itemCol: '분류 · 항목', empty: '조건에 일치하는 번역 항목이 없습니다.' },
    zh: { title: '四国语言翻译分类与对照审核表', desc: '勾选需要对比的语言列，并配合顶部板块筛选或关键词搜索，即可逐条核查韩·中·英·日四语翻译。', placeholder: '关键词搜索（如 WOLO、10.0%、IPO、KRR）...', count: '显示条目', itemCol: '分类 · 条目', empty: '未找到匹配的翻译条目。' },
    en: { title: '4-Language Translation Classifier & Side-by-Side Audit', desc: 'Toggle language columns below and combine with the section filter or keyword search to inspect every translation block across KO, ZH, EN, and JA.', placeholder: 'Search across all 4 languages (e.g. WOLO, 10.0%, IPO)...', count: 'Entries', itemCol: 'Category · Item', empty: 'No matching translation entries.' },
    ja: { title: '4言語 翻訳分類・対照チェック表', desc: '比較したい言語にチェックを入れ、上部のセクションフィルタやキーワード検索で韓・中・英・日の翻訳を正確に照合できます。', placeholder: 'キーワード検索（例: WOLO, 10.0%, IPO, KRR）...', count: '表示件数', itemCol: '分類・項目', empty: '該当する翻訳項目がありません。' }
  };

  function stripHtml(str) {
    return String(str || '').replace(/<[^>]+>/g, '');
  }

  function buildRows(i18n) {
    var rows = [];
    function push(cat, key, getter) {
      rows.push({
        cat: cat,
        key: key,
        ko: stripHtml(getter(i18n.ko)),
        zh: stripHtml(getter(i18n.zh)),
        en: stripHtml(getter(i18n.en)),
        ja: stripHtml(getter(i18n.ja))
      });
    }
    push('overview', 'Title / 제목', function (d) { return d.core.hero.title; });
    push('overview', 'Deck / 핵심 요약', function (d) { return d.core.hero.deck; });
    [0, 1, 2, 3].forEach(function (i) {
      push('overview', 'KPI #' + (i + 1), function (d) {
        var k = d.core.hero.kpis[i];
        return '[' + k.val + '] ' + k.label + ' — ' + k.note;
      });
    });
    push('factcheck', 'Section Heading', function (d) { return d.core.factCheck.heading; });
    [0, 1, 2].forEach(function (i) {
      push('factcheck', 'Fact-Check Para #' + (i + 1), function (d) { return d.core.factCheck.paras[i]; });
    });
    [0, 1, 2, 3].forEach(function (i) {
      push('factcheck', 'Landmark #' + (i + 1), function (d) {
        var l = d.core.factCheck.landmarks[i];
        return l.name + ' (' + l.tag + '): ' + l.desc;
      });
    });
    push('market', 'Financial Heading', function (d) { return d.market.heading; });
    [0, 1].forEach(function (i) {
      push('market', 'BFood Para #' + (i + 1), function (d) { return d.market.paras[i]; });
    });
    push('market', 'Market Wave Para', function (d) { return d.market.marketPara; });
    [0, 1, 2, 3, 4].forEach(function (i) {
      push('macro', 'Timeline #' + (i + 1), function (d) {
        var s = d.impact.timeline.steps[i];
        return s.date + ' · ' + s.title + ': ' + s.desc;
      });
    });
    [0, 1, 2].forEach(function (i) {
      push('macro', 'Spillover #' + (i + 1), function (d) {
        var c = d.impact.macro.cards[i];
        return c.title + ' — ' + c.desc;
      });
    });
    push('labour', 'Youth Labour Heading', function (d) { return d.impact.labour.heading; });
    push('labour', 'Youth Labour Body', function (d) { return d.impact.labour.body; });
    [0, 1, 2, 3].forEach(function (i) {
      push('roadmap', 'Actor #' + (i + 1), function (d) {
        var r = d.impact.roadmap.rows[i];
        return r[0] + ' [' + r[1] + '] ' + r[2];
      });
    });
    push('roadmap', 'Pull Quote', function (d) { return d.impact.quote.text; });
    return rows;
  }

  function renderCompare(container, i18n, state, handlers) {
    var t = UI_TEXT[state.lang] || UI_TEXT.ko;
    var activeLangs = ALL_LANGS.filter(function (l) { return state.compareLangs.indexOf(l.code) !== -1; });
    var q = (state.compareQuery || '').trim().toLowerCase();
    var allRows = buildRows(i18n);
    var filtered = allRows.filter(function (r) {
      var catOk = state.topic === 'all' || r.cat === state.topic || (state.topic === 'factcheck' && r.cat === 'overview');
      if (!catOk) return false;
      if (!q) return true;
      return (r.key + ' ' + r.ko + ' ' + r.zh + ' ' + r.en + ' ' + r.ja).toLowerCase().indexOf(q) !== -1;
    });

    var checksHtml = ALL_LANGS.map(function (l) {
      var checked = state.compareLangs.indexOf(l.code) !== -1 ? ' checked' : '';
      return '<label class="lang-check-pill"><input type="checkbox" data-cmp-lang="' + l.code + '"' + checked + '> ' + l.name + '</label>';
    }).join('');

    var thHtml = '<th>' + t.itemCol + '</th>' + activeLangs.map(function (l) { return '<th>' + l.name + '</th>'; }).join('');
    var bodyHtml = filtered.length ? filtered.map(function (r) {
      var cols = activeLangs.map(function (l) { return '<td lang="' + l.code + '">' + r[l.code] + '</td>'; }).join('');
      return '<tr><td class="compare-meta-cell"><span class="compare-cat-badge">' + r.cat.toUpperCase() + '</span><div class="compare-key">' + r.key + '</div></td>' + cols + '</tr>';
    }).join('') : '<tr><td colspan="' + (activeLangs.length + 1) + '" class="compare-empty">' + t.empty + '</td></tr>';

    container.innerHTML =
      '<div class="compare-header">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
          '<h2 style="margin:0;font-size:clamp(22px,2.2vw,30px);">' + t.title + '</h2>' +
          '<span class="compare-count">' + t.count + ': ' + filtered.length + ' / ' + allRows.length + '</span>' +
        '</div>' +
        '<p style="margin-top:8px;font-size:14.5px;">' + t.desc + '</p>' +
        '<div class="compare-toolbar">' +
          '<div class="lang-checks">' + checksHtml + '</div>' +
          '<input type="search" id="compare-search-input" class="compare-search" value="' + (state.compareQuery || '').replace(/"/g, '&quot;') + '" placeholder="' + t.placeholder + '">' +
        '</div>' +
      '</div>' +
      '<div class="compare-table-wrap"><table class="compare-table"><thead><tr>' + thHtml + '</tr></thead><tbody>' + bodyHtml + '</tbody></table></div>';

    container.querySelectorAll('[data-cmp-lang]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        handlers.onToggleCompareLang(cb.getAttribute('data-cmp-lang'), cb.checked);
      });
    });
    var input = container.querySelector('#compare-search-input');
    if (input) {
      input.addEventListener('input', function () {
        handlers.onCompareSearch(input.value);
      });
    }
  }

  window.ChageeApp.components.translationCompare = { render: renderCompare };
})();
