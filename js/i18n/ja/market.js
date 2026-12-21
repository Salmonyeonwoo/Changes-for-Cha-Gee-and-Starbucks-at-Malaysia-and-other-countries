(function () {
  window.ChageeApp.i18n.ja.market = {
    heading: 'Berjaya Foodの3期連続赤字と中国系・地場F&Bによる市場再編',
    paras: [
      'スターバックス・マレーシアを運営する上場企業<strong>Berjaya Food Berhad（BFood）</strong>の決算は、長期不買運動の深刻な爪痕を示している。FY2025（2025年6月期）売上高は前年RM 750.7MからRM 479.5M（−36.1%）へ急落し、閉店に伴う固定資産（PPE）およびリース使用権資産（ROU）の減損が重なり、純損失は<strong>RM 287.0M</strong>に達した (<a href="https://www.thestar.com.my/business/business-news/2025/08/27/berjaya-food-sinks-deeper-into-the-red-in-fy25" target="_blank" rel="noopener noreferrer">The Star</a>; <a href="https://theedgemalaysia.com/node/816031" target="_blank" rel="noopener noreferrer">The Edge Malaysia</a>)。',
      'FY2026は売上RM 503.7M（+5.0%）、純損失RM 105.7Mへ改善したものの、3期連続赤字・無配で株価は17セン台へ低迷。BFoodは約10年間赤字だった<strong>Kenny Rogers Roasters（KRR）マレーシア株式の95%を売却</strong>（5%のみ保有）し、海外子会社BFIを通じて<strong>アイスランド（2025年5月レイキャビク開業）・デンマーク・フィンランドの北欧スターバックス事業権</strong>を獲得した。その結果、<strong>1QFY2027（2026年9月終了）</strong>は売上RM 128.54M・既存店売上（SSSG）回復に伴い<strong>営業利益+RM 1.97Mの黒字転換</strong>（純損失も前年同期−RM 14.80Mから−RM 4.66Mへ大幅縮小）を達成した (<a href="https://www.klsescreener.com/v2/news/view/1843199/Can_a_Starbucks_Malaysia_turnaround_lift_BFood_back_into_the_black" target="_blank" rel="noopener noreferrer">KLSE Screener</a>)。'
    ],
    bfoodChart: {
      title: 'BFood業績推移：FY2025損失ピークから1QFY2027営業黒字転換へ',
      modeAnnual: '通期推移 (FY24–26)',
      modeQuarter: '四半期反転 (1QFY26 vs 1QFY27)',
      legendRev: '売上高 (RM 百万)',
      legendLoss: '純損失 (RM 百万)',
      legendOp: '営業損益 (RM 百万)',
      unit: 'RM 百万',
      caption: '単位：RM百万（6月決算、FY2025修正開示基準）。1QFY27に営業利益+RM 1.97Mで黒字転換。出典：BFood開示、The Edge Malaysia、KLSE Screener。',
      annual: [
        { label: 'FY2024', sub: '不買初期', rev: 750.7, loss: 90.9, tip: '売上 RM 750.7M / 純損失 −RM 90.9M（2023年末の不買開始を反映）' },
        { label: 'FY2025', sub: '損失ピーク・減損', rev: 479.5, loss: 287.0, tip: '売上 RM 479.5M (−36.1%) / 純損失 −RM 287.0M（PPE・ROU減損計上）' },
        { label: 'FY2026', sub: '構造改革・縮小', rev: 503.7, loss: 105.7, tip: '売上 RM 503.7M (+5.0%) / 純損失 −RM 105.7M（店舗合理化・コスト削減）' }
      ],
      quarterly: [
        { label: '1QFY2026', sub: '前年同期', rev: 124.2, op: -4.57, net: -14.80, tip: '営業損失 −RM 4.57M / 純損失 −RM 14.80M' },
        { label: '1QFY2027', sub: '2026年9月期', rev: 128.54, op: 1.97, net: -4.66, tip: '売上 RM 128.54M / 営業黒字 +RM 1.97M / 純損失 −RM 4.66Mへ改善' }
      ]
    },
    marketPara: '欧米系チェーンが店舗網を整理する間、マレーシア飲料市場は潤沢な資本を持つ中国系ブランドとデジタル主導の地場勢の激戦区へ変貌した。マレーシア中国料理協会（MCRA）によれば国内の中国系F&Bは<strong>18,000拠点以上</strong>に達し (<a href="https://www.mirf.my/china-fnb-wave-malaysia/" target="_blank" rel="noopener noreferrer">MIRF</a>)、2025年新規参入外資の55%を飲食が占めた。CHAGEEは2025年4月のNASDAQ上場（4.11億ドル調達・世界7,300店超）を追い風に海外GMVを前年比75.3%伸ばし200店を突破。地場ZUS Coffeeも東南アジア1,000店舗（マレーシア700店超）を達成した。',
    marketChart: {
      title: 'マレーシア主要飲料チェーン店舗規模比較 (2025–2026)',
      filters: [
        { id: 'all', label: 'すべて (7)' },
        { id: 'local', label: '地場チェーン' },
        { id: 'china', label: '中国系進出' },
        { id: 'us', label: '米国系既存' }
      ],
      legendLocal: 'マレーシア地場勢',
      legendChina: '中国系拡大勢',
      legendUs: '米国系 (破線: ピーク408)',
      unitSuffix: '店',
      caption: '2025年後半〜2026年12月のマレーシア推定店舗数（ZUSは東南アジア計1,000超／国内700超）。出典：MIRF、NST、CHAGEE IR、World Coffee Portal、Sunspark。',
      chains: [
        { name: 'Tealive', type: 'local', count: 950, label: '約950店', tip: 'マレーシア地場ティー首位・全国モール中心に約950店舗' },
        { name: 'ZUS Coffee', type: 'local', count: 740, label: '700+店 (SEA 1,000+)', tip: '地場テックコーヒー首位・国内700店超（2025年10月に東南アジア1,000店突破）' },
        { name: 'Mixue', type: 'china', count: 700, label: '700+店', tip: '2022年参入・700店超を展開し、姉妹コーヒーブランドLucky Cupも投入' },
        { name: 'Starbucks MY', type: 'us', count: 287, peak: 408, label: '287店 (ピーク408)', tip: '2024年6月の408店から2025年末に287店へ約30%縮小' },
        { name: 'CHAGEE', type: 'china', count: 205, label: '200+店', tip: 'NASDAQ上場のプレミアムティー・2025年10月WOLO旗艦店で200店突破' },
        { name: 'Gigi Coffee', type: 'local', count: 160, label: '約160店', tip: '手頃な価格帯を強みとする地場コーヒーチェーン約160店舗' },
        { name: 'Luckin Coffee', type: 'china', count: 125, label: '120+店', tip: '2025年1月Hextar社と参入・120店超へ急拡大（目標200店）' }
      ]
    }
  };
})();
