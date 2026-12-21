// 医学物理士認定試験（2019〜2024年度）問題図表データ
// 多肢選択式（37点）：アップロードされた過去問原図PNGを使用
// 記述式（2022・2024年度）：図表・グラフ・評価マトリクスを描画
window.EXAM_FIGURES = (function () {
  const MC_PNG_LIST = [
    ["2019-40", "2019_40.png", "2019年度 問40 医用モニタ管理グレードの組合せ表"],
    ["2019-53", "2019_53.png", "2019年度 問53 TMRおよびOPFの表"],
    ["2019-54", "2019_54.png", "2019年度 問54 ウエッジフィルタの線量分布図"],
    ["2019-56", "2019_56.png", "2019年度 問56 PTVおよびOARのDVH"],
    ["2019-61", "2019_61.png", "2019年度 問61 検出面と粒子の入射方向"],
    ["2020-54", "2020_54.png", "2020年度 問54 肺腫瘍を伴うCT画像ファントム図"],
    ["2020-55", "2020_55.png", "2020年度 問55 電子線の深部線量分布曲線"],
    ["2020-68", "2020_68.png", "2020年度 問68 電子に対する水/物質の質量衝突阻止能比"],
    ["2020-73", "2020_73.png", "2020年度 問73 3×3空間フィルタ（ア〜オ）"],
    ["2021-16", "2021_16.png", "2021年度 問16 箱ひげ図"],
    ["2021-53", "2021_53.png", "2021年度 問53 CT値-相対電子密度変換曲線"],
    ["2021-57", "2021_57.png", "2021年度 問57 炭素線の深部線量曲線（SOBP）"],
    ["2021-61", "2021_61.png", "2021年度 問61 光子に対する空気の質量減弱係数・質量エネルギー吸収係数"],
    ["2022-05", "2022_5.png",  "2022年度 問5 核種データ表"],
    ["2022-16", "2022_16.png", "2022年度 問16 数値と相対度数の表"],
    ["2022-51", "2022_51.png", "2022年度 問51 4種類の放射線の深部線量百分率"],
    ["2022-52", "2022_52.png", "2022年度 問52 線量-体積ヒストグラム（DVH）"],
    ["2022-71", "2022_71.png", "2022年度 問71 変換前後の座標系"],
    ["2022-73", "2022_73.png", "2022年度 問73 胸部X線画像の2次元パワースペクトル"],
    ["2022-74", "2022_74.png", "2022年度 問74 3×3空間フィルタ（ア〜オ）"],
    ["2023-09", "2023_9.png",  "2023年度 問9 空気に対する水の質量衝突阻止能比"],
    ["2023-20", "2023_20.png", "2023年度 問20 カプランマイヤー法 生存曲線（ア〜オ）"],
    ["2023-44", "2023_44.png", "2023年度 問44 指数関数の計算値表"],
    ["2023-51", "2023_51.png", "2023年度 問51 不均質層を含む高エネルギーX線の深部線量百分率"],
    ["2023-55", "2023_55.png", "2023年度 問55 ラジオクロミックフィルムの線量-黒化度曲線"],
    ["2023-56", "2023_56.png", "2023年度 問56 2点電圧法の補正式係数表"],
    ["2023-62", "2023_62.png", "2023年度 問62 水等価ファントムの元素組成と密度"],
    ["2023-76", "2023_76.png", "2023年度 問76 画像Aと移動平均フィルタ"],
    ["2024-01", "2024_1.png",  "2024年度 問1 水素原子の動径方向波動関数"],
    ["2024-03", "2024_3.png",  "2024年度 問3 核種の質量エネルギー表"],
    ["2024-08", "2024_8.png",  "2024年度 問8 電子線の空気に対する水の質量衝突阻止能比"],
    ["2024-16", "2024_16.png", "2024年度 問16 放射線治療患者の年齢の度数分布表"],
    ["2024-47", "2024_47.png", "2024年度 問47 指数関数の計算値表"],
    ["2024-51", "2024_51.png", "2024年度 問51 微分型DVHと積分型DVH"],
    ["2024-55", "2024_55.png", "2024年度 問55 電子線の水に対する深部線量百分率"],
    ["2024-71", "2024_71.png", "2024年度 問71 画像Aと空間フィルタB"],
    ["2024-78", "2024_78.png", "2024年度 問78 5科目の試験結果表"],
    // 医学生物系（2019〜2024年度・15点：過去問PDFから切り出し）
    ["mb-2021-02", "mb_2021_2.png",  "医学生物 2021年度 問2 乳癌のリンパ節進展様式図"],
    ["mb-2021-11", "mb_2021_11.png", "医学生物 2021年度 問11 肺の換気モデルと等価電気回路図"],
    ["mb-2021-22", "mb_2021_22.png", "医学生物 2021年度 問22 頭部MRI体軸断面（①〜⑤）"],
    ["mb-2021-52", "mb_2021_52.png", "医学生物 2021年度 問52 コロニーアッセイ結果（0 Gy / 6 Gy）"],
    ["mb-2021-54", "mb_2021_54.png", "医学生物 2021年度 問54 細胞周期と生存率曲線（ハイパーサーミア・放射線）"],
    ["mb-2022-08", "mb_2022_8.png",  "医学生物 2022年度 問8 頭部MRI画像（①〜⑤）"],
    ["mb-2022-09", "mb_2022_9.png",  "医学生物 2022年度 問9 大動脈の伸展性と血圧の概念図・等価回路図"],
    ["mb-2022-30", "mb_2022_30.png", "医学生物 2022年度 問30 骨盤CT画像（矢印）"],
    ["mb-2022-59", "mb_2022_59.png", "医学生物 2022年度 問59 LQモデルによる細胞生存率曲線（1回照射・分割照射）"],
    ["mb-2023-08", "mb_2023_8.png",  "医学生物 2023年度 問8 大動脈の進展性と血圧の等価回路図"],
    ["mb-2023-10", "mb_2023_10.png", "医学生物 2023年度 問10 ヘモグロビンの酸素解離曲線（ア〜オ）"],
    ["mb-2023-28", "mb_2023_28.png", "医学生物 2023年度 問28 肺のCT画像"],
    ["mb-2024-07", "mb_2024_7.png",  "医学生物 2024年度 問7 頭部MRI画像（a〜e）"],
    ["mb-2024-12", "mb_2024_12.png", "医学生物 2024年度 問12 肺の換気モデルと等価電気回路図"],
    ["mb-2024-26", "mb_2024_26.png", "医学生物 2024年度 問26 健常人の胸部CT画像（矢印）"]
  ];

  const figs = {};
  MC_PNG_LIST.forEach(([id, file, alt]) => {
    const src = `images/figures/${file}`;
    figs[id] = `
      <figure class="q-img-wrap">
        <img src="${src}" alt="${alt}" class="q-img" data-zoom-src="${src}" data-zoom-alt="${alt}" loading="lazy" title="クリックして拡大表示">
        <figcaption class="q-img-caption">${alt}（クリックで拡大）</figcaption>
      </figure>`;
  });

  // =========================================================================
  // 記述式過去問（2022・2024年度）用の図表
  // =========================================================================
  // 2022 核医学A 設問3: SPECTファントム画像 (Δr=1, Nt=180)
  figs["desc-2022-nm-A-q3"] = `
    <svg viewBox="0 0 220 220" class="q-svg q-svg-sm" role="img" aria-label="Δr=1、Nt=180のSPECT再構成画像">
      <rect x="10" y="10" width="200" height="200" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <circle cx="110" cy="110" r="76" fill="#d1d5db" stroke="#4b5563" stroke-width="1"/>
      <circle cx="80" cy="78" r="16" fill="#111827"/>
    </svg>`;

  // 2022 核医学B 設問1(2): コンプトン散乱の運動量保存則ベクトル図
  figs["desc-2022-nm-B-q1"] = `
    <svg viewBox="0 0 400 220" class="q-svg" role="img" aria-label="コンプトン散乱の運動量保存則">
      <defs>
        <marker id="dArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="400" height="220" fill="#ffffff"/>
      <!-- Horizontal arrow (b): incident photon momentum -->
      <line x1="40" y1="115" x2="325" y2="115" stroke="#111827" stroke-width="2" marker-end="url(#dArrB)"/>
      <text x="195" y="138" font-size="14" font-weight="bold" fill="#111827">(b)</text>
      <!-- Upper-right arrow (a): scattered photon momentum -->
      <line x1="40" y1="115" x2="215" y2="35" stroke="#111827" stroke-width="2" marker-end="url(#dArrB)"/>
      <text x="122" y="62" font-size="14" font-weight="bold" fill="#111827">(a)</text>
      <!-- Lower-right arrow: recoil electron momentum -->
      <line x1="40" y1="115" x2="150" y2="195" stroke="#111827" stroke-width="2" marker-end="url(#dArrB)"/>
      <text x="58" y="188" font-size="13" fill="#111827">反跳電子の運動量</text>
      <!-- Dashed parallelogram completion -->
      <line x1="215" y1="35" x2="325" y2="115" stroke="#475569" stroke-width="1.4" stroke-dasharray="5,4"/>
      <line x1="150" y1="195" x2="325" y2="115" stroke="#475569" stroke-width="1.4" stroke-dasharray="5,4"/>
      <!-- Angle arc θ -->
      <path d="M 105,115 A 65,65 0 0 0 98,89" fill="none" stroke="#111827" stroke-width="1.3"/>
      <text x="112" y="106" font-size="14" font-style="italic" fill="#111827">θ</text>
    </svg>`;

  // 2022 治療A 図1: 脊髄のDVH (治療計画A・B)
  figs["desc-2022-rt-A-fig1"] = `
    <svg viewBox="0 0 430 275" class="q-svg" role="img" aria-label="図1 治療計画AおよびBにおける脊髄のDVH">
      <rect x="0" y="0" width="430" height="275" fill="#ffffff"/>
      <g stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="3,2">
        ${[10,20,30,40,50,60,70].map(d => `<line x1="${65+d*4}" y1="20" x2="${65+d*4}" y2="210"/>`).join("")}
        ${[20,40,60,80].map(v => `<line x1="65" y1="${210-v*1.9}" x2="385" y2="${210-v*1.9}"/>`).join("")}
      </g>
      <rect x="65" y="20" width="320" height="190" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="11" fill="#111827" text-anchor="end">
        ${[0,20,40,60,80,100].map(v => `<text x="58" y="${214-v*1.9}">${v}</text>`).join("")}
      </g>
      <g font-size="11" fill="#111827" text-anchor="middle">
        ${[0,10,20,30,40,50,60,70,80].map(d => `<text x="${65+d*4}" y="226">${d}</text>`).join("")}
      </g>
      <!-- Plan A (solid): (0,100)-(20,100)-(20,90)-(30,90)-(30,40)-(40,40)-(40,20)-(45,20)-(45,0) -->
      <polyline points="65,20 145,20 145,39 185,39 185,134 225,134 225,172 245,172 245,210" fill="none" stroke="#111827" stroke-width="2"/>
      <!-- Plan B (dashed): (0,100)-(0,80)-(10,80)-(10,60)-(35,60)-(35,30)-(50,30)-(50,10)-(55,10)-(55,0) -->
      <polyline points="65,20 65,58 105,58 105,96 205,96 205,153 265,153 265,191 285,191 285,210" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/>
      <!-- Legend -->
      <rect x="276" y="28" width="102" height="44" fill="#ffffff" stroke="#94a3b8" stroke-width="0.9"/>
      <line x1="284" y1="42" x2="310" y2="42" stroke="#111827" stroke-width="2"/><text x="316" y="46" font-size="11" fill="#111827">治療計画A</text>
      <line x1="284" y1="60" x2="310" y2="60" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/><text x="316" y="64" font-size="11" fill="#111827">治療計画B</text>
      <text x="225" y="248" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">線量 (Gy)</text>
      <text x="22" y="115" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 115)">体積 (%)</text>
      <text x="225" y="268" font-size="12" text-anchor="middle" fill="#334155">図1　治療計画AおよびBにおける脊髄のDVH</text>
    </svg>`;

  // 2022 治療A 図2: 危険臓器A・BのDVH
  figs["desc-2022-rt-A-fig2"] = `
    <svg viewBox="0 0 430 275" class="q-svg" role="img" aria-label="図2 危険臓器AおよびBのDVH">
      <rect x="0" y="0" width="430" height="275" fill="#ffffff"/>
      <g stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="3,2">
        ${[10,20,30,40,50,60,70].map(d => `<line x1="${65+d*4}" y1="20" x2="${65+d*4}" y2="210"/>`).join("")}
        ${[20,40,60,80].map(v => `<line x1="65" y1="${210-v*1.9}" x2="385" y2="${210-v*1.9}"/>`).join("")}
      </g>
      <rect x="65" y="20" width="320" height="190" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="11" fill="#111827" text-anchor="end">
        ${[0,20,40,60,80,100].map(v => `<text x="58" y="${214-v*1.9}">${v}</text>`).join("")}
      </g>
      <g font-size="11" fill="#111827" text-anchor="middle">
        ${[0,10,20,30,40,50,60,70,80].map(d => `<text x="${65+d*4}" y="226">${d}</text>`).join("")}
      </g>
      <!-- OAR A (solid): (0,100)-(20,100)-(20,90)-(30,90)-(30,80)-(40,80)-(40,40)-(50,40)-(50,0) -->
      <polyline points="65,20 145,20 145,39 185,39 185,58 225,58 225,134 265,134 265,210" fill="none" stroke="#111827" stroke-width="2"/>
      <!-- OAR B (dashed): (0,100)-(15,100)-(15,80)-(45,80)-(45,50)-(55,50)-(55,20)-(60,20)-(60,0) -->
      <polyline points="65,20 125,20 125,58 245,58 245,115 285,115 285,172 305,172 305,210" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
      <rect x="276" y="28" width="102" height="44" fill="#ffffff" stroke="#94a3b8" stroke-width="0.9"/>
      <line x1="284" y1="42" x2="310" y2="42" stroke="#111827" stroke-width="2"/><text x="316" y="46" font-size="11" fill="#111827">危険臓器A</text>
      <line x1="284" y1="60" x2="310" y2="60" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/><text x="316" y="64" font-size="11" fill="#111827">危険臓器B</text>
      <text x="225" y="248" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">線量 (Gy)</text>
      <text x="22" y="115" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 115)">体積 (%)</text>
      <text x="225" y="268" font-size="12" text-anchor="middle" fill="#334155">図2　危険臓器AおよびBのDVH</text>
    </svg>`;

  // 2022 治療A 図3: 最初の治療計画 vs 再撮像CTでの評価
  figs["desc-2022-rt-A-fig3"] = `
    <svg viewBox="0 0 430 275" class="q-svg" role="img" aria-label="図3 ターゲットのDVH変化">
      <rect x="0" y="0" width="430" height="275" fill="#ffffff"/>
      <g stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="3,2">
        ${[10,20,30,40,50,60,70].map(d => `<line x1="${65+d*4}" y1="20" x2="${65+d*4}" y2="210"/>`).join("")}
        ${[20,40,60,80].map(v => `<line x1="65" y1="${210-v*1.9}" x2="385" y2="${210-v*1.9}"/>`).join("")}
      </g>
      <rect x="65" y="20" width="320" height="190" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="11" fill="#111827" text-anchor="end">
        ${[0,20,40,60,80,100].map(v => `<text x="58" y="${214-v*1.9}">${v}</text>`).join("")}
      </g>
      <g font-size="11" fill="#111827" text-anchor="middle">
        ${[0,10,20,30,40,50,60,70,80].map(d => `<text x="${65+d*4}" y="226">${d}</text>`).join("")}
      </g>
      <!-- Initial plan (solid): flat 100% until 68Gy, drops steeply to 0% at 78Gy -->
      <path d="M 65,20 L 337,20 C 348,22 353,55 357,115 C 361,175 367,208 377,210" fill="none" stroke="#111827" stroke-width="2"/>
      <!-- Re-CT eval (dashed): drops starting 55Gy, 80% at 65Gy, 20% at 70Gy, 0% at 78Gy -->
      <path d="M 65,20 L 285,20 C 302,22 315,38 325,58 C 335,95 341,148 345,172 C 351,196 362,208 377,210" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/>
      <rect x="82" y="148" width="150" height="46" fill="#ffffff" stroke="#94a3b8" stroke-width="0.9"/>
      <line x1="90" y1="163" x2="116" y2="163" stroke="#111827" stroke-width="2"/><text x="122" y="167" font-size="11" fill="#111827">最初の治療計画</text>
      <line x1="90" y1="181" x2="116" y2="181" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/><text x="122" y="185" font-size="11" fill="#111827">再撮像CTでの評価</text>
      <text x="225" y="248" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">線量 (Gy)</text>
      <text x="22" y="115" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 115)">体積 (%)</text>
      <text x="225" y="268" font-size="12" text-anchor="middle" fill="#334155">図3　再撮像CTでのターゲットDVH</text>
    </svg>`;

  // 2022 治療B: CT number vs Relative electron density
  figs["desc-2022-rt-B"] = `
    <svg viewBox="0 0 430 265" class="q-svg" role="img" aria-label="CT値と相対電子密度の関係曲線">
      <rect x="0" y="0" width="430" height="265" fill="#ffffff"/>
      <!-- x: -1000..1000 (300px, 0.15px/HU), x0=75 (x=225 is 0 HU); y: 0..1.6 (192px, 120px/unit), y0=212 -->
      <g stroke="#cbd5e1" stroke-width="0.7">
        ${[-1000,-500,0,500,1000].map(hu => `<line x1="${75+(hu+1000)*0.15}" y1="20" x2="${75+(hu+1000)*0.15}" y2="212"/>`).join("")}
        ${[0,0.2,0.4,0.6,0.8,1.0,1.2,1.4,1.6].map(v => `<line x1="75" y1="${212-v*120}" x2="375" y2="${212-v*120}"/>`).join("")}
      </g>
      <rect x="75" y="20" width="300" height="192" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="10.5" fill="#111827" text-anchor="end">
        ${[0,0.2,0.4,0.6,0.8,1.0,1.2,1.4,1.6].map(v => `<text x="68" y="${216-v*120}">${v.toFixed(1)}</text>`).join("")}
      </g>
      <g font-size="10.5" fill="#111827" text-anchor="middle">
        ${[-1000,-500,0,500,1000].map(hu => `<text x="${75+(hu+1000)*0.15}" y="228">${hu}</text>`).join("")}
      </g>
      <!-- Bilinear curve: (-800, 0.2) -> (50, 1.04) -> (880, 1.45) -->
      <polyline points="105,188 232.5,87.2 357,38" fill="none" stroke="#111827" stroke-width="2.2"/>
      <text x="225" y="252" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">CT number</text>
      <text x="22" y="116" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 116)">Relative electron density</text>
    </svg>`;

  // 2022 計測A 図1: 1/V vs 1/Q (Jaffeプロット)
  figs["desc-2022-ms-A-fig1"] = `
    <svg viewBox="0 0 430 270" class="q-svg" role="img" aria-label="図1 1/Vと1/Qのプロット">
      <rect x="0" y="0" width="430" height="270" fill="#ffffff"/>
      <!-- x: 0..0.020 (300px, 15000px/unit), x0=80; y: 0.064..0.070 (180px, 30000px/unit), y0=205 -->
      <g stroke="#cbd5e1" stroke-width="0.6" stroke-dasharray="2,2">
        ${[0.005,0.010,0.015].map(x => `<line x1="${80+x*15000}" y1="25" x2="${80+x*15000}" y2="205"/>`).join("")}
        ${[0.065,0.066,0.067,0.068,0.069].map(y => `<line x1="80" y1="${205-(y-0.064)*30000}" x2="380" y2="${205-(y-0.064)*30000}"/>`).join("")}
      </g>
      <rect x="80" y="25" width="300" height="180" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="10.5" fill="#111827" text-anchor="end">
        ${[0.064,0.065,0.066,0.067,0.068,0.069,0.070].map(y => `<text x="73" y="${209-(y-0.064)*30000}">${y.toFixed(3)}</text>`).join("")}
      </g>
      <g font-size="10.5" fill="#111827" text-anchor="middle">
        ${[0,0.005,0.010,0.015,0.020].map(x => `<text x="${80+x*15000}" y="222">${x.toFixed(3)}</text>`).join("")}
      </g>
      ${[[0.0025,0.06507],[0.00333,0.06529],[0.005,0.06573],[0.010,0.06679],[0.020,0.06906]].map(([x,y]) =>
        `<circle cx="${(80+x*15000).toFixed(1)}" cy="${(205-(y-0.064)*30000).toFixed(1)}" r="4.5" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>`
      ).join("")}
      <text x="230" y="244" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">1 / V [V⁻¹]</text>
      <text x="22" y="115" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 115)">1 / Q [nC⁻¹]</text>
      <text x="230" y="264" font-size="12" text-anchor="middle" fill="#334155">図1　表1のデータからプロットした 1/V と 1/Q の関係</text>
    </svg>`;

  // 2022 計測A 図2: 0.01cc電離箱の極性違いによる1/Vと1/Q
  figs["desc-2022-ms-A-fig2"] = `
    <svg viewBox="0 0 430 270" class="q-svg" role="img" aria-label="図2 0.01cc円筒形電離箱の印加電圧極性による1/Vと1/Qの関係">
      <rect x="0" y="0" width="430" height="270" fill="#ffffff"/>
      <!-- x: 0..0.010 (300px, 30000px/unit), x0=80; y: 0.386..0.394 (180px, 22500px/unit), y0=205 -->
      <g stroke="#cbd5e1" stroke-width="0.6" stroke-dasharray="2,2">
        ${[0.002,0.004,0.006,0.008].map(x => `<line x1="${80+x*30000}" y1="25" x2="${80+x*30000}" y2="205"/>`).join("")}
        ${[0.388,0.390,0.392].map(y => `<line x1="80" y1="${205-(y-0.386)*22500}" x2="380" y2="${205-(y-0.386)*22500}"/>`).join("")}
      </g>
      <rect x="80" y="25" width="300" height="180" fill="none" stroke="#111827" stroke-width="1.4"/>
      <g font-size="10.5" fill="#111827" text-anchor="end">
        ${[0.386,0.388,0.390,0.392,0.394].map(y => `<text x="73" y="${209-(y-0.386)*22500}">${y.toFixed(3)}</text>`).join("")}
      </g>
      <g font-size="10.5" fill="#111827" text-anchor="middle">
        ${[0,0.002,0.004,0.006,0.008,0.010].map(x => `<text x="${80+x*30000}" y="222">${x.toFixed(4)}</text>`).join("")}
      </g>
      <!-- Black circles (upper series) -->
      ${[[0.002,0.3894],[0.00333,0.3905],[0.004,0.3911],[0.005,0.3918],[0.00667,0.3925],[0.010,0.3940]].map(([x,y]) =>
        `<circle cx="${(80+x*30000).toFixed(1)}" cy="${(205-(y-0.386)*22500).toFixed(1)}" r="4.5" fill="#111827" stroke="#111827" stroke-width="1.5"/>`
      ).join("")}
      <!-- White circles (lower series) -->
      ${[[0.002,0.3866],[0.00333,0.3870],[0.004,0.3873],[0.005,0.3876],[0.00667,0.3881],[0.010,0.3890]].map(([x,y]) =>
        `<circle cx="${(80+x*30000).toFixed(1)}" cy="${(205-(y-0.386)*22500).toFixed(1)}" r="4.5" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>`
      ).join("")}
      <text x="230" y="244" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">1 / V [V⁻¹]</text>
      <text x="22" y="115" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 115)">1 / Q [nC⁻¹]</text>
      <text x="230" y="264" font-size="12" text-anchor="middle" fill="#334155">図2　中心電極の極性が異なる場合の 1/V と 1/Q の関係</text>
    </svg>`;

  // =========================================================================
  // 2019〜2021・2023年度 記述式過去問用の図表（14点）
  // =========================================================================
  // 2019 核医学A: 2組織コンパートメントモデル
  figs["desc-2019-nm-A"] = `
    <svg viewBox="0 0 480 155" class="q-svg" role="img" aria-label="2組織コンパートメントモデル">
      <defs>
        <marker id="cmArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="480" height="155" fill="#ffffff"/>
      <rect x="28" y="25" width="110" height="82" fill="#f8fafc" stroke="#111827" stroke-width="1.6"/>
      <text x="83" y="72" font-size="16" font-style="italic" text-anchor="middle" fill="#111827">C<tspan dy="4" font-size="11" font-style="normal">p</tspan><tspan dy="-4">(t)</tspan></text>
      <text x="83" y="132" font-size="14" text-anchor="middle" fill="#111827">血漿 p</text>

      <rect x="185" y="25" width="110" height="82" fill="#f8fafc" stroke="#111827" stroke-width="1.6"/>
      <text x="240" y="72" font-size="16" font-style="italic" text-anchor="middle" fill="#111827">C<tspan dy="4" font-size="11" font-style="normal">1</tspan><tspan dy="-4">(t)</tspan></text>
      <text x="240" y="132" font-size="14" text-anchor="middle" fill="#111827">組織 1</text>

      <rect x="342" y="25" width="110" height="82" fill="#f8fafc" stroke="#111827" stroke-width="1.6"/>
      <text x="397" y="72" font-size="16" font-style="italic" text-anchor="middle" fill="#111827">C<tspan dy="4" font-size="11" font-style="normal">2</tspan><tspan dy="-4">(t)</tspan></text>
      <text x="397" y="132" font-size="14" text-anchor="middle" fill="#111827">組織 2</text>

      <!-- Arrows K1, k2 -->
      <line x1="138" y1="50" x2="181" y2="50" stroke="#111827" stroke-width="1.8" marker-end="url(#cmArr)"/>
      <text x="161" y="42" font-size="14" font-style="italic" text-anchor="middle" fill="#111827">K<tspan dy="3" font-size="10" font-style="normal">1</tspan></text>
      <line x1="185" y1="82" x2="142" y2="82" stroke="#111827" stroke-width="1.8" marker-end="url(#cmArr)"/>
      <text x="161" y="100" font-size="14" font-style="italic" text-anchor="middle" fill="#111827">k<tspan dy="3" font-size="10" font-style="normal">2</tspan></text>

      <!-- Arrows k3, k4 -->
      <line x1="295" y1="50" x2="338" y2="50" stroke="#111827" stroke-width="1.8" marker-end="url(#cmArr)"/>
      <text x="318" y="42" font-size="14" font-style="italic" text-anchor="middle" fill="#111827">k<tspan dy="3" font-size="10" font-style="normal">3</tspan></text>
      <line x1="342" y1="82" x2="299" y2="82" stroke="#111827" stroke-width="1.8" marker-end="url(#cmArr)"/>
      <text x="318" y="100" font-size="14" font-style="italic" text-anchor="middle" fill="#111827">k<tspan dy="3" font-size="10" font-style="normal">4</tspan></text>
    </svg>`;

  // 2019 核医学B 設問4: 19本PMT円形シンチレータ配置図
  figs["desc-2019-nm-B-q4"] = (function () {
    const cx0 = 195, cy0 = 175, d = 44, r = d / 2;
    const dy = d * Math.sqrt(3) / 2;
    const rows = [
      { y: -2, vals: ["0", "0", "0"] },
      { y: -1, vals: ["0", "0", "0", "0"] },
      { y:  0, vals: ["0", "0.40", "0.20", "0", "0"] },
      { y:  1, vals: ["0.25", "0.60", "0.30", "0"] },
      { y:  2, vals: ["0.30", "0.10", "0"] }
    ];
    let circles = "";
    rows.forEach((row) => {
      const n = row.vals.length;
      const startX = cx0 - ((n - 1) / 2) * d;
      const py = cy0 + row.y * dy;
      row.vals.forEach((v, i) => {
        const px = startX + i * d;
        const fill = v !== "0" ? "#eff6ff" : "#ffffff";
        circles += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="${fill}" stroke="#111827" stroke-width="1.4"/>`;
        circles += `<text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" font-size="11.5" font-weight="${v !== "0" ? "bold" : "normal"}" text-anchor="middle" fill="#111827">${v}</text>`;
      });
    });
    return `
      <svg viewBox="0 0 420 350" class="q-svg" role="img" aria-label="円形シンチレータと19本のPMTの相対出力">
        <defs>
          <marker id="pmtArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="420" height="350" fill="#ffffff"/>
        <!-- Outer scintillator circle -->
        <circle cx="${cx0}" cy="${cy0}" r="${r * 5 + 3}" fill="#f8fafc" stroke="#111827" stroke-width="1.8"/>
        <!-- PMT circles -->
        ${circles}
        <!-- Dashed axes -->
        <line x1="20" y1="${cy0}" x2="365" y2="${cy0}" stroke="#475569" stroke-width="1.1" stroke-dasharray="5,4" marker-end="url(#pmtArr)"/>
        <line x1="${cx0}" y1="335" x2="${cx0}" y2="18" stroke="#475569" stroke-width="1.1" stroke-dasharray="5,4" marker-end="url(#pmtArr)"/>
        <text x="355" y="${cy0 + 18}" font-size="13" font-weight="bold" fill="#111827">X</text>
        <text x="${cx0 + 10}" y="28" font-size="13" font-weight="bold" fill="#111827">Y</text>
        <!-- Origin pointer -->
        <line x1="312" y1="68" x2="${cx0 + 4}" y2="${cy0 - 3}" stroke="#475569" stroke-width="1" marker-end="url(#pmtArr)"/>
        <text x="292" y="58" font-size="12" fill="#111827">座標 (0, 0)</text>
        <!-- Scintillator pointer -->
        <line x1="92" y1="298" x2="122" y2="262" stroke="#111827" stroke-width="1.1" marker-end="url(#pmtArr)"/>
        <text x="34" y="314" font-size="12" fill="#111827">シンチレータ</text>
        <!-- PMT pointer -->
        <line x1="296" y1="296" x2="252" y2="258" stroke="#111827" stroke-width="1.1" marker-end="url(#pmtArr)"/>
        <text x="298" y="308" font-size="12" fill="#111827">PMT</text>
      </svg>`;
  })();

  // 2019 治療B 設問2 & 設問3: Sc, Sp 照射野依存性 (FF / FFF)
  function buildScSpPair(includeFFF) {
    // Left: Sc (0..45 cm -> x=55..235, 4px/cm; y=0.85..1.15 -> 165..20, 483.3px/unit)
    // Right: Sp (0..45 cm -> x=325..505, 4px/cm; y=0.85..1.25 -> 165..20, 362.5px/unit)
    const sx = (v) => 55 + v * 4;
    const syC = (v) => 165 - (v - 0.85) / 0.30 * 145;
    const rx = (v) => 325 + v * 4;
    const syP = (v) => 165 - (v - 0.85) / 0.40 * 145;

    const sc6 = [[5,0.965],[8,0.988],[10,1.000],[15,1.012],[20,1.022],[25,1.028],[30,1.032],[35,1.033],[40,1.034]];
    const scFFF = [[5,0.988],[8,0.996],[10,1.000],[15,1.006],[20,1.011],[25,1.013],[30,1.015],[35,1.015],[40,1.014]];
    const sp6 = [[5,0.915],[8,0.965],[10,1.000],[15,1.045],[20,1.080],[25,1.105],[30,1.124],[35,1.137],[40,1.147]];
    const spFFF = [[5,0.922],[8,0.968],[10,1.000],[15,1.042],[20,1.072],[25,1.093],[30,1.106],[35,1.115],[40,1.121]];

    const poly = (pts, fx, fy) => pts.map(([x, y]) => `${fx(x).toFixed(1)},${fy(y).toFixed(1)}`).join(" ");
    const dots = (pts, fx, fy, square) => pts.map(([x, y]) =>
      square
        ? `<rect x="${(fx(x)-2.6).toFixed(1)}" y="${(fy(y)-2.6).toFixed(1)}" width="5.2" height="5.2" fill="#2563eb"/>`
        : `<circle cx="${fx(x).toFixed(1)}" cy="${fy(y).toFixed(1)}" r="2.7" fill="#111827"/>`
    ).join("");

    return `
      <svg viewBox="0 0 540 230" class="q-svg q-svg-wide" role="img" aria-label="${includeFFF ? "FF有無によるSc・Spの比較" : "6MV X線の照射野によるSc・Spの変化"}">
        <rect x="0" y="0" width="540" height="230" fill="#ffffff"/>
        <!-- Left plot: Sc -->
        <rect x="55" y="20" width="180" height="145" fill="none" stroke="#111827" stroke-width="1.2"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0.85,0.90,0.95,1.00,1.05,1.10,1.15].map(v => `<text x="50" y="${(syC(v)+3).toFixed(1)}">${v.toFixed(2)}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,10,20,30,40].map(v => `<text x="${sx(v)}" y="179">${v}</text>`).join("")}
        </g>
        <polyline points="${poly(sc6, sx, syC)}" fill="none" stroke="#111827" stroke-width="1.6"/>
        ${dots(sc6, sx, syC, false)}
        ${includeFFF ? `<polyline points="${poly(scFFF, sx, syC)}" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5,3"/>${dots(scFFF, sx, syC, true)}` : ""}
        <g font-size="10" fill="#111827">
          <line x1="145" y1="${includeFFF ? 46 : 112}" x2="165" y2="${includeFFF ? 46 : 112}" stroke="#111827" stroke-width="1.5"/>
          <circle cx="155" cy="${includeFFF ? 46 : 112}" r="2.5" fill="#111827"/>
          <text x="170" y="${includeFFF ? 49 : 115}">6 MV</text>
          ${includeFFF ? `<line x1="145" y1="62" x2="165" y2="62" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/><rect x="152.5" y="59.5" width="5" height="5" fill="#2563eb"/><text x="170" y="65">6 MV FF free</text>` : ""}
        </g>
        <text x="145" y="198" font-size="10.5" text-anchor="middle" fill="#111827">A side of square field [cm]</text>
        <text x="16" y="92" font-size="11" font-style="italic" text-anchor="middle" fill="#111827" transform="rotate(-90 16 92)">S<tspan dy="3" font-size="8" font-style="normal">c</tspan></text>
        <text x="145" y="218" font-size="11" font-weight="bold" text-anchor="middle" fill="#111827">(a) S<tspan dy="2" font-size="8">c</tspan></text>

        <!-- Right plot: Sp -->
        <rect x="325" y="20" width="180" height="145" fill="none" stroke="#111827" stroke-width="1.2"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0.85,0.90,0.95,1.00,1.05,1.10,1.15,1.20,1.25].map(v => `<text x="320" y="${(syP(v)+3).toFixed(1)}">${v.toFixed(2)}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,10,20,30,40].map(v => `<text x="${rx(v)}" y="179">${v}</text>`).join("")}
        </g>
        <polyline points="${poly(sp6, rx, syP)}" fill="none" stroke="#111827" stroke-width="1.6"/>
        ${dots(sp6, rx, syP, false)}
        ${includeFFF ? `<polyline points="${poly(spFFF, rx, syP)}" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5,3"/>${dots(spFFF, rx, syP, true)}` : ""}
        <g font-size="10" fill="#111827">
          <line x1="405" y1="114" x2="425" y2="114" stroke="#111827" stroke-width="1.5"/>
          <circle cx="415" cy="114" r="2.5" fill="#111827"/>
          <text x="430" y="117">6 MV</text>
          ${includeFFF ? `<line x1="405" y1="130" x2="425" y2="130" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/><rect x="412.5" y="127.5" width="5" height="5" fill="#2563eb"/><text x="430" y="133">6 MV FF free</text>` : ""}
        </g>
        <text x="415" y="198" font-size="10.5" text-anchor="middle" fill="#111827">A side of square field [cm]</text>
        <text x="286" y="92" font-size="11" font-style="italic" text-anchor="middle" fill="#111827" transform="rotate(-90 286 92)">S<tspan dy="3" font-size="8" font-style="normal">p</tspan></text>
        <text x="415" y="218" font-size="11" font-weight="bold" text-anchor="middle" fill="#111827">(b) S<tspan dy="2" font-size="8">p</tspan></text>
      </svg>`;
  }
  figs["desc-2019-rt-B-q2"] = buildScSpPair(false);
  figs["desc-2019-rt-B-q3"] = buildScSpPair(true);

  // 2020 診断B 設問1: 超音波プローブと空間分解能 (a)(b)(c)
  figs["desc-2020-diag-B-q1"] = `
    <svg viewBox="0 0 460 220" class="q-svg" role="img" aria-label="超音波ビームと空間分解能 (a)(b)(c)">
      <defs>
        <marker id="usArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="#ffffff"/>
      <!-- Scan direction arrow -->
      <line x1="48" y1="62" x2="205" y2="30" stroke="#111827" stroke-width="1.3" marker-start="url(#usArr)" marker-end="url(#usArr)"/>
      <text x="122" y="34" font-size="12" text-anchor="middle" fill="#111827">走査方向</text>
      <!-- Linear probe block -->
      <polygon points="48,78 212,46 244,64 80,96" fill="#f1f5f9" stroke="#111827" stroke-width="1.5"/>
      <polygon points="48,78 80,96 80,148 48,130" fill="#e2e8f0" stroke="#111827" stroke-width="1.5"/>
      <polygon points="80,96 244,64 244,116 80,148" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
      <!-- Beam axis arrow -->
      <line x1="226" y1="90" x2="410" y2="164" stroke="#475569" stroke-width="1.1" stroke-dasharray="4,3" marker-end="url(#usArr)"/>
      <!-- Ultrasound beam envelope (narrowing at focus then expanding) -->
      <path d="M 226,68 Q 275,92 315,112 L 385,126 L 385,180 L 315,146 Q 275,134 226,112 Z" fill="#dbeafe" fill-opacity="0.45" stroke="#111827" stroke-width="1.3"/>
      <!-- Focus voxel slice -->
      <polygon points="295,105 310,101 310,140 295,144" fill="#93c5fd" fill-opacity="0.55" stroke="#111827" stroke-width="1.3"/>
      <!-- (a) axial resolution along beam -->
      <line x1="295" y1="74" x2="295" y2="104" stroke="#111827" stroke-width="0.9"/>
      <line x1="310" y1="70" x2="310" y2="100" stroke="#111827" stroke-width="0.9"/>
      <line x1="278" y1="80" x2="292" y2="77" stroke="#111827" stroke-width="1.2" marker-end="url(#usArr)"/>
      <line x1="326" y1="70" x2="313" y2="73" stroke="#111827" stroke-width="1.2" marker-end="url(#usArr)"/>
      <text x="336" y="64" font-size="12.5" font-weight="bold" fill="#111827">( a ) 分解能</text>
      <!-- (b) slice thickness (vertical) -->
      <line x1="310" y1="104" x2="310" y2="168" stroke="#111827" stroke-width="1.2" marker-start="url(#usArr)" marker-end="url(#usArr)"/>
      <text x="315" y="196" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#111827">( b ) 分解能</text>
      <!-- (c) azimuth/lateral resolution (scan direction) -->
      <line x1="286" y1="138" x2="304" y2="148" stroke="#111827" stroke-width="1.2" marker-start="url(#usArr)" marker-end="url(#usArr)"/>
      <text x="220" y="160" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#111827">( c ) 分解能</text>
      <text x="385" y="110" font-size="12" text-anchor="middle" fill="#111827">超音波ビーム</text>
    </svg>`;

  // 2020 核医学B 設問4: FBPフィルタ H(k) 周波数特性
  figs["desc-2020-nm-B-q4"] = (function () {
    const px = (k) => 60 + k * 210;
    const py = (h) => 200 - h * 175;
    const ptsA = [], ptsB = [], ptsC = [];
    for (let i = 0; i <= 100; i++) {
      const k = i / 100;
      const hA = k;
      const hB = (2 / Math.PI) * Math.sin(k * Math.PI / 2);
      const hC = 0.5 * k * (1 + Math.cos(k * Math.PI));
      ptsA.push(`${px(k).toFixed(1)},${py(hA).toFixed(1)}`);
      ptsB.push(`${px(k).toFixed(1)},${py(hB).toFixed(1)}`);
      ptsC.push(`${px(k).toFixed(1)},${py(hC).toFixed(1)}`);
    }
    return `
      <svg viewBox="0 0 510 245" class="q-svg q-svg-wide" role="img" aria-label="FBPフィルタ H(k) の周波数特性">
        <rect x="0" y="0" width="510" height="245" fill="#ffffff"/>
        <g stroke="#cbd5e1" stroke-width="0.6">
          ${[0.2,0.4,0.6,0.8].map(k => `<line x1="${px(k)}" y1="25" x2="${px(k)}" y2="200"/>`).join("")}
          ${[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(h => `<line x1="60" y1="${py(h)}" x2="270" y2="${py(h)}"/>`).join("")}
        </g>
        <rect x="60" y="25" width="210" height="175" fill="none" stroke="#111827" stroke-width="1.3"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0].map(h => `<text x="54" y="${(py(h)+3.5).toFixed(1)}">${h.toFixed(1)}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,0.2,0.4,0.6,0.8,1.0].map(k => `<text x="${px(k)}" y="215">${k.toFixed(1)}</text>`).join("")}
        </g>
        <polyline points="${ptsA.join(" ")}" fill="none" stroke="#111827" stroke-width="1.9"/>
        <polyline points="${ptsB.join(" ")}" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="2,3"/>
        <polyline points="${ptsC.join(" ")}" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7,3,2,3"/>
        <text x="196" y="72" font-size="12" font-weight="bold" fill="#111827">(A)</text>
        <text x="234" y="88" font-size="12" font-weight="bold" fill="#2563eb">(B)</text>
        <text x="208" y="172" font-size="12" font-weight="bold" fill="#dc2626">(C)</text>
        <text x="165" y="236" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827">規格化した周波数 k</text>
        <text x="18" y="112" font-size="11.5" font-weight="bold" font-style="italic" text-anchor="middle" fill="#111827" transform="rotate(-90 18 112)">H(k)</text>
        <!-- Formula legend on right -->
        <g font-size="12" fill="#111827">
          <text x="292" y="72" font-weight="bold">(A) : H(k) = |k|</text>
          <text x="292" y="122" font-weight="bold" fill="#2563eb">(B) : H(k) = (2k<tspan dy="3" font-size="9">cut</tspan><tspan dy="-3"> / π) |sin(kπ / 2k</tspan><tspan dy="3" font-size="9">cut</tspan><tspan dy="-3">)|</tspan></text>
          <text x="292" y="172" font-weight="bold" fill="#dc2626">(C) : H(k) = 0.5|k|{1 + cos(kπ / k<tspan dy="3" font-size="9">cut</tspan><tspan dy="-3">)}</tspan></text>
        </g>
      </svg>`;
  })();

  // 2020 治療A 設問2: 水に対する電子・陽子の質量阻止能 / 質量衝突阻止能 (両対数)
  figs["desc-2020-rt-A-q2"] = (function () {
    // x: log10(0.1)=-1 .. log10(1000)=3 (4 decades, 65px/dec -> 260px, x=75..335)
    // y: log10(0.7)=-0.15 .. log10(1000)=3 (3.15 decades -> 220px, y=240..20)
    const lx = (e) => 75 + (Math.log10(e) + 1) * 65;
    const ly = (s) => 240 - ((Math.log10(s) + 0.15) / 3.15) * 220;
    const proton = [[0.1,900],[0.2,690],[0.5,430],[1,270],[2,165],[5,80],[10,46],[20,26],[50,12.5],[100,7.3],[200,4.5],[500,2.75],[1000,2.2]];
    const eTotal = [[0.1,4.12],[0.2,2.79],[0.5,2.06],[1,1.87],[2,1.87],[5,2.02],[10,2.20],[20,2.50],[50,3.26],[100,4.52],[200,7.0],[500,14.8],[1000,28.5]];
    const eCol = [[0.1,4.12],[0.2,2.79],[0.5,2.05],[1,1.85],[2,1.84],[5,1.93],[10,2.00],[20,2.06],[50,2.14],[100,2.20],[200,2.26],[500,2.34],[1000,2.40]];
    const poly = (pts) => pts.map(([e, s]) => `${lx(e).toFixed(1)},${ly(s).toFixed(1)}`).join(" ");
    let grid = "";
    [0.1,1,10,100].forEach(dec => {
      [1,2,3,4,5,6,7,8,9].forEach(m => {
        const v = dec * m;
        if (v <= 1000) grid += `<line x1="${lx(v).toFixed(1)}" y1="20" x2="${lx(v).toFixed(1)}" y2="240" stroke="#cbd5e1" stroke-width="${m===1?0.9:0.45}"/>`;
      });
    });
    [1,10,100].forEach(dec => {
      [1,2,3,4,5,6,7,8,9].forEach(m => {
        const v = dec * m;
        if (v <= 1000) grid += `<line x1="75" y1="${ly(v).toFixed(1)}" x2="335" y2="${ly(v).toFixed(1)}" stroke="#cbd5e1" stroke-width="${m===1?0.9:0.45}"/>`;
      });
    });
    return `
      <svg viewBox="0 0 400 285" class="q-svg" role="img" aria-label="水に対する電子および陽子の質量阻止能と質量衝突阻止能">
        <rect x="0" y="0" width="400" height="285" fill="#ffffff"/>
        ${grid}
        <rect x="75" y="20" width="260" height="220" fill="none" stroke="#111827" stroke-width="1.3"/>
        <g font-size="10.5" fill="#111827" text-anchor="end">
          ${[1,10,100,1000].map(v => `<text x="68" y="${(ly(v)+4).toFixed(1)}">${v}</text>`).join("")}
        </g>
        <g font-size="10.5" fill="#111827" text-anchor="middle">
          ${[0.1,1,10,100,1000].map(v => `<text x="${lx(v).toFixed(1)}" y="256">${v}</text>`).join("")}
        </g>
        <polyline points="${poly(proton)}" fill="none" stroke="#111827" stroke-width="2"/>
        <polyline points="${poly(eTotal)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>
        <polyline points="${poly(eCol)}" fill="none" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="5,3"/>
        <text x="195" y="96" font-size="11.5" font-weight="bold" fill="#111827">S/ρ（陽子）</text>
        <text x="180" y="188" font-size="11.5" font-weight="bold" fill="#2563eb">S/ρ（電子）</text>
        <text x="242" y="226" font-size="11.5" font-weight="bold" fill="#dc2626">S<tspan dy="2" font-size="8">col</tspan><tspan dy="-2">/ρ（電子）</tspan></text>
        <text x="205" y="276" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">エネルギー [MeV]</text>
        <text x="22" y="130" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 22 130)">質量阻止能 [MeV cm² g⁻¹]</text>
      </svg>`;
  })();

  // 2020 治療B 設問1: 18 MeV電子線 ksとPDIの深さ依存性
  figs["desc-2020-rt-B-q1"] = (function () {
    const px = (d) => 70 + d * 24;
    const pyL = (ks) => 205 - (ks - 0.998) / 0.012 * 175;
    const pyR = (p) => 205 - p / 120 * 175;
    const pdiPts = [[0,89],[0.5,95],[1,98],[2,100],[3,99],[4,95],[5,87],[6,75],[7,58],[8,36],[9,14],[10,4]];
    const ksPts = [[0.5,1.007],[1,1.007],[1.5,1.006],[2,1.007],[2.5,1.007],[3.5,1.007],[4.2,1.008],[5,1.006],[5.8,1.006],[6.5,1.005],[7.2,1.003],[8,1.004],[8.5,1.003],[9.3,1.000],[10,1.000]];
    const ksCurve = [[0.5,1.007],[3,1.0067],[5,1.006],[6.5,1.0048],[8,1.003],[9.5,1.0005]];
    const poly = (pts, fy) => pts.map(([x, y]) => `${px(x).toFixed(1)},${fy(y).toFixed(1)}`).join(" ");
    return `
      <svg viewBox="0 0 400 258" class="q-svg" role="img" aria-label="18MeV電子線のksとPDIの深さによる変化">
        <rect x="0" y="0" width="400" height="258" fill="#ffffff"/>
        <rect x="70" y="30" width="240" height="175" fill="none" stroke="#111827" stroke-width="1.3"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0.998,1.000,1.002,1.004,1.006,1.008,1.010].map(v => `<text x="64" y="${(pyL(v)+3).toFixed(1)}">${v.toFixed(3)}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="start">
          ${[0,20,40,60,80,100,120].map(v => `<text x="316" y="${(pyR(v)+3).toFixed(1)}">${v}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,2,4,6,8,10].map(d => `<text x="${px(d)}" y="220">${d}</text>`).join("")}
        </g>
        <polyline points="${poly(pdiPts, pyR)}" fill="none" stroke="#111827" stroke-width="1.8"/>
        <polyline points="${poly(ksCurve, pyL)}" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
        ${ksPts.map(([x,y]) => `<circle cx="${px(x).toFixed(1)}" cy="${pyL(y).toFixed(1)}" r="2.6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`).join("")}
        <text x="122" y="54" font-size="12" font-weight="bold" fill="#111827">PDI</text>
        <text x="150" y="102" font-size="12" font-weight="bold" font-style="italic" fill="#2563eb">k<tspan dy="3" font-size="9" font-style="normal">s</tspan></text>
        <text x="190" y="242" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827">Depth in water [cm]</text>
        <text x="18" y="118" font-size="11.5" font-weight="bold" font-style="italic" text-anchor="middle" fill="#111827" transform="rotate(-90 18 118)">k<tspan dy="3" font-size="8" font-style="normal">s</tspan></text>
        <text x="368" y="118" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(90 368 118)">percentage depth ionization; PDI</text>
      </svg>`;
  })();

  // 2020 治療B 設問2: 18 MeV電子線 PDI vs PDD
  figs["desc-2020-rt-B-q2"] = (function () {
    const px = (d) => 65 + d * 26;
    const py = (p) => 205 - p / 105 * 175;
    const pdi = [[0,93],[1,98],[2,100],[3,99],[4,95.5],[5,88],[6,76],[7,59],[8,35],[9,14],[10,4]];
    const pdd = [[0,92],[1,97.5],[2,100],[3,99.5],[4,97],[5,91],[6,80],[7,63],[8,38],[9,16],[10,4]];
    const poly = (pts) => pts.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(" ");
    return `
      <svg viewBox="0 0 380 250" class="q-svg" role="img" aria-label="18MeV電子線のPDIおよびPDD">
        <rect x="0" y="0" width="380" height="250" fill="#ffffff"/>
        <rect x="65" y="30" width="260" height="175" fill="none" stroke="#111827" stroke-width="1.3"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0,20,40,60,80,100].map(v => `<text x="58" y="${(py(v)+3).toFixed(1)}">${v}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,2,4,6,8,10].map(d => `<text x="${px(d)}" y="220">${d}</text>`).join("")}
        </g>
        <polyline points="${poly(pdi)}" fill="none" stroke="#111827" stroke-width="1.8"/>
        <polyline points="${poly(pdd)}" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
        <line x1="242" y1="52" x2="266" y2="52" stroke="#111827" stroke-width="1.8"/><text x="272" y="56" font-size="11" fill="#111827">PDI</text>
        <line x1="242" y1="69" x2="266" y2="69" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/><text x="272" y="73" font-size="11" fill="#111827">PDD</text>
        <text x="195" y="242" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827">Depth in water [cm]</text>
        <text x="20" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 20 118)">PDI, PDD</text>
      </svg>`;
  })();

  // 2020 治療B 設問3: 照射野 (6x6, 10x10, 15x15) によるPDD変化
  figs["desc-2020-rt-B-q3"] = (function () {
    const px = (d) => 65 + d * 26;
    const py = (p) => 205 - p / 105 * 175;
    const f10 = [[0,92],[1,98],[2,100],[3,100],[4,98.5],[5,94],[6,85],[7,68],[8,43],[9,18],[10,5]];
    const f6  = [[0,93],[1,98.5],[2,100],[3,99],[4,95.5],[5,88],[6,75],[7,56],[8,35],[9,15],[10,4]];
    const poly = (pts) => pts.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(" ");
    return `
      <svg viewBox="0 0 380 250" class="q-svg" role="img" aria-label="照射野6x6, 10x10, 15x15cmの電子線PDD">
        <rect x="0" y="0" width="380" height="250" fill="#ffffff"/>
        <rect x="65" y="30" width="260" height="175" fill="none" stroke="#111827" stroke-width="1.3"/>
        <g font-size="10" fill="#111827" text-anchor="end">
          ${[0,20,40,60,80,100].map(v => `<text x="58" y="${(py(v)+3).toFixed(1)}">${v}</text>`).join("")}
        </g>
        <g font-size="10" fill="#111827" text-anchor="middle">
          ${[0,2,4,6,8,10].map(d => `<text x="${px(d)}" y="220">${d}</text>`).join("")}
        </g>
        <polyline points="${poly(f6)}" fill="none" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="5,3"/>
        <polyline points="${poly(f10)}" fill="none" stroke="#111827" stroke-width="1.7"/>
        ${f10.map(([x,y]) => `<circle cx="${px(x).toFixed(1)}" cy="${py(y).toFixed(1)}" r="2.8" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>`).join("")}
        <g font-size="10.5" fill="#111827">
          <line x1="108" y1="115" x2="128" y2="115" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="4,2"/><text x="134" y="119">6 cm × 6 cm</text>
          <line x1="108" y1="132" x2="128" y2="132" stroke="#111827" stroke-width="1.7"/><text x="134" y="136">10 cm × 10 cm</text>
          <circle cx="118" cy="149" r="3" fill="#ffffff" stroke="#111827" stroke-width="1.2"/><text x="134" y="153">15 cm × 15 cm</text>
        </g>
        <text x="195" y="242" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827">Depth in water [cm]</text>
        <text x="20" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#111827" transform="rotate(-90 20 118)">PDD</text>
      </svg>`;
  })();

  // 2021 診断B 設問1: x, y, z方向傾斜磁場と座標系
  figs["desc-2021-diag-B-q1"] = `
    <svg viewBox="0 0 430 235" class="q-svg" role="img" aria-label="x, y, z方向傾斜磁場と位置座標">
      <defs>
        <marker id="mgArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="430" height="235" fill="#ffffff"/>
      <!-- x方向傾斜磁場 -->
      <circle cx="115" cy="64" r="38" fill="none" stroke="#111827" stroke-width="1.2"/>
      <line x1="65" y1="64" x2="168" y2="64" stroke="#111827" stroke-width="1.1" marker-end="url(#mgArr)"/>
      <line x1="115" y1="108" x2="115" y2="18" stroke="#111827" stroke-width="1.1" marker-end="url(#mgArr)"/>
      <text x="172" y="68" font-size="11" fill="#111827">x</text>
      <text x="112" y="14" font-size="11" fill="#111827">y</text>
      <!-- Bigger dots on left (-x) shrinking toward right (+x) -->
      ${[[92,48,6],[92,64,6],[92,80,6],[115,48,4.5],[115,64,4.5],[115,80,4.5],[138,48,3],[138,64,3],[138,80,3]].map(([x,y,r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="#111827" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${(r*0.35).toFixed(1)}" fill="#111827"/>`
      ).join("")}
      <text x="115" y="122" font-size="11.5" text-anchor="middle" fill="#111827">x方向傾斜磁場</text>

      <!-- y方向傾斜磁場 -->
      <circle cx="265" cy="64" r="38" fill="none" stroke="#111827" stroke-width="1.2"/>
      <line x1="215" y1="64" x2="318" y2="64" stroke="#111827" stroke-width="1.1" marker-end="url(#mgArr)"/>
      <line x1="265" y1="108" x2="265" y2="18" stroke="#111827" stroke-width="1.1" marker-end="url(#mgArr)"/>
      <text x="322" y="68" font-size="11" fill="#111827">x</text>
      <text x="262" y="14" font-size="11" fill="#111827">y</text>
      ${[[242,46,6],[265,46,6],[288,46,6],[242,64,4.5],[265,64,4.5],[288,64,4.5],[242,82,3],[265,82,3],[288,82,3]].map(([x,y,r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="#111827" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${(r*0.35).toFixed(1)}" fill="#111827"/>`
      ).join("")}
      <text x="265" y="122" font-size="11.5" text-anchor="middle" fill="#111827">y方向傾斜磁場</text>

      <!-- z方向傾斜磁場 (cylinder side view) -->
      <ellipse cx="90" cy="182" rx="10" ry="26" fill="#f8fafc" stroke="#111827" stroke-width="1.2"/>
      <line x1="90" y1="156" x2="255" y2="156" stroke="#111827" stroke-width="1.2"/>
      <line x1="90" y1="208" x2="255" y2="208" stroke="#111827" stroke-width="1.2"/>
      <path d="M 255,156 A 10,26 0 0 1 255,208" fill="none" stroke="#111827" stroke-width="1.2"/>
      <!-- Left-pointing arrows stronger on left -->
      ${[166,182,198].map(y => `
        <line x1="142" y1="${y}" x2="108" y2="${y}" stroke="#111827" stroke-width="2.6" marker-end="url(#mgArr)"/>
        <line x1="192" y1="${y}" x2="165" y2="${y}" stroke="#475569" stroke-width="1.8" marker-end="url(#mgArr)"/>
        <line x1="238" y1="${y}" x2="218" y2="${y}" stroke="#64748b" stroke-width="1.2" marker-end="url(#mgArr)"/>
      `).join("")}
      <text x="172" y="226" font-size="11.5" text-anchor="middle" fill="#111827">z方向傾斜磁場</text>

      <!-- 3D Coordinate Axes -->
      <line x1="342" y1="194" x2="342" y2="148" stroke="#111827" stroke-width="1.8" marker-end="url(#mgArr)"/>
      <line x1="342" y1="194" x2="296" y2="194" stroke="#111827" stroke-width="1.8" marker-end="url(#mgArr)"/>
      <line x1="342" y1="194" x2="368" y2="216" stroke="#111827" stroke-width="1.8" marker-end="url(#mgArr)"/>
      <text x="342" y="142" font-size="12" font-weight="bold" text-anchor="middle" fill="#111827">y</text>
      <text x="286" y="198" font-size="12" font-weight="bold" fill="#111827">z</text>
      <text x="374" y="222" font-size="12" font-weight="bold" fill="#111827">x</text>
    </svg>`;

  // 2023 核医学A 設問1: 22Na 壊変図
  figs["desc-2023-nm-A-q1"] = `
    <svg viewBox="0 0 360 220" class="q-svg" role="img" aria-label="壊変図（設問1）">
      <defs>
        <marker id="dkArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="360" height="220" fill="#ffffff"/>
      <!-- Parent level 3 -->
      <text x="215" y="24" font-size="13" fill="#111827">3</text>
      <line x1="215" y1="30" x2="310" y2="30" stroke="#111827" stroke-width="2"/>
      <rect x="242" y="36" width="44" height="22" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <text x="264" y="52" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">a</text>
      <!-- Decay arrow to excited level 2 (1.275 MeV) -->
      <line x1="215" y1="30" x2="170" y2="112" stroke="#111827" stroke-width="1.4" marker-end="url(#dkArr)"/>
      <text x="122" y="60" font-size="13" fill="#111827">β+ （90%）</text>
      <rect x="132" y="68" width="44" height="22" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <text x="154" y="84" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">b</text>
      <!-- Level 2 -->
      <text x="72" y="110" font-size="13" fill="#111827">2</text>
      <text x="132" y="110" font-size="13" fill="#111827">1.275</text>
      <line x1="72" y1="115" x2="175" y2="115" stroke="#111827" stroke-width="1.6"/>
      <!-- Vertical gamma arrow d (100%) -->
      <line x1="125" y1="115" x2="125" y2="183" stroke="#111827" stroke-width="1.4" marker-end="url(#dkArr)"/>
      <rect x="132" y="138" width="42" height="22" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <text x="153" y="154" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">d</text>
      <text x="182" y="154" font-size="13" fill="#111827">（100%）</text>
      <!-- Ground level c / 22Ne -->
      <rect x="55" y="160" width="42" height="22" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <text x="76" y="176" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">c</text>
      <line x1="72" y1="187" x2="175" y2="187" stroke="#111827" stroke-width="2.2"/>
      <text x="122" y="209" font-size="15" font-weight="bold" text-anchor="middle" fill="#111827"><tspan dy="-4" font-size="11">22</tspan><tspan dy="4">Ne</tspan></text>
    </svg>`;

  // 2023 核医学A 設問2: 68Ge / 68Ga 壊変図
  figs["desc-2023-nm-A-q2"] = `
    <svg viewBox="0 0 360 195" class="q-svg" role="img" aria-label="68Geの壊変図（設問2）">
      <defs>
        <marker id="dkArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="360" height="195" fill="#ffffff"/>
      <!-- 68Ge -->
      <line x1="205" y1="28" x2="290" y2="28" stroke="#111827" stroke-width="2"/>
      <text x="296" y="32" font-size="12.5" fill="#111827">271d</text>
      <text x="248" y="48" font-size="15" font-weight="bold" text-anchor="middle" fill="#111827"><tspan dy="-4" font-size="11">68</tspan><tspan dy="4">Ge</tspan></text>
      <!-- Arrow (100%) -->
      <line x1="205" y1="28" x2="185" y2="78" stroke="#111827" stroke-width="1.4" marker-end="url(#dkArr2)"/>
      <text x="142" y="56" font-size="12.5" fill="#111827">（100%）</text>
      <!-- Daughter [a] -->
      <line x1="108" y1="82" x2="188" y2="82" stroke="#111827" stroke-width="2"/>
      <text x="195" y="86" font-size="12.5" fill="#111827">1.13h</text>
      <rect x="128" y="88" width="44" height="22" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>
      <text x="150" y="104" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">a</text>
      <!-- Arrows to 68Zn -->
      <line x1="108" y1="82" x2="72" y2="160" stroke="#111827" stroke-width="1.3" marker-end="url(#dkArr2)"/>
      <line x1="72" y1="120" x2="72" y2="160" stroke="#111827" stroke-width="1.3" marker-end="url(#dkArr2)"/>
      <line x1="108" y1="82" x2="108" y2="160" stroke="#111827" stroke-width="1.3" marker-end="url(#dkArr2)"/>
      <!-- 68Zn -->
      <line x1="38" y1="164" x2="122" y2="164" stroke="#111827" stroke-width="2.2"/>
      <text x="80" y="185" font-size="15" font-weight="bold" text-anchor="middle" fill="#111827"><tspan dy="-4" font-size="11">68</tspan><tspan dy="4">Zn</tspan></text>
    </svg>`;

  // 2023 計測A 設問1: NaI(Tl) + 光電子増倍管概略図
  figs["desc-2023-ms-A-q1"] = `
    <svg viewBox="0 0 430 165" class="q-svg" role="img" aria-label="NaI(Tl)シンチレータと光電子増倍管の概略図">
      <defs>
        <marker id="pmtA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="430" height="165" fill="#ffffff"/>
      <!-- Labels (a), (c), (d) -->
      <text x="150" y="24" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">( a )</text>
      <text x="206" y="24" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">( c )</text>
      <text x="302" y="24" font-size="13" font-weight="bold" text-anchor="middle" fill="#111827">( d )</text>
      <!-- Scintillator -->
      <rect x="35" y="48" width="96" height="72" fill="#f1f5f9" stroke="#111827" stroke-width="1.5"/>
      <text x="83" y="138" font-size="12" text-anchor="middle" fill="#111827">NaI(Tl)</text>
      <text x="83" y="154" font-size="12" text-anchor="middle" fill="#111827">シンチレータ</text>
      <!-- PMT housing -->
      <rect x="131" y="48" width="228" height="72" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
      <text x="245" y="146" font-size="12.5" text-anchor="middle" fill="#111827">光電子増倍管</text>
      <!-- Photocathode (a) -->
      <line x1="133" y1="50" x2="133" y2="118" stroke="#2563eb" stroke-width="3.5"/>
      <line x1="148" y1="30" x2="135" y2="62" stroke="#111827" stroke-width="1.1" marker-end="url(#pmtA)"/>
      <!-- Dynodes (c) top & bottom -->
      ${[178,220,262,304].map(x => `<line x1="${x}" y1="64" x2="${x+18}" y2="64" stroke="#111827" stroke-width="1.8"/><circle cx="${x+9}" cy="64" r="3" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>`).join("")}
      ${[198,240,282,324].map(x => `<line x1="${x}" y1="104" x2="${x+18}" y2="104" stroke="#111827" stroke-width="1.8"/><circle cx="${x+9}" cy="104" r="3" fill="#ffffff" stroke="#111827" stroke-width="1.2"/>`).join("")}
      <!-- Electron zigzag -->
      <polyline points="168,72 186,67 205,101 228,67 248,101 270,67 290,101 312,67 332,101" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
      <!-- Pointer to dynode (c) -->
      <line x1="202" y1="30" x2="190" y2="59" stroke="#111827" stroke-width="1.1" marker-end="url(#pmtA)"/>
      <!-- Anode (d) & pins -->
      <path d="M 332,68 Q 350,84 354,104" fill="none" stroke="#111827" stroke-width="1.8"/>
      <line x1="306" y1="30" x2="334" y2="66" stroke="#111827" stroke-width="1.1" marker-end="url(#pmtA)"/>
      ${[55,70,85,100].map(y => `<rect x="359" y="${y}" width="22" height="8" fill="#e2e8f0" stroke="#111827" stroke-width="1"/>`).join("")}
    </svg>`;

  return figs;
})();
