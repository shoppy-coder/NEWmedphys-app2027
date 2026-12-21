// 医学物理士認定試験 記述式 物理工学系試験問題（2019〜2021年度・30題）
// 分類：medical_physicist_written_exam_blueprint_2019_2023-v2.csv 準拠
window.EXAM_DESCRIPTIVE_QUESTIONS = window.EXAM_DESCRIPTIVE_QUESTIONS || [];
window.EXAM_DESCRIPTIVE_QUESTIONS.push(
  // =========================================================================
  // 2019年度 記述式 物理工学系試験問題（10題）
  // =========================================================================
  {
    id: "desc-2019-diag-A",
    type: "descriptive",
    year: 2019,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2019年度 放射線診断物理学 問題A",
    theme: "フラットパネルディテクタ (FPD)",
    subject: "Ⅳ 放射線診断物理学",
    major: "1. X線撮影、透視装置",
    minor: "C. 画像センサ",
    sub: "d. FPD〈フラットパネルディテクタ、平面検出器〉",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "1. X線撮影、透視装置" },
      { subject: "Ⅷ 医療・画像情報学", major: "3. 画像工学" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 1. X線撮影、透視装置 > F. X線画像の形成と画質 > d. 解像特性〈解像度、鮮鋭度〉; Ⅷ 医療・画像情報学 > 3. 画像工学 > A. 画像の取扱い > f. デジタル画像生成〈標本化、量子化、ナイキスト周波数〉",
    summary: "間接・直接変換方式の構造と蛍光体、内部光電効果と信号変換原理、ナイキスト周波数・アパーチャMTF計算、TFTアレイの信号電荷読み出し手順",
    stem: "フラットパネルディテクタ（FPD）について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e"],
        prompt: `次の説明文の空欄（ a ）〜（ e ）に入る用語を記せ。
          <div class="desc-quote-box">
            「FPD の X 線変換方式には（ a ）方式と（ b ）方式の 2 種類がある。（ a ）方式は、入射 X 線をいったん蛍光に変換し、その後、（ c ）で電荷に変換する方式である。X 線から蛍光への変換には、（ d ）や（ e ）などの蛍光体が用いられる。また、得られた信号電荷は薄膜トランジスタアレイに蓄積され画像化されるが、これは（ a ）方式でも（ b ）方式でも同じである。」
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `（ b ）方式の X 線検出器で生じる内部光電効果について説明せよ。また、X 線情報を電気信号に変換するための原理について説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `（ b ）方式において画素サイズが 100 μm の場合の、ナイキスト周波数、及びアパーチャ MTF が 0 になる空間周波数をそれぞれ求めよ。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `薄膜トランジスタアレイにおける、画像化のための信号電荷読み出しの手続きについて具体的に説明せよ。`
      }
    ]
  },

  {
    id: "desc-2019-diag-B",
    type: "descriptive",
    year: 2019,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2019年度 放射線診断物理学 問題B",
    theme: "X線CTのアーチファクト",
    subject: "Ⅳ 放射線診断物理学",
    major: "2. X線CT装置",
    minor: "G. アーチファクト",
    sub: "a. 種類、発生原因、低減法",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "2. X線CT装置" }
    ],
    relatedDetail: "",
    summary: "メタル・リング・シャワー・ヘリカル各アーチファクトの現れ方、形状の理由、発生原因、低減方法",
    stem: "X 線 CT で発生する次の（1）〜（4）のアーチファクトについて、画像中での現れ方、発生原因、低減方法を説明せよ。特に（1）と（2）については、アーチファクトがなぜその形状を示すのかについても説明すること。",
    subQuestions: [
      { num: 1, label: "（1）", prompt: `メタルアーチファクト（画像中での現れ方、なぜその形状を示すのか、発生原因、低減方法）` },
      { num: 2, label: "（2）", prompt: `リングアーチファクト（画像中での現れ方、なぜその形状を示すのか、発生原因、低減方法）` },
      { num: 3, label: "（3）", prompt: `シャワーアーチファクト（画像中での現れ方、発生原因、低減方法）` },
      { num: 4, label: "（4）", prompt: `ヘリカルアーチファクト（画像中での現れ方、発生原因、低減方法）` }
    ]
  },

  {
    id: "desc-2019-nm-A",
    type: "descriptive",
    year: 2019,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2019年度 核医学物理学 問題A",
    theme: "コンパートメントモデル",
    subject: "Ⅴ 核医学物理学",
    major: "5. トレーサ動態、定量解析",
    minor: "B. コンパートメントモデル",
    sub: "a. 1・2 組織コンパートメント",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "5. トレーサ動態、定量解析" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 5. トレーサ動態、定量解析 > B. コンパートメントモデル > c. 代謝トラッピング; Ⅴ 核医学物理学 > 5. トレーサ動態、定量解析 > C. 定量解析 > b. 入力関数、c. 時間放射能曲線(TAC)",
    summary: "2組織コンパートメントモデルの微分方程式、畳み込み積分解、Logan/Patlakプロット解析と代謝トラッピング型トレーサへの適用",
    stem: `下図のコンパートメントモデルについて設問に答えよ。<br>ただし、<i>C</i><sub>p</sub>(<i>t</i>)、<i>C</i><sub>1</sub>(<i>t</i>)、<i>C</i><sub>2</sub>(<i>t</i>) は時刻 <i>t</i> における各領域の放射能濃度で初期値はゼロ、<i>K</i><sub>1</sub> と <i>k</i><sub>2〜4</sub> は移行速度定数とする。`,
    stemFigure: "desc-2019-nm-A",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `<i>C</i><sub>1</sub>(<i>t</i>) と <i>C</i><sub>2</sub>(<i>t</i>) の時間変化に関わる微分方程式をそれぞれ記せ。`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `<i>C</i><sub>2</sub>(<i>t</i>) = 0 とすると、次式が設問 1 で求めた微分方程式の解であることを確認せよ。ただし、⊗ は畳み込み積分を表す。
          <div class="eq-block"><i>C</i><sub>1</sub>(<i>t</i>) = <i>K</i><sub>1</sub> <i>e</i><sup>−<i>k</i><sub>2</sub><i>t</i></sup> ⊗ <i>C</i><sub>p</sub>(<i>t</i>)</div>`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `<i>k</i><sub>3</sub> と <i>k</i><sub>4</sub> が無視できるとき、<span class="frac"><span class="num">∫<sub>0</sub><sup><i>t</i></sup> <i>C</i><sub>p</sub>(<i>t</i>) <i>dt</i></span><span class="den"><i>C</i><sub>1</sub>(<i>t</i>)</span></span> を横軸、<span class="frac"><span class="num">∫<sub>0</sub><sup><i>t</i></sup> <i>C</i><sub>1</sub>(<i>t</i>) <i>dt</i></span><span class="den"><i>C</i><sub>1</sub>(<i>t</i>)</span></span> を縦軸としたグラフの傾きを求めよ。また、この傾きの名称と意味を記せ。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `<i>k</i><sub>4</sub> が無視できるとき、十分な時間がたち <i>C</i><sub>1</sub>(<i>t</i>) が一定となった後、<span class="frac"><span class="num">∫<sub>0</sub><sup><i>t</i></sup> <i>C</i><sub>p</sub>(<i>t</i>) <i>dt</i></span><span class="den"><i>C</i><sub>p</sub>(<i>t</i>)</span></span> を横軸、<span class="frac"><span class="num"><i>C</i><sub>1</sub>(<i>t</i>) + <i>C</i><sub>2</sub>(<i>t</i>)</span><span class="den"><i>C</i><sub>p</sub>(<i>t</i>)</span></span> を縦軸としたグラフの傾きが <span class="frac"><span class="num"><i>K</i><sub>1</sub> <i>k</i><sub>3</sub></span><span class="den">(<i>k</i><sub>2</sub> + <i>k</i><sub>3</sub>)</span></span> となることを示せ。また、このモデルはどのようなタイプのトレーサに適するか記せ。`
      }
    ]
  },

  {
    id: "desc-2019-nm-B",
    type: "descriptive",
    year: 2019,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2019年度 核医学物理学 問題B",
    theme: "シンチレーションカメラ",
    subject: "Ⅴ 核医学物理学",
    major: "3. 測定装置",
    minor: "A. 検出器",
    sub: "a. シンチレータ、b. 光電子増倍管、d. 半導体検出器、e. エネルギー弁別、f. 位置演算",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "3. 測定装置" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 3. 測定装置 > B. ガンマカメラ/SPECT",
    summary: "半導体カメラとの比較、結晶厚の決定特性、エネルギー弁別の目的と手法、PMT相対出力の加重平均による位置演算",
    stem: "シンチレーションカメラについて、以下の設問に答えよ。<br>ただし、PMT は光電子増倍管の略語である。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `半導体カメラと比較して、シンチレーションカメラの特徴を 4 つ記せ。`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `結晶の最適な厚さを決定するための特性を 2 つ記せ。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `エネルギー弁別の目的とその手法についてキーワードを用いて記せ。<br>（キーワード：光電効果、コンプトン散乱、エネルギースペクトル）`
      },
      {
        num: 4,
        label: "設問4",
        figure: "desc-2019-nm-B-q4",
        prompt: `円形シンチレータに配置された PMT とその相対出力を図に示す。以下の条件のもと、γ 線を検出した位置（座標）を計算せよ。ただし、計算過程も記載すること。
          <div class="q-list-box">
            ・位置演算は PMT の出力・位置に応じた加重平均とする。<br>
            ・PMT 内の数字は相対出力を示す。<br>
            ・シンチレータの中心を XY 座標系の原点（0, 0）とする。<br>
            ・PMT は直径 5 cm の円形で、互いに接しているとする。
          </div>`
      }
    ]
  },

  {
    id: "desc-2019-rt-A",
    type: "descriptive",
    year: 2019,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2019年度 放射線治療物理学 問題A",
    theme: "電子リニアックの加速原理とビーム偏向",
    subject: "Ⅵ 放射線治療物理学",
    major: "1. 放射線治療関連装置、放射線治療関連機器",
    minor: "A. 放射線発生装置と原理",
    sub: "b. 直線加速器〈リニアック〉",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "1. 放射線治療関連装置、放射線治療関連機器" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 1. 放射線治療関連装置、放射線治療関連機器 > B. ビーム搬送システムと調整システム > a. ビームライン",
    summary: "進行波型・定在波型の加速原理、マイクロ波供給装置（マグネトロン・クライストロン）、10MV以上で偏向部が必要な理由と代表的偏向形式",
    stem: "電子リニアックについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `進行波型と定在波型の加速原理を説明せよ。` },
      { num: 2, label: "設問2", prompt: `加速に必要なマイクロ波供給装置を 2 つ挙げ、装置の原理を説明せよ。` },
      { num: 3, label: "設問3", prompt: `10 MV 以上の装置にはビーム偏向部が必要である。その理由を述べよ。` },
      { num: 4, label: "設問4", prompt: `代表的なビーム偏向形式を 2 つ挙げ、それらの構造を説明せよ。` }
    ]
  },

  {
    id: "desc-2019-rt-B",
    type: "descriptive",
    year: 2019,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2019年度 放射線治療物理学 問題B",
    theme: "全散乱係数・コリメータ散乱係数・ファントム散乱係数",
    subject: "Ⅵ 放射線治療物理学",
    major: "2. 線量計測",
    minor: "D. X線、γ線(外部照射)",
    sub: "e. 照射野、等価照射野、出力係数",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "2. 線量計測" },
      { subject: "Ⅵ 放射線治療物理学", major: "1. 放射線治療関連装置、放射線治療関連機器" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 1. 放射線治療関連装置、放射線治療関連機器 > B. ビーム搬送システムと調整システム > b. 電子線およびX線照射の調整〈フラットニングフィルタ〉",
    summary: "Sc,p・Sc・Spの定義と関係、照射野サイズ依存性の理由、フラットニングフィルタ有無（FF/FFF）による違い",
    stem: `リニアック治療装置における X 線の全散乱係数 <i>S</i><sub>c,p</sub>、コリメータ散乱係数 <i>S</i><sub>c</sub> およびファントム散乱係数 <i>S</i><sub>p</sub> について以下の設問に答えよ。`,
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `<i>S</i><sub>c,p</sub>、<i>S</i><sub>c</sub> および <i>S</i><sub>p</sub> の定義とそれぞれの関係を説明せよ。`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2019-rt-B-q2",
        prompt: `6 MV X 線の照射野による <i>S</i><sub>c</sub> および <i>S</i><sub>p</sub> の変化を図に示す。それぞれが照射野によって変化する理由を説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        figure: "desc-2019-rt-B-q3",
        prompt: `フラットニングフィルタの有無による <i>S</i><sub>c</sub>、<i>S</i><sub>p</sub> の変化を図に比較して示す。フラットニングフィルタの有無によって <i>S</i><sub>c</sub>、<i>S</i><sub>p</sub> が異なる理由を説明せよ。`
      }
    ]
  },

  {
    id: "desc-2019-ms-A",
    type: "descriptive",
    year: 2019,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2019年度 放射線計測学 問題A",
    theme: "電離箱線量計とBragg-Grayの空洞理論",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "C. 電離箱",
    sub: "d. 空洞理論",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > C. 電離箱 > b. 空洞電離箱、e. 電離電流および電離電荷計測、f. 阻止能; Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > E. 線量計測 > c. 吸収線量計測、トレーサビリティと校正",
    summary: "Bragg-Gray空洞理論の成立条件、媒質・ガス吸収線量と質量衝突阻止能比、電離電荷とW/eからの線量評価、校正の必要性",
    stem: "電離箱線量計による吸収線量計測について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `Bragg-Gray の空洞理論が成立するための条件を 4 つあげよ。` },
      {
        num: 2,
        label: "設問2",
        prompt: `媒質と空洞電離箱の壁材が同一であるとする。媒質の吸収線量 <i>D</i><sub>med</sub> を示せ。<br>ただし、媒質中の電子フルエンスを <i>Φ</i><sub>med</sub>、媒質の質量衝突阻止能を (<span class="frac"><span class="num"><i>S</i><sub>col</sub></span><span class="den"><i>ρ</i></span></span>)<sub>med</sub> とする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `媒質中に電離箱の空洞部（ガス）を想定する。ガスの吸収線量 <i>D</i><sub>gas</sub> を示せ。<br>ただし、空洞中の電子フルエンスを <i>Φ</i><sub>gas</sub>、質量衝突阻止能を (<span class="frac"><span class="num"><i>S</i><sub>col</sub></span><span class="den"><i>ρ</i></span></span>)<sub>gas</sub> とする。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `媒質とガスの吸収線量比 <span class="frac"><span class="num"><i>D</i><sub>med</sub></span><span class="den"><i>D</i><sub>gas</sub></span></span> を質量衝突阻止能で示せ。`
      },
      {
        num: 5,
        label: "設問5",
        prompt: `光子の照射により空洞内に正か負いずれか一方の電荷 <i>Q</i> を収集した。<i>D</i><sub>gas</sub> を示せ。<br>ただし、空洞中に単位電荷を生成するのに必要な平均エネルギーを (<span class="frac"><span class="num"><i>W</i></span><span class="den"><i>e</i></span></span>)<sub>gas</sub>、空洞内のガスの質量を <i>m</i> とする。`
      },
      {
        num: 6,
        label: "設問6",
        prompt: `媒質中の吸収線量 <i>D</i><sub>med</sub> を空洞内の電荷量 <i>Q</i> から評価する方法を記せ。`
      },
      {
        num: 7,
        label: "設問7",
        prompt: `電離箱線量計の校正が必要な理由を記せ。`
      }
    ]
  },

  {
    id: "desc-2019-ms-B",
    type: "descriptive",
    year: 2019,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2019年度 放射線計測学 問題B",
    theme: "高純度ゲルマニウム (HPGe) 検出器",
    subject: "Ⅶ 放射線計測学",
    major: "3. 放射計測〈ラジオメトリ〉",
    minor: "B. 計測器",
    sub: "e. 半導体検出器",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > B. 計測器 > d. シンチレーション検出器; Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > C. 放射計測 > c. γ線〈光子線〉、g. エネルギー計測",
    summary: "HPGe検出器のγ線スペクトル測定原理、γ線検出に適する理由、無機シンチレーション検出器との比較、冷却が必要な理由",
    stem: "高純度ゲルマニウム（HPGe）検出器を用いた γ 線源のエネルギー計測について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `HPGe 検出器による γ 線エネルギースペクトルの測定原理についてキーワードを用いて述べよ。<br>（キーワード：バイアス、電子 - 正孔対）`
      },
      { num: 2, label: "設問2", prompt: `半導体の中で HPGe が γ 線検出に適する理由を 2 つ以上述べよ。` },
      { num: 3, label: "設問3", prompt: `エネルギー計測において無機シンチレーション検出器と比較した場合の特徴を述べよ。` },
      { num: 4, label: "設問4", prompt: `HPGe 検出器では冷却した方が良い理由を述べよ。` }
    ]
  },

  {
    id: "desc-2019-hp-A",
    type: "descriptive",
    year: 2019,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2019年度 保健物理学/放射線防護学 問題A",
    theme: "線量評価用ファントム",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "4. 線量の分類",
    minor: "D. ファントム",
    sub: "c. MIRD ファントム、d. ボクセルファントム",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "4. 線量の分類" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "6. 放射線防護、管理実務" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 4. 線量の分類 > B. 防護量 > a. 臓器平均吸収線量; Ⅲ 保健物理学/放射線防護学 > 6. 放射線防護、管理実務 > C. 内部被ばく評価 > b. 体外計測",
    summary: "MIRD・ボクセル・BOMAB各ファントムの概要と用途、物理ファントムとボクセルファントムによる臓器線量測定の比較",
    stem: "ファントムについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `MIRD ファントムとはどのようなものか説明せよ。また、その具体的用途を述べよ。` },
      { num: 2, label: "設問2", prompt: `ボクセルファントムとはどのようなものか説明せよ。また、その具体的用途を述べよ。` },
      { num: 3, label: "設問3", prompt: `BOMAB ファントムとはどのようなものか説明せよ。また、その具体的用途を述べよ。` },
      { num: 4, label: "設問4", prompt: `人体形状を模擬した物理ファントムで臓器線量を測定することの利点と問題点をボクセルファントムと比較して述べよ。` }
    ]
  },

  {
    id: "desc-2019-hp-B",
    type: "descriptive",
    year: 2019,
    orderInYear: 10,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題B",
    title: "2019年度 保健物理学/放射線防護学 問題B",
    theme: "IVRにおける従事者被ばく",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "8. 医療放射線防護、医療放射線管理",
    minor: "H. 最近の診療",
    sub: "b. IVR",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "4. 線量の分類" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "3. 放射線の生物影響" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > B. 放射線診断 > b. 線量評価、d. 職業被ばく防護; Ⅲ 保健物理学/放射線防護学 > 4. 線量の分類 > C. 実用量 > c. 個人線量当量; Ⅲ 保健物理学/放射線防護学 > 3. 放射線の生物影響 > B. リスク評価(発がん) > a. 確率的影響、確定的影響",
    summary: "IVR従事者被ばくが高くなる理由、組織反応の障害例、実用量を用いた線量評価法、被ばく低減法",
    stem: "IVR の従事者被ばくについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `被ばく線量が高くなる理由を説明せよ。` },
      { num: 2, label: "設問2", prompt: `放射線障害例（組織反応）を 2 つ述べよ。` },
      { num: 3, label: "設問3", prompt: `線量評価法について述べ実用量も含めて説明せよ。` },
      { num: 4, label: "設問4", prompt: `低減法について述べよ。` }
    ]
  },

  // =========================================================================
  // 2020年度 記述式 物理工学系試験問題（10題）
  // =========================================================================
  {
    id: "desc-2020-diag-A",
    type: "descriptive",
    year: 2020,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2020年度 放射線診断物理学 問題A",
    theme: "乳房用X線撮影装置（マンモグラフィ）",
    subject: "Ⅳ 放射線診断物理学",
    major: "1. X線撮影、透視装置",
    minor: "B. X線装置と付属機器",
    sub: "a. X線管の構造と特性、b. 固有ろ過、付加フィルタ",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "1. X線撮影、透視装置" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 1. X線撮影、透視装置 > B. X線装置と付属機器 > f. 診断用X線装置システム; Ⅳ 放射線診断物理学 > 1. X線撮影、透視装置 > F. X線画像の形成と画質 > c. コントラスト特性",
    summary: "陽極材質・付加フィルタ(Mo/Rh)・放射口窓(Be)・焦点サイズ、Mo/Rhフィルタの比較、位相コントラストマンモグラフィの画像形成原理",
    stem: "乳房用 X 線撮影装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f"],
        prompt: `次の説明文の空欄（ a ）〜（ f ）に入る語句または数値を記せ。
          <div class="desc-quote-box">
            乳房用 X 線撮影装置の X 線管の陽極の材質は一般に（ a ）で、厚さが 0.03 mm で K 殻吸収端が 20.0 keV の（ b ）フィルタと組み合わせて使用される。あるいは、厚さが 0.025 mm で K 殻吸収端が 23.2 keV の（ c ）フィルタを組み合わせる場合もある。また X 線管の放射口の窓には厚さ 0.03 mm の（ d ）が使用されている。<br>
            焦点サイズは、一般に大焦点（（ e ）mm）、小焦点（（ f ）mm）があり、大焦点は通常撮影に、小焦点は拡大撮影に使用される。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `（ b ）フィルタに対する（ c ）フィルタの利点と欠点について説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `現在臨床で使用されている位相コントラストマンモグラフィの画像形成原理について説明せよ。`
      }
    ]
  },

  {
    id: "desc-2020-diag-B",
    type: "descriptive",
    year: 2020,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2020年度 放射線診断物理学 問題B",
    theme: "超音波画像診断装置の空間分解能とプローブ構造",
    subject: "Ⅳ 放射線診断物理学",
    major: "4. 超音波診断装置",
    minor: "C. 超音波診断装置",
    sub: "a. プローブ〈探触子〉、b. 圧電素子、圧電定数、圧電基本式、c. ビームフォーミング、d. 音響レンズ",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "4. 超音波診断装置" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 4. 超音波診断装置 > B. 超音波の画像形成",
    summary: "距離・方位・スライス各空間分解能とパルス幅・ビーム幅の関係、プローブの広帯域化・集束に関する構造物",
    stem: "超音波画像診断装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c"],
        figure: "desc-2020-diag-B-q1",
        prompt: `超音波画像の画質の指標の 1 つである空間分解能と超音波ビームの関係を下図に示す。図中の空欄（ a ）〜（ c ）に入る用語を記せ。`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `（ a ）〜（ c ）の空間分解能はそれぞれどのように決定されるかを説明せよ。ただし、超音波のパルス幅やビーム幅との関係を明記すること。`
      },
      {
        num: 3,
        label: "設問3",
        blanks: ["d", "e", "f", "g"],
        prompt: `次の説明文の空欄（ d ）〜（ g ）に入る装置の構造物の名称を記せ。
          <div class="desc-quote-box">
            超音波パルスのパルス幅を狭くするためには、プローブが広帯域である必要があり、（ d ）や（ e ）が重要である。また、スライス方向のビーム幅を狭くするために（ f ）が用いられている。方位方向の超音波ビームは、リニアアレイプローブを構成する（ g ）に印加する駆動電圧の遅延時間を調整することで、集束させることができる。
          </div>`
      }
    ]
  },

  {
    id: "desc-2020-nm-A",
    type: "descriptive",
    year: 2020,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2020年度 核医学物理学 問題A",
    theme: "NEMAによる全身用PET装置の性能評価法",
    subject: "Ⅴ 核医学物理学",
    major: "6. 性能評価",
    minor: "C. PET(PET/CT)装置",
    sub: "a. 空間分解能、b. 感度、c. 計数率特性、d. 計数損失および偶発同時計数補正の精度、e. 減弱補正および散乱同時計数補正の精度",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "6. 性能評価" }
    ],
    relatedDetail: "",
    summary: "NEMA規格におけるPET装置の空間分解能、計数損失(計数率特性)、感度、減弱・散乱補正精度の評価方法",
    stem: "NEMA による全身用 PET 装置の性能評価法（2012 年版あるいは 2018 年版）で、次の項目（1）〜（4）の評価方法をそれぞれ説明せよ。",
    subQuestions: [
      { num: 1, label: "（1）", prompt: `空間分解能の評価方法` },
      { num: 2, label: "（2）", prompt: `計数損失（計数率特性）の評価方法` },
      { num: 3, label: "（3）", prompt: `感度の評価方法` },
      { num: 4, label: "（4）", prompt: `減弱・散乱補正精度の評価方法` }
    ]
  },

  {
    id: "desc-2020-nm-B",
    type: "descriptive",
    year: 2020,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2020年度 核医学物理学 問題B",
    theme: "SPECTの解析的画像再構成法",
    subject: "Ⅴ 核医学物理学",
    major: "4. 画像処理、画像再構成",
    minor: "C. 画像再構成法",
    sub: "a. 解析的手法",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "4. 画像処理、画像再構成" },
      { subject: "Ⅷ 医療・画像情報学", major: "3. 画像工学" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 4. 画像処理、画像再構成 > A. フィルタ処理; Ⅷ 医療・画像情報学 > 3. 画像工学 > D. 画像再構成 > b. 投影切断面定理",
    summary: "エリアシング、中央断面定理、単純逆投影法の1/rボケ、FBP法における再構成フィルタの種類・特徴と手順",
    stem: "SPECT の解析的画像再構成法について、以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `エリアシングについて説明せよ。` },
      { num: 2, label: "設問2", prompt: `中央断面定理について説明せよ。` },
      {
        num: 3,
        label: "設問3",
        prompt: `位置 (<i>x</i>, <i>y</i>) における放射能濃度を <i>f</i>(<i>x</i>, <i>y</i>) とする。単純逆投影法において、<i>f</i>(<i>x</i>, <i>y</i>) と再構成画像 <i>f̂</i>(<i>x</i>, <i>y</i>) には以下の関係式が成り立つ。単純逆投影法の問題点を、式中の 1/<i>r</i> の意味もあわせて記せ。ただし、<i>r</i> は線源からの距離、⊗ は重畳積分とする。
          <div class="eq-block"><i>f̂</i>(<i>x</i>, <i>y</i>) = <i>f</i>(<i>x</i>, <i>y</i>) ⊗ <span class="frac"><span class="num">1</span><span class="den"><i>r</i></span></span></div>`
      },
      {
        num: 4,
        label: "設問4",
        figure: "desc-2020-nm-B-q4",
        prompt: `FBP 法で用いるフィルタ <i>H</i>(<i>k</i>) の周波数特性を図に示す。次の（1）〜（2）の問いに答えよ。<br>
          ただし、周波数 <i>k</i> はナイキスト周波数で規格化しており、<i>k</i><sub>cut</sub> はカットオフ周波数とする。<br>
          （1）フィルタ (A)、(B)、(C) の名称と特徴をそれぞれ記せ。<br>
          （2）画像再構成の手順を以下の用語を使用して記せ。<br>
          　（用語：実空間、投影データ、フーリエ逆変換、重畳積分、<i>H</i>(<i>k</i>)）`
      }
    ]
  },

  {
    id: "desc-2020-rt-A",
    type: "descriptive",
    year: 2020,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2020年度 放射線治療物理学 問題A",
    theme: "光子線・電子線・陽子線の水中線量分布と阻止能",
    subject: "Ⅵ 放射線治療物理学",
    major: "2. 線量計測",
    minor: "D. X線、γ線(外部照射)",
    sub: "a. 深部量百分率〈PDD〉",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "2. 線量計測" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 2. 線量計測 > E. 電子線 > a. 深部量百分率〈PDD〉; Ⅵ 放射線治療物理学 > 2. 線量計測 > F. 重荷電粒子線 > a. ブラッグピーク、SOBP; Ⅰ 放射線物理学 > 3. 電離放射線 > C. 電子線と物質との相互作用 > f. 飛程、g. 阻止能; Ⅰ 放射線物理学 > 3. 電離放射線 > D. 重荷電粒子線と物質との相互作用 > b. 大角クーロン散乱、多重クーロン散乱、d. 飛程、e. 阻止能",
    summary: "MV X線のPDD変化、質量衝突阻止能を用いた電子・陽子の吸収線量および深部エネルギー計算、電子線・陽子線の水中線量分布",
    stem: "以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `MV X 線の水中での深さによる深部量百分率の変化を、以下の用語を使用して説明せよ。<br>（用語：荷電粒子平衡、質量減弱係数、フルエンス）`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2020-rt-A-q2",
        prompt: `水に対する電子および陽子のエネルギーによる質量衝突阻止能および質量阻止能の変化を図に示す。10 MeV の電子、100 MeV の陽子がフルエンス 10<sup>10</sup> cm<sup>−2</sup> で水に入射した場合、表面近傍でのそれぞれの吸収線量 [Gy] を答えよ。<br>ただし、電気素量を 1.6×10<sup>−19</sup> C とする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `10 MeV の電子、100 MeV の陽子が水に入射した場合、深さ 2 cm でのそれぞれのエネルギー [MeV] を答えよ。ただし、粒子は直進するものとする。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `電子線および陽子線の水中での線量分布を、以下の用語を使用して説明せよ。<br>（用語：エネルギー、質量阻止能、多重散乱、飛程）`
      }
    ]
  },

  {
    id: "desc-2020-rt-B",
    type: "descriptive",
    year: 2020,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2020年度 放射線治療物理学 問題B",
    theme: "電離箱線量計による高エネルギー電子線の吸収線量計測",
    subject: "Ⅵ 放射線治療物理学",
    major: "2. 線量計測",
    minor: "E. 電子線",
    sub: "a. 深部量百分率〈PDD〉、b. 電離量百分率曲線〈PDI〉、c. 照射野、等価照射野、出力係数",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "2. 線量計測" },
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 2. 線量計測 > C. 線量校正 > b. 標準測定法; Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > C. 電離箱 > f. 阻止能、g. 再結合",
    summary: "平行平板形電離箱でのイオン再結合補正係数ksの深さ依存性、PDIとPDDの差異の理由、小照射野におけるPDD変化",
    stem: "電離箱線量計による高エネルギー電子線の吸収線量計測について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        figure: "desc-2020-rt-B-q1",
        prompt: `18 MeV、照射野 10 cm × 10 cm の電子線を平行平板形電離箱で負の電荷を測定した場合のイオン再結合補正係数 <i>k</i><sub>s</sub> および深部電離量百分率（percentage depth ionization; PDI）を図に示す。<i>k</i><sub>s</sub> が深さによって変化する理由を説明せよ。`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2020-rt-B-q2",
        prompt: `18 MeV、照射野 10 cm × 10 cm の電子線の PDI および深部線量百分率（percentage depth dose; PDD）を図に示す。PDI と PDD が異なる理由を説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        figure: "desc-2020-rt-B-q3",
        prompt: `照射野 6 cm × 6 cm、10 cm × 10 cm および 15 cm × 15 cm の PDD を図に示す。照射野 6 cm × 6 cm の PDD がそれ以外と異なる理由を説明せよ。`
      }
    ]
  },

  {
    id: "desc-2020-ms-A",
    type: "descriptive",
    year: 2020,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2020年度 放射線計測学 問題A",
    theme: "ブラッグ・グレイの空洞原理",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "C. 電離箱",
    sub: "d. 空洞理論",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > C. 電離箱 > b. 空洞電離箱、f. 阻止能",
    summary: "ブラッグ・グレイの空洞原理の要点、電離箱の壁厚および空洞サイズの条件と理由、周辺物質と壁物質の吸収線量関係式",
    stem: "ブラッグ・グレイの空洞原理について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `原理の要点を説明せよ。` },
      { num: 2, label: "設問2", prompt: `電離箱の壁の厚さで必要な条件とその理由を記せ。` },
      { num: 3, label: "設問3", prompt: `電離箱の空洞の大きさで必要な条件とその理由を記せ。` },
      { num: 4, label: "設問4", prompt: `原理が成立するとき、空洞電離箱の周辺の物質の吸収線量 <i>D</i><sub>m</sub> を壁物質の吸収線量 <i>D</i><sub>w</sub> を用いた式で示せ。` }
    ]
  },

  {
    id: "desc-2020-ms-B",
    type: "descriptive",
    year: 2020,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2020年度 放射線計測学 問題B",
    theme: "シンチレータの種類と特性",
    subject: "Ⅶ 放射線計測学",
    major: "3. 放射計測〈ラジオメトリ〉",
    minor: "B. 計測器",
    sub: "d. シンチレーション検出器",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > C. 放射計測 > b. β線〈電子線〉、c. γ線〈光子線〉、d. 中性子線",
    summary: "無機・有機シンチレータの蛍光過程と減衰時間、タリウムの役割、NaI(Tl)およびプラスチックの適用放射線、有機液体シンチレータの利点",
    stem: `シンチレータの種類や特性を表に示す。以下の設問に答えよ。
      <table class="q-table">
        <caption>表　シンチレータの種類と特性</caption>
        <thead>
          <tr><th></th><th>シンチレータ</th><th>減衰時間 [μs]</th><th>実効原子番号</th></tr>
        </thead>
        <tbody>
          <tr><td rowspan="2"><strong>A 群</strong></td><td>NaI(Tl)</td><td>0.2 〜 0.25</td><td>51</td></tr>
          <tr><td>CsI(Tl)</td><td>1.3</td><td>54</td></tr>
          <tr><td rowspan="2"><strong>B 群</strong></td><td>プラスチック</td><td>0.002</td><td>5〜6</td></tr>
          <tr><td>有機液体</td><td>0.002 〜 0.008</td><td>5.6</td></tr>
        </tbody>
      </table>`,
    subQuestions: [
      { num: 1, label: "設問1", prompt: `A 群と B 群の減衰時間の違いをそれらの蛍光過程により説明せよ。` },
      { num: 2, label: "設問2", prompt: `A 群ではタリウムを混ぜてシンチレータを作製する。タリウムの役割を説明せよ。` },
      { num: 3, label: "設問3", prompt: `NaI(Tl) 検出器が使われる放射線の種類とその理由を表のデータ等より説明せよ。` },
      { num: 4, label: "設問4", prompt: `プラスチックシンチレータが使われる放射線の種類とその理由を表のデータ等より説明せよ。` },
      { num: 5, label: "設問5", prompt: `有機液体シンチレータがプラスチックシンチレータより優れている点を 3 つ挙げて説明せよ。` }
    ]
  },

  {
    id: "desc-2020-hp-A",
    type: "descriptive",
    year: 2020,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2020年度 保健物理学/放射線防護学 問題A",
    theme: "ICRP Publication 84（妊娠と医療放射線）",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "8. 医療放射線防護、医療放射線管理",
    minor: "G. 妊娠中または妊娠可能性のある患者",
    sub: "a. ICRP Publ. 84、b. 線量評価",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "3. 放射線の生物影響" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "5. 放射線防護体系" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 3. 放射線の生物影響 > B. リスク評価(発がん) > d. 胎児期の被ばく; Ⅲ 保健物理学/放射線防護学 > 5. 放射線防護体系 > F. 防護の流れ > c. 線量限度",
    summary: "妊娠中絶と胎児線量、中枢神経系の高感受性時期、胎児線量低減法、腹部単純X線の胎児線量、受胎前被ばく、妊娠女性の職業被ばく限度",
    stem: "ICRP Publication 84（妊娠と医療放射線）に記載されている内容について、以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `放射線被ばく後の妊娠中絶の考慮に関して、妊娠中絶の理由と考えるべきでない胎児線量を記せ。` },
      { num: 2, label: "設問2", prompt: `放射線被ばく後の胎児の中枢神経系への影響に関して、感受性が最も高いのは受胎後、何週から何週の期間か記せ。` },
      { num: 3, label: "設問3", prompt: `妊婦の X 線検査時の胎児線量低減法について記せ。` },
      { num: 4, label: "設問4", prompt: `妊婦の腹部単純 X 線撮影検査時のおおよその胎児線量を記せ。` },
      { num: 5, label: "設問5", prompt: `受胎前の被ばくの影響について記せ。` },
      { num: 6, label: "設問6", prompt: `妊娠女性の職業被ばくの管理において勧告されている胎児の線量限度について記せ。` }
    ]
  },

  {
    id: "desc-2020-hp-B",
    type: "descriptive",
    year: 2020,
    orderInYear: 10,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題B",
    title: "2020年度 保健物理学/放射線防護学 問題B",
    theme: "核医学における被ばく管理と退出基準",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "8. 医療放射線防護、医療放射線管理",
    minor: "C. 核医学",
    sub: "b. 線量評価、c. 医療被ばく防護、g. 排尿、h. 患者の退出基準",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "4. 線量の分類" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > F. 被ばく線量評価 > b. 内部被ばく; Ⅲ 保健物理学/放射線防護学 > 4. 線量の分類 > D. ファントム > c. MIRD ファントム",
    summary: "核医学検査における患者被ばく線量評価方法、被ばく低減方法、RI内用療法患者の我が国の退出基準",
    stem: "核医学における被ばくについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `患者の被ばく線量評価方法について述べよ。` },
      { num: 2, label: "設問2", prompt: `患者の被ばく線量の低減方法について述べよ。` },
      { num: 3, label: "設問3", prompt: `内用療法を受けた患者の我が国の退出（退院）基準について述べよ。` }
    ]
  },

  // =========================================================================
  // 2021年度 記述式 物理工学系試験問題（10題）
  // =========================================================================
  {
    id: "desc-2021-diag-A",
    type: "descriptive",
    year: 2021,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2021年度 放射線診断物理学 問題A",
    theme: "X線高電圧装置",
    subject: "Ⅳ 放射線診断物理学",
    major: "1. X線撮影、透視装置",
    minor: "B. X線装置と付属機器",
    sub: "d. X線高電圧装置",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "1. X線撮影、透視装置" }
    ],
    relatedDetail: "",
    summary: "X線高電圧装置の構成と方式の変遷、インバータ式の動作原理および他方式に対する利点",
    stem: "X 線高電圧装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g"],
        prompt: `次の説明文の空欄（ a ）〜（ g ）に入る用語を記せ。
          <div class="desc-quote-box">
            一般に、X 線高電圧装置は、（ a ）と（ b ）で構成される。<br>
            X 線高電圧装置は X 線管に加える（ c ）を発生し、（ b ）は（ a ）に供給する電力と X 線発生を制御するのに必要なすべての機能を統合している装置である。<br>
            X 線高電圧装置は（ d ）式から発展し、1960 年以降、（ e ）式、（ f ）式等が開発され、現在は（ g ）式が主流となっている。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `（ g ）式の X 線高電圧装置について、その動作原理を説明せよ。` },
      { num: 3, label: "設問3", prompt: `（ g ）式の X 線高電圧装置について、（ d ）式、（ e ）式、（ f ）式に対する利点について説明せよ。` }
    ]
  },

  {
    id: "desc-2021-diag-B",
    type: "descriptive",
    year: 2021,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2021年度 放射線診断物理学 問題B",
    theme: "MRIの画像形成（傾斜磁場とスライス選択）",
    subject: "Ⅳ 放射線診断物理学",
    major: "3. MRI装置〈磁気共鳴画像診断装置〉",
    minor: "C. MRIの画像形成",
    sub: "a. スライス選択",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "3. MRI装置〈磁気共鳴画像診断装置〉" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 3. MRI装置〈磁気共鳴画像診断装置〉 > D. MRI装置 > b. 傾斜磁場コイル; Ⅳ 放射線診断物理学 > 3. MRI装置〈磁気共鳴画像診断装置〉 > B. 磁気共鳴信号 > a. RFパルス",
    summary: "MR信号と傾斜磁場・磁化ベクトル、スライス選択の原理と断層面の関係、スライス厚を決定する要素と関連",
    stem: "磁気共鳴画像法〈MRI〉の画像形成について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d"],
        figure: "desc-2021-diag-B-q1",
        prompt: `次の説明文の空欄（ a ）〜（ d ）に入る用語を記せ。ただし、下図に示すような原点中心の位置座標とする。
          <div class="desc-quote-box">
            MRI は人体からの（ a ）信号に傾斜磁場を用いて空間情報を付与し画像化する。傾斜磁場には x，y，z 方向傾斜磁場があり、磁場方向は常に（ b ）の方向で、位置座標に比例し磁場強度が傾斜的に変化する。得られる画像の各ピクセルの信号源は、それぞれに対応する立体的なボクセル内の（ c ）であり、それらのベクトル和を（ d ）と定義し、その挙動が画像信号を決める。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        blanks: ["e", "f", "g"],
        prompt: `スライス選択の原理を説明せよ。また、空欄（ e ）〜（ g ）に用語を記入し、スライス選択における傾斜磁場と断層面の関係を完成させよ。
          <table class="q-table">
            <thead><tr><th>スライス選択傾斜磁場</th><th>断層面</th></tr></thead>
            <tbody>
              <tr><td>x 方向傾斜磁場</td><td>（ e ）</td></tr>
              <tr><td>y 方向傾斜磁場</td><td>（ f ）</td></tr>
              <tr><td>z 方向傾斜磁場</td><td>軸位断</td></tr>
              <tr><td>（ g ）</td><td>斜断面</td></tr>
            </tbody>
          </table>`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `スライス厚を決定する要素を列記しなさい。また、それらの要素とスライス厚との関連を述べよ。`
      }
    ]
  },

  {
    id: "desc-2021-nm-A",
    type: "descriptive",
    year: 2021,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2021年度 核医学物理学 問題A",
    theme: "パラレルホールコリメータの壁厚設計",
    subject: "Ⅴ 核医学物理学",
    major: "3. 測定装置",
    minor: "B. ガンマカメラ/SPECT",
    sub: "a. コリメータ",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "3. 測定装置" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅰ 放射線物理学 > 3. 電離放射線 > H. 光子線束の減弱 > a. 指数関数的減弱、e. 減弱係数",
    summary: "パラレルホールコリメータの透過経路長・壁厚の導出、141keVγ線に対する鉛壁厚計算、線減弱係数・エネルギー・ペネトレーションに応じた使い分け",
    stem: "パラレルホールコリメータについて以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `コリメータの高さ <i>a</i>、孔径 <i>d</i>、壁厚 <i>t</i>、通過する孔壁の枚数 <i>n</i> における、孔壁を横切る入射 γ 線の総経路長 <i>w</i>(<i>n</i>) を示す。孔壁を 1 枚しか通過しない時の壁厚 <i>t</i> を求めよ。ただし、<i>a</i> ≫ <i>d</i>、<i>a</i> ≫ <i>t</i> とする。
          <div class="eq-block">
            <i>w</i>(<i>n</i>) = <i>nt</i> <span class="sqrt">√<span class="rad">1 + { <span class="frac"><span class="num"><i>a</i></span><span class="den">(<i>n</i> + 1)<i>d</i> + <i>nt</i></span></span> }<sup>2</sup></span></span>
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `設問 1 の時、γ 線の透過率が 3% 以下となる <i>w</i>(1) を求めよ。<br>ただし、log<sub><i>e</i></sub> 0.03 ≒ −3.5 とする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `<i>a</i> = 45 mm、<i>d</i> = 2 mm、透過率 3% とした時、141 keV γ 線に対する鉛の壁厚 <i>t</i> [mm] を求めよ。<br>ただし、141 keV γ 線に対する鉛の線減弱係数は 20 cm<sup>−1</sup> とする。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `装置におけるコリメータ壁厚の使い分けについてキーワードを使用して記せ。<br>〈線減弱係数、エネルギー、ペネトレーション〉`
      }
    ]
  },

  {
    id: "desc-2021-nm-B",
    type: "descriptive",
    year: 2021,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2021年度 核医学物理学 問題B",
    theme: "逐次近似画像再構成法（ML-EM / OS-EM）",
    subject: "Ⅴ 核医学物理学",
    major: "4. 画像処理、画像再構成",
    minor: "C. 画像再構成法",
    sub: "b. 逐次近似型手法",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "4. 画像処理、画像再構成" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 4. 画像処理、画像再構成 > C. 画像再構成法 > a. 解析的手法; Ⅴ 核医学物理学 > 4. 画像処理、画像再構成 > D. 補正法 > b. 減弱補正、c. 散乱線補正(SPECT)",
    summary: "ML-EM法の名称とFBP法に対する優位点、OS-EM法（サブセット高速化）の概要、反復計算による画素値推定",
    stem: `ある画像再構成法に用いられる式を以下に示す。
      <div class="eq-block">
        <i>λ</i><sub><i>j</i></sub><sup>(<i>k</i>)</sup> = <span class="frac"><span class="num"><i>λ</i><sub><i>j</i></sub><sup>(<i>k</i>−1)</sup></span><span class="den"><span class="sum">∑</span><sub><i>i</i>=1</sub><sup><i>N</i></sup> <i>C</i><sub><i>ij</i></sub></span></span> · <span class="sum">∑</span><sub><i>i</i>=1</sub><sup><i>N</i></sup> <span class="frac"><span class="num"><i>y</i><sub><i>i</i></sub> <i>C</i><sub><i>ij</i></sub></span><span class="den"><span class="sum">∑</span><sub><i>j</i>'=1</sub><sup><i>M</i></sup> <i>C</i><sub><i>ij</i>'</sub> <i>λ</i><sub><i>j</i>'</sub><sup>(<i>k</i>−1)</sup></span></span>
      </div>
      ここで、<i>k</i>（≧1）は計算の繰り返し回数、<i>λ</i><sub><i>j</i></sub><sup>(<i>k</i>)</sup> は繰り返し計算 <i>k</i> 回後における <i>j</i> 番目の画素の推定画素値、<i>λ</i><sub><i>j</i></sub><sup>(0)</sup> は初期画素値、<i>M</i> は画素数、<i>y</i><sub><i>i</i></sub> は <i>i</i> 番目の投影データ、<i>N</i> は投影データ数、<i>C</i><sub><i>ij</i></sub> は <i>i</i> 番目の投影データが <i>j</i> 番目の画素値に寄与する確率を表す量とする。この画像再構成法について以下の設問に答えよ。`,
    subQuestions: [
      { num: 1, label: "設問1", prompt: `名称を日本語で記せ。また、アルファベット 4 文字を含む略称も記せ。` },
      {
        num: 2,
        label: "設問2",
        charLimit: { target: 120, label: "3点×各25〜50字" },
        prompt: `FBP 法に比べて優れている点を 3 つ、それぞれ 25〜50 字で説明せよ。ただし、下記のキーワードを用いること。<br>〈非負、統計雑音、カウント数、初期画素値、散乱減弱補正〉`
      },
      {
        num: 3,
        label: "設問3",
        charLimit: { max: 100, label: "50〜100字" },
        prompt: `サブセットを用いる高速計算法について、その名称と概要を 50〜100 字で説明せよ。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `仮に <i>M</i> = 3、<i>N</i> = 3、<i>C</i><sub><i>ij</i></sub> が以下の行列で表され、<i>y</i><sub>1</sub> = <i>y</i><sub>3</sub> = 1/2、<i>y</i><sub>2</sub> = 0、画素値の初期値を全て 1/3 とする。このとき、繰り返し回数 2 回で推定される 2 番目の画素値を計算せよ。
          <div class="eq-block">
            <i>C</i><sub><i>ij</i></sub> = <span class="mat paren" style="grid-template-columns:repeat(3,auto);"><span>0</span><span>1/2</span><span>1/2</span><span>1/2</span><span>0</span><span>1/2</span><span>1/2</span><span>1/2</span><span>0</span></span>
          </div>`
      }
    ]
  },

  {
    id: "desc-2021-rt-A",
    type: "descriptive",
    year: 2021,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2021年度 放射線治療物理学 問題A",
    theme: "電子リニアックのヘッド構造とフラットニングフィルタ",
    subject: "Ⅵ 放射線治療物理学",
    major: "1. 放射線治療関連装置、放射線治療関連機器",
    minor: "B. ビーム搬送システムと調整システム",
    sub: "b. 電子線およびX線照射の調整〈ターゲット、フラットニングフィルタ、スキャッタリングホイル、マルチリーフコリメータ、(ダイナミック)ウェッジ、アプリケータ〉",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "1. 放射線治療関連装置、放射線治療関連機器" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 1. 放射線治療関連装置、放射線治療関連機器 > A. 放射線発生装置と原理 > b. 直線加速器〈リニアック〉",
    summary: "リニアックヘッド構成要素の図示と役割、W/Cu二層ターゲットの役割、FFありとFFF光子線の線質・線量分布の違い",
    stem: "電子リニアックについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `ターゲット、セカンダリコリメータ、プライマリコリメータ、フラットニングフィルタ、モニタ電離箱を持つリニアックのヘッド構造を図示して説明せよ。` },
      { num: 2, label: "設問2", prompt: `設問 1 のそれぞれの構成要素の主な役割を説明せよ。` },
      { num: 3, label: "設問3", prompt: `W と Cu の二層ターゲットのそれぞれの主な役割を説明せよ。` },
      { num: 4, label: "設問4", prompt: `フラットニングフィルタを有する光子線に対するフラットニングフィルタが無い場合の光子線の線質、線量分布の違いを説明せよ。` }
    ]
  },

  {
    id: "desc-2021-rt-B",
    type: "descriptive",
    year: 2021,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2021年度 放射線治療物理学 問題B",
    theme: "治療計画評価（DVH・体内マーカ・不均質媒質）",
    subject: "Ⅵ 放射線治療物理学",
    major: "3. 治療計画手法、線量分布",
    minor: "F. 線量と線量分布評価",
    sub: "a. 微分型DVH、積分型DVH、b. 線量指標、体積指標",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > C. ICRU体積の定義 > a. GTV、CTV、ITV、PTV、OAR、PRV、b. インターナルマージン〈IM〉、セットアップマージン〈SM〉; Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > H. 位置照合・画像レジストレーション > e. 画像誘導放射線治療; Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > B. 線量計算アルゴリズムと最適化 > d. 不均質補正",
    summary: "D95%・V70Gyからの体積算出、位置ずれ時のDVH作図、体内マーカの照射前確認事項、肺等価物質でのペナンブラ変化",
    stem: `治療計画の概要を以下に記す。以下の設問に答えよ。
      <div class="desc-quote-box">
        <strong>＜治療計画の概要＞</strong><br>
        計画標的は球形で等方的に 5 mm のマージンを付した。計画標的に対する 6 MV の光子線による通常照射における線量および照射回数は、それぞれ <i>D</i><sub>95%</sub> = 70 Gy、35 回とした。最大線量は計画標的の中心で 77 Gy であった。また、計画標的の辺縁ほど線量が低下した線量分布が得られた。なお、標的および標的周囲は水等価物質であり、計画標的周辺の線量を可能な限り低減した。
      </div>`,
    subQuestions: [
      { num: 1, label: "設問1", prompt: `計画標的の <i>V</i><sub>70Gy</sub> = 5 cc であった。計画標的の体積 [cc] を求めよ。` },
      { num: 2, label: "設問2", prompt: `標的位置が治療計画通りおよび 5 mm ずれている場合において、1 回照射の標的の dose volume histogram（DVH）について横軸を線量 [Gy]、縦軸を体積 [%] で同一の図に示せ。<br>ただし、各軸と交わる箇所については数値を記載すること。` },
      { num: 3, label: "設問3", prompt: `体内マーカは、標的位置のずれを検出および補正する目的で用いられる。照射前に確認すべきことを 2 つ述べよ。` },
      { num: 4, label: "設問4", prompt: `同様の位置決めで、標的周囲が水等価物質および肺等価物質の場合である 1 門のビームを照射し、標的中心位置におけるビーム軸に垂直方向の線量プロファイルを取得した。ペナンブラの違いとそのようになる理由を述べよ。` }
    ]
  },

  {
    id: "desc-2021-ms-A",
    type: "descriptive",
    year: 2021,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2021年度 放射線計測学 問題A",
    theme: "放射線計測の測定誤差と不確かさ（GUM）",
    subject: "Ⅶ 放射線計測学",
    major: "4. データ処理",
    minor: "A. 統計",
    sub: "a. 不確かさ",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "4. データ処理" },
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > B. 計測器 > c. GM計数管; Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > C. 放射計測 > e. 放射能計測",
    summary: "誤差の伝播式、GM計数管による放射能と測定誤差の算出、GUMに基づく標準不確かさの導出手順と関与因子",
    stem: "放射線計測の測定誤差と不確かさについて以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `ある評価値 <i>u</i> が測定値 <i>x</i>, <i>y</i>, <i>z</i> の関数として表され、各測定値の測定誤差が <i>σ</i><sub><i>x</i></sub>, <i>σ</i><sub><i>y</i></sub>, <i>σ</i><sub><i>z</i></sub> で表されるとき、評価値 <i>u</i> の誤差 <i>σ</i><sub><i>u</i></sub> を誤差の伝播式から導いて記せ。`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `弱い放射線源に対して GM 計数管で放射能の測定を行う場合を想定する。放射線源を置いた場合の測定時間 <i>t</i><sub>s</sub> [分] における計数値が <i>N</i><sub>s</sub> カウント、放射線源を置かない場合の測定時間 <i>t</i><sub>b</sub> [分] における計数値が <i>N</i><sub>b</sub> カウントであった場合の放射能 <i>A</i> [Bq] とその測定誤差 <i>σ</i><sub><i>A</i></sub> を記せ。<br>ただし、用いた放射線源に対する GM 計数管の検出効率を <i>e</i> とし、検出効率と測定時間の誤差は無視できるものとする。また、1 崩壊あたり 1 つの放射線が放出されるものとする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `設問 2 において、検出効率の誤差が無視できない場合の測定誤差 <i>σ</i>'<sub><i>A</i></sub> を表せ。ただし、線源を置いた場合の計測時間に対する誤差を <i>σ</i><sub><i>ts</i></sub> [分]、線源を置かない場合の計測時間に対する誤差を <i>σ</i><sub><i>tb</i></sub> [分] とする。`
      },
      {
        num: 4,
        label: "設問4",
        charLimit: { max: 500, label: "500字以内" },
        prompt: `測定の不確かさは GUM（Guide to the expression of uncertainty in measurements）の考え方に従って標準不確かさとして表すことができる。設問 3 における GM 計数管による放射能測定の標準不確かさの導出手順について 500 字以内で説明せよ。なお、不確かさに関与する可能性のある因子について、考えられるものを可能な限り列挙し、必要に応じて図や表を用いても良い。`
      }
    ]
  },

  {
    id: "desc-2021-ms-B",
    type: "descriptive",
    year: 2021,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2021年度 放射線計測学 問題B",
    theme: "電離箱の校正と線量計測プロトコル（標準計測法12）",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "E. 線量計測",
    sub: "c. トレーサビリティと校正、d. 線量計測プロトコル",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" },
      { subject: "Ⅵ 放射線治療物理学", major: "2. 線量計測" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > C. 電離箱 > b. 空洞電離箱、f. 阻止能; Ⅵ 放射線治療物理学 > 2. 線量計測 > C. 線量校正 > a. 線質、b. 標準測定法、c. 放射線測定器の校正",
    summary: "校正定数の式、空洞内空気状態への影響要因（温度・気圧・湿度）、標準計測法12の線質変換係数の定義式、トレーサビリティ",
    stem: "電離箱の校正と測定プロトコルについて以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `基準線量計によって求めた線量率 <i>X</i> と測定時間 <i>t</i> における被校正器の読み取り値 <i>R</i> を用いて校正定数 <i>N</i> を式で記せ。` },
      { num: 2, label: "設問2", prompt: `校正を行う際に、線量計の空洞内空気の状態に影響を与える要因を 3 つ挙げて説明せよ。` },
      { num: 3, label: "設問3", prompt: `測定プロトコルには標準計測法 12 が使用されているが、測定対象の線質の違いを補正する線質変換係数を式で 2 通り記せ。<br>ただし、線量 <i>D</i>、線質 <i>Q</i>、質量衝突阻止能比（<i>S</i>/<i>ρ</i>）、<i>W</i> 値、全擾乱係数 <i>P</i> を使用し、必要に応じて添字で線質および媒質の違いを記載すること。` },
      { num: 4, label: "設問4", prompt: `トレーサビリティについて、以下の用語を使用して説明せよ。<br>〈基準線量計、国家標準、校正事業者、ユーザ、校正の連鎖〉` }
    ]
  },

  {
    id: "desc-2021-hp-A",
    type: "descriptive",
    year: 2021,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2021年度 保健物理学/放射線防護学 問題A",
    theme: "眼の水晶体の等価線量限度改正（電離則改正）",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "7. 防護関連規制",
    minor: "A. 法令",
    sub: "d. 労働安全衛生法(電離放射線障害防止規則)",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "7. 防護関連規制" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "6. 放射線防護、管理実務" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "5. 放射線防護体系" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 6. 放射線防護、管理実務 > B. 外部被ばく評価 > b. 個人線量当量; Ⅲ 保健物理学/放射線防護学 > 5. 放射線防護体系 > F. 防護の流れ > c. 線量限度; Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > E. 方法 > e. 放射線診療従事者の防護",
    summary: "不均等被ばく時の線量計装着位置と線量当量、5年ブロック管理始期、年20mSv超への対応、経過措置対象医師と経過措置",
    stem: "電離放射線障害防止規則改正における「眼の水晶体に受ける等価線量限度の改正に係る具体的事項等について」令和 2 年厚生労働省医政局長通知発出（医政発 1027 第 4 号）に記載されている内容について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `X 線診療時の不均等被ばく評価における眼の等価線量を算定するための測定に適切と認められる線量計の装着位置および線量当量を記せ。` },
      { num: 2, label: "設問2", prompt: `5 年のブロック管理の始期を記せ。` },
      { num: 3, label: "設問3", prompt: `眼の等価線量が年間 20 mSv を超えた放射線診療従事者等への対応について記せ。` },
      { num: 4, label: "設問4", prompt: `水晶体の被ばく限度の経過措置について、経過措置対象医師の指定等に関する具体的事項と水晶体の被ばく限度の経過措置を記せ。` }
    ]
  },

  {
    id: "desc-2021-hp-B",
    type: "descriptive",
    year: 2021,
    orderInYear: 10,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題B",
    title: "2021年度 保健物理学/放射線防護学 問題B",
    theme: "ICRP Publication 103の三つの被ばく状況",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "5. 放射線防護体系",
    minor: "C. 被ばく状況の分類",
    sub: "a. 計画被ばく状況、b. 緊急時被ばく状況、c. 現存被ばく状況",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "5. 放射線防護体系" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 5. 放射線防護体系 > B. 被ばくの区分 > a. 職業被ばく、b. 医療被ばく、c. 公衆被ばく; Ⅲ 保健物理学/放射線防護学 > 5. 放射線防護体系 > F. 防護の流れ > b. 最適化、c. 線量限度; Ⅲ 保健物理学/放射線防護学 > 5. 放射線防護体系 > G. 2007年勧告、1990年勧告 > a. 被ばく状況",
    summary: "計画・緊急時・現存被ばく状況の名称と具体例、被ばく区分別の線量限度・線量拘束値・参考レベルの適用関係",
    stem: "ICRP Publication 103 の三つの被ばく状況について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `三つの被ばく状況の名称を記せ。` },
      { num: 2, label: "設問2", prompt: `それぞれの意味を、具体的に例を 2 つ挙げて説明せよ。` },
      { num: 3, label: "設問3", prompt: `それぞれの被ばく状況に対し、線量限度・線量拘束値・参考レベルのうち、適用されるものを記せ（ただし、適用なしの場合もある）。職業被ばく・公衆被ばく・医療被ばく別に答えよ。` }
    ]
  }
);
