// 2021年度 医学物理士認定試験 多肢選択式 物理工学系試験問題（全90問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;
  const B = (t) => `<span class="blank">${t}</span>`;
  const SQ = (x) => `<span class="sqrt">√<span class="rad">${x}</span></span>`;

  const questions = [
    // page 60 (Q1-Q3)
    {
      year: 2021, number: 1, selectCount: 1,
      text: "実験室系において、100 MeV に加速された <sup>4</sup>He が静止している <sup>18</sup>O に衝突する系を考える。重心系のエネルギー [MeV] として最も近い値はどれか。",
      choices: { a: "60", b: "82", c: "104", d: "126", e: "148" }
    },
    {
      year: 2021, number: 2, selectCount: 1,
      text: "安定して存在する原子核の性質で正しいのはどれか。",
      choices: {
        a: "<sup>20</sup>Ne は魔法数を持つ。",
        b: "半径は質量数の 1 / 3 乗にほぼ比例する。",
        c: "質量数が奇数の場合、整数のスピンを持つ。",
        d: "重い原子核は中性子数よりも陽子数の方が多い。",
        e: "核子 1 個当たりの結合エネルギーは 10-15 MeV 程度である。"
      }
    },
    {
      year: 2021, number: 3, selectCount: 1,
      text: "電磁誘導に関する法則はどれか。",
      choices: {
        a: "Ampère の法則",
        b: "Biot-Savart の法則",
        c: "Coulomb の法則",
        d: "Faraday の法則",
        e: "Gauss の法則"
      }
    },
    // page 61 (Q4-Q5)
    {
      year: 2021, number: 4, selectCount: 1,
      text: "角運動量ベクトルを表す式はどれか。<br>ただし、運動量ベクトルを <b><i>p</i></b>、位置ベクトルを <b><i>r</i></b> とする。",
      choices: {
        a: `${F("<b><i>p</i></b> · <b><i>r</i></b>", "|<b><i>r</i></b>|")} <b><i>r</i></b>`,
        b: `${F("<b><i>r</i></b> · <b><i>p</i></b>", "|<b><i>p</i></b>|")} <b><i>p</i></b>`,
        c: "<b><i>p</i></b> × <b><i>r</i></b>",
        d: "<b><i>r</i></b> × <b><i>p</i></b>",
        e: `${F("<b><i>r</i></b> · <b><i>p</i></b>", "|<b><i>r</i></b>||<b><i>p</i></b>|")}(<b><i>p</i></b> × <b><i>r</i></b>)`
      }
    },
    {
      year: 2021, number: 5, selectCount: 1,
      text: "絶対温度 <i>T</i> の平衡状態において粒子がエネルギー <i>E</i> の状態を占める確率は Boltzmann 因子に比例する。Boltzmann 定数を <i>k</i> とすると、Boltzmann 因子はどれか。",
      choices: {
        a: "<i>e</i><sup>−<i>kET</i></sup>",
        b: "<i>e</i><sup>−<i>E</i>/<i>kT</i></sup>",
        c: F("1", "<i>e</i><sup><i>kET</i></sup> − 1"),
        d: F("1", "<i>e</i><sup><i>E</i>/<i>kT</i></sup> − 1"),
        e: F("1", "<i>e</i><sup><i>kET</i></sup> + 1")
      }
    },
    // page 62 (Q6-Q9)
    {
      year: 2021, number: 6, selectCount: 1,
      text: "10<sup>22</sup> 個の単体の放射性元素が 10<sup>10</sup> Bq のとき、この放射性元素の半減期 [s] に最も近いのはどれか。",
      choices: {
        a: "7.0 × 10<sup>9</sup>",
        b: "7.0 × 10<sup>10</sup>",
        c: "7.0 × 10<sup>11</sup>",
        d: "7.0 × 10<sup>12</sup>",
        e: "7.0 × 10<sup>13</sup>"
      }
    },
    {
      year: 2021, number: 7, selectCount: 1,
      text: "barn は何の単位か。",
      choices: {
        a: "立体角",
        b: "照射線量",
        c: "反応断面積",
        d: "エントロピー",
        e: "中性子放出率"
      }
    },
    {
      year: 2021, number: 8, selectCount: 2,
      text: "間接電離放射線はどれか。2つ選べ。",
      choices: {
        a: "X 線",
        b: "電子線",
        c: "陽子線",
        d: "中性子線",
        e: "μ 粒子線"
      }
    },
    {
      year: 2021, number: 9, selectCount: 1,
      text: "6 MeV の電子線において水中での線量分布に最も寄与する過程はどれか。",
      choices: {
        a: "制動放射",
        b: "電子対消滅",
        c: "多重クーロン散乱",
        d: "チェレンコフ放射",
        e: "シンクロトロン放射"
      }
    },
    // page 63 (Q10-Q12)
    {
      year: 2021, number: 10, selectCount: 1,
      text: `原子核の入射速度、角度が等しい場合、水中の飛程が最も大きい質量数と電荷との組合せはどれか。
      <div class="choice-header-grid cols-2"><span>質量数</span><span>電荷</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-2"><span>1</span><span>1</span></div>`,
        b: `<div class="choice-row-grid cols-2"><span>2</span><span>1</span></div>`,
        c: `<div class="choice-row-grid cols-2"><span>12</span><span>1</span></div>`,
        d: `<div class="choice-row-grid cols-2"><span>12</span><span>6</span></div>`,
        e: `<div class="choice-row-grid cols-2"><span>13</span><span>1</span></div>`
      }
    },
    {
      year: 2021, number: 11, selectCount: 2,
      text: "速中性子線の減速材で適しているのはどれか。2つ選べ。",
      choices: {
        a: "鉄",
        b: "鉛",
        c: "水",
        d: "コンクリート",
        e: "タングステン"
      }
    },
    {
      year: 2021, number: 12, selectCount: 2,
      text: `適切な組合せはどれか。2つ選べ。
      <div class="choice-header-grid cols-2"><span>物理量</span><span>単位</span></div>`,
      choices: {
        a: P("LET", "keV cm<sup>−2</sup>"),
        b: P("放射能", "s<sup>−2</sup>"),
        c: P("電離量", "nA"),
        d: P("吸収線量", "J kg<sup>−1</sup>"),
        e: P("粒子フルエンス", "cm<sup>−2</sup>")
      }
    },
    // page 64 (Q13-Q14)
    {
      year: 2021, number: 13, selectCount: 1,
      text: "減弱係数が 0.05 cm<sup>−1</sup> から 3%大きくなった場合、10 cm 深での減弱の変化に最も近いものはどれか。<br>ただし、フルエンスが大きくなった場合を正とする。また、1 より十分小さい <i>x</i> に対して exp(−<i>x</i>) ≈ 1 − <i>x</i> が成り立つとしてよい。",
      choices: {
        a: "−3%",
        b: "−1.5%",
        c: "0%",
        d: "1.5%",
        e: "3%"
      }
    },
    {
      year: 2021, number: 14, selectCount: 1,
      text: "特殊相対性理論で粒子の全エネルギーを表す式はどれか。<br>ただし、<i>m</i><sub>0</sub> は粒子の静止質量、<i>v</i> は粒子の速度、<i>c</i> は真空中の光速とする。",
      choices: {
        a: "<i>m</i><sub>0</sub><i>c</i><sup>2</sup>",
        b: F("<i>m</i><sub>0</sub><i>c</i><sup>2</sup>", SQ(`1 + ${F("<i>v</i><sup>2</sup>", "<i>c</i><sup>2</sup>")}`)),
        c: F("<i>m</i><sub>0</sub><i>c</i><sup>2</sup>", SQ(`1 − ${F("<i>v</i><sup>2</sup>", "<i>c</i><sup>2</sup>")}`)),
        d: `<i>m</i><sub>0</sub><i>c</i><sup>2</sup> ${SQ(`1 + ${F("<i>v</i><sup>2</sup>", "<i>c</i><sup>2</sup>")}`)}`,
        e: `<i>m</i><sub>0</sub><i>c</i><sup>2</sup> ${SQ(`1 − ${F("<i>v</i><sup>2</sup>", "<i>c</i><sup>2</sup>")}`)}`
      }
    },
    // page 65 (Q15-Q16)
    {
      year: 2021, number: 15, selectCount: 2,
      text: "物質とその物質中でのおよその音速 [m s<sup>−1</sup>] の組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("水", "830"),
        b: P("空気", "330"),
        c: P("脂肪", "1450"),
        d: P("頭蓋骨", "2040"),
        e: P("肝臓", "880")
      }
    },
    {
      year: 2021, number: 16, selectCount: 1,
      text: "あるデータから得られた箱ひげ図を以下に示す。正しいのはどれか。",
      figure: "2021-16",
      choices: {
        a: "最小値は 60 である。",
        b: "平均値は 100 である。",
        c: "中央値は 105 である。",
        d: "最大値は 140 である。",
        e: "標準偏差は 50 である。"
      }
    },
    // page 66 (Q17-Q19)
    {
      year: 2021, number: 17, selectCount: 2,
      text: "正規分布で正しいのはどれか。2つ選べ。<br>ただし、<i>μ</i> は平均、<i>σ</i> は標準偏差とする。",
      choices: {
        a: "<i>μ</i> ± <i>σ</i> 内に約 68.3%が含まれる。",
        b: "<i>μ</i> ± 2<i>σ</i> 内に約 99.7%が含まれる。",
        c: "平均値、中央値、最頻値が一致する。",
        d: "確率密度関数のフーリエ変換はシグモイド関数となる。",
        e: "ノンパラメトリック検定で母集団の分布として仮定される。"
      }
    },
    {
      year: 2021, number: 18, selectCount: 1,
      text: "変動係数を表す式はどれか。<br>ただし、<i>σ</i> は標準偏差、<i>μ</i> は算術平均とする。",
      choices: {
        a: "<i>σμ</i>",
        b: "<i>σμ</i><sup>2</sup>",
        c: "<i>σ</i><sup>2</sup><i>μ</i>",
        d: "<i>σ</i> / <i>μ</i>",
        e: "<i>σ</i><sup>2</sup> / <i>μ</i>"
      }
    },
    {
      year: 2021, number: 19, selectCount: 1,
      text: "<u>連続型確率分布でない</u>のはどれか。",
      choices: {
        a: "<i>t</i> 分布",
        b: "<i>F</i> 分布",
        c: "<i>χ</i><sup>2</sup> 分布",
        d: "正規分布",
        e: "ポアソン分布"
      }
    },
    // page 67 (Q20-Q22)
    {
      year: 2021, number: 20, selectCount: 1,
      text: "サンプルサイズが 5 の条件で母分散が<u>分かっていない</u>場合の母平均の信頼区間の算出方法で最も適切なのはどれか。",
      choices: {
        a: "標本分散を使い <i>t</i> 分布を用いる。",
        b: "標本分散を使い <i>F</i> 分布を用いる。",
        c: "不偏分散を使い <i>t</i> 分布を用いる。",
        d: "不偏分散を使い <i>F</i> 分布を用いる。",
        e: "標本分散を使い正規分布を用いる。"
      }
    },
    {
      year: 2021, number: 21, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "Pm は天然に存在する。",
        b: "Tc は人工放射性核種である。",
        c: "U は超ウラン元素に含まれる。",
        d: "Co の同位体はすべて放射性である。",
        e: "原子番号 83 以上の元素に安定同位体が含まれる。"
      }
    },
    {
      year: 2021, number: 22, selectCount: 1,
      text: "科学的・中立的な立場から、放射線の人・環境等への影響等を調査・評価等を行い、毎年国連総会へ結果の概要を報告する役割を担う機関はどれか。",
      choices: { a: "WHO", b: "IAEA", c: "ICRP", d: "ICRU", e: "UNSCEAR" }
    },
    // page 68 (Q23-Q25)
    {
      year: 2021, number: 23, selectCount: 2,
      text: "実効線量で正しいのはどれか。2つ選べ。",
      choices: {
        a: "身体すべての組織の吸収線量の合計である。",
        b: "実効線量は ICRU が定義する放射線防護に用いる実用量である。",
        c: "単位空気カーマから実効線量への換算係数は年齢とともに上昇する。",
        d: "単位空気カーマから実効線量への換算係数は光子の入射方向に依存する。",
        e: "単位空気カーマから実効線量への換算係数は光子エネルギーが 80−100 keV 付近で最も大きくなる。"
      }
    },
    {
      year: 2021, number: 24, selectCount: 1,
      text: "陽子線が乳房のみに均等に 1.0 Gy 照射されたと仮定する。このときの実効線量 [Sv] はいくつか。ただし、組織加重係数と放射線加重係数は、ICRP2007 年勧告（Publication 103）の値とする。",
      choices: { a: "0.10", b: "0.16", c: "0.24", d: "1.2", e: "2.4" }
    },
    {
      year: 2021, number: 25, selectCount: 1,
      text: "放射性核種と使用するサーベイメータとの組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("<sup>32</sup>P", "電離箱式"),
        b: P("<sup>60</sup>Co", "CsI(Tl)シンチレーション式"),
        c: P("<sup>125</sup>I", "NaI(Tl)シンチレーション式"),
        d: P("<sup>241</sup>Am", "ZnS(Ag)シンチレーション式"),
        e: P("<sup>252</sup>Cf", "BF<sub>3</sub>比例計数管式")
      }
    },
    // page 69 (Q26-Q29)
    {
      year: 2021, number: 26, selectCount: 1,
      text: "医療被ばく研究情報ネットワーク（J-RIME）の「日本の診断参考レベル（2020 年版）」に数値が示されているのはどれか。",
      choices: {
        a: "外傷全身 CT の CTDIvol",
        b: "四肢 X 線撮影の入射表面線量",
        c: "マンモグラフィの入射表面線量",
        d: "口内法 X 線撮影の入射空気カーマ",
        e: "小児頭部 CT の体重幅による区分の DLP"
      }
    },
    {
      year: 2021, number: 27, selectCount: 1,
      text: "国際非電離放射線防護委員会（ICNIRP）のガイドラインで<u>誤っている</u>のはどれか。",
      choices: {
        a: "基本制限が示されている。",
        b: "参考レベルが示されている。",
        c: "医療ばく露について値が示されている。",
        d: "公衆ばく露について値が示されている。",
        e: "職業ばく露について値が示されている。"
      }
    },
    {
      year: 2021, number: 28, selectCount: 1,
      text: "X 線室のしゃへい計算に用いられるパラメータはどれか。",
      choices: {
        a: "使用係数",
        b: "遮蔽体の密度",
        c: "1 年間における X 線装置の実効稼働負荷",
        d: "空気カーマから周辺線量当量への換算係数",
        e: "X 線管焦点から利用線錐方向の 3 m の距離における空気カーマ"
      }
    },
    {
      year: 2021, number: 29, selectCount: 2,
      text: "小児放射線検査で正しいのはどれか。2つ選べ。",
      choices: {
        a: "生殖腺防護に遮蔽具が有効である。",
        b: "SSDE は体格を考慮した指標である。",
        c: "頭部打撲では原則として CT 撮影を行う。",
        d: "診断参考レベルは体重幅ではなく年齢幅で区分されている。",
        e: "放射性医薬品の投与量低減よりも短時間での撮像が優先される。"
      }
    },
    // page 70 (Q30-Q32)
    {
      year: 2021, number: 30, selectCount: 1,
      text: "放射線治療装置における放射化物の管理で、放射化を考慮する必要がない X 線最大エネルギーは何 MeV 以下か。",
      choices: { a: "5", b: "6", c: "7", d: "8", e: "9" }
    },
    {
      year: 2021, number: 31, selectCount: 1,
      text: "タングステンターゲットの X 線管による管電圧 60 kV の X 線で正しいのはどれか。",
      choices: {
        a: "第 1 半価層は第 2 半価層より大きい。",
        b: "タングステンの K 特性 X 線がみられる。",
        c: "実効エネルギーは入射した物質の深部ほど高くなる。",
        d: "付加フィルタにより高エネルギー成分がカットされる。",
        e: "ターゲット角度の増加とともに平均エネルギーは増加する。"
      }
    },
    {
      year: 2021, number: 32, selectCount: 1,
      text: "散乱 X 線除去用グリッドのイメージ改善係数で正しいのはどれか。<br>ただし、一次 X 線透過率を <i>T</i><sub>p</sub>、散乱 X 線透過率を <i>T</i><sub>s</sub>、全 X 線透過率を <i>T</i><sub>t</sub> とする。",
      choices: {
        a: F("<i>T</i><sub>p</sub>", "<i>T</i><sub>s</sub>"),
        b: F("<i>T</i><sub>p</sub>", "<i>T</i><sub>t</sub>"),
        c: F("<i>T</i><sub>p</sub><sup>2</sup>", "<i>T</i><sub>t</sub>"),
        d: F("<i>T</i><sub>t</sub>", "<i>T</i><sub>s</sub>"),
        e: F("<i>T</i><sub>t</sub><sup>2</sup>", "<i>T</i><sub>s</sub>")
      }
    },
    // page 71 (Q33-Q35)
    {
      year: 2021, number: 33, selectCount: 2,
      text: "診断用 FPD の検出器に用いられるシンチレータはどれか。2つ選べ。",
      choices: {
        a: "Bi<sub>4</sub>Ge<sub>3</sub>O<sub>12</sub>",
        b: "CsI (Tl)",
        c: "Gd<sub>2</sub>O<sub>2</sub>S (Tb)",
        d: "KI (Tl)",
        e: "NaI (Tl)"
      }
    },
    {
      year: 2021, number: 34, selectCount: 1,
      text: "ファン角 45° の CT で、対向ビーム補間法により再構成画像を得るために必要な最少投影データ数はどれか。<br>ただし、投影データは 0.5° ごとに得るとする。",
      choices: { a: "180", b: "225", c: "360", d: "450", e: "680" }
    },
    {
      year: 2021, number: 35, selectCount: 1,
      text: "デュアルエネルギーCT の仮想単色 X 線画像で正しいのはどれか。",
      choices: {
        a: "低 keV ほどノイズが少ない。",
        b: "低 keV ほど造影効果が強調される。",
        c: "ビームハードニングの影響が増大する。",
        d: "高 keV ほど画像コントラストは向上する。",
        e: "ヨウ素のコンプトン効果と水の光電効果の線減弱係数を用いて作成する。"
      }
    },
    // page 72 (Q36-Q38)
    {
      year: 2021, number: 36, selectCount: 2,
      text: "MRI 検査に用いられる通常濃度の造影剤で陰性造影剤としてよく用いられるのはどれか。2つ選べ。",
      choices: {
        a: "SPIO",
        b: "Gd-DTPA",
        c: "Gd-EOB-DTPA",
        d: "塩化マンガン四水和物",
        e: "クエン酸鉄アンモニウム"
      }
    },
    {
      year: 2021, number: 37, selectCount: 1,
      text: "MRI のマジックアングル [°] に最も近いのはどれか。",
      choices: { a: "45", b: "55", c: "65", d: "75", e: "85" }
    },
    {
      year: 2021, number: 38, selectCount: 2,
      text: "超音波パルス幅に影響を与えるのはどれか。2つ選べ。",
      choices: {
        a: "音響整合層",
        b: "音響レンズ",
        c: "バッキング材",
        d: "電子フォーカス",
        e: "スキャンコンバータ"
      }
    },
    // page 73 (Q39-Q41)
    {
      year: 2021, number: 39, selectCount: 1,
      text: "超音波の伝搬において、近距離音場と仮定できる最大距離で正しいのはどれか。<br>ただし、振動子の直径を <i>d</i>、超音波の波長を <i>λ</i> とする。",
      choices: {
        a: F("<i>λ</i><sup>2</sup>", "<i>d</i>"),
        b: F("<i>λ</i><sup>2</sup>", "4<i>d</i>"),
        c: F("<i>d</i><sup>2</sup>", "<i>λ</i>"),
        d: F("<i>d</i><sup>2</sup>", "4<i>λ</i>"),
        e: F("<i>d</i><sup>3</sup>", "4<i>λ</i><sup>2</sup>")
      }
    },
    {
      year: 2021, number: 40, selectCount: 1,
      text: "日本画像医療システム工業会の「医用画像表示用モニタの品質管理に関するガイドライン」（JESRA X-0093*B<sup>−2017</sup>）で、テストパターンとして TG18-QC パターンを<u>使用しない</u>評価項目はどれか。",
      choices: {
        a: "全体評価",
        b: "輝度均一性",
        c: "クロストーク",
        d: "グレースケール",
        e: "ビデオアーチファクト"
      }
    },
    {
      year: 2021, number: 41, selectCount: 1,
      text: "β<sup>+</sup>線の最大エネルギーが最小の陽電子放出核種はどれか。",
      choices: {
        a: "<sup>11</sup>C",
        b: "<sup>15</sup>O",
        c: "<sup>18</sup>F",
        d: "<sup>22</sup>Na",
        e: "<sup>68</sup>Ga"
      }
    },
    // page 74 (Q42-Q45)
    {
      year: 2021, number: 42, selectCount: 1,
      text: "潮解性があるシンチレータはどれか。",
      choices: {
        a: "BGO",
        b: "GSO",
        c: "LSO",
        d: "NaI (Tl)",
        e: "プラスチックシンチレータ"
      }
    },
    {
      year: 2021, number: 43, selectCount: 1,
      text: "NEMA の PET 装置性能評価法（2018 年版）で全身用 PET 装置の感度評価に<u>用いられない</u>のはどれか。",
      choices: {
        a: "<sup>18</sup>F",
        b: "樹脂チューブ",
        c: "アルミ製スリーブ",
        d: "円柱樹脂ファントム",
        e: "ドーズキャリブレータ"
      }
    },
    {
      year: 2021, number: 44, selectCount: 1,
      text: "SPECT で使用される散乱補正法はどれか。",
      choices: {
        a: "Chang 法",
        b: "DPW 法",
        c: "FBP 法",
        d: "FORE 法",
        e: "Sorenson 法"
      }
    },
    {
      year: 2021, number: 45, selectCount: 1,
      text: "コンプトンカメラで<u>誤っている</u>のはどれか。",
      choices: {
        a: "汚染検査に有用である。",
        b: "コリメータは不要である。",
        c: "反跳電子と散乱光子を検出する。",
        d: "ARM は時間分解能を表す指標である。",
        e: "陽電子放出核種の空間的分布をイメージングできる。"
      }
    },
    // page 75 (Q46-Q49)
    {
      year: 2021, number: 46, selectCount: 1,
      text: "液体シンチレータで<u>誤っている</u>のはどれか。",
      choices: {
        a: "4<i>π</i> 計測が可能である。",
        b: "適切な溶媒に溶かして使用される。",
        c: "実効原子番号が小さくクエンチングの影響が少ない。",
        d: "蛍光の減衰定数は無機シンチレータと比べて小さい。",
        e: "結晶構造を有しないため強放射線場での損傷が起こりやすい。"
      }
    },
    {
      year: 2021, number: 47, selectCount: 1,
      text: "逐次近似画像再構成法の特徴で<u>誤っている</u>のはどれか。",
      choices: {
        a: "画素値の非負性が保たれる。",
        b: "OS-EM 法ではサブセットに分割する。",
        c: "ストリークアーチファクトが生じやすい。",
        d: "光子の相互作用に関わる補正を組み込むことができる。",
        e: "解析的画像再構成法に比べ低カウント領域での SN 比がよい。"
      }
    },
    {
      year: 2021, number: 48, selectCount: 1,
      text: "核医学イメージングにおける散乱線で正しいのはどれか。",
      choices: {
        a: "タイムウィンドウ幅に比例して増加する。",
        b: "散乱線による計数はコリメータの高さに依存する。",
        c: "散乱同時計数は照射野内の散乱体からの寄与である。",
        d: "遅延同時計数回路は散乱同時計数の低減に有効である。",
        e: "トランスミッション測定での散乱線は減弱係数の過小評価につながる。"
      }
    },
    {
      year: 2021, number: 49, selectCount: 1,
      text: "MIRD 法で正しいのはどれか。",
      choices: {
        a: "標的臓器の質量が必要である。",
        b: "体外被ばく線量を評価する手法である。",
        c: "線源臓器、標的臓器の決定は CT 画像を用いる。",
        d: "線源臓器内の RI 濃度は均一であることが前提である。",
        e: "ボクセルファントムを用いることで個人の被ばくリスク評価が可能となる。"
      }
    },
    // page 76 (Q50-Q52)
    {
      year: 2021, number: 50, selectCount: 1,
      text: "RI 内用療法で正しいのはどれか。",
      choices: {
        a: "RBE と LET は相関関係にある。",
        b: "α 線の正常組織への被ばくは多い。",
        c: "オージェ電子は低 LET 放射線に分類される。",
        d: "飛程は、β 線、オージェ電子、α 線の順に短い。",
        e: "<sup>131</sup>I から放出されるオージェ電子も治療に寄与している。"
      }
    },
    {
      year: 2021, number: 51, selectCount: 1,
      text: "放射線治療に使われる放射線発生装置に関する記述で正しいのはどれか。",
      choices: {
        a: "リニアックでは、高周波の電場により光子が加速される。",
        b: "電子線治療における電子ビームの偏向には、マグネトロンが使用される。",
        c: "陽子線治療に使われるシンクロトロンでは、陽子線が間欠的に照射される。",
        d: "炭素線治療のスキャニング照射では、ワブラー法によりビーム幅が調整される。",
        e: "ガンマナイフでは、線源である <sup>60</sup>Co の崩壊に伴い 4 ヶ月に一度線源が交換される。"
      }
    },
    {
      year: 2021, number: 52, selectCount: 1,
      text: "重粒子線治療におけるフラグメンテーションを伴う反応はどれか。",
      choices: {
        a: "<sup>10</sup>B (n, α) <sup>7</sup>Li",
        b: "<sup>12</sup>C (γ, α) <sup>8</sup>Be",
        c: "<sup>40</sup>Ca (e, e) <sup>40</sup>Ca",
        d: "<sup>13</sup>C (<sup>12</sup>C, <sup>12</sup>Cγ) <sup>13</sup>C",
        e: "<sup>16</sup>O (<sup>12</sup>C, <sup>8</sup>Be α) <sup>16</sup>O"
      }
    },
    // page 77 (Q53-Q54)
    {
      year: 2021, number: 53, selectCount: 1,
      text: "図に示す 2 種類の CT 値-相対電子密度変換曲線に関する記述で正しいのはどれか。",
      figure: "2021-53",
      choices: {
        a: "X 線の平均エネルギーは B の方が高い。",
        b: "治療計画では B を使用することが推奨される。",
        c: "A は B に比べて管電流が大きい条件で取得されている。",
        d: "B が得られる条件で撮影すると電子密度が相対的に大きくなる。",
        e: "A を治療計画で使用することで肺野領域の線量誤差が相対的に大きくなる。"
      }
    },
    {
      year: 2021, number: 54, selectCount: 1,
      text: "温度 25.0℃、気圧 101.33 kPa における温度気圧補正係数で最も近いのはどれか。",
      choices: { a: "0.88", b: "0.99", c: "1.00", d: "1.01", e: "1.14" }
    },
    // page 78 (Q55-Q56)
    {
      year: 2021, number: 55, selectCount: 1,
      text: "放射線治療における不確定要素に関する記述で正しいのはどれか。",
      choices: {
        a: "治療期間中の体型変化は、Internal Target Volume マージンにより保証できる。",
        b: "治療計画装置に登録するデータの誤差は、オンライン補正により補償できる。",
        c: "患者のセットアップ誤差は、Planning Target Volume マージンにより保証できる。",
        d: "治療中の患者の呼吸性移動は、Clinical Target Volume マージンにより保証できる。",
        e: "マルチリーフコリメータ位置の系統誤差は、患者毎の治療計画 QA により補償できる。"
      }
    },
    {
      year: 2021, number: 56, selectCount: 1,
      text: "放射線治療で使用する密封小線源で平均 γ 線エネルギーが最も高いのはどれか。",
      choices: {
        a: "<sup>103</sup>Pd",
        b: "<sup>125</sup>I",
        c: "<sup>137</sup>Cs",
        d: "<sup>192</sup>Ir",
        e: "<sup>198</sup>Au"
      }
    },
    // page 79 (Q57-Q58)
    {
      year: 2021, number: 57, selectCount: 1,
      text: "図に炭素線の深部線量曲線を示す。平均 LET が最も大きい深さ [cm] に近いのはどれか。",
      figure: "2021-57",
      choices: { a: "5", b: "10", c: "15", d: "20", e: "25" }
    },
    {
      year: 2021, number: 58, selectCount: 1,
      text: `線量分布解析におけるガンマ解析において、評価点から周囲 3 mm 以内における基準線量との線量差と判定との組合せで正しいのはどれか。<br>ただし、判定基準を 3 mm / 3%とする。
      <div class="choice-header-grid cols-2"><span>線量差</span><span>判定</span></div>`,
      choices: {
        a: P("最大差が 2%", "pass"),
        b: P("最大差が 4%", "fail"),
        c: P("最小差が 2%", "fail"),
        d: P("最小差が 4%", "pass"),
        e: P("最小差が 0%", "fail")
      }
    },
    // page 80 (Q59-Q60)
    {
      year: 2021, number: 59, selectCount: 1,
      text: "1 回線量が 8 Gy で総線量 40 Gy の場合の BED に最も近いのはどれか。<br>ただし、α / β 比を 3 とする。",
      choices: { a: "60", b: "72", c: "88", d: "130", e: "147" }
    },
    {
      year: 2021, number: 60, selectCount: 1,
      text: "ICRU report 62 で定義されている放射線治療記録として<u>記す必要がない</u>項目はどれか。",
      choices: {
        a: "照射範囲",
        b: "処方線量",
        c: "患者の疾患",
        d: "健康保険者番号",
        e: "線量分割スケジュール"
      }
    },
    // page 81 (Q61-Q62)
    {
      year: 2021, number: 61, selectCount: 1,
      text: "光子に対する空気の質量減弱係数 <i>μ</i> / <i>ρ</i> および質量エネルギー吸収係数 <i>μ</i><sub>en</sub> / <i>ρ</i> を図に示す。0.5 MeV の光子のフルエンス率が 3×10<sup>15</sup> m<sup>−2</sup> h<sup>−1</sup> である点の空気衝突カーマ率 [Gy h<sup>−1</sup>] に最も近いのはどれか。<br>ただし、1 eV = 1.6×10<sup>−19</sup> J とする。",
      figure: "2021-61",
      choices: { a: "0.72", b: "0.96", c: "1.22", d: "1.44", e: "2.40" }
    },
    {
      year: 2021, number: 62, selectCount: 1,
      text: "ポリマーゲル線量計で正しいのはどれか。",
      choices: {
        a: "酸化反応を利用している。",
        b: "主成分はゲル化剤である。",
        c: "磁場の影響を受けやすい。",
        d: "酸素の含有により感度が低下する。",
        e: "LET 依存性は無視できるほど小さい。"
      }
    },
    // page 82 (Q63-Q66)
    {
      year: 2021, number: 63, selectCount: 1,
      text: "本邦の治療用線量計の校正とトレーサビリティで正しいのはどれか。",
      choices: {
        a: "特定標準器は水カロリーメータである。",
        b: "置換法は標準測定器を保有せずに校正が可能である。",
        c: "校正定数は信頼の水準が約 95%の拡張不確かさで与えられる。",
        d: "特定二次標準器の不確かさより特定標準器の不確かさが大きい。",
        e: "電離箱は 2 年に一度の JCSS 登録事業者による校正が推奨される。"
      }
    },
    {
      year: 2021, number: 64, selectCount: 1,
      text: "シンチレーション検出器で 1.332 MeV の γ 線を測定したとき、全エネルギー吸収ピークの半値全幅は 0.067 MeV であった。検出器の相対エネルギー分解能に最も近いのはどれか。",
      choices: { a: "1.0%", b: "2.5%", c: "5.0%", d: "7.5%", e: "9.0%" }
    },
    {
      year: 2021, number: 65, selectCount: 1,
      text: "GUM における測定の不確かさの統計的手法による評価に必要な因子はどれか。",
      choices: {
        a: "包含係数",
        b: "矩形分布",
        c: "三角分布",
        d: "測定データ",
        e: "校正証明書"
      }
    },
    {
      year: 2021, number: 66, selectCount: 2,
      text: "蛍光ガラス線量計で正しいのはどれか。2つ選べ。",
      choices: {
        a: "銀活性リン酸塩ガラスが用いられる。",
        b: "光刺激ルミネセンスを利用した線量計である。",
        c: "赤外線の励起によって生じた蛍光を利用する。",
        d: "繰り返し読み出すことにより、蛍光中心は消失する。",
        e: "放射線を照射しなくても紫外線励起によって蛍光が生じる。"
      }
    },
    // page 83 (Q67-Q69)
    {
      year: 2021, number: 67, selectCount: 2,
      text: "電離箱の特徴で正しいのはどれか。2つ選べ。",
      choices: {
        a: "絶対線量の測定ができる。",
        b: "電離箱の体積と感度に相関はない。",
        c: "印加電圧が高いほど一般イオン再結合は少ない。",
        d: "印加電圧の変化に対して収集イオン数の変化が大きい。",
        e: "平行平板形電離箱で入射放射線のエネルギーを測定できる。"
      }
    },
    {
      year: 2021, number: 68, selectCount: 1,
      text: "線量計と計測対象となる放射線の種類との組合せで正しいのはどれか。",
      choices: {
        a: P("CR-39", "γ 線"),
        b: P("MOSFET 検出器", "α 線"),
        c: P("<sup>3</sup>He 比例計数管", "低速中性子線"),
        d: P("ロングカウンタ", "重荷電粒子線"),
        e: P("ファラデーカップ", "高速中性子線")
      }
    },
    {
      year: 2021, number: 69, selectCount: 1,
      text: "ある点線源の γ 線スペクトルを NaI (Tl) シンチレーション検出器で測定した。観測された 1 MeV の光電ピークは、計数時間が 60 秒のとき正味の計数値が 30,000 カウントであった。この放射性核種の放射能 [Bq] に一番近いのはどれか。<br>ただし、点線源と検出器間の γ 線の減衰は無視できるものとし、使用した NaI (Tl) シンチレーション検出器の 1 MeV γ 線に対する固有ピーク効率は 80%とする。また、点線源は 1 回の壊変当たり 95%の確率で γ 線を放出し、検出器表面に対する点線源が見る立体角は 0.1<i>π</i> sr とする。",
      choices: {
        a: "9.87×10<sup>2</sup>",
        b: "9.62×10<sup>3</sup>",
        c: "2.63×10<sup>4</sup>",
        d: "5.77×10<sup>5</sup>",
        e: "1.58×10<sup>6</sup>"
      }
    },
    // page 84 (Q70-Q73)
    {
      year: 2021, number: 70, selectCount: 1,
      text: "薄い Cd 板で覆われた蛍光ガラス線量計を中性子線と高エネルギー γ 線が混在する照射場で使用した場合、最も期待できる効果はどれか。",
      choices: {
        a: "γ 線の遮蔽効果",
        b: "γ 線の選択的測定",
        c: "熱中性子線の増感作用",
        d: "高速中性子線の増感作用",
        e: "エネルギー依存性の改善"
      }
    },
    {
      year: 2021, number: 71, selectCount: 1,
      text: "10 進数で 9.3125 を 2 進数で表現したものはどれか。",
      choices: {
        a: "1001.0100",
        b: "1001.1010",
        c: "1010.0110",
        d: "1001.0101",
        e: "1010.1100"
      }
    },
    {
      year: 2021, number: 72, selectCount: 1,
      text: "画像のデジタル化で正しいのはどれか。",
      choices: {
        a: "量子化のあとに標本化を行う。",
        b: "量子化レベル数が小さい画像は濃度分解能が良い。",
        c: "アナログ信号は標本化で量子化されデジタル信号になる。",
        d: "標本化間隔 Δ<i>x</i> で表現可能な最高周波数は 1 / (2Δ<i>x</i>) である。",
        e: "標本化数が 16、量子化レベル数が 16 ビットの画像のデータ量は 64 バイトである。"
      }
    },
    {
      year: 2021, number: 73, selectCount: 1,
      text: "空間フィルタについて<u>誤っている</u>のはどれか。",
      choices: {
        a: "メディアンフィルタは輪郭を保存する。",
        b: "平均値フィルタでは輪郭がぼやけやすい。",
        c: "ソーベルフィルタはエッジ検出に用いられる。",
        d: "ラプラシアンフィルタは画像の鮮鋭化に利用される。",
        e: "ガウシアンフィルタはスパイクノイズの除去に用いられる。"
      }
    },
    // page 85 (Q74-Q76)
    {
      year: 2021, number: 74, selectCount: 1,
      text: "サブネットマスクが 255.255.255.0 の場合、IP アドレスを 172.16.150.5 と設定した端末と同じサブネットに接続できる端末の IP アドレスとして正しいのはどれか。",
      choices: {
        a: "172.16.150.5",
        b: "172.16.151.5",
        c: "172.16.150.6",
        d: "172.16.151.6",
        e: "172.16.152.6"
      }
    },
    {
      year: 2021, number: 75, selectCount: 1,
      text: "DICOM タグに通常<u>含まれない</u>情報はどれか。",
      choices: {
        a: "検査日",
        b: "受付番号",
        c: "患者の名前",
        d: "患者の性別",
        e: "患者の健康保険者番号"
      }
    },
    {
      year: 2021, number: 76, selectCount: 1,
      text: "離散ウェーブレット変換を用いる符号化方式はどれか。",
      choices: { a: "GIF", b: "JPEG", c: "H.265", d: "DICOM", e: "JPEG2000" }
    },
    // page 86 (Q77-Q78)
    {
      year: 2021, number: 77, selectCount: 1,
      text: "2 つの事象で構成される系のそれぞれの正規確率を <i>p</i>、(1 − <i>p</i>) とするとき、情報エントロピーが最も大きくなる確率 <i>p</i> はどれか。",
      choices: { a: "0", b: "0.01", c: "0.1", d: "0.5", e: "1" }
    },
    {
      year: 2021, number: 78, selectCount: 1,
      text: "深層学習における活性化関数として<u>適切でない</u>のはどれか。",
      choices: {
        a: "ReLU",
        b: "sinc 関数",
        c: "tanh 関数",
        d: "sigmoid 関数",
        e: "ステップ関数"
      }
    },
    // page 87 (Q79-Q80)
    {
      year: 2021, number: 79, selectCount: 1,
      text: "画像 <i>I</i><sub>1</sub> と <i>I</i><sub>2</sub> のレジストレーションにおける一致度の指標と<u>関係ない</u>ものはどれか。<br>ただし、評価対象のピクセル総数を <i>N</i>、ピクセル <i>i</i> における画素値を <i>I</i>(<i>i</i>)、画素値の平均を <span class=\"overline\"><i>I</i></span>、画素値 <i>f</i> の周辺確率を <i>p</i>(<i>f</i>)（2 変数の場合は同時確率）とする。",
      choices: {
        a: `${F("1", "<i>N</i>")} ∑<sub><i>i</i></sub> (<i>I</i><sub>1</sub>(<i>i</i>) − <i>I</i><sub>2</sub>(<i>i</i>))<sup>2</sup>`,
        b: F(
          "∑<sub><i>i</i></sub> (<i>I</i><sub>1</sub>(<i>i</i>) − <span class=\"overline\"><i>I</i></span><sub>1</sub>)(<i>I</i><sub>2</sub>(<i>i</i>) − <span class=\"overline\"><i>I</i></span><sub>2</sub>)",
          `${SQ("∑<sub><i>i</i></sub> (<i>I</i><sub>1</sub>(<i>i</i>) − <span class=\"overline\"><i>I</i></span><sub>1</sub>)<sup>2</sup>")} ${SQ("∑<sub><i>i</i></sub> (<i>I</i><sub>2</sub>(<i>i</i>) − <span class=\"overline\"><i>I</i></span><sub>2</sub>)<sup>2</sup>")}`
        ),
        c: `∑<sub><i>f</i>,<i>m</i></sub> <i>p</i><sub>12</sub>(<i>f</i>, <i>m</i>) log<sub>2</sub> ${F("<i>p</i><sub>12</sub>(<i>f</i>, <i>m</i>)", "<i>p</i><sub>1</sub>(<i>f</i>)<i>p</i><sub>2</sub>(<i>m</i>)")}`,
        d: "∑<sub><i>j</i></sub> <i>I</i><sub>1</sub>(<i>i</i> − <i>j</i>)<i>I</i><sub>2</sub>(<i>j</i>)",
        e: `${F("1", "<i>N</i>")} ∑<sub><i>i</i></sub> |<i>I</i><sub>1</sub>(<i>i</i>) − <i>I</i><sub>2</sub>(<i>i</i>)|`
      }
    },
    {
      year: 2021, number: 80, selectCount: 1,
      text: "教師なし学習手法はどれか。",
      choices: {
        a: "k-平均法",
        b: "線形回帰",
        c: "ランダムフォレスト",
        d: "サポートベクトルマシン",
        e: "人工ニューラルネットワーク"
      }
    },
    // page 88 (Q81-Q82)
    {
      year: 2021, number: 81, selectCount: 1,
      text: `放射性同位元素等の規制に関する法律施行令 第一章放射性同位元素等の定義 第一条を示す。<br>「放射性同位元素等の規制に関する法律 第二条第二項の放射性同位元素は、放射線を放出する同位元素及びその${B("A")}並びにこれらの${B("B")}（機器に装備されているこれらのものを含む。）で、放射線を放出する同位元素の${B("C")}がその種類ごとに原子力規制委員会が定める${B("C")}を超えるものとする。」<br>空白 ${B("A")} ${B("B")} ${B("C")} に該当する語句の組合せで正しいのはどれか。
      <div class="choice-header-grid cols-3"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>複合体</span><span>混合物</span><span>数量及び濃度</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>複合体</span><span>含有物</span><span>数量又は濃度</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>化合物</span><span>混合物</span><span>数量及び濃度</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>化合物</span><span>含有物</span><span>数量及び濃度</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>化合物</span><span>混合物</span><span>数量又は濃度</span></div>`
      }
    },
    {
      year: 2021, number: 82, selectCount: 1,
      text: "放射性同位元素又は放射線発生装置について届出でよいのはどれか。",
      choices: {
        a: "放射線発生装置を使用しようとする場合",
        b: "下限数量を超える密封されていない放射性同位元素を使用しようとする場合",
        c: "下限数量の 1000 倍以下の密封された放射性同位元素を個々独立に使用する場合",
        d: "許可使用者が下限数量の 1000 倍以下の密封された放射性同位元素を追加して使用しようとする場合",
        e: "下限数量の 1000 倍以下の密封された放射性同位元素 2 個以上を通常一組又は一式で使用し、その合計数量が下限数量の 1000 倍を超える場合"
      }
    },
    // page 89 (Q83-Q84)
    {
      year: 2021, number: 83, selectCount: 1,
      text: "管理区域からみだりに<u>持ち出してはならない</u>のはどれか。",
      choices: {
        a: "<sup>14</sup>C のみによって汚染されたものであって、その表面の RI 密度が 3 Bq / cm<sup>2</sup> であるもの",
        b: "<sup>55</sup>Fe のみによって汚染されたものであって、その表面の RI 密度が 3 Bq / cm<sup>2</sup> であるもの",
        c: "<sup>90</sup>Sr のみによって汚染されたものであって、その表面の RI 密度が 3 Bq / cm<sup>2</sup> であるもの",
        d: "<sup>137</sup>Cs のみによって汚染されたものであって、その表面の RI 密度が 3 Bq / cm<sup>2</sup> であるもの",
        e: "<sup>241</sup>Am のみによって汚染されたものであって、その表面の RI 密度が 3 Bq / cm<sup>2</sup> であるもの"
      }
    },
    {
      year: 2021, number: 84, selectCount: 1,
      text: `「放射性医薬品を投与された患者の退出に関する指針」で示されている、ヨウ素−131 を投与された患者の測定線量率に基づく退出基準で空白に該当する数値の組合せはどれか。<br>「体表面から${B("A")} m の点における 1 cm 線量当量率が${B("B")} μSv / h を超えない。」
      <div class="choice-header-grid cols-2"><span>${B("A")}</span><span>${B("B")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-2"><span>0.5</span><span>10</span></div>`,
        b: `<div class="choice-row-grid cols-2"><span>1</span><span>10</span></div>`,
        c: `<div class="choice-row-grid cols-2"><span>1.5</span><span>10</span></div>`,
        d: `<div class="choice-row-grid cols-2"><span>0.5</span><span>30</span></div>`,
        e: `<div class="choice-row-grid cols-2"><span>1</span><span>30</span></div>`
      }
    },
    // page 90 (Q85-Q87)
    {
      year: 2021, number: 85, selectCount: 1,
      text: `令和 3 年 4 月 1 日に施行された改正電離放射線障害防止規則で空白 ${B("A")} ${B("B")} ${B("C")} に該当する数値の組合せで正しいのはどれか。<br>「事業者は、放射線業務従事者の眼の水晶体に受ける等価線量が、${B("A")}年間につき${B("B")} mSv および 1 年間につき${B("C")} mSv を超えないようにしなければならない。」
      <div class="choice-header-grid cols-3"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>3</span><span>100</span><span>50</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>3</span><span>150</span><span>100</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>5</span><span>100</span><span>50</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>5</span><span>150</span><span>50</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>5</span><span>150</span><span>100</span></div>`
      }
    },
    {
      year: 2021, number: 86, selectCount: 1,
      text: `電離放射線障害防止規則 第七章 作業環境測定（放射性物質の濃度の測定）で測定期間とその記録の保存期間との組合せで正しいのはどれか。
      <div class="choice-header-grid cols-2"><span>（測定期間）</span><span>（保存期間）</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-2"><span>1 月以内</span><span>5 年間</span></div>`,
        b: `<div class="choice-row-grid cols-2"><span>1 月以内</span><span>30 年間</span></div>`,
        c: `<div class="choice-row-grid cols-2"><span>1 月以内</span><span>永年</span></div>`,
        d: `<div class="choice-row-grid cols-2"><span>6 月以内</span><span>5 年間</span></div>`,
        e: `<div class="choice-row-grid cols-2"><span>6 月以内</span><span>30 年間</span></div>`
      }
    },
    {
      year: 2021, number: 87, selectCount: 1,
      text: "ICRP2007 年勧告の組織加重係数が 0.08 なのはどれか。",
      choices: { a: "肺", b: "肝臓", c: "結腸", d: "乳房", e: "生殖腺" }
    },
    // page 91 (Q88-Q90)
    {
      year: 2021, number: 88, selectCount: 1,
      text: "IAEA が提示している「国際基本安全基準」において、具体的な数値基準を設定する際に定められた通常時の年間実効線量はどれか。",
      choices: {
        a: "10 μSv",
        b: "100 μSv",
        c: "1 mSv",
        d: "10 mSv",
        e: "100 mSv"
      }
    },
    {
      year: 2021, number: 89, selectCount: 1,
      text: "乳房用 X 線装置の JIS で X 線管電流の精度で要求される指示値は ±何%か。",
      choices: { a: "1%", b: "5%", c: "10%", d: "15%", e: "20%" }
    },
    {
      year: 2021, number: 90, selectCount: 1,
      text: "ヘルシンキ宣言の内容で正しいのはどれか。",
      choices: {
        a: "医の倫理",
        b: "患者の権利",
        c: "看護に対する精神",
        d: "被験者の自発的合意",
        e: "ヒトを対象とする医学研究の倫理的原則"
      }
    }
  ];

  window.EXAM_QUESTIONS = (window.EXAM_QUESTIONS || []).concat(questions);
})();
