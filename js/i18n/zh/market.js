(function () {
  window.ChageeApp.i18n.zh.market = {
    heading: '成功食品(Berjaya Food)连亏三年，中资与本土饮品重塑版图',
    paras: [
      '运营马来西亚星巴克的上市公司<strong>成功食品(Berjaya Food Berhad, BFood)</strong>的财报，以数字呈现了长期抵制的重创。FY2025（截至2025年6月）营收从 RM 750.7M 骤降36.1%至 RM 479.5M，叠加关店引发的固定资产(PPE)与租赁使用权资产(ROU)减值，录得高达 <strong>RM 287.0M</strong> 的巨额净亏损 (<a href="https://www.thestar.com.my/business/business-news/2025/08/27/berjaya-food-sinks-deeper-into-the-red-in-fy25" target="_blank" rel="noopener noreferrer">The Star</a>; <a href="https://theedgemalaysia.com/node/816031" target="_blank" rel="noopener noreferrer">The Edge Malaysia</a>)。',
      'FY2026 营收小幅回升至 RM 503.7M(+5.0%)，净亏损收窄至 RM 105.7M，但连续三年亏损与停发股息使股价跌至17仙区间。为此，BFood 采取果断重组：<strong>剥离连亏十年的 Kenny Rogers Roasters (KRR) 马来西亚95%股权</strong>（仅保留5%被动股权），并借由子公司 BFI 拿下<strong>冰岛(2025年5月雷克雅未克首店)、丹麦及芬兰北欧星巴克特许经营权</strong>。成效在 <strong>1QFY2027(截至2026年9月)</strong> 初步显现：营收 RM 128.54M、同店销售(SSSG)转正，实现<strong>营业利润 +RM 1.97M 扭亏为盈</strong>，净亏损由去年同期 −RM 14.80M 大幅收窄至 −RM 4.66M (<a href="https://www.klsescreener.com/v2/news/view/1843199/Can_a_Starbucks_Malaysia_turnaround_lift_BFood_back_into_the_black" target="_blank" rel="noopener noreferrer">KLSE Screener</a>)。'
    ],
    bfoodChart: {
      title: 'BFood 业绩轨迹：从 FY2025 亏损谷底到 1QFY2027 营业扭亏',
      modeAnnual: '年度趋势 (FY24–26)',
      modeQuarter: '季度反转 (1QFY26 vs 1QFY27)',
      legendRev: '营业收入 (RM 百万)',
      legendLoss: '净亏损额 (RM 百万)',
      legendOp: '营业损益 (RM 百万)',
      unit: 'RM 百万',
      caption: '单位：RM 百万（财年截至6月30日，采用FY2025修订口径）。1QFY27 营业利润录得 +RM 1.97M。来源：BFood公告、The Edge Malaysia、KLSE Screener。',
      annual: [
        { label: 'FY2024', sub: '抵制初期', rev: 750.7, loss: 90.9, tip: '营收 RM 750.7M / 净亏损 −RM 90.9M（2023年底抵制启动）' },
        { label: 'FY2025', sub: '亏损峰值·减值', rev: 479.5, loss: 287.0, tip: '营收 RM 479.5M (−36.1%) / 净亏损 −RM 287.0M（集中计提资产减值）' },
        { label: 'FY2026', sub: '关店瘦身·收窄', rev: 503.7, loss: 105.7, tip: '营收 RM 503.7M (+5.0%) / 净亏损 −RM 105.7M（门店优化与控费）' }
      ],
      quarterly: [
        { label: '1QFY2026', sub: '去年同期', rev: 124.2, op: -4.57, net: -14.80, tip: '营业亏损 −RM 4.57M / 净亏损 −RM 14.80M' },
        { label: '1QFY2027', sub: '截至 2026.09', rev: 128.54, op: 1.97, net: -4.66, tip: '营收 RM 128.54M / 营业利润 +RM 1.97M 扭亏 / 净亏损收窄至 −RM 4.66M' }
      ]
    },
    marketPara: '在欧美连锁收缩之际，马来西亚饮品市场已成为中资资本巨头与本土数字化连锁竞速的舞台。据马来西亚中餐协会(MCRA)统计，全马中资餐饮门店/品牌规模已超 <strong>18,000家</strong> (<a href="https://www.mirf.my/china-fnb-wave-malaysia/" target="_blank" rel="noopener noreferrer">MIRF</a>)，2025年新入驻外资品牌中餐饮占比达55%。霸王茶姬凭借2025年4月纳斯达克IPO（募资4.112亿美元、全球超7,300店）的雄厚资本，推动海外GMV同比大增75.3%并突破200店；本土 ZUS Coffee 则跨越东南亚1,000店大关（马来西亚本土超700店）。',
    marketChart: {
      title: '马来西亚主要饮品连锁门店规模对比 (2025–2026)',
      filters: [
        { id: 'all', label: '全部 (7)' },
        { id: 'local', label: '本土品牌' },
        { id: 'china', label: '中资扩张' },
        { id: 'us', label: '美资传统' }
      ],
      legendLocal: '马来西亚本土连锁',
      legendChina: '中资出海连锁',
      legendUs: '美资连锁 (虚线: 峰值 408)',
      unitSuffix: '家',
      caption: '2025下半年至2026年12月马来西亚估算门店数（ZUS东南亚总计1,000+，大马境内700+）。来源：MIRF、NST、CHAGEE IR、World Coffee Portal、Sunspark。',
      chains: [
        { name: 'Tealive', type: 'local', count: 950, label: '~950家', tip: '马来西亚本土奶茶龙头，全国商场布局约950家门店' },
        { name: 'ZUS Coffee', type: 'local', count: 740, label: '700+家 (东南亚 1,000+)', tip: '本土科技咖啡第一品牌，大马境内700+店，2025年10月东南亚破千店' },
        { name: 'Mixue 蜜雪冰城', type: 'china', count: 700, label: '700+家', tip: '2022年入马，门店超700家，并引入子品牌幸运咖(Lucky Cup)' },
        { name: 'Starbucks MY', type: 'us', count: 287, peak: 408, label: '287家 (峰值 408)', tip: '从2024年6月峰值408家缩减至2025年底287家，降幅约30%' },
        { name: 'CHAGEE 霸王茶姬', type: 'china', count: 205, label: '200+家', tip: '中资高端茶饮（纳斯达克上市），2025年10月凭WOLO旗舰店破200家' },
        { name: 'Gigi Coffee', type: 'local', count: 160, label: '~160家', tip: '马来西亚本土咖啡连锁，主打高性价比，约160家门店' },
        { name: 'Luckin 瑞幸咖啡', type: 'china', count: 125, label: '120+家', tip: '2025年1月联手Hextar集团进军大马，门店超120家（目标200家）' }
      ]
    }
  };
})();
