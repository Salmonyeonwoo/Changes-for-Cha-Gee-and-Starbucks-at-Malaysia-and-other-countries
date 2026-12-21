(function () {
  window.ChageeApp.i18n.ko.market = {
    heading: 'Berjaya Food 3년 연속 적자와 중국계·로컬 F&B의 시장 장악',
    paras: [
      '스타벅스 말레이시아를 운영하는 상장사 <strong>Berjaya Food Berhad(BFood)</strong>의 재무제표는 장기 보이콧이 기업 경영에 남긴 상처를 숫자로 보여준다. FY2025(2025년 6월 결산) 매출이 전년 RM 750.7M에서 RM 479.5M(−36.1%)으로 급락했고, 비수익 매장 철수에 따른 유형자산(PPE)과 리스 사용권자산(ROU) 손상차손이 겹치며 <strong>RM 287.0M</strong>의 대규모 순손실을 기록했다 (<a href="https://www.thestar.com.my/business/business-news/2025/08/27/berjaya-food-sinks-deeper-into-the-red-in-fy25" target="_blank" rel="noopener noreferrer">The Star</a>; <a href="https://theedgemalaysia.com/node/816031" target="_blank" rel="noopener noreferrer">The Edge Malaysia</a>).',
      'FY2026 매출이 RM 503.7M(+5.0%)으로 소폭 반등하고 순손실도 RM 105.7M으로 줄었지만, 3년 연속 적자와 무배당 기조 속에 주가는 17센대까지 내려앉았다. 이에 BFood는 10년간 적자였던 <strong>Kenny Rogers Roasters(KRR) 말레이시아 지분 95%를 매각</strong>(5% 패시브 지분만 유지)하고, 해외 자회사 BFI를 통해 <strong>아이슬란드(2025년 5월 레이캬비크 개점)·덴마크·핀란드 북유럽 스타벅스 사업권</strong>을 확보하는 초강수를 뒀다. 그 결과 <strong>1QFY2027(2026년 9월 종료)</strong>에 매출 RM 128.54M, 동일매장매출(SSSG) 반등과 함께 <strong>영업이익 RM 1.97M 흑자 전환</strong>(순손실 −RM 4.66M, 전년 동기 −RM 14.80M 대비 대폭 축소)이라는 첫 반등 신호를 만들어냈다 (<a href="https://www.klsescreener.com/v2/news/view/1843199/Can_a_Starbucks_Malaysia_turnaround_lift_BFood_back_into_the_black" target="_blank" rel="noopener noreferrer">KLSE Screener</a>).'
    ],
    bfoodChart: {
      title: 'BFood 실적 추이: FY2025 손실 정점에서 1QFY2027 영업흑자 전환까지',
      modeAnnual: '연간 추이 (FY24–26)',
      modeQuarter: '분기 반등 (1QFY26 vs 1QFY27)',
      legendRev: '매출액 (RM 백만)',
      legendLoss: '순손실 (RM 백만)',
      legendOp: '영업손익 (RM 백만)',
      unit: 'RM 백만',
      caption: '단위: RM 백만 (회계연도 6월 말 결산, FY2025 수정 공시 반영). 1QFY27 영업이익 +RM 1.97M 흑자 전환 달성. 출처: Berjaya Food 공시, The Edge Malaysia, KLSE Screener.',
      annual: [
        { label: 'FY2024', sub: '보이콧 초기', rev: 750.7, loss: 90.9, tip: '매출 RM 750.7M / 순손실 −RM 90.9M (2023년 말 보이콧 개시 반영)' },
        { label: 'FY2025', sub: '손실 정점·손상', rev: 479.5, loss: 287.0, tip: '매출 RM 479.5M (−36.1%) / 순손실 −RM 287.0M (PPE·ROU 손상차손 집중)' },
        { label: 'FY2026', sub: '구조조정·축소', rev: 503.7, loss: 105.7, tip: '매출 RM 503.7M (+5.0%) / 순손실 −RM 105.7M (매장 합리화·비용 절감)' }
      ],
      quarterly: [
        { label: '1QFY2026', sub: '전년 동기', rev: 124.2, op: -4.57, net: -14.80, tip: '영업손실 −RM 4.57M / 순손실 −RM 14.80M' },
        { label: '1QFY2027', sub: '2026.09 종료', rev: 128.54, op: 1.97, net: -4.66, tip: '매출 RM 128.54M / 영업흑자 +RM 1.97M 전환 / 순손실 −RM 4.66M 대폭 축소' }
      ]
    },
    marketPara: '서구계 프랜차이즈가 점포를 정리하는 사이 말레이시아 음료 시장은 자본집약적 중국계 브랜드와 디지털 네이티브 로컬 체인의 초고속 확장 무대로 바뀌었다. 말레이시아 중국식당협회(MCRA) 기준 중국계 F&B 브랜드는 <strong>18,000개 이상</strong>에 달하며 (<a href="https://www.mirf.my/china-fnb-wave-malaysia/" target="_blank" rel="noopener noreferrer">MIRF</a>), 2025년 신규 진입 외식 브랜드 중 F&B 비중이 55%를 차지했다. CHAGEE는 2025년 4월 나스닥 상장($411.2M 조달, 글로벌 7,300+ 매장)의 자본력을 바탕으로 해외 GMV를 전년 대비 75.3% 끌어올리며 200호점을 돌파했고, 로컬 ZUS Coffee는 동남아 1,000호점(말레이시아 700+ 매장)을 넘어서며 양강 구도를 굳혔다.',
    marketChart: {
      title: '말레이시아 주요 음료 프랜차이즈 매장 규모 비교 (2025–2026)',
      filters: [
        { id: 'all', label: '전체 (7)' },
        { id: 'local', label: '로컬 체인' },
        { id: 'china', label: '중국계 확장' },
        { id: 'us', label: '미국계 레거시' }
      ],
      legendLocal: '로컬 체인',
      legendChina: '중국계 확장 체인',
      legendUs: '미국계 (점선: 정점 408)',
      unitSuffix: '개',
      caption: '2025년 하반기~2026년 12월 말레이시아 내 추정 매장 수(ZUS는 동남아 전체 1,000+ / 말레이시아 700+ 기준). 출처: MIRF, NST, CHAGEE IR, World Coffee Portal, Sunspark.',
      chains: [
        { name: 'Tealive', type: 'local', count: 950, label: '~950개', tip: '말레이시아 로컬 버블티 선두 · 전국 몰 중심 약 950개 매장 운영' },
        { name: 'ZUS Coffee', type: 'local', count: 740, label: '700+개 (SEA 1,000+)', tip: '말레이시아 로컬 테크 커피 1위 · 국내 700+개(2025.10 동남아 1,000호점 돌파)' },
        { name: 'Mixue', type: 'china', count: 700, label: '700+개', tip: '중국계 초저가 체인(2022 진입) · 700+개 매장 + 자매 브랜드 Lucky Cup 추가 진입' },
        { name: 'Starbucks MY', type: 'us', count: 287, peak: 408, label: '287개 (정점 408)', tip: '2024년 6월 정점 408개에서 2025년 말 287개로 약 30% 축소' },
        { name: 'CHAGEE', type: 'china', count: 205, label: '200+개', tip: '중국계 프리미엄 티(나스닥 상장) · 2025.10 WOLO 플래그십으로 200호점 돌파' },
        { name: 'Gigi Coffee', type: 'local', count: 160, label: '~160개', tip: '말레이시아 로컬 커피 체인 · 합리적 가격대 중심 약 160개 매장' },
        { name: 'Luckin Coffee', type: 'china', count: 125, label: '120+개', tip: '중국계 앱 기반 커피(2025.01 Hextar 제휴 진입) · 120+개 돌파(목표 200개)' }
      ]
    }
  };
})();
