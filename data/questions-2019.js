// 2019年度 医学物理士認定試験 多肢選択式 物理工学系試験問題（全90問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;
  const B = (t) => `<span class="blank">${t}</span>`;

  const questions = [
    // page 2 (Q1-Q4)
    {
      year: 2019, number: 1, selectCount: 1,
      text: "電磁気現象でマクスウェルが定式化した <u>4つの基本的な微分方程式</u>でないのはどれか。",
      choices: {
        a: "Faraday の法則",
        b: "Coulomb の法則",
        c: "拡張された Ampère の法則",
        d: "磁場に関する Gauss の法則",
        e: "電場に関する Gauss の法則"
      }
    },
    {
      year: 2019, number: 2, selectCount: 1,
      text: "ある中性原子の基底状態の電子軌道配置が 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 4s<sup>1</sup> であるとき、正しいのはどれか。",
      choices: {
        a: "M 殻の電子数は 8 個である。",
        b: "原子の原子番号は 18 である。",
        c: "3d 軌道は 4s 軌道よりエネルギー準位が低い。",
        d: "主量子数が 4 の軌道には電子が 4 個配置されている。",
        e: "方位量子数が 0 の軌道には電子が 8 個配置されている。"
      }
    },
    {
      year: 2019, number: 3, selectCount: 2,
      text: "光子の物理的特性で正しいのはどれか。2つ選べ。",
      choices: {
        a: "伝播速度は媒質によらず一定である。",
        b: "ブラッグ反射は波動性を示す現象である。",
        c: "ニュートンリングは粒子性を示す現象である。",
        d: "ヤングの二重スリット実験で粒子性が示される。",
        e: "運動量は光子エネルギーを光速で除した値である。"
      }
    },
    {
      year: 2019, number: 4, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "強い相互作用は遠距離力である。",
        b: "弱い相互作用は α 壊変に関与する。",
        c: "電磁相互作用は光子を介して行われる。",
        d: "強い相互作用は μ 中間子を介して行われる。",
        e: "重力相互作用の相対的な強さは4つの相互作用で最大である。"
      }
    },
    // page 3 (Q5-Q8)
    {
      year: 2019, number: 5, selectCount: 1,
      text: "エネルギーが単一なのはどれか。",
      choices: {
        a: "電子対生成で発生する陽電子",
        b: "β<sup>−</sup>壊変で発生する反中性微子",
        c: "軌道電子捕獲で発生する中性微子",
        d: "電子線の放射損失で発生するX線",
        e: "コンプトン効果で発生する反跳電子"
      }
    },
    {
      year: 2019, number: 6, selectCount: 1,
      text: "電子線のエネルギー損失で正しいのはどれか。",
      choices: {
        a: "衝突損失は鉛より水で大きい。",
        b: "放射損失は水より鉛で大きい。",
        c: "衝突損失によりチェレンコフ光が発生する。",
        d: "鉛での臨界エネルギーは 1 MeV 程度である。",
        e: "運動エネルギーが増加すると放射損失より衝突損失が大きくなる。"
      }
    },
    {
      year: 2019, number: 7, selectCount: 1,
      text: `5 MeV の <sup>1</sup>H<sup>+</sup>に対する線衝突阻止能 <i>S</i><sub>A</sub> と 40 MeV の <sup>4</sup>He<sup>2+</sup>に対する線衝突阻止能 <i>S</i><sub>B</sub> の比 ${F("<i>S</i><sub>B</sub>", "<i>S</i><sub>A</sub>")} はどれか。`,
      choices: { a: "0.5", b: "1", c: "2", d: "4", e: "8" }
    },
    {
      year: 2019, number: 8, selectCount: 1,
      text: "200 MeV の陽子線で正しいのはどれか。",
      choices: {
        a: "水中の飛程は約 10 cm である。",
        b: "放射損失は衝突損失の約 10 %である。",
        c: "粒子数は物質中で指数関数的に減少する。",
        d: "エネルギー損失は原子核との相互作用が主である。",
        e: "水中の酸素との相互作用により陽電子放出核を形成する。"
      }
    },
    // page 4 (Q9-Q12)
    {
      year: 2019, number: 9, selectCount: 1,
      text: "核反応 <sup>12</sup>C(n, 2n)<sup>11</sup>C の Q 値はどれか。<br>ただし、<sup>12</sup>C、<sup>11</sup>C、n の質量をそれぞれ M<sub>12</sub>、M<sub>11</sub>、M<sub>n</sub>、光速を <i>c</i> とする。",
      choices: {
        a: "(M<sub>12</sub> − M<sub>11</sub>) <i>c</i><sup>2</sup>",
        b: "(M<sub>11</sub> − M<sub>12</sub> + M<sub>n</sub>)",
        c: "(M<sub>12</sub> − M<sub>11</sub> − M<sub>n</sub>)",
        d: "(M<sub>11</sub> − M<sub>12</sub> + M<sub>n</sub>) <i>c</i><sup>2</sup>",
        e: "(M<sub>12</sub> − M<sub>11</sub> − M<sub>n</sub>) <i>c</i><sup>2</sup>"
      }
    },
    {
      year: 2019, number: 10, selectCount: 2,
      text: "中性子捕獲による <sup>235</sup>U の核分裂で正しいのはどれか。2つ選べ。",
      choices: {
        a: "主に熱中性子が放出される。",
        b: "<sup>137</sup>Cs が高収率に生成される。",
        c: "核分裂断面積は熱中性子より速中性子が大きい。",
        d: "1回の核分裂で約 8 MeV のエネルギーが放出される。",
        e: "核分裂生成物のほとんどは β<sup>−</sup>壊変を行う核種である。"
      }
    },
    {
      year: 2019, number: 11, selectCount: 1,
      text: "EC 壊変と β<sup>−</sup>壊変の両方の確率を持つ核種はどれか。",
      choices: {
        a: "<sup>11</sup>C",
        b: "<sup>15</sup>O",
        c: "<sup>18</sup>F",
        d: "<sup>40</sup>K",
        e: "<sup>68</sup>Ga"
      }
    },
    {
      year: 2019, number: 12, selectCount: 2,
      text: "放射性同位元素で正しいのはどれか。2つ選べ。",
      choices: {
        a: "α 壊変により核の質量数は 2 減少する。",
        b: "γ 線を単独で放出する原子核壊変がある。",
        c: "β<sup>+</sup>壊変により核の原子番号は 1 増加する。",
        d: "<sup>99m</sup>Tc の「m」は核異性体であることを表す。",
        e: "「同位」は周期表の同じ位置に入ることを意味する。"
      }
    },
    // page 5 (Q13-Q15)
    {
      year: 2019, number: 13, selectCount: 1,
      text: "磁束密度 <i>B</i> [T] の静磁場中で磁気回転比 <i>γ</i> [rad s<sup>−1</sup> T<sup>−1</sup>] の物質が示す共鳴周波数 [rad s<sup>−1</sup>] はどれか。",
      choices: {
        a: F("<i>γ</i>", "<i>B</i>"),
        b: F("<i>B</i>", "<i>γ</i>"),
        c: "<i>γB</i>",
        d: F("<i>γB</i>", "2<i>π</i>"),
        e: "2<i>πγB</i>"
      }
    },
    {
      year: 2019, number: 14, selectCount: 1,
      text: "超音波で正しいのはどれか。",
      choices: {
        a: "媒質が液体の時は横波として伝播する。",
        b: "臨界角はスネルの法則から計算できる。",
        c: "音圧が等しいときには周波数が高いほど振幅が大きい。",
        d: "音響インピーダンスは媒質の密度と媒質の体積弾性率の積である",
        e: "2つの媒質間で音響インピーダンスの差が大きいほど透過率は 1 に近い。"
      }
    },
    {
      year: 2019, number: 15, selectCount: 1,
      text: "媒質中を伝播する超音波が速くなるのはどれか。",
      choices: {
        a: "密度の高い媒質",
        b: "周波数の高い超音波",
        c: "体積弾性率の高い媒質",
        d: "パルス幅の狭い超音波",
        e: "ビーム幅の狭い超音波"
      }
    },
    // page 6 (Q16-Q19)
    {
      year: 2019, number: 16, selectCount: 1,
      text: "4つの文字 A、B、C、D の出現確率が同じとき平均情報量 [bit] で正しいのはどれか。",
      choices: { a: "0.25", b: "0.50", c: "1.0", d: "2.0", e: "2.5" }
    },
    {
      year: 2019, number: 17, selectCount: 1,
      text: "ベイズ推定で<u>誤っている</u>のはどれか。",
      choices: {
        a: "随時確率を更新できる。",
        b: "平均リスクを最小にする。",
        c: "開始時に標本が必要である。",
        d: "事後確率の推定には周辺尤度が必要である。",
        e: "共役事前分布と事後分布は同じタイプの分布となる。"
      }
    },
    {
      year: 2019, number: 18, selectCount: 1,
      text: "主成分分析を行う直交変換はどれか。",
      choices: {
        a: "DCT (discrete cosine transform)",
        b: "DST (discrete sine transform)",
        c: "DWT (discrete wavelet transform)",
        d: "KLT (Karhunen-Loève transform)",
        e: "WHT (Walsh-Hadamard transform)"
      }
    },
    {
      year: 2019, number: 19, selectCount: 1,
      text: "パラメトリック検定はどれか。",
      choices: {
        a: "<i>t</i> 検定",
        b: "<i>U</i> 検定",
        c: "<i>χ</i><sup>2</sup> 検定",
        d: "符号順位検定",
        e: "フリードマン検定"
      }
    },
    // page 7 (Q20-Q23)
    {
      year: 2019, number: 20, selectCount: 2,
      text: "離散確率分布はどれか。2つ選べ。",
      choices: {
        a: "<i>t</i> 分布",
        b: "正規分布",
        c: "ラプラス分布",
        d: "ポアソン分布",
        e: "ベルヌーイ分布"
      }
    },
    {
      year: 2019, number: 21, selectCount: 1,
      text: "人名とキーワードとの組合せで誤っているのはどれか。",
      choices: {
        a: P("Chadwick", "γ 線"),
        b: P("Curie", "ラジウム"),
        c: P("Hahn", "核分裂"),
        d: P("Rutherford", "α 線"),
        e: P("Sievert", "放射能")
      }
    },
    {
      year: 2019, number: 22, selectCount: 1,
      text: "体重 60 kg の成人の体内に含まれる <sup>40</sup>K の放射能 [Bq] はどれか。",
      choices: { a: "1000", b: "2000", c: "3000", d: "4000", e: "5000" }
    },
    {
      year: 2019, number: 23, selectCount: 1,
      text: "妊娠中の器官形成期における奇形発生のしきい線量 [mGy] はどれか。",
      choices: { a: "10", b: "50", c: "100", d: "300", e: "500" }
    },
    // page 8 (Q24-Q27)
    {
      year: 2019, number: 24, selectCount: 1,
      text: "整列場で正しいのはどれか。",
      choices: {
        a: "すべての放射線が同一方向から入射するとした場",
        b: "すべての放射線が左右から半分ずつ入射するとした場",
        c: "すべての放射線が前後から半分ずつ入射するとした場",
        d: "すべての放射線が 2<i>π</i> 方向から均等に入射するとした場",
        e: "すべての放射線が 4<i>π</i> 方向から均等に入射するとした場"
      }
    },
    {
      year: 2019, number: 25, selectCount: 1,
      text: "ICRP 2007 年勧告の防護体系において、緊急時被ばく状況で考慮されるのはどれか。",
      choices: {
        a: "線量限度のみ",
        b: "参考レベルのみ",
        c: "線量拘束値のみ",
        d: "線量限度と線量拘束値",
        e: "線量限度と線量拘束値と参考レベル"
      }
    },
    {
      year: 2019, number: 26, selectCount: 1,
      text: "ICRP 2007 年勧告において中性子の放射線加重係数が最大になるエネルギー [MeV] はどれか。",
      choices: { a: "0.01", b: "0.1", c: "1", d: "10", e: "100" }
    },
    {
      year: 2019, number: 27, selectCount: 1,
      text: "個人線量当量測定に<u>用いられない</u>線量計はどれか。",
      choices: {
        a: "電子式線量計",
        b: "蛍光ガラス線量計",
        c: "熱ルミネセンス線量計",
        d: "光刺激ルミネセンス線量計",
        e: "ZnS シンチレーション線量計"
      }
    },
    // page 9 (Q28-Q31)
    {
      year: 2019, number: 28, selectCount: 1,
      text: "IAEA の国際基本安全基準 (BSS) で、放射線治療の校正を監督することが求められている職種はどれか。",
      choices: {
        a: "医師",
        b: "医学物理士",
        c: "診療放射線技師",
        d: "メーカー技術者",
        e: "特定されていない"
      }
    },
    {
      year: 2019, number: 29, selectCount: 1,
      text: "医療被ばく研究情報ネットワーク (J-RIME) が取りまとめた診断参考レベルで、マンモグラフィに対して用いられた線量分布データのパーセンタイルはどれか。",
      choices: { a: "55", b: "65", c: "75", d: "85", e: "95" }
    },
    {
      year: 2019, number: 30, selectCount: 1,
      text: "非電離放射線の防護の基準を勧告している組織はどれか。",
      choices: { a: "ISO", b: "IAEA", c: "ICRP", d: "ICRU", e: "ICNIRP" }
    },
    {
      year: 2019, number: 31, selectCount: 1,
      text: "診断用 X 線撮影装置の X 線管で正しいのはどれか。",
      choices: {
        a: "実焦点は管電流が高いほど大きくなる。",
        b: "副焦点は集束電極の溝の幅が狭いほど小さくなる。",
        c: "ヒール効果はターゲット角度が大きいほど強く現れる。",
        d: "焦点外 X 線は焦点近傍で発生するほど線質が硬くなる。",
        e: "短時間許容負荷は管電圧のリプル百分率が大きいほど大きくなる。"
      }
    },
    // page 10 (Q32-Q35)
    {
      year: 2019, number: 32, selectCount: 1,
      text: "乳房 X 線撮影で<u>誤っている</u>のはどれか。",
      choices: {
        a: "散乱 X 線の発生量を少なくするために、圧迫板を使用する。",
        b: "散乱 X 線の影響を少なくするために、放射窓の材質に Be を使用する。",
        c: "高エネルギーの X 線を濾過するために、K 殻吸収端フィルタを使用する。",
        d: "ヒール効果を利用するために、X 線管を陰極が胸壁側になるように配置する。",
        e: "実効エネルギーを高くするために、Mo の代わりに Rh をターゲットに使用する。"
      }
    },
    {
      year: 2019, number: 33, selectCount: 2,
      text: "エリアシングエラーが含まれるのはどれか。2つ選べ。",
      choices: {
        a: "デジタル MTF",
        b: "アパーチャ MTF",
        c: "ディスプレイ MTF",
        d: "オーバーオール MTF",
        e: "プリサンプリング MTF"
      }
    },
    {
      year: 2019, number: 34, selectCount: 1,
      text: "C アーム方式コーンビーム CT で正しいのはどれか。",
      choices: {
        a: "回転角は 180 度以下に設定する。",
        b: "コーン角は 10 度以下に設定する。",
        c: "画像再構成処理には Feldkamp 法が用いられる。",
        d: "マルチスライス CT と比べて低コントラスト分解能が高い。",
        e: "検出器としてシンチレータと光電子増倍管の組合せが用いられる。"
      }
    },
    {
      year: 2019, number: 35, selectCount: 1,
      text: "CT 値が 3000 の組織の線減弱係数は水の線減弱係数の何倍か。",
      choices: { a: "2", b: "3", c: "4", d: "5", e: "10" }
    },
    // page 11 (Q36-Q38)
    {
      year: 2019, number: 36, selectCount: 1,
      text: "MRI の k 空間で<u>誤っている</u>のはどれか。",
      choices: {
        a: "軸は空間周波数を表す。",
        b: "MR 信号データが格納される。",
        c: "実部と虚部の2つが存在する。",
        d: "軸の1つは位相エンコード方向を表す。",
        e: "原点の値は実空間の左上角の位置座標を表す。"
      }
    },
    {
      year: 2019, number: 37, selectCount: 1,
      text: "MRI で磁化率アーチファクトが最も強く発生するのはどれか。",
      choices: {
        a: "Ag",
        b: "Au",
        c: "Co",
        d: "Fe<sup>3+</sup>",
        e: "Gd<sup>3+</sup>"
      }
    },
    {
      year: 2019, number: 38, selectCount: 1,
      text: "超音波が媒質 A と媒質 B との境界面に垂直入射するとき、音圧反射率 [%] に最も近いのはどれか。<br>ただし、密度が 1000 kg m<sup>−3</sup> の媒質 A に対する超音波の音速は 1530 m s<sup>−1</sup>、密度が 920 kg m<sup>−3</sup> の媒質 B に対する超音波の音速は 1450 m s<sup>−1</sup> とする。",
      choices: { a: "3", b: "4", c: "5", d: "7", e: "13" }
    },
    // page 12 (Q39-Q41)
    {
      year: 2019, number: 39, selectCount: 2,
      text: "超音波診断装置で正しいのはどれか。2つ選べ。",
      choices: {
        a: "音響レンズは方位分解能を向上させる。",
        b: "周波数が高いほど吸収減衰が大きくなる。",
        c: "ビーム幅が狭いほど距離分解能が向上する。",
        d: "音源が小さいほど指向性の高い超音波ビームが得られる。",
        e: "シアウェーブエラストグラフィは超音波の横波を利用する。"
      }
    },
    {
      year: 2019, number: 40, selectCount: 1,
      figure: "2019-40",
      text: `日本画像医療システム工業会の「医用画像表示用モニタの品質管理に関するガイドライン」（JESRA X-0093*B<sup>−2017</sup>）で、管理グレード 1A に対応する医用モニタの最大輝度、輝度比、コントラスト応答の組合せで正しいのはどれか。`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>≧500</span><span>≧250</span><span>≦±10</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>≧350</span><span>≧100</span><span>≦±15</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>≧350</span><span>≧250</span><span>≦±10</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>≧170</span><span>≧250</span><span>≦±15</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>≧170</span><span>≧100</span><span>≦±30</span></div>`
      }
    },
    {
      year: 2019, number: 41, selectCount: 1,
      text: "核医学における β 線飛程が最小の放射性核種はどれか。",
      choices: {
        a: "<sup>11</sup>C",
        b: "<sup>18</sup>F",
        c: "<sup>22</sup>Na",
        d: "<sup>68</sup>Ga",
        e: "<sup>82</sup>Rb"
      }
    },
    // page 13 (Q42-Q44)
    {
      year: 2019, number: 42, selectCount: 1,
      text: "無機シンチレータと比較した有機シンチレータの特徴で正しいのはどれか。",
      choices: {
        a: "発光量が多い。",
        b: "比重が大きい。",
        c: "吸湿性がある。",
        d: "加工が容易である。",
        e: "発光減衰時間が長い。"
      }
    },
    {
      year: 2019, number: 43, selectCount: 1,
      text: "コリメータの種類と使用目的の組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("平行多孔型", "検出視野と同一視野で撮像"),
        b: P("ピンホール型", "像の拡大"),
        c: P("バイラテラル型", "同時2方向で撮像"),
        d: P("ダイバージング型", "視野の縮小"),
        e: P("スラントホール型", "斜め方向からの撮像")
      }
    },
    {
      year: 2019, number: 44, selectCount: 1,
      text: "ウエル形シンチレーション検出器を用いてある小さな試料から放出される γ 線を検出したところ、計数率として 600 [kcpm] を得た。この試料の放射能 [kBq] はどれか。<br>ただし、検出効率は 80 %、試料に含まれる放射性核種は1種類であり、γ 線放出率は 90 %とする。",
      choices: { a: "7", b: "8", c: "9", d: "11", e: "14" }
    },
    // page 14 (Q45-Q48)
    {
      year: 2019, number: 45, selectCount: 1,
      text: "解析的手法による画像再構成法はどれか。",
      choices: {
        a: "FBP 法",
        b: "OSEM 法",
        c: "DRAMA 法",
        d: "MAP-EM 法",
        e: "MRP-EM 法"
      }
    },
    {
      year: 2019, number: 46, selectCount: 1,
      text: "MIRD 法で正しいのはどれか。",
      choices: {
        a: "計算には CT 画像が必要である。",
        b: "どの核種でも S 値は同じである。",
        c: "ボクセルファントムが用いられる。",
        d: "内用療法の投与線量の推定に用いる。",
        e: "計算には線源臓器と標的臓器を決める必要がある。"
      }
    },
    {
      year: 2019, number: 47, selectCount: 1,
      text: "液体シンチレーションカウンタで<u>使用されない</u>のはどれか。",
      choices: {
        a: "液体窒素",
        b: "同時計数回路",
        c: "光電子増倍管",
        d: "パルス加算回路",
        e: "マルチチャンネルアナライザ"
      }
    },
    {
      year: 2019, number: 48, selectCount: 2,
      text: "PET 装置で正しいのはどれか。2つ選べ。",
      choices: {
        a: "Anger 型が主流である。",
        b: "コリメータが必要である。",
        c: "散乱同時計数はエネルギーウィンドウ幅に比例する。",
        d: "偶発同時計数は同時計数タイムウィンドウ幅に比例する。",
        e: "Lu 含有シンチレータでは自己放射能による同時計数が発生する。"
      }
    },
    // page 15 (Q49-Q51)
    {
      year: 2019, number: 49, selectCount: 1,
      text: "SPECT の減弱補正で正しいのはどれか。",
      choices: {
        a: "TCT 法は <sup>153</sup>Gd などの外部線源を使用する。",
        b: "Chang 法は投影データに対する補正法である。",
        c: "Ramachandran 法は均一吸収体に対する補正法である。",
        d: "セグメント法は γ 線の直接線と散乱線の成分をセグメントに区分けする。",
        e: "X 線 CT 法は γ 線エネルギーに対する質量減弱係数の換算テーブルが必要である。"
      }
    },
    {
      year: 2019, number: 50, selectCount: 1,
      text: "身長 170 cm、体重 65 kg の患者に <sup>18</sup>F-FDG を 150 MBq 投与し、55 分後に 20 分間 PET で撮像した。投与時刻に半減期補正した再構成画像において腫瘍部位を囲った関心領域の放射能濃度は 9 kBq ml<sup>−1</sup> であった。SUV はいくらか。<br>ただし、<sup>18</sup>F の半減期は 110 分、人体の比重は 1.0 とする。",
      choices: { a: "1.9", b: "2.5", c: "3.5", d: "3.9", e: "4.5" }
    },
    {
      year: 2019, number: 51, selectCount: 1,
      text: "γ 線の平均エネルギーが最も小さいのはどれか。",
      choices: {
        a: "<sup>60</sup>Co",
        b: "<sup>125</sup>I",
        c: "<sup>137</sup>Cs",
        d: "<sup>192</sup>Ir",
        e: "<sup>198</sup>Au"
      }
    },
    // page 16 (Q52-Q53)
    {
      year: 2019, number: 52, selectCount: 1,
      text: "線質変換係数で正しいのはどれか。",
      choices: {
        a: "電離箱の感度変化を補正する。",
        b: "基準線質はユーザービームである。",
        c: "<i>TPR</i><sub>20,10</sub> は加速エネルギーに比例する。",
        d: "壁補正係数は <i>TPR</i><sub>20,10</sub> から算出される。",
        e: "変位補正係数は制限衝突阻止能比から算出される。"
      }
    },
    {
      year: 2019, number: 53, selectCount: 1,
      figure: "2019-53",
      text: `表 1、2 に各照射野における組織最大線量比〈TMR〉および出力係数〈OPF〉を示す。6 MV X 線1門照射で腫瘍に 2 Gy を与える時の MU 値で正しいのはどれか。<br>ただし、腫瘍の深さは 15 cm、照射野は 6 cm×28 cm、吸収線量最大深は 1.6 cm、<i>DMU</i> = 1.0 cGy / MU とする。`,
      choices: { a: "200", b: "236", c: "268", d: "319", e: "383" }
    },
    // page 17 (Q54-Q55)
    {
      year: 2019, number: 54, selectCount: 1,
      text: "図にウエッジフィルタを使用した線量分布の計算結果を示す。JIS Z 4714 におけるウエッジ角度を定義する点で正しいのはどれか。<br>ただし、吸収線量最大深は 2.5 cm とする。",
      figure: "2019-54",
      choices: { a: "a", b: "b", c: "c", d: "d", e: "e" }
    },
    {
      year: 2019, number: 55, selectCount: 1,
      text: "Superposition-convolution 法を用いた線量分布計算で正しいのはどれか。",
      choices: {
        a: "ターマを用いる。",
        b: "重畳積分は不要である。",
        c: "散乱空中線量比を用いる。",
        d: "散乱カーネルは空間的に不変である。",
        e: "計測データは線源モデルの構築に不要である。"
      }
    },
    // page 18 (Q56-Q57)
    {
      year: 2019, number: 56, selectCount: 1,
      text: "PTV および OAR の線量体積ヒストグラム〈DVH〉を図に示す。正しいのはどれか。",
      figure: "2019-56",
      choices: {
        a: "微分型 DVH である。",
        b: "PTV の <i>D</i><sub>95 %</sub> は 58 Gy である。",
        c: "OAR の <i>V</i><sub>30 Gy</sub> は 40 %である。",
        d: "PTV の最大線量は 55 Gy である。",
        e: "PTV の Homogeneity index は 1.33 である。"
      }
    },
    {
      year: 2019, number: 57, selectCount: 1,
      text: "オフライン補正法で改善できるのはどれか。",
      choices: {
        a: "体重減少",
        b: "技術的エラー",
        c: "日々の患者位置",
        d: "治療中の患者体動",
        e: "治療中の生理的変化"
      }
    },
    // page 19 (Q58-Q60)
    {
      year: 2019, number: 58, selectCount: 1,
      text: "密封小線源放射線治療における線量計算で<u>必要ない</u>のはどれか。",
      choices: {
        a: "出力係数",
        b: "線量率定数",
        c: "非等方性関数",
        d: "空気カーマ強度",
        e: "放射状線量関数"
      }
    },
    {
      year: 2019, number: 59, selectCount: 2,
      text: "陽子線治療に用いられるシンクロトロンで正しいのはどれか。2つ選べ。",
      choices: {
        a: "リング直径は約 3 m である。",
        b: "パルス状に陽子線を取り出す。",
        c: "イオン源で He ガスが使用される。",
        d: "陽子は高周波加速空洞で加速される。",
        e: "前段加速器としてサイクロトロンが使用される。"
      }
    },
    {
      year: 2019, number: 60, selectCount: 2,
      text: "医用電子加速装置で正しいのはどれか。2つ選べ。",
      choices: {
        a: "モニタ線量計は2系統を必要とする。",
        b: "プライマリコリメータの開口部の形状は矩形である。",
        c: "フラットニングフィルタ通過前のプロファイルは中心部が凹である。",
        d: "ターゲットはフラットニングフィルタよりも患者に近い側に配置される。",
        e: "セカンダリコリメータは 99.5 %以上の有効照射野外のビームを遮蔽する。"
      }
    },
    // page 20 (Q61-Q62)
    {
      year: 2019, number: 61, selectCount: 1,
      text: "検出面と粒子の入射方向を図に示す。面積 5 cm<sup>2</sup> の検出面に 5×10<sup>3</sup> 個の粒子が入射する場合のフルエンス [cm<sup>−2</sup>] はどれか。",
      figure: "2019-61",
      choices: { a: "707", b: "866", c: "1000", d: "1155", e: "1414" }
    },
    {
      year: 2019, number: 62, selectCount: 1,
      text: "ICRU Report 85 の物理量と単位との組合せで正しいのはどれか。",
      choices: {
        a: P("吸収線量", "J kg<sup>−1</sup> s<sup>−1</sup>"),
        b: P("衝突カーマ", "C kg<sup>−1</sup>"),
        c: P("線エネルギー付与", "J"),
        d: P("エネルギーフラックス", "J s<sup>−1</sup>"),
        e: P("質量エネルギー転移係数", "J m<sup>2</sup> kg<sup>−1</sup>")
      }
    },
    // page 21 (Q63-Q65)
    {
      year: 2019, number: 63, selectCount: 1,
      text: "入射窓の断面積 1.0 cm<sup>2</sup>、電荷収集領域の長さ 34 cm の自由空気電離箱に X 線を照射し収集電荷 2.4 μC を得た。入射窓位置での空気カーマ [Gy] はどれか。<br>ただし、電気素量を 1.6×10<sup>−19</sup> C、空気の密度を 1.2×10<sup>−3</sup> g cm<sup>−3</sup>、W 値を 34 eV とする。",
      choices: { a: "0.5", b: "1.0", c: "1.5", d: "2.0", e: "2.5" }
    },
    {
      year: 2019, number: 64, selectCount: 1,
      text: "電離箱のイオン再結合で<u>誤っている</u>のはどれか。",
      choices: {
        a: "Boag の理論に基づき補正できる。",
        b: "補正係数は 1.0 より大きい値をとる。",
        c: "電極間距離が小さいほど起こりやすい。",
        d: "一つの飛跡上で生じるのは初期再結合である。",
        e: "リニアック電子線では一般再結合が顕著である。"
      }
    },
    {
      year: 2019, number: 65, selectCount: 1,
      text: "放射線による重合を利用する検出器はどれか。",
      choices: {
        a: "熱蛍光線量計",
        b: "半導体検出器",
        c: "ダイヤモンド検出器",
        d: "光刺激ルミネセンス線量計",
        e: "ラジオクロミックフィルム"
      }
    },
    // page 22 (Q66-Q69)
    {
      year: 2019, number: 66, selectCount: 2,
      text: "蛍光ガラス線量計で正しいのはどれか。2つ選べ。",
      choices: {
        a: "フェーディングが大きい。",
        b: "高湿度中で保管すると表面が白濁する。",
        c: "紫外線照射によって蛍光中心が消失する。",
        d: "蛍光量のビルドアップ率は環境温度に依存する。",
        e: "空気カーマの計測ではエネルギー依存性を無視できる。"
      }
    },
    {
      year: 2019, number: 67, selectCount: 1,
      text: "熱中性子を検出するために (n, p) 反応を利用するのはどれか。",
      choices: {
        a: "<sup>3</sup>He",
        b: "<sup>6</sup>Li",
        c: "<sup>10</sup>B",
        d: "<sup>11</sup>B",
        e: "<sup>235</sup>U"
      }
    },
    {
      year: 2019, number: 68, selectCount: 1,
      text: "金属の薄膜に中性子を照射して放射性同位元素を生成する。無限時間照射して得られる放射能に対する2半減期だけ照射して得られる放射能の比はどれか。",
      choices: { a: "0.31", b: "0.40", c: "0.50", d: "0.69", e: "0.75" }
    },
    {
      year: 2019, number: 69, selectCount: 1,
      text: "ウェル型 NaI (Tl) シンチレータで <sup>137</sup>Cs のエネルギースペクトル計測を行った。0.18 MeV 付近のピークが示すのはどれか。",
      choices: {
        a: "β 線のピーク",
        b: "消滅光子による全吸収ピーク",
        c: "<sup>137m</sup>Ba γ 線による全吸収ピーク",
        d: "後方散乱光子による全吸収ピーク",
        e: "<sup>137</sup>Ba からの特性 X 線の全吸収ピーク"
      }
    },
    // page 23 (Q70-Q72)
    {
      year: 2019, number: 70, selectCount: 1,
      text: "補正後の電位計の表示値、水吸収線量校正定数および線質変換係数のそれぞれの標準不確かさが 1.0 %である場合の水吸収線量の拡張不確かさ [%] はどれか。<br>ただし、包含係数を 2 とする。",
      choices: { a: "0.9", b: "1.7", c: "3.0", d: "3.5", e: "6.0" }
    },
    {
      year: 2019, number: 71, selectCount: 1,
      text: "2値化処理に<u>関連しない</u>のはどれか。",
      choices: {
        a: "モード法",
        b: "p−タイル法",
        c: "判別分析法",
        d: "レベルセット法",
        e: "微分ヒストグラム法"
      }
    },
    {
      year: 2019, number: 72, selectCount: 1,
      text: "異なるモダリティの画像同士の類似度評価に有効なのはどれか。",
      choices: {
        a: "差分和",
        b: "相互情報量",
        c: "位相限定相関",
        d: "正規化相互相関係数",
        e: "SIFT 特徴量のユークリッド距離"
      }
    },
    // page 24 (Q73-Q75)
    {
      year: 2019, number: 73, selectCount: 1,
      text: "アナログ画像をサンプリング間隔 0.1 mm でデジタル化するとき、ナイキスト周波数 [cycles / mm] はどれか。",
      choices: { a: "1", b: "2", c: "5", d: "10", e: "20" }
    },
    {
      year: 2019, number: 74, selectCount: 2,
      text: "情報セキュリティ対策で正しいのはどれか。2つ選べ。",
      choices: { a: "DNS", b: "ICD", c: "IHE", d: "SSL", e: "VPN" }
    },
    {
      year: 2019, number: 75, selectCount: 1,
      text: "畳み込みニューラルネットワークによる画像認識の説明で<u>誤っている</u>のはどれか。",
      choices: {
        a: "全結合層で学習結果の総和をとる。",
        b: "畳み込み層で画像から特徴を抽出する。",
        c: "時系列データの分析に用いることができる。",
        d: "プーリング層で画像を決められたルールに従って小さくする。",
        e: "検知対象が入力データのどこにあっても特徴を検知することができる。"
      }
    },
    // page 25 (Q76-Q78)
    {
      year: 2019, number: 76, selectCount: 1,
      text: "フーリエ変換の実空間と周波数空間との関係式で正しいのはどれか。<br>ただし、実空間の関数 <i>f</i>(<i>x</i>)、<i>g</i>(<i>x</i>) のフーリエ変換をそれぞれ <i>F</i>(<i>u</i>)、<i>G</i>(<i>u</i>) とし、* は畳み込み積分を示す。",
      choices: {
        a: "<i>f</i>(<i>x</i>) * <i>g</i>(<i>x</i>) = <i>F</i>(<i>u</i>) * <i>G</i>(<i>u</i>)",
        b: "<i>f</i>(<i>x</i>) * <i>g</i>(<i>x</i>) = <i>F</i>(<i>u</i>) · <i>G</i>(<i>u</i>)",
        c: "<i>f</i>(<i>x</i>) · <i>g</i>(<i>x</i>) = <i>F</i>(<i>u</i>) * <i>G</i>(<i>u</i>)",
        d: "<i>f</i>(<i>x</i>) * <i>g</i>(<i>x</i>) = <i>F</i>(<i>u</i>) + <i>G</i>(<i>u</i>)",
        e: "<i>f</i>(<i>x</i>) + <i>g</i>(<i>x</i>) = <i>F</i>(<i>u</i>) * <i>G</i>(<i>u</i>)"
      }
    },
    {
      year: 2019, number: 77, selectCount: 1,
      text: "マトリックスサイズ 32×32、量子化レベル数 2<sup>16</sup>、圧縮率 1/8 の画像のデータサイズ [byte] で正しいのはどれか。",
      choices: { a: "64", b: "256", c: "2048", d: "4096", e: "16384" }
    },
    {
      year: 2019, number: 78, selectCount: 1,
      text: "画像の位置合わせで<u>関連しない</u>のはどれか。",
      choices: {
        a: "EHR",
        b: "FFD",
        c: "ICP",
        d: "アフィン変換",
        e: "位相限定相関法"
      }
    },
    // page 26 (Q79-Q81)
    {
      year: 2019, number: 79, selectCount: 1,
      text: "演算の高速化に<u>関連しない</u>のはどれか。",
      choices: {
        a: "SIMD",
        b: "SMTP",
        c: "VLIW",
        d: "パイプライン",
        e: "マルチプロセッサ"
      }
    },
    {
      year: 2019, number: 80, selectCount: 2,
      text: "データの電子保存における真正性で正しいのはどれか。2つ選べ。",
      choices: {
        a: "消去を防止する。",
        b: "直ちに書面に表示できる。",
        c: "作成の責任の所在を明確にする。",
        d: "肉眼で見読可能な状態に容易にできる。",
        e: "復元可能な状態で保存することができる。"
      }
    },
    {
      year: 2019, number: 81, selectCount: 1,
      text: "放射線障害防止法で正しいのはどれか。",
      choices: {
        a: "800 keV の電子線は放射線として扱われる。",
        b: "使用施設の管理区域の拡大は軽微な変更として扱われる。",
        c: "健康診断での検査項目に末しょう血液中の血小板数が含まれる。",
        d: "放射線業務従事者の実効線量限度は 20 mSv / 年に定められている。",
        e: "放射線業務従事者が受ける教育訓練の項目に放射線の物理学的性質が含まれる。"
      }
    },
    // page 27 (Q82-Q83)
    {
      year: 2019, number: 82, selectCount: 1,
      text: `原子力基本法 第一章 総則（基本方針）第二条を示す。<br>「原子力利用は、${B("A")}の目的に限り、${B("B")}の確保を旨として、民主的な運営の下に、自主的にこれを行うものとし、その成果を${B("C")}し、進んで国際協力に資するものとする。」<br>空白 ${B("A")}〜${B("C")} に該当する語句の組合せで正しいのはどれか。
      <div class="choice-header-grid cols-3"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>平和</span><span>安全</span><span>公開</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>平和</span><span>エネルギー</span><span>公開</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>平和</span><span>エネルギー</span><span>平和利用</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>産業振興</span><span>安全</span><span>平和利用</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>産業振興</span><span>エネルギー</span><span>公開</span></div>`
      }
    },
    {
      year: 2019, number: 83, selectCount: 1,
      text: "医療法施行規則に規定されている放射線診療従事者等の被ばく防止で<u>誤っている</u>のはどれか。",
      choices: {
        a: "実効線量は外部被ばくによる線量と内部被ばくによる線量を分けて測定し、それらの線量の和とする。",
        b: "エックス線装置の保守点検を委託された業者が保守点検を行うときには、放射線診療従事者とみなす。",
        c: "水晶体の等価線量は、1 センチメートル線量当量又は 70 マイクロメートル線量当量のうちの適切な方で評価する。",
        d: "妊娠可能な女子が妊娠の意思がない旨を管理者に書面で申し出れば、5 ミリシーベルト / 3 月間の実効線量限度の適用を受けないことができる。",
        e: "放射線診療従事者以外の者を管理区域に立ち入らせる場合、1 週間につき 100 マイクロシーベルトを超えるおそれがあるときには、個人線量を測定する必要がある。"
      }
    },
    // page 28 (Q84-Q86)
    {
      year: 2019, number: 84, selectCount: 1,
      text: "医療法施行規則で規定されている乳房撮影用エックス線装置で常設することが望ましい総濾過 [mmAl 当量] はどれか。",
      choices: { a: "0.03", b: "0.5", c: "1.5", d: "2.0", e: "2.5" }
    },
    {
      year: 2019, number: 85, selectCount: 1,
      text: "医療法施行規則で主要構造部等を耐火構造又は不燃材料を用いた構造にしなければならないのはどれか。",
      choices: {
        a: "放射線治療病室",
        b: "エックス線診療室",
        c: "診療用放射線照射装置使用室",
        d: "診療用粒子線照射装置使用室",
        e: "診療用高エネルギー放射線発生装置使用室"
      }
    },
    {
      year: 2019, number: 86, selectCount: 1,
      text: `電離放射線障害防止規則 第七章 作業環境測定（放射性物質の濃度の測定）第五十五条を示す。<br>「${B("A")}は、第五十三条第二号から第三号までに掲げる作業場について、その${B("B")}の放射性物質の濃度を一月以内ごとに一回、定期に、放射線測定器を用いて測定し、その都度、前条第一項各号に掲げる事項を記録し、これを${B("C")}年間保存しなければならない。」<br>空白 ${B("A")}〜${B("C")} に該当する語句の組合せで正しいのはどれか。
      <div class="choice-header-grid cols-3"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>使用者</span><span>環境中</span><span>五</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>事業者</span><span>環境中</span><span>五</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>事業者</span><span>空気中</span><span>五</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>使用者</span><span>環境中</span><span>三十</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>事業者</span><span>空気中</span><span>三十</span></div>`
      }
    },
    // page 29 (Q87-Q90)
    {
      year: 2019, number: 87, selectCount: 2,
      text: "ICRP 1990 年勧告に比べて、2007 年勧告で組織加重係数が大きくなったのはどれか。2つ選べ。",
      choices: { a: "脳", b: "肝臓", c: "乳房", d: "生殖腺", e: "赤色骨髄" }
    },
    {
      year: 2019, number: 88, selectCount: 1,
      text: "JIS で正しいのはどれか。",
      choices: {
        a: "管電圧は平均値を kV 単位で表示する。",
        b: "管電流は最大値を mA 単位で表示する。",
        c: "照射時間の精度は指示値の ±(10 % + 1 ms) 以内とする。",
        d: "乳房用 X 線装置の管電圧の精度は指示値の ±10 %以内とする。",
        e: "乳房用 X 線装置の管電流の精度は指示値の ±10 %以内とする。"
      }
    },
    {
      year: 2019, number: 89, selectCount: 1,
      text: "リスボン宣言に<u>記されていない</u>のはどれか。",
      choices: {
        a: "人道的な末期医療を求める権利",
        b: "担当する医師の変更を求める権利",
        c: "医学研究に参加することを拒否する権利",
        d: "医師から提示された治療法を拒否する権利",
        e: "自殺によって意識喪失になったときに救命を拒否する権利"
      }
    },
    {
      year: 2019, number: 90, selectCount: 1,
      text: "所管官庁が原子力規制委員会なのはどれか。",
      choices: {
        a: "医療法施行規則",
        b: "電離放射線障害防止規則",
        c: "放射性同位元素等車両運搬規則",
        d: "放射性同位元素等の規制に関する法律",
        e: "医薬品、医療機器等の品質、有効性及び安全性の確保等に関する法律"
      }
    }
  ];

  window.EXAM_QUESTIONS = (window.EXAM_QUESTIONS || []).concat(questions);
})();
