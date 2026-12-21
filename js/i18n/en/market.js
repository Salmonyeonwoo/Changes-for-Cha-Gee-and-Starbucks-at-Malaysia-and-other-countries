(function () {
  window.ChageeApp.i18n.en.market = {
    heading: 'Three Years of Berjaya Food Losses vs. Chinese & Local F&B Dominance',
    paras: [
      'Financial disclosures from Bursa-listed <strong>Berjaya Food Berhad (BFood)</strong>, Starbucks Malaysia’s operator, quantify the toll of sustained boycotts. In FY2025 (ended June 2025), revenue plunged 36.1% from RM 750.7M to RM 479.5M, while PPE and ROU lease impairments from shuttered outlets pushed net loss to a peak of <strong>RM 287.0M</strong> (<a href="https://www.thestar.com.my/business/business-news/2025/08/27/berjaya-food-sinks-deeper-into-the-red-in-fy25" target="_blank" rel="noopener noreferrer">The Star</a>; <a href="https://theedgemalaysia.com/node/816031" target="_blank" rel="noopener noreferrer">The Edge Malaysia</a>).',
      'Although FY2026 revenue edged up 5.0% to RM 503.7M and net loss narrowed to RM 105.7M, three consecutive loss-making years and zero dividends depressed shares to ~17 sen. BFood responded aggressively: <strong>divesting a 95% stake in decade-long loss-maker Kenny Rogers Roasters (KRR) Malaysia</strong> (retaining 5% passive equity) while expanding internationally via subsidiary BFI into <strong>Iceland (Reykjavík debut May 2025), Denmark, and Finland</strong>. In <strong>1QFY2027 (ended Sep 2026)</strong>, BFood posted RM 128.54M revenue, positive same-store sales growth (SSSG), and swung to an <strong>operating profit of +RM 1.97M</strong> (narrowing net loss to −RM 4.66M vs −RM 14.80M YoY) (<a href="https://www.klsescreener.com/v2/news/view/1843199/Can_a_Starbucks_Malaysia_turnaround_lift_BFood_back_into_the_black" target="_blank" rel="noopener noreferrer">KLSE Screener</a>).'
    ],
    bfoodChart: {
      title: 'BFood Trajectory: From FY2025 Loss Trough to 1QFY2027 Operating Turnaround',
      modeAnnual: 'Annual (FY24–26)',
      modeQuarter: 'Quarterly Pivot (1QFY26 vs 1QFY27)',
      legendRev: 'Revenue (RM M)',
      legendLoss: 'Net Loss (RM M)',
      legendOp: 'Operating P/L (RM M)',
      unit: 'RM Million',
      caption: 'Unit: RM million (FY ends June 30; FY2025 restated revenue RM 479.5M). 1QFY27 swung to +RM 1.97M operating profit. Sources: BFood filings, The Edge Malaysia, KLSE Screener.',
      annual: [
        { label: 'FY2024', sub: 'Boycott Onset', rev: 750.7, loss: 90.9, tip: 'Revenue RM 750.7M / Net Loss −RM 90.9M (Initial boycott hit from late 2023)' },
        { label: 'FY2025', sub: 'Loss Peak · Impair.', rev: 479.5, loss: 287.0, tip: 'Revenue RM 479.5M (−36.1%) / Net Loss −RM 287.0M (Heavy PPE & ROU write-downs)' },
        { label: 'FY2026', sub: 'Cost Reset', rev: 503.7, loss: 105.7, tip: 'Revenue RM 503.7M (+5.0%) / Net Loss −RM 105.7M (Store rationalization & cost cuts)' }
      ],
      quarterly: [
        { label: '1QFY2026', sub: 'Prior Year Q1', rev: 124.2, op: -4.57, net: -14.80, tip: 'Operating Loss −RM 4.57M / Net Loss −RM 14.80M' },
        { label: '1QFY2027', sub: 'Ended Sep 2026', rev: 128.54, op: 1.97, net: -4.66, tip: 'Revenue RM 128.54M / Operating Profit +RM 1.97M / Net Loss narrowed to −RM 4.66M' }
      ]
    },
    marketPara: 'While Western legacy chains trimmed outlets, Malaysia’s beverage sector became a hyper-growth arena for capital-backed Chinese chains and digital-native local disruptors. The Malaysia-China Restaurant Association (MCRA) estimates over <strong>18,000 Chinese F&B outlets/brands</strong> nationwide (<a href="https://www.mirf.my/china-fnb-wave-malaysia/" target="_blank" rel="noopener noreferrer">MIRF</a>), with F&B comprising 55% of new foreign retail entrants in 2025. Backed by its April 2025 Nasdaq IPO ($411.2M raised; 7,300+ global stores), CHAGEE grew overseas GMV 75.3% YoY and passed 200 Malaysian outlets, while local champion ZUS Coffee crossed 1,000 Southeast Asian stores (700+ in Malaysia).',
    marketChart: {
      title: 'Malaysia Major Beverage Chain Store Footprint Comparison (2025–2026)',
      filters: [
        { id: 'all', label: 'All (7)' },
        { id: 'local', label: 'Malaysian Local' },
        { id: 'china', label: 'Chinese Wave' },
        { id: 'us', label: 'US Legacy' }
      ],
      legendLocal: 'Local Malaysian Chain',
      legendChina: 'Chinese Entrant',
      legendUs: 'US Franchise (Dashed: Peak 408)',
      unitSuffix: '',
      caption: 'Estimated Malaysia outlets (late 2025–Dec 2026; ZUS operates 700+ in Malaysia & 1,000+ across SEA). Sources: MIRF, NST, CHAGEE IR, World Coffee Portal, Sunspark.',
      chains: [
        { name: 'Tealive', type: 'local', count: 950, label: '~950 stores', tip: 'Malaysia’s bubble tea incumbent with ~950 mall & retail outlets nationwide' },
        { name: 'ZUS Coffee', type: 'local', count: 740, label: '700+ MY (1,000+ SEA)', tip: 'Homegrown tech-coffee leader: 700+ Malaysia stores, crossed 1,000 SEA stores in Oct 2025' },
        { name: 'Mixue', type: 'china', count: 700, label: '700+ stores', tip: 'Entered 2022; 700+ outlets nationwide plus sister coffee chain Lucky Cup (late 2025)' },
        { name: 'Starbucks MY', type: 'us', count: 287, peak: 408, label: '287 (Peak 408)', tip: 'Contracted ~30% from 408 peak (June 2024) to 287 stores by end-2025' },
        { name: 'CHAGEE', type: 'china', count: 205, label: '200+ stores', tip: 'Nasdaq-listed premium tea chain; surpassed 200 Malaysian stores via WOLO flagship (Oct 2025)' },
        { name: 'Gigi Coffee', type: 'local', count: 160, label: '~160 stores', tip: 'Malaysian value-focused specialty coffee chain with ~160 outlets' },
        { name: 'Luckin Coffee', type: 'china', count: 125, label: '120+ stores', tip: 'Launched Jan 2025 with Hextar Group; scaled past 120 stores toward 200-store target' }
      ]
    }
  };
})();
