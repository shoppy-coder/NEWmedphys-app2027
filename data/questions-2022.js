// 2022年度 医学物理士認定試験 多肢選択式 物理工学系試験問題（全90問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;
  const B = (t) => `<span class="blank">${t}</span>`;
  const M2 = (a, b, c, d) => `<span class="mat"><span>${a}</span><span>${b}</span><span>${c}</span><span>${d}</span></span>`;
  const V2 = (a, b) => `<span class="vec"><span>${a}</span><span>${b}</span></span>`;

  const questions = [
    // page 96 (Q1-Q4)
    {
      year: 2022, number: 1, selectCount: 1,
      text: "トンネル効果により崩壊する核種はどれか。",
      choices: {
        a: "<sup>18</sup>F",
        b: "<sup>53</sup>Mn",
        c: "<sup>60</sup>Co",
        d: "<sup>99m</sup>Tc",
        e: "<sup>210</sup>Po"
      }
    },
    {
      year: 2022, number: 2, selectCount: 1,
      text: "正しい組合せはどれか。",
      choices: {
        a: P("光電効果", "原子の励起"),
        b: P("電子対生成", "原子核の励起"),
        c: P("トムソン散乱", "Bethe-Heitler の式"),
        d: P("レイリー散乱", "非干渉性散乱"),
        e: P("コンプトン散乱", "吸収端")
      }
    },
    {
      year: 2022, number: 3, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "運動する陽子は磁場からエネルギーを得る。",
        b: "電磁誘導において、電場は磁束の方向に向かって右回りに発生する。",
        c: "同じ運動エネルギーの場合、電子の方が陽子よりも運動量は大きい。",
        d: "運動エネルギーが 100 MeV と 10 MeV の電子の速度比は √10 である。",
        e: "同じ電位差で電子と陽子を加速すると、運動エネルギーの増加量はどちらも同じである。"
      }
    },
    {
      year: 2022, number: 4, selectCount: 1,
      text: "軌道電子におけるゼーマン効果で正しいのはどれか。",
      choices: {
        a: "水素原子には見られない。",
        b: "動径方向量子数に関係する。",
        c: "原子核の持つスピンとは関係しない。",
        d: "エネルギースペクトルが反転する効果である。",
        e: "電場をかけた時に異常ゼーマン効果が見られる。"
      }
    },
    // page 97 (Q5-Q7)
    {
      year: 2022, number: 5, selectCount: 1,
      figure: "2022-05",
      text: `<sup>56</sup>Fe(<sup>12</sup>C, <i>α</i>) 反応のうち、Q 値の最大値として最も近い値 [MeV] はどれか。<br>ただし、下の表の値を使用すること。`,
      choices: { a: "−16", b: "−6", c: "3", d: "13", e: "19" }
    },
    {
      year: 2022, number: 6, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "光子は運動量を持たない。",
        b: "陽子より中性子の方が重い。",
        c: "<i>π</i> 中間子のスピンは 3/2 である。",
        d: "電子は Bose-Einstein 統計に従う。",
        e: "陽子の Compton 波長は 1.32 × 10<sup>−12</sup> m である。"
      }
    },
    {
      year: 2022, number: 7, selectCount: 1,
      text: "原子のエネルギー準位と最も関係があるのはどれか。",
      choices: {
        a: "Bohr の量子条件",
        b: "Geiger-Nuttall の法則",
        c: "Heisenberg の谷",
        d: "Maxwell 分布",
        e: "Snell の法則"
      }
    },
    // page 98 (Q8-Q10)
    {
      year: 2022, number: 8, selectCount: 1,
      text: "ラザフォード散乱の微分断面積に比例する因子はどれか。<br>ただし、散乱角を <i>θ</i> とする。",
      choices: {
        a: `(sin ${F("<i>θ</i>", "2")})<sup>4</sup>`,
        b: `(sin ${F("<i>θ</i>", "2")})<sup>−4</sup>`,
        c: `(cos ${F("<i>θ</i>", "2")})<sup>4</sup>`,
        d: `(cos ${F("<i>θ</i>", "2")})<sup>−4</sup>`,
        e: `(tan ${F("<i>θ</i>", "2")})<sup>4</sup>`
      }
    },
    {
      year: 2022, number: 9, selectCount: 1,
      text: "熱力学の第二法則と関わりの深い現象はどれか。",
      choices: {
        a: "水を攪拌すると温度が上がる。",
        b: "鉄を燃焼させると質量が増える。",
        c: "気体を断熱圧縮すると温度が上がる。",
        d: "熱は温度の高い方から低い方に移動する。",
        e: "放射線を照射することにより、物質の温度が上がる。"
      }
    },
    {
      year: 2022, number: 10, selectCount: 1,
      text: "中性子源として用いられる核種はどれか。",
      choices: {
        a: "<sup>14</sup>C",
        b: "<sup>18</sup>F",
        c: "<sup>89</sup>Sr",
        d: "<sup>99m</sup>Tc",
        e: "<sup>252</sup>Cf"
      }
    },
    // page 99 (Q11-Q13)
    {
      year: 2022, number: 11, selectCount: 1,
      text: "1 T の磁場内でラーモア周波数が最も大きい原子核はどれか。",
      choices: {
        a: "<sup>1</sup>H",
        b: "<sup>19</sup>F",
        c: "<sup>23</sup>Na",
        d: "<sup>31</sup>P",
        e: "<sup>39</sup>K"
      }
    },
    {
      year: 2022, number: 12, selectCount: 1,
      text: "ある物質の 10 分の 1 価層が 35.0 cm である場合、その半価層 [cm] に最も近いのはどれか。ただし、log<sub>10</sub> 2 = 0.301、log<sub>10</sub> <i>e</i> = 0.434、log<sub>2</sub> 10 = 3.32 とする。",
      choices: { a: "3.5", b: "7.0", c: "10.5", d: "17.5", e: "20.0" }
    },
    {
      year: 2022, number: 13, selectCount: 1,
      text: "加速器とそれにより直接加速される粒子との組合せで誤っているのはどれか。",
      choices: {
        a: P("線形加速器", "陽子"),
        b: P("ベータトロン", "電子"),
        c: P("静電型加速器", "中性子"),
        d: P("サイクロトロン", "ヘリウムイオン"),
        e: P("シンクロトロン", "炭素イオン")
      }
    },
    // page 100 (Q14-Q16)
    {
      year: 2022, number: 14, selectCount: 1,
      text: "放射性同位体 A は半減期 66 時間で半減期 6 時間の放射性同位体 B に壊変する。放射平衡が成立した状態で、A の放射能が 37 MBq であった場合、B の放射能 [MBq] として最も近いものはどれか。",
      choices: { a: "3.4", b: "3.7", c: "37", d: "41", e: "370" }
    },
    {
      year: 2022, number: 15, selectCount: 2,
      text: "物質中でブラッグピークを形成するものはどれか。2つ選べ。",
      choices: {
        a: "光子",
        b: "電子",
        c: "陽子",
        d: "中性子",
        e: "<i>π</i><sup>−</sup> 中間子"
      }
    },
    {
      year: 2022, number: 16, selectCount: 1,
      figure: "2022-16",
      text: `表に数値と相対度数を示す。標本分散はどれか。`,
      choices: { a: "0.5", b: "0.6", c: "0.7", d: "0.8", e: "0.9" }
    },
    // page 101 (Q17-Q20)
    {
      year: 2022, number: 17, selectCount: 1,
      text: "正規分布の標準偏差が 0.5 のとき半値全幅 (FWHM) に最も近いのはどれか。<br>ただし、log<sub>e</sub>2 = 0.693 とする。",
      choices: { a: "0.44", b: "0.68", c: "0.95", d: "1.17", e: "2.35" }
    },
    {
      year: 2022, number: 18, selectCount: 2,
      text: "ポアソン分布で正しいのはどれか。2つ選べ。",
      choices: {
        a: "連続分布である。",
        b: "分散は平均値に等しい。",
        c: "発生頻度が高い事象を扱う。",
        d: "平均値で分布形状が決定する。",
        e: "標本数が少ない場合も精確である。"
      }
    },
    {
      year: 2022, number: 19, selectCount: 2,
      text: "離散分布はどれか。2つ選べ。",
      choices: {
        a: "幾何分布",
        b: "指数分布",
        c: "正規分布",
        d: "二項分布",
        e: "カイ二乗分布"
      }
    },
    {
      year: 2022, number: 20, selectCount: 1,
      text: "カプラン・マイヤー法で正しいのはどれか。",
      choices: {
        a: "観察開始時期が同じである。",
        b: "観察期間を同じにする必要がある。",
        c: "複数の独立変数を扱う回帰分析である。",
        d: "生存率が 50%での生存期間を平均生存時間と呼ぶ。",
        e: "脱落による打ち切り症例を分析に含めることができる。"
      }
    },
    // page 102 (Q21-Q24)
    {
      year: 2022, number: 21, selectCount: 1,
      text: "国際連合に属さない放射線関連の組織・機関はどれか。",
      choices: { a: "FAO", b: "IAEA", c: "ICRP", d: "UNSCEAR", e: "WHO" }
    },
    {
      year: 2022, number: 22, selectCount: 1,
      text: "UNSCEAR 2008 報告書で示されている、年間一人当たり被ばく線量の世界平均で、最も値が大きいものはどれか。",
      choices: {
        a: "外部地上",
        b: "吸入摂取",
        c: "経口摂取",
        d: "宇宙放射線",
        e: "放射線診断"
      }
    },
    {
      year: 2022, number: 23, selectCount: 1,
      text: "ICRP Publication 84「妊娠と医療放射線」では、何 mSv 未満の胎児線量を妊娠中絶の理由としてはならないと述べられているか。",
      choices: { a: "10", b: "50", c: "100", d: "200", e: "300" }
    },
    {
      year: 2022, number: 24, selectCount: 1,
      text: "ICRU Report 95 (joint with ICRP) で示された実用量で正しいのはどれか。",
      choices: {
        a: "個人線量は数学ファントムに基づく。",
        b: "周辺線量は数学ファントムに基づく。",
        c: "局所皮膚の個人吸収線量は数学ファントムに基づく。",
        d: "眼の水晶体の個人吸収線量はボクセルファントムに基づく。",
        e: "眼の水晶体の方向性吸収線量はボクセルファントムに基づく。"
      }
    },
    // page 103 (Q25-Q27)
    {
      year: 2022, number: 25, selectCount: 1,
      text: "ICRP Publication 103 の緊急時被ばく状況で用いられるのはどれか。",
      choices: {
        a: "線量限度のみ",
        b: "参考レベルのみ",
        c: "線量拘束値のみ",
        d: "線量限度と線量拘束値",
        e: "線量限度と線量拘束値と参考レベル"
      }
    },
    {
      year: 2022, number: 26, selectCount: 1,
      text: "内部被ばく線量評価で誤っているのはどれか。",
      choices: {
        a: "線量は摂取経路に依存する。",
        b: "測定困難な場合は空気中濃度から計算する。",
        c: "同じ放射性核種でも線量は化学形に依存する。",
        d: "バイオアッセイにより摂取量の正確な推定が可能である。",
        e: "ファントムのシミュレーション計算により吸収割合を求める。"
      }
    },
    {
      year: 2022, number: 27, selectCount: 2,
      text: "厚生労働省の「診療用放射線の安全利用のための指針策定に関するガイドライン」で正しいのはどれか。2つ選べ。",
      choices: {
        a: "研修対象者に、医療放射線安全管理責任者が含まれる。",
        b: "有害事例等と医療被ばくの関連性の検証は、施設外の専門家に委託する。",
        c: "関係学会の策定したガイドライン等に則り、診断参考レベルを活用して線量を評価する。",
        d: "線量管理及び線量記録の対象となる放射線診療機器等に、マンモグラフィ装置が含まれる。",
        e: "放射線診療を受ける者に対する説明の対応者は、医師・歯科医師・診療放射線技師のいずれかである。"
      }
    },
    // page 104 (Q28-Q31)
    {
      year: 2022, number: 28, selectCount: 1,
      text: "環境中の放射線の測定で正しいのはどれか。",
      choices: {
        a: "地上 1 m の高さで測定を行う。",
        b: "ZnS サーベイメータが適している。",
        c: "測定器の校正は 2 年に一回が望ましい。",
        d: "タイベックスーツで外部被ばくを防ぐ。",
        e: "時定数の 2 倍の時間経過後、表示値を読み取る。"
      }
    },
    {
      year: 2022, number: 29, selectCount: 1,
      text: "医政発 0315 第 4 号通知における X 線室のしゃへい計算について、漏えい線の計算に用いられる線量指標の換算係数はどれか。",
      choices: {
        a: "空気カーマから実効線量",
        b: "空気吸収線量から実効線量",
        c: "空気カーマから個人線量当量",
        d: "空気カーマから周辺線量当量",
        e: "空気吸収線量から周辺線量当量"
      }
    },
    {
      year: 2022, number: 30, selectCount: 1,
      text: "放射線治療装置における放射化物の管理に関し、放射能を求めるために測定対象とされている量はどれか。",
      choices: {
        a: "放射能",
        b: "実効線量",
        c: "空気カーマ率",
        d: "空気吸収線量率",
        e: "1 cm 線量当量率"
      }
    },
    {
      year: 2022, number: 31, selectCount: 1,
      text: "タングステンターゲットの診断用 X 線管で正しいのはどれか。",
      choices: {
        a: "制動 X 線の強度は陽極側で大きい。",
        b: "制動 X 線の発生効率は管電流に比例する。",
        c: "X 線の最大エネルギーは管電流に比例する。",
        d: "管電圧が 50 kV のとき、K<sub>α</sub> 特性 X 線が発生する。",
        e: "K<sub>α</sub> 特性 X 線のエネルギーは K<sub>β</sub> 特性 X 線のエネルギーよりも低い。"
      }
    },
    // page 105 (Q32-Q34)
    {
      year: 2022, number: 32, selectCount: 1,
      text: "DQE で正しいのはどれか。",
      choices: {
        a: "体積の次元を持つ。",
        b: "X 線の利用効率を表す。",
        c: "出力画像の SN 比の 2 乗である。",
        d: "理想の検出器での値は 2.0 になる。",
        e: "同一の値であれば解像特性は等しい。"
      }
    },
    {
      year: 2022, number: 33, selectCount: 1,
      text: "<i>n</i> 列のマルチスライスヘリカル CT において、ガントリ 1 回転での寝台移動距離を <i>d</i>、検出器 1 列分の検出器幅を <i>h</i> とした時の beam pitch を求める式はどれか。",
      choices: {
        a: F("<i>d</i>", "<i>h</i>"),
        b: F("<i>h</i>", "<i>d</i>"),
        c: F("<i>d</i>", "<i>n</i>"),
        d: F("<i>d</i>", "<i>hn</i>"),
        e: F("<i>hn</i>", "<i>d</i>")
      }
    },
    {
      year: 2022, number: 34, selectCount: 1,
      text: "X 線 CT の静脈注射造影剤で正しいのはどれか。",
      choices: {
        a: "硫酸バリウムを含む。",
        b: "造影剤の K 殻吸収端は 45 keV 程度である。",
        c: "管電圧を上げると造影部の CT 値は低くなる。",
        d: "被写体サイズが大きくなると同一管電圧でも造影部の CT 値は高くなる。",
        e: "管電圧が低いほど造影剤濃度に対する造影部の CT 値の変化は緩やかになる。"
      }
    },
    // page 106 (Q35-Q38)
    {
      year: 2022, number: 35, selectCount: 2,
      text: "X 線 CT の不変性試験（JIS Z 4752-2-6）で、月に 1 回以上の頻度で行うのはどれか。2つ選べ。",
      choices: {
        a: "線量",
        b: "ノイズ",
        c: "空間分解能",
        d: "スライス厚",
        e: "患者位置決め精度"
      }
    },
    {
      year: 2022, number: 36, selectCount: 2,
      text: "MRI のスライス厚を決定するのはどれか。2つ選べ。",
      choices: {
        a: "静磁場強度",
        b: "傾斜磁場強度",
        c: "エコー時間 &lt;TE&gt;",
        d: "繰り返し時間 &lt;TR&gt;",
        e: "RF パルスのバンド幅"
      }
    },
    {
      year: 2022, number: 37, selectCount: 1,
      text: "MR 画像における磁化率アーチファクトで正しいのはどれか。",
      choices: {
        a: "陽性アーチファクトを示す場合がある。",
        b: "JIS Z 4952 に記載された QC 項目である。",
        c: "静磁場とのなす角が 54.7° のときに生じる。",
        d: "水と脂肪の共鳴周波数が異なることが原因である。",
        e: "生体組織と磁化率が等しい生体埋め込み医療器具で発生する。"
      }
    },
    {
      year: 2022, number: 38, selectCount: 1,
      text: "超音波画像の距離分解能を決定するのはどれか。",
      choices: {
        a: "パルス幅",
        b: "ビーム幅",
        c: "フレームレート",
        d: "サーマルインデックス",
        e: "メカニカルインデックス"
      }
    },
    // page 107 (Q39-Q41)
    {
      year: 2022, number: 39, selectCount: 1,
      text: "超音波装置のドプラ法で正しいのはどれか。",
      choices: {
        a: "赤血球の反射を用いる。",
        b: "連続波ドプラ法では血管径が計測できる。",
        c: "パルスドプラ法では高速血流が計測できる。",
        d: "カラードプラ法ではエリアシングは起きない。",
        e: "パワードプラ法では血流量のみが計測できる。"
      }
    },
    {
      year: 2022, number: 40, selectCount: 1,
      text: "乳房用 X 線装置で正しいのはどれか。",
      choices: {
        a: "放射窓には Be が使用される。",
        b: "焦点寸法は 0.8 mm 程度である。",
        c: "ターゲットの材質として Al を用いる。",
        d: "乳腺密度の高い乳房には Mo フィルタを用いる。",
        e: "X 線管は乳頭側が陰極になるように配置されている。"
      }
    },
    {
      year: 2022, number: 41, selectCount: 1,
      text: "誤っているのはどれか。",
      choices: {
        a: "元素は陽子の数で決まる。",
        b: "同重体は質量数が同じ核種である。",
        c: "同位体は中性子の数が異なる元素である。",
        d: "核異性体は軌道電子のエネルギー準位が異なる核種である。",
        e: "核種は陽子と中性子の数および核のエネルギー準位で決まる。"
      }
    },
    // page 108 (Q42-Q44)
    {
      year: 2022, number: 42, selectCount: 1,
      text: "γ 線を放出する小さな試料をウェル型シンチレーション検出器で計測し、測定時間 <i>t</i> [min] で正味のカウント数 <i>n</i> を得たときの試料の放射能 [Bq] はどれか。<br>ただし、この γ 線のエネルギーに対する検出効率を <i>ε</i>、γ 線の放出率を <i>a</i> とする。",
      choices: {
        a: F("60<i>n</i>", "<i>tεa</i>"),
        b: F("<i>na</i>", "60<i>tε</i>"),
        c: F("<i>n</i>", "60<i>tεa</i>"),
        d: F("<i>nεa</i>", "60<i>t</i>"),
        e: F("<i>nε</i>", "60<i>ta</i>")
      }
    },
    {
      year: 2022, number: 43, selectCount: 2,
      text: "PET 装置で正しいのはどれか。2つ選べ。",
      choices: {
        a: "リング径が大きいと空間分解能が低い。",
        b: "FOV 中心付近は最も空間分解能が低い。",
        c: "検出器の素子が小さいほど検出効率が低い。",
        d: "データ収集モードによって計数率特性は変化しない。",
        e: "同時計数タイミングウィンドウ幅が小さいほど計数率特性が悪くなる。"
      }
    },
    {
      year: 2022, number: 44, selectCount: 1,
      text: "シンチレーション検出器に求められる特性で誤っているのはどれか。",
      choices: {
        a: "シンチレータの W 値は小さい方がよい。",
        b: "シンレータの蛍光波長は 450 nm 程度である。",
        c: "シンチレータの実効原子番号は大きい方がよい。",
        d: "有機シンチレータより無機シンチレータの方が主減衰定数は大きい。",
        e: "PET 装置で用いられる光電子増倍管のダイノード段数は 10 段程度ある。"
      }
    },
    // page 109 (Q45-Q48)
    {
      year: 2022, number: 45, selectCount: 1,
      text: "コンパートメントモデル解析に関係のないはどれか",
      choices: {
        a: "ARG 法",
        b: "運動負荷",
        c: "速度定数",
        d: "入力関数",
        e: "マイクロスフェア法"
      }
    },
    {
      year: 2022, number: 46, selectCount: 2,
      text: "ドーズキャリブレータで正しいのはどれか。2つ選べ。",
      choices: {
        a: "指示値は Gy である。",
        b: "自己吸収は無視できる。",
        c: "検出効率は線源位置に依存しない。",
        d: "電離箱式とシンチレータ式がある。",
        e: "核種毎に校正定数が与えられている。"
      }
    },
    {
      year: 2022, number: 47, selectCount: 1,
      text: "<sup>99</sup>Mo−<sup>99m</sup>Tc ジェネレータと関係ないのはどれか。",
      choices: {
        a: "溶出",
        b: "熱平衡",
        c: "β<sup>−</sup>壊変",
        d: "ミルキング",
        e: "アルミナカラム"
      }
    },
    {
      year: 2022, number: 48, selectCount: 2,
      text: "全身用 PET 装置に関わる NEMA による性能評価法（2018 年版）において、空間分解能評価に用いられる核種はどれか。2つ選べ。",
      choices: {
        a: "<sup>11</sup>C",
        b: "<sup>15</sup>O",
        c: "<sup>18</sup>F",
        d: "<sup>22</sup>Na",
        e: "<sup>68</sup>Ge / <sup>68</sup>Ga"
      }
    },
    // page 110 (Q49-Q50)
    {
      year: 2022, number: 49, selectCount: 1,
      text: "SPECT 装置の半導体検出器に最も適するのはどれか。",
      choices: { a: "CZT", b: "GaAs", c: "Ge", d: "InP", e: "Si" }
    },
    {
      year: 2022, number: 50, selectCount: 1,
      text: "PET 装置において LOR に沿って線源位置が 1.5 mm 移動すると消滅放射線対の検出時刻差 [ns] で最も近いのはどれか。",
      choices: { a: "0.001", b: "0.01", c: "0.1", d: "1", e: "10" }
    },
    // page 111 (Q51)
    {
      year: 2022, number: 51, selectCount: 1,
      text: `図に示す深部線量百分率（Percent Depth Dose; PDD）と放射線との関係で適切な組合せはどれか。`,
      figure: "2022-51",
      choiceHeader: `<div class="choice-header-grid cols-4"><span>A</span><span>B</span><span>C</span><span>D</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-4"><span>陽子線(150 MeV)</span><span>電子線(12 MeV)</span><span>X線(6 MV)</span><span>炭素線(150 MeV/u)</span></div>`,
        b: `<div class="choice-row-grid cols-4"><span>炭素線(150 MeV/u)</span><span>陽子線(150 MeV)</span><span>電子線(12 MeV)</span><span>X線(6 MV)</span></div>`,
        c: `<div class="choice-row-grid cols-4"><span>陽子線(150 MeV)</span><span>炭素線(150 MeV/u)</span><span>電子線(12 MeV)</span><span>X線(6 MV)</span></div>`,
        d: `<div class="choice-row-grid cols-4"><span>炭素線(150 MeV/u)</span><span>陽子線(150 MeV)</span><span>X線(100 kV)</span><span>X線(6 MV)</span></div>`,
        e: `<div class="choice-row-grid cols-4"><span>陽子線(150 MeV)</span><span>炭素線(150 MeV/u)</span><span>X線(100 kV)</span><span>電子線(12 MeV)</span></div>`
      }
    },
    // page 112 (Q52)
    {
      year: 2022, number: 52, selectCount: 1,
      text: "図に線量−体積ヒストグラムを示す。正しいのはどれか。",
      figure: "2022-52",
      choices: {
        a: "A に対する <i>D</i><sub>95%</sub> は 40 Gy である。",
        b: "B に対する <i>V</i><sub>10Gy</sub> は 12 cc である。",
        c: "B に対する <i>V</i><sub>20Gy</sub> は 12 Gy である。",
        d: "A に対する最小線量は 45 Gy である。",
        e: "A に対する線量中央値は 35 Gy である。"
      }
    },
    // page 113 (Q53-Q55)
    {
      year: 2022, number: 53, selectCount: 1,
      text: "校正深に設置された平行平板形電離箱に対し、10 MeV の基準照射野電子線 100MU を照射したところ、印加電圧 +300V で −7.4 nC、印加電圧 −300V で 7.2 nC の指示値が得られた。通常使用時の印加電圧が +300V であるとして標準計測法 12 に基づく極性効果補正係数で最も近いものはどれか。",
      choices: { a: "0.730", b: "0.986", c: "1.001", d: "1.014", e: "1.370" }
    },
    {
      year: 2022, number: 54, selectCount: 1,
      text: "画像誘導放射線治療の導入で得られる効果で正しいのはどれか。",
      choices: {
        a: "呼吸性移動を小さくできる。",
        b: "セットアップ誤差を小さくできる。",
        c: "臨床標的体積マージンを小さくできる。",
        d: "肉眼的腫瘍体積マージンを小さくできる。",
        e: "治療期間中の患者の体型変化を小さくできる。"
      }
    },
    {
      year: 2022, number: 55, selectCount: 1,
      text: `<i>L</i>(<b><i>x</i></b>) を損失関数とする強度変調放射線治療計画の最適化で正しいのはどれか。
      <div class="eq-block"><i>L</i>(<b><i>x</i></b>) = <i>w</i><sub>T</sub> ∑<sub><i>i</i>∈<i>T</i></sub> (<i>D</i><sub><i>i</i></sub>(<b><i>x</i></b>) − <i>D</i><sub>T</sub>)<sup>2</sup> + <i>w</i><sub>O</sub> ∑<sub><i>i</i>∈<i>O</i></sub> <i>θ</i>(<i>D</i><sub><i>i</i></sub>(<b><i>x</i></b>) − <i>D</i><sub>O</sub>)(<i>D</i><sub><i>i</i></sub>(<b><i>x</i></b>) − <i>D</i><sub>O</sub>)<sup>2</sup></div>
      ここで <i>D</i> は線量、T、O はそれぞれ標的、リスク臓器であり、<i>D</i><sub>T</sub>、<i>D</i><sub>O</sub>、<i>w</i><sub>T</sub>、<i>w</i><sub>O</sub> は全て正の定数とし、<i>θ</i>(<i>x</i>) は <i>x</i> &gt; 0 で 1、<i>x</i> &lt; 0 で 0 となる階段関数である。`,
      choices: {
        a: "<i>L</i>(<b><i>x</i></b>) = 0 となる <b><i>x</i></b> を探索する。",
        b: "最適化により <i>w</i><sub>T</sub>、<i>w</i><sub>O</sub> を求める。",
        c: "<i>L</i>(<b><i>x</i></b>) は多目的最適化関数である。",
        d: "<i>L</i>(<b><i>x</i></b>) の極小値を与える <b><i>x</i></b> を求める。",
        e: "最適化によりリスク臓器の線量勾配が決まる。"
      }
    },
    // page 114 (Q56-Q59)
    {
      year: 2022, number: 56, selectCount: 2,
      text: "放射線治療で高エネルギーX 線が使われるのはなぜか。2つ選べ。",
      choices: {
        a: "線量率が高い。",
        b: "側方散乱が大きい。",
        c: "皮膚線量の低減が期待できる。",
        d: "主な線量付与は光電効果による。",
        e: "線量のピークは 10 g / cm<sup>2</sup> より深い。"
      }
    },
    {
      year: 2022, number: 57, selectCount: 2,
      text: "乳房温存療法の接線照射で正しいのはどれか。2つ選べ。",
      choices: {
        a: "Wedge を使用する。",
        b: "Field in Field 法を用いる。",
        c: "前後対向 2 門照射を行う。",
        d: "照射野の前縁は乳頭に接する。",
        e: "タオル等で覆う行為は皮膚線量に影響しない。"
      }
    },
    {
      year: 2022, number: 58, selectCount: 1,
      text: "放射線治療で使用するある密封小線源の放射能が、納入時の約 1 / 8 に減衰するのに 222 日要した。この密封小線源はどれか。",
      choices: {
        a: "<sup>60</sup>Co",
        b: "<sup>125</sup>I",
        c: "<sup>137</sup>Cs",
        d: "<sup>192</sup>Ir",
        e: "<sup>198</sup>Au"
      }
    },
    {
      year: 2022, number: 59, selectCount: 1,
      text: "患者治療計画の線量分布検証で誤っているのはどれか。",
      choices: {
        a: "フィルムや多次元検出器を測定に用いる。",
        b: "全門検証と各門検証に分けることができる。",
        c: "測定する線量分布は治療時の患者体内線量分布と同一である。",
        d: "患者を固体ファントムに置き換えて検証用の線量分布を作成する。",
        e: "ガンマ解析のパス率は、評価する線量分布の閾値（threshold）により変わる。"
      }
    },
    // page 115 (Q60-Q63)
    {
      year: 2022, number: 60, selectCount: 1,
      text: "放射線治療で使われる放射線発生装置で正しいのはどれか。",
      choices: {
        a: "サイバーナイフでは、<sup>60</sup>Co 線源が用いられる。",
        b: "リニアックでは、高周波の磁場により電子が加速される。",
        c: "電子線治療用の電子ビームはフラットニングフィルタで平坦化する。",
        d: "炭素線治療で使われるシンクロトロンでは、炭素線が連続的に照射される。",
        e: "陽子線治療のパッシブ照射では、ワブラー法により側方線量分布が調整される。"
      }
    },
    {
      year: 2022, number: 61, selectCount: 1,
      text: "SI 単位である単位はどれか。",
      choices: { a: "R", b: "Ci", c: "Gy", d: "rad", e: "rem" }
    },
    {
      year: 2022, number: 62, selectCount: 1,
      text: "標準計測法 12 で電子フルエンスの擾乱補正が含まれる係数はどれか。",
      choices: {
        a: "<i>k</i><sub>s</sub>",
        b: "<i>k</i><sub>h</sub>",
        c: "<i>k</i><sub>Q</sub>",
        d: "<i>k</i><sub>TP</sub>",
        e: "<i>k</i><sub>pol</sub>"
      }
    },
    {
      year: 2022, number: 63, selectCount: 1,
      text: "蛍光ガラス線量計による放射線治療の線量測定のフローで正しいのはどれか。",
      choices: {
        a: "外観検査 ― プレヒート ― 初期値読み取り ― 照射 ― アニール ― 読み取り",
        b: "プレヒート ― 外観検査 ― 初期値読み取り ― 照射 ― アニール ― 読み取り",
        c: "プレヒート ― 初期値読み取り ― 外観検査 ― 照射 ― 読み取り ― アニール",
        d: "初期値読み取り ― 外観検査 ― プレヒート ― 照射 ― 読み取り ― アニール",
        e: "外観検査 ― アニール ― 初期値読み取り ― 照射 ― プレヒート ― 読み取り"
      }
    },
    // page 116 (Q64-Q67)
    {
      year: 2022, number: 64, selectCount: 1,
      text: "電子の飛程に比べて空洞が大きい場合に用いられる空洞理論はどれか。",
      choices: {
        a: "Fano",
        b: "Burlin",
        c: "Nahum",
        d: "Bragg-Gray",
        e: "Spencer-Attix"
      }
    },
    {
      year: 2022, number: 65, selectCount: 1,
      text: "測定における不確かさの表現のガイドの略称はどれか。",
      choices: { a: "VIM", b: "JCSS", c: "NITE", d: "GUM", e: "JCGM" }
    },
    {
      year: 2022, number: 66, selectCount: 1,
      text: "高エネルギー電子線の深部線量分布測定でエネルギー補正が必要な検出器はどれか。",
      choices: {
        a: "Si 半導体検出器",
        b: "平行平板形電離箱",
        c: "ダイヤモンド検出器",
        d: "ラジオクロミックフィルム",
        e: "プラスティックシンチレータ"
      }
    },
    {
      year: 2022, number: 67, selectCount: 1,
      text: "Si ダイオード検出器に対するダイヤモンド検出器の特徴で正しいのはどれか。",
      choices: {
        a: "方向依存性が大きい。",
        b: "温度依存性が大きい。",
        c: "事前照射が必要である。",
        d: "放射線損傷による感度変化が大きい。",
        e: "生成される電荷キャリア数は 4 倍程度である。"
      }
    },
    // page 117 (Q68-Q70)
    {
      year: 2022, number: 68, selectCount: 1,
      text: "拡張不確かさが 1.0%であったときの合成標準不確かさで正しいのはどれか。<br>ただし、包含係数 <i>k</i> = 2 とする。",
      choices: { a: "0.3%", b: "0.5%", c: "1.0%", d: "2.0%", e: "4.0%" }
    },
    {
      year: 2022, number: 69, selectCount: 1,
      text: "ICRU report 85 の放射線の量と分類との組合せで正しいのはどれか。",
      choices: {
        a: P("flux", "interaction coefficient"),
        b: P("exposure", "dosimetric quantity"),
        c: P("cross section", "radiometric quantity"),
        d: P("energy", "interaction coefficient"),
        e: P("linear energy transfer", "dosimetric quantity")
      }
    },
    {
      year: 2022, number: 70, selectCount: 1,
      text: "高エネルギー光子線の標準計測で検討が<u>不要な項目</u>はどれか。",
      choices: {
        a: "極性効果",
        b: "後方散乱",
        c: "漏洩電流",
        d: "ステム漏電効果",
        e: "イオン再結合損失"
      }
    },
    // page 118 (Q71-Q72)
    {
      year: 2022, number: 71, selectCount: 1,
      text: "変換前の座標系を (<i>x</i>, <i>y</i>)、変換後の座標系を (<i>u</i>, <i>v</i>) としたとき、画像を <i>x</i> 軸と <i>y</i> 軸に関して 2 倍に拡大させるための座標変換式はどれか。",
      figure: "2022-71",
      choices: {
        a: `${V2("<i>u</i>", "<i>v</i>")} = ${M2("2", "0", "0", "2")} ${V2("<i>x</i>", "<i>y</i>")}`,
        b: `${V2("<i>u</i>", "<i>v</i>")} = ${M2("2", "2", "0", "0")} ${V2("<i>x</i>", "<i>y</i>")}`,
        c: `${V2("<i>u</i>", "<i>v</i>")} = ${M2("0", "2", "2", "0")} ${V2("<i>x</i>", "<i>y</i>")}`,
        d: `${V2("<i>u</i>", "<i>v</i>")} = ${M2("2", "1", "1", "2")} ${V2("<i>x</i>", "<i>y</i>")}`,
        e: `${V2("<i>u</i>", "<i>v</i>")} = ${M2("0", "0", "2", "2")} ${V2("<i>x</i>", "<i>y</i>")}`
      }
    },
    {
      year: 2022, number: 72, selectCount: 1,
      text: "伝達速度が 1 Gbps のネットワークで 200 Mbyte の医用画像を伝送する際の最小伝送時間 [秒] はどれか。",
      choices: { a: "0.1", b: "0.2", c: "0.3", d: "0.8", e: "1.6" }
    },
    // page 119 (Q73)
    {
      year: 2022, number: 73, selectCount: 1,
      text: "図に胸部 X 線画像の 2 次元パワースペクトルを示す。正しいのはどれか。",
      figure: "2022-73",
      choices: {
        a: "周辺部は直流成分である。",
        b: "中央部は高周波成分である。",
        c: "病変の位置に関する情報が含まれる。",
        d: "パワースペクトルには位相情報が含まれる。",
        e: "周辺部の値をゼロにして逆変換をすると画像が平滑化される。"
      }
    },
    // page 120 (Q74-Q75)
    {
      year: 2022, number: 74, selectCount: 1,
      text: "図に重み係数を数字で表した 3 × 3 の空間フィルタを示す。画像が平滑化されるのはどれか。",
      figure: "2022-74",
      choices: { a: "ア", b: "イ", c: "ウ", d: "エ", e: "オ" }
    },
    {
      year: 2022, number: 75, selectCount: 1,
      text: "情報セキュリティの要素の説明で正しいのはどれか。",
      choices: {
        a: "信頼性とは、書き換えがないことを保証すること。",
        b: "可用性とは、情報の処理方法が正確に保たれていること。",
        c: "機密性とは、許可されたものだけが情報にアクセスできること。",
        d: "保存性とは、許可されたとき、確実に情報にアクセスできること。",
        e: "完全性とは、文章を作成または承認したことを後で否認できないこと。"
      }
    },
    // page 121 (Q76-Q79)
    {
      year: 2022, number: 76, selectCount: 1,
      text: "非可逆圧縮として利用され、画像の保存に適したファイル形式はどれか。",
      choices: { a: "BMP", b: "EPS", c: "GIF", d: "JPEG", e: "SVG" }
    },
    {
      year: 2022, number: 77, selectCount: 1,
      text: "高速なグラフィックス処理を行うための演算装置はどれか。",
      choices: { a: "CPU", b: "DVD", c: "GPU", d: "HDD", e: "NIC" }
    },
    {
      year: 2022, number: 78, selectCount: 1,
      text: "深層学習で使用される活性化関数で ReLU を表すのはどれか。<br>ただし、max(<i>a</i>, <i>b</i>) は <i>a</i> と <i>b</i> のうち小さくない方の値を返す関数である。",
      choices: {
        a: "log(1 + exp (<i>x</i>))",
        b: "log(1 + exp (−<i>x</i>))",
        c: "max(−<i>x</i>, <i>x</i>)",
        d: "max(0, <i>x</i>)",
        e: "max(1, <i>x</i>)"
      }
    },
    {
      year: 2022, number: 79, selectCount: 1,
      text: "ベクトル <b><i>a</i></b> = (2, −3, 1) と <b><i>b</i></b> = (2, 4, 6) の差の L1 ノルムはどれか。",
      choices: { a: "6", b: "7", c: "12", d: "√66", e: "√74" }
    },
    // page 122 (Q80-Q82)
    {
      year: 2022, number: 80, selectCount: 1,
      text: "確率変数 <i>X</i> の情報エントロピーはどれか。<br>ただし、確率変数 <i>X</i> が離散値のみをとり、<i>X</i> = <i>x</i> となる確率が確率質量関数 <i>p</i>(<i>x</i>) で与えられるとする。",
      choices: {
        a: "log<sub>2</sub> <i>p</i>(<i>x</i>)",
        b: "−∑<sub><i>x</i></sub> <i>p</i>(<i>x</i>) log<sub>2</sub> <i>p</i>(<i>x</i>)",
        c: "∑<sub><i>x</i></sub> log<sub>2</sub> <i>p</i>(<i>x</i>)",
        d: "−∑<sub><i>x</i></sub> log<sub>2</sub> <i>p</i>(<i>x</i>)",
        e: "∑<sub><i>x</i></sub> <i>p</i>(<i>x</i>) log<sub>2</sub> <i>p</i>(<i>x</i>)"
      }
    },
    {
      year: 2022, number: 81, selectCount: 1,
      text: "放射線取扱主任者を選任する必要がないのはどれか。",
      choices: {
        a: "届出使用者",
        b: "届出販売業者",
        c: "届出賃貸業者",
        d: "許可廃棄業者",
        e: "表示付認証機器届出使用者"
      }
    },
    {
      year: 2022, number: 82, selectCount: 1,
      text: "表面の 1 cm 線量当量率が 5 μSv / hr を超えないことが定められている放射性輸送物の区分はどれか。",
      choices: { a: "A 型", b: "BM 型", c: "BU 型", d: "IP 型", e: "L 型" }
    },
    // page 123 (Q83-Q85)
    {
      year: 2022, number: 83, selectCount: 2,
      text: "放射性医薬品を投与された患者の退出に関する指針で、退出基準が定められているのはどれか。2つ選べ。",
      choices: {
        a: "<sup>67</sup>Ga",
        b: "<sup>90</sup>Y",
        c: "<sup>123</sup>I",
        d: "<sup>201</sup>Tl",
        e: "<sup>223</sup>Ra"
      }
    },
    {
      year: 2022, number: 84, selectCount: 1,
      text: `電離放射線障害防止規則 第七章 作業環境測定（放射性物質の濃度の測定）に関する文を示す。空白 ${B("A")}〜${B("D")} に該当する語句の組合せで正しいのはどれか。<br>「事業者は、第五十三条第二号から第三号までに掲げる${B("A")}について、その${B("B")}の放射性物質の濃度を${B("C")}ごとに一回、定期に、放射線測定器を用いて測定し、その都度、前条第一項各号に掲げる事項を記録し、これを${B("D")}保存しなければならない。」
      <div class="choice-header-grid cols-4"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span><span>${B("D")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-4"><span>作業場</span><span>環境中</span><span>一月以内</span><span>五年間</span></div>`,
        b: `<div class="choice-row-grid cols-4"><span>取扱施設</span><span>環境中</span><span>一月以内</span><span>三十年間</span></div>`,
        c: `<div class="choice-row-grid cols-4"><span>作業場</span><span>空気中</span><span>一月以内</span><span>五年間</span></div>`,
        d: `<div class="choice-row-grid cols-4"><span>作業場</span><span>環境中</span><span>三月以内</span><span>三十年間</span></div>`,
        e: `<div class="choice-row-grid cols-4"><span>取扱施設</span><span>空気中</span><span>三月以内</span><span>五年間</span></div>`
      }
    },
    {
      year: 2022, number: 85, selectCount: 1,
      text: "電離放射線障害防止規則 第五六条第一項 放射線業務従事者に対する定期健康診断において、省略できない項目はどれか。",
      choices: {
        a: "皮膚の検査",
        b: "被ばく歴の有無",
        c: "白内障に関する眼の検査",
        d: "白血球数及び白血球百分率の検査",
        e: "赤血球数の検査及び血色素量又はヘマトクリット値の検査"
      }
    },
    // page 124 (Q86-Q88)
    {
      year: 2022, number: 86, selectCount: 1,
      text: "ICRP 2007 年勧告で放射線加重係数が変更されたのはどれか。",
      choices: {
        a: "電子線",
        b: "陽子線",
        c: "ガンマ線",
        d: "重粒子線",
        e: "アルファ線"
      }
    },
    {
      year: 2022, number: 87, selectCount: 1,
      text: "放射線治療装置の電気及び電子技術分野に関する国際規格を作成する国際標準化団体はどれか。",
      choices: { a: "IEC", b: "ISO", c: "WHO", d: "ICRP", e: "ICRU" }
    },
    {
      year: 2022, number: 88, selectCount: 1,
      text: "IAEA が提示している「国際基本安全基準免除レベル」で、具体的な数値基準を設定する際に定められた事故時の年間実効線量 [mSv] はどれか。",
      choices: { a: "0.01", b: "0.1", c: "1", d: "10", e: "100" }
    },
    // page 125 (Q89-Q90)
    {
      year: 2022, number: 89, selectCount: 1,
      text: "JIS で定義されている「乳房用 X 線装置の放射線出力の再現性（変動係数）」で超えてはならない値はどれか。",
      choices: { a: "0.001", b: "0.005", c: "0.01", d: "0.05", e: "0.1" }
    },
    {
      year: 2022, number: 90, selectCount: 1,
      text: "医療倫理の宣言と内容との組合せで誤っているのはどれか。",
      choices: {
        a: P("リスボン宣言", "患者の権利"),
        b: P("ヒポクラテスの誓い", "医の倫理"),
        c: P("ナイチンゲール誓詞", "看護に対する精神"),
        d: P("ニュルンベルク綱領", "動物実験における倫理的配慮"),
        e: P("ヘルシンキ宣言", "人間を対象とする医学研究の倫理的原則")
      }
    }
  ];

  window.EXAM_QUESTIONS = (window.EXAM_QUESTIONS || []).concat(questions);
})();
