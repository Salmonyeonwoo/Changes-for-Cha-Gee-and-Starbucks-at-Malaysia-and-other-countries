(function () {
  var SOURCES = [
    { org: 'User Fact-Check Brief (2026.12)', title: 'Starbucks vs. CHAGEE Korea·Japan·Malaysia Fact-Check Archive', url: '' },
    { org: 'The Edge Malaysia (2026.08.27)', title: 'Berjaya Food ends FY2026 with narrower loss as Starbucks operations improve', url: 'https://theedgemalaysia.com/node/816031' },
    { org: 'KLSE Screener (2026.12.16)', title: 'Can a Starbucks Malaysia turnaround lift BFood back into the black? (1QFY27 & KRR 95% divestment)', url: 'https://www.klsescreener.com/v2/news/view/1843199/Can_a_Starbucks_Malaysia_turnaround_lift_BFood_back_into_the_black' },
    { org: 'The Star (2025.08.27)', title: 'Berjaya Food sinks deeper into the red in FY25', url: 'https://www.thestar.com.my/business/business-news/2025/08/27/berjaya-food-sinks-deeper-into-the-red-in-fy25' },
    { org: 'New Straits Times (2025.11.30)', title: 'Starbucks Malaysia falls to 287 outlets from peak of 400', url: 'https://www.nst.com.my/business/corporate/2025/12/1327428/starbucks-malaysia-falls-287-outlets-peak-400-bttv?source=widget' },
    { org: 'Berjaya Food / World Coffee Portal (2024–2025)', title: 'Berjaya Food International Nordic Starbucks expansion (Iceland, Denmark, Finland)', url: 'https://www.worldcoffeeportal.com/' },
    { org: 'CHAGEE Investor Relations (2025.04 / 2025.12)', title: 'CHAGEE Nasdaq IPO (CHA, $411.2M) & Asia Pacific Innovation and Health Growth', url: 'https://investor.chagee.com/news-releases/news-release-details/chagee-drives-growth-asia-pacific-innovation-and-health' },
    { org: 'FoodTalks (2025.10.30)', title: 'CHAGEE opens its largest store in Malaysia at WOLO KL, surpassing 200 stores', url: 'https://www.foodtalks.cn/en/news/59732' },
    { org: 'World Coffee Portal (2025.10)', title: 'ZUS Coffee crosses 1,000 Southeast Asia outlets milestone', url: 'https://www.worldcoffeeportal.com/' },
    { org: 'The Edge Malaysia (2025.12.11)', title: 'Cover Story: Swamped by China businesses seeking new markets', url: 'https://theedgemalaysia.com/node/784305' },
    { org: 'MIRF (2025–2026)', title: 'The China F&B Wave Reshaping Malaysia — Mixue, Luckin & More', url: 'https://www.mirf.my/china-fnb-wave-malaysia/' },
    { org: 'Sunspark (2026.12.15)', title: 'Foreign F&B Brands in Malaysia 2026: Chagee, Luckin and More', url: 'https://sunspark.my/en/foreign-fnb-brands-malaysia' },
    { org: 'DOSM (2026.06.11)', title: 'Labour Force & Graduate Statistics, Malaysia (2025–2026)', url: 'https://www.dosm.gov.my/portal-main/release-document-log?release_document_id=19726' },
    { org: 'RinggitPlus / DOSM (2026.11.26)', title: 'DOSM: Under-25s Make Up 56% Of Malaysia’s Unemployed', url: 'https://ringgitplus.com/en/blog/career/dosm-under-25s-make-up-56-of-malaysias-unemployed.html' },
    { org: 'MadeInMalaysia (2025)', title: 'Starbucks Boycott in Malaysia: 1,000 Jobs at Risk & Why It Hurts?', url: 'https://madeinmalaysia.com.my/starbucks-malaysia-boycott-berjaya-losses-jobs/' },
    { org: 'Daily Express Malaysia (2024.03.14)', title: 'Boycotts will hurt Malaysian workers, businesses, say experts', url: 'https://www.dailyexpress.com.my/news/230547/boycotts-will-hurt-malaysian-workers-businesses-say-experts/' }
  ];

  function renderRoadmap(container, data) {
    var rm = data.impact.roadmap;
    var widths = ['20%', '22%', '58%'];
    var headHtml = rm.headers.map(function (h, i) {
      return '<th style="width:' + widths[i] + ';">' + h + '</th>';
    }).join('');
    var rowsHtml = rm.rows.map(function (r) {
      return '<tr><td><strong>' + r[0] + '</strong></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>';
    }).join('');

    container.innerHTML =
      '<div class="col-wide measure"><h2>' + rm.heading + '</h2><p>' + rm.intro + '</p></div>' +
      '<div class="table-wrap" style="margin-top: 24px;">' +
        '<table><thead><tr>' + headHtml + '</tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
      '</div>';
  }

  function renderQuote(container, data) {
    var q = data.impact.quote;
    container.innerHTML =
      '<blockquote class="pull-quote">' +
        '<p>' + q.text + '</p>' +
        '<footer>' + q.footer + '</footer>' +
      '</blockquote>';
  }

  function renderSources(container, data) {
    var items = SOURCES.map(function (s) {
      var link = s.url
        ? '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.title + '</a>'
        : '<em>' + s.title + '</em>';
      return '<li>' + s.org + ', ' + link + '</li>';
    }).join('');
    container.innerHTML = '<h2>' + data.impact.sourcesTitle + '</h2><ol class="sources">' + items + '</ol>';
  }

  window.ChageeApp.components.roadmapAndSources = {
    renderRoadmap: renderRoadmap,
    renderQuote: renderQuote,
    renderSources: renderSources
  };
})();
