(function () {
  window.ChageeApp.i18n.ja.impact = {
    timeline: {
      heading: '2023〜2026年 マレーシアF&B勢力図の転換タイムライン',
      intro: '一時的なブームではなく、地政学的不買運動・中国資本の上場と海外進出・地場テックコーヒーの台頭が3年間で連鎖し、商業地図を書き換えた。',
      steps: [
        { date: '2023.10 – 2024.06', tone: 'emerald', title: '不買拡大とスターバックス頂点', desc: 'ガザ情勢に伴う不買が広がるなか、スターバックス・マレーシアは408店でピークを打ち縮小局面へ移行。' },
        { date: '2024.08 – 2025.05', tone: 'amber', title: '中国資本ラッシュと北欧進出', desc: 'BFoodが北欧事業権を獲得（2025.05アイスランド開業）。1月Luckin参入、4月CHAGEE上場（$4.11億）、5月ANSA閉店。' },
        { date: '2025.08 – 2025.10', tone: 'amber', title: '巨額赤字 vs 200・1,000店達成', desc: 'BFoodがFY25純損失−RM 287Mを計上。同時期にCHAGEEがWOLOで200店、ZUSが東南アジア1,000店を突破。' },
        { date: '2026.04 – 2026.08', tone: 'emerald', title: 'CHAGEE韓国上陸と複合承継', desc: 'CHAGEEソウル14店展開。ミッドバレー連絡通路は地場Hock Keeが承継。BFoodはFY26赤字を−RM 105.7Mへ縮小。' },
        { date: '2026.09 – 2026.12', tone: 'emerald', title: '営業黒字転換とKRR売却', desc: 'BFoodがKRRの95%を売却し1QFY27営業利益+RM 1.97Mへ転換。一方、若年失業率は10.0%で高止まり。' }
      ]
    },
    macro: {
      heading: '内需経済と中小企業生態系に蓄積する3つの構造的副作用',
      intro: '大型外資の急速な流入と既存チェーンの急縮小が同時進行することで、国内商業エコシステムに3つの課題が顕在化している。',
      cards: [
        { title: '一等地モール賃料の不可逆インフレ', desc: '資本力のある中国系大手が主要モールの高額賃料を受け入れたことで賃料基準線が恒久的に上昇。大手が撤退しても基準は下がりにくく、地場中小企業（SME）の参入障壁となっている (<a href="https://theedgemalaysia.com/node/784305" target="_blank" rel="noopener noreferrer">The Edge Malaysia</a>)。' },
        { title: '米国本社ではなく国内供給網への打撃', desc: 'スターバックス・マレーシアは国内上場企業BFoodが国内資本・現地人材で運営し、海外送金は売上連動ロイヤリティのみ。閉店の痛みは<strong>国内の製パン・乳製品・包材メーカーや家主</strong>に集中する (<a href="https://madeinmalaysia.com.my/starbucks-malaysia-boycott-berjaya-losses-jobs/" target="_blank" rel="noopener noreferrer">MadeInMalaysia</a>)。' },
        { title: '高額初期投資と超低価格競争の板挟み', desc: '主要モール出店の初期投資は<strong>1店舗RM 40万〜100万超</strong>に達する (<a href="https://sunspark.my/en/foreign-fnb-brands-malaysia" target="_blank" rel="noopener noreferrer">Sunspark</a>)。高コスト構造に不買リスクとMixue・Luckinの低価格競争が重なり、零細カフェの淘汰が進んでいる。' }
      ]
    },
    labour: {
      heroNum: '10.0%',
      heroSub: '2026年第3四半期 マレーシア15〜24歳 若年失業率',
      heroNote: '全体失業率3.0%の裏に潜む若年雇用の構造的脆弱性 (<a href="https://ringgitplus.com/en/blog/career/dosm-under-25s-make-up-56-of-malaysias-unemployed.html" target="_blank" rel="noopener noreferrer">DOSM 労働市場レビュー</a>)',
      heading: '120店舗縮小が若年層の雇用不安に与える波紋',
      body: '全体の失業率は3.0%（約51.2万人）と安定して見えるが、15〜24歳は労働力の16.6%に過ぎないにもかかわらず全失業者の<strong>56.0%（28.79万人）</strong>を占める。25〜34歳で失業率が2.3%へ急減するのと対照的な<strong>初期参入ボトルネック</strong>である。さらに25歳未満の大卒<strong>55.4%</strong>、短大・ディプロマ卒<strong>73.7%</strong>がスキル水準未満の職に就いており、大手チェーン縮小は若年家計に直結する。',
      vizTitle: '若年雇用アンバランスと25歳未満卒の不完全就業率 (DOSM)',
      vizBars: [
        { label: '15〜24歳の全労働力比率', val: 16.6, color: '#637871' },
        { label: '15〜24歳の全失業者比率', val: 56.0, color: '#E8B056' },
        { label: '25歳未満・学士不完全就業率', val: 55.4, color: '#5AB8A4' },
        { label: '25歳未満・ディプロマ不完全就業率', val: 73.7, color: '#E8B056' }
      ],
      stats: [
        { val: '1,000–1,500+人', desc: '1店平均12〜13名換算で約120店の縮小により、配置転換・シフト削減・離職リスクに晒された現地スタッフ（マレー系・ムスリム若年層が多数）。' },
        { val: '地域・時期ミスマッチ', desc: 'CHAGEEやLuckinも現地採用を拡大しているが、地方・郊外の閉店とKL一等地モールの新規出店には地理的乖離があり摩擦的失業が生じる。' },
        { val: '196万人 (35.0%)', desc: '中・低技能職に留まる高等教育修了者全体。低価格競争は人件費圧縮を強め、キャリア上昇と賃上げ余地を狭める。' }
      ],
      photoCaption: 'スターバックス・マレーシアの本社・店舗はマレーシア人中心で運営されており、シフト短縮や閉店が若年世帯の所得を直接圧迫した (<a href="https://www.dailyexpress.com.my/news/230547/boycotts-will-hurt-malaysian-workers-businesses-say-experts/" target="_blank" rel="noopener noreferrer">Daily Express Malaysia</a>)。'
    },
    roadmap: {
      heading: '危機を産業高度化の転機に変える4主体別ロードマップ',
      intro: '外資流入は消費者の選択肢を広げサービス水準を引き上げる側面もある。重要なのは、地場SMEと若年キャリア基盤を守るため政策・企業・雇用安全網を同時に再設計することだ。',
      headers: ['推進主体', '中核課題', '具体的アクションと期待効果'],
      rows: [
        ['政府・政策当局', '賃料安定と公正競争の安全網', '大型モールの賃貸条件の透明化、地場SME出店枠・税制優遇の導入。フランチャイズの国内資本・雇用貢献を可視化し、地政学摩擦と内需打撃を切り離す。'],
        ['国際チェーン運営 (BFood等)', '高賃料依存脱却と事業再編', '1QFY27営業黒字（+RM 1.97M）とKRR 95%売却を足掛かりに、高賃料モール依存を抑えドライブスルー・小型高効率店や北欧など海外多角化を推進。'],
        ['地場F&B・SME', '消耗型価格競争からの脱却', 'Mixue・Luckinとの単純値下げ合戦を避け、ZUSのアプリ効率、CHAGEEのHDP健康・JAKIMハラル認証、Hock Keeの伝統体験に学び付加価値とハラル輸出を強化。'],
        ['労働・雇用機関', '離職者の迅速マッチングと高度化', 'PERKESO・MYFutureJobsで閉店離職者を拡大中の飲食・ホテル企業へ即時連携。HRD Corp再教育でバリスタから店舗管理・フードテック職へのキャリア階段と適正賃金を整備。']
      ]
    },
    quote: {
      text: '「大型外資が去った後も、引き上げられた賃料基準線はそのまま残る。今マレーシアに必要なのは排他的規制ではなく、地場中小事業者と若年層が低マージンの消耗戦を超え、高付加価値領域へ移れる商業・雇用安全網である。」',
      footer: '2026年12月 マレーシアF&B市場構造変化 深層分析 総合提言'
    },
    sourcesTitle: '参考資料・最新補足ソース (16件)'
  };
})();
