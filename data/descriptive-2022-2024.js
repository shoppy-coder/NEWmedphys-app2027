// 医学物理士認定試験 記述式 物理工学系試験問題（2022・2023・2024年度・29題）
// 2023年度：medical_physicist_written_exam_blueprint_2019_2023-v2.csv 準拠
// 2022・2024年度：v2ブループリント構造（大問単位＋関連大項目）に統一
window.EXAM_DESCRIPTIVE_QUESTIONS = window.EXAM_DESCRIPTIVE_QUESTIONS || [];
window.EXAM_DESCRIPTIVE_QUESTIONS.push(
  // =========================================================================
  // 2022年度 記述式 物理工学系試験問題（10題）
  // =========================================================================
  {
    id: "desc-2022-diag-A",
    type: "descriptive",
    year: 2022,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2022年度 放射線診断物理学 問題A",
    theme: "超音波の画像形成・フレームレート・アーチファクト",
    subject: "Ⅳ 放射線診断物理学",
    major: "4. 超音波診断装置",
    minor: "B. 超音波の画像形成",
    sub: "a. 表示モード",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "4. 超音波診断装置" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 4. 超音波診断装置 > A. 超音波の生体特性 > a. 音速、波長、音響インピーダンス; D. アーチファクト > a. 種類、発生原因、低減法",
    summary: "Bモード画像形成の原理と走査方向分解能、フレームレート・最大診断距離の式導出、Bモードのアーチファクト5種類と発生要因",
    stem: "超音波の画像形成について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f"],
        prompt: `次の説明文の空欄（ a ）〜（ f ）に入る語句を記せ。
          <div class="desc-quote-box">
            プローブから送波された超音波パルスは、音響的に異なる性質の物体境界から反射しプローブで再び受波される。反射波の（ a ）を時間軸上に明るさの強弱に変換する（ b ）変調を行い、送受信の（ c ）情報と時間・（ b ）信号を2次元に描画するのが（ d ）モードである。このとき、走査方向の分解能は超音波ビームの（ e ）によって決まる。また、超音波パルスの（ f ）で与えられる時間までに戻ってくる反射波のみが、画像上に表示される。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `超音波ビームを <i>n</i> 回走査して1画面を構成するとき、<i>n</i> と（ f ）を用いて画面の更新周波数フレームレート <i>f</i><sub>r</sub> [Hz] を式で表せ。ただし、式中の（ f ）は <i>t</i><sub>d</sub> とする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `超音波の伝搬速度 <i>v</i> と <i>t</i><sub>d</sub> を用いて、最大診断距離 <i>d</i><sub>max</sub> を式で表せ。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `（ d ）モードで発生しうる5種類のアーチファクト名とその発生要因を記せ。`
      }
    ]
  },

  {
    id: "desc-2022-diag-B",
    type: "descriptive",
    year: 2022,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2022年度 放射線診断物理学 問題B",
    theme: "CT画像の画質評価と不変性試験（JIS Z 4752-2-6）",
    subject: "Ⅳ 放射線診断物理学",
    major: "2. X線CT装置",
    minor: "F. 画質特性",
    sub: "b. コントラストスケール、c. 空間分解能、d. スライス厚",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "2. X線CT装置" },
      { subject: "Ⅳ 放射線診断物理学", major: "5. QA/QC" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 5. QA/QC > A. 受入試験、日常点検、定期点検 > c. X線CT装置; Ⅸ 放射線関連法規および勧告/医療倫理 > 5. 関連規格 > B. 日本規格協会",
    summary: "CTの面内・体軸方向空間分解能（PSF・MTF・SSP）、SSP半値幅とピッチファクタの関係、コントラストスケール式、JIS Z 4752-2-6不変性試験6項目と許容値",
    stem: "CT画像の画質評価について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d"],
        prompt: `次の説明文の空欄（ a ）〜（ d ）に入る語句を記せ。
          <div class="desc-quote-box">
            CTの空間分解能は（ a ）と（ b ）に区別して評価される。（ a ）の空間分解能の評価には、ワイヤファントムを用いて point spread function を得ることで（ c ）を計測する方法が広く用いられている。（ b ）の空間分解能の評価には、ビーズやマイクロコインファントムを用いて（ d ）の半値幅を計測する方法が広く用いられている。また、（ d ）をフーリエ変換することで（ b ）の（ c ）を評価することができる。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `（ d ）の半値幅とピッチファクタの関係について説明しなさい。` },
      { num: 3, label: "設問3", prompt: `水の線減弱係数を <i>μ</i><sub>water</sub>、空気の線減弱係数を <i>μ</i><sub>air</sub>、水のCT値を CT<sub>water</sub>、空気のCT値を CT<sub>air</sub> とするとき、コントラストスケールを式で表せ。` },
      { num: 4, label: "設問4", prompt: `JIS Z 4752-2-6 にて定められているCT装置の不変性試験6項目とその許容値を記せ。` }
    ]
  },

  {
    id: "desc-2022-nm-A",
    type: "descriptive",
    year: 2022,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2022年度 核医学物理学 問題A",
    theme: "FBP法SPECT画像のサンプリングとビュー数計算",
    subject: "Ⅴ 核医学物理学",
    major: "4. 画像処理、画像再構成",
    minor: "C. 画像再構成法",
    sub: "a. 解析的手法",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "4. 画像処理、画像再構成" },
      { subject: "Ⅷ 医療・画像情報学", major: "3. 画像工学" }
    ],
    relatedDetail: "Ⅷ 医療・画像情報学 > 3. 画像工学 > A. 画像の取扱い > f. デジタル画像生成〈標本化、量子化、ナイキスト周波数〉; D. 画像再構成 > d. サンプリング間隔、e. 2次元再構成",
    summary: "最大周波数とサンプリング間隔の関係式、必要ビュー数式、サンプリング不足・角度サンプリング不足によるアーチファクト図示、角度サンプリング数計算",
    stem: "FBP法で再構成されたSPECT画像について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `最大周波数 <i>R</i><sub>N</sub> のとき、サンプリング間隔 Δ<i>r</i> を表す式を記せ。` },
      { num: 2, label: "設問2", prompt: `サンプリング間隔 Δ<i>r</i> の場合、SPECT装置の回転半径 <i>C</i> を用いて、画像再構成に必要となるビュー数 <i>N</i><sub>t</sub> を表す式を記せ。` },
      {
        num: 3,
        label: "設問3",
        figure: "desc-2022-nm-A-q3",
        prompt: `図にサンプリング間隔 Δ<i>r</i> = 1、角度サンプリング数 <i>N</i><sub>t</sub> = 180 の時の画像を示す。<br>
          （1）サンプリング間隔 Δ<i>r</i> が大きい場合に出現するアーチファクトを図示して、説明せよ。<br>
          （2）角度サンプリング数 <i>N</i><sub>t</sub> が小さい場合に出現するアーチファクトを図示して、説明せよ。`
      },
      {
        num: 4,
        label: "設問4",
        prompt: `以下について、計算過程を記して答えよ。<br>
          （1）回転半径が 20 cm のシンチカメラにおいてサンプリング間隔 0.83 cm で画像を得るときの角度サンプリング数はいくつか。<br>
          （2）マトリクスサイズ 512×512 で、画素サイズ 0.1 cm のシンチカメラにおいて、頭部（20 cm）で、マトリクスサイズ 64×64、2倍拡大収集としたときの角度サンプリング数はいくつか。`
      }
    ]
  },

  {
    id: "desc-2022-nm-B",
    type: "descriptive",
    year: 2022,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2022年度 核医学物理学 問題B",
    theme: "核医学イメージングにおけるコンプトン散乱",
    subject: "Ⅴ 核医学物理学",
    major: "3. 測定装置",
    minor: "A. 検出器",
    sub: "e. エネルギー弁別",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "3. 測定装置" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅰ 放射線物理学 > 3. 電離放射線 > B. 電磁波と物質との相互作用 > c. コンプトン効果; Ⅴ 核医学物理学 > 3. 測定装置 > C. PET > a. 消滅放射線の同時計数とデータ収集",
    summary: "コンプトン散乱の散乱光子・反跳電子エネルギー式導出、18F-FDG PET・99mTc SPECT・137Csコンプトンカメラにおける付与エネルギー範囲計算",
    stem: "核医学イメージングにおけるコンプトン散乱について以下の設問に答えよ。ただし、計算や式の変形については途中経過がわかるように記載すること。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        figure: "desc-2022-nm-B-q1",
        prompt: `コンプトン散乱を光子と自由電子の弾性散乱であると近似し、下記の手順を参考に、散乱光子のエネルギー <i>E</i> および反跳電子の運動エネルギー <i>K</i> を表す式を求めよ。ここで、入射光子のエネルギーを <i>E</i><sub>0</sub>、光子の散乱角度を <i>θ</i>、電子の質量を <i>m</i>、真空中の光速を <i>c</i> とする。<br>
          （1）エネルギー保存則を表す式を記せ。<br>
          （2）図に運動量保存則を示す。運動量 (a) と (b) それぞれの大きさを <i>E</i><sub>0</sub>、<i>E</i>、<i>c</i> で表せ。そして、余弦定理を用いて、<i>E</i><sub>0</sub>、<i>E</i>、<i>c</i>、<i>θ</i>、反跳電子の運動量の大きさ <i>p</i> の間に成り立つ関係式を求めよ。<br>
          （3）反跳電子について、<i>K</i> と <i>p</i> の間に成り立つ式を記せ。<br>
          （4）連立方程式を解き、<i>E</i> および <i>K</i> を <i>E</i><sub>0</sub>、<i>θ</i>、<i>m</i>、<i>c</i> を用いて表す式を求めよ。`
      },
      { num: 2, label: "設問2", prompt: `<sup>18</sup>F-FDG を用いた PET/CT 検査において、消滅放射線が検出器のシンチレータ内で1回だけコンプトン散乱を起こして検出器外に出るとする。このとき、シンチレータの発光に寄与するエネルギーがとりうる値の範囲を求めよ。` },
      { num: 3, label: "設問3", prompt: `SPECT検査において、<sup>99m</sup>Tc から放出されたガンマ線が人体内で1回だけコンプトン散乱を起こした後に検出器のシンチレータ内にて光電効果を起こすとする。このとき、シンチレータの発光に寄与するエネルギーがとりうる値の範囲を求めよ。` },
      { num: 4, label: "設問4", prompt: `植物中の <sup>137</sup>Cs 動態をコンプトンカメラでイメージングするとき、検出器のジオメトリにより散乱体（検出器）による散乱角度が 45° 以下に制限されていたとする。このとき、吸収体（検出器）で検出する散乱光子のエネルギーがとりうる値の範囲を求めよ。` }
    ]
  },

  {
    id: "desc-2022-rt-A",
    type: "descriptive",
    year: 2022,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2022年度 放射線治療物理学 問題A",
    theme: "治療計画の評価（DVH・gEUD・NTCP・再撮像CT）",
    subject: "Ⅵ 放射線治療物理学",
    major: "3. 治療計画手法、線量分布",
    minor: "F. 線量と線量分布評価",
    sub: "a. 微分型DVH、積分型DVH、d. TCP、NTCP〔生物学的評価関数、EUD〕",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" },
      { subject: "Ⅵ 放射線治療物理学", major: "4. 物理学的QA/QC" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > F. 線量と線量分布評価 > c. 線量制約、耐容線量; H. 位置照合・画像レジストレーション > f. フュージョン、レジストレーション等",
    summary: "脊髄DVH比較による計画優劣判断、DVHからのgEUD・NTCP算出と障害リスク比較、再撮像CTでターゲットDVHが低下する要因",
    stem: "治療計画の評価に係る以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        figure: "desc-2022-rt-A-fig1",
        prompt: `ある症例に対して通常分割照射の2つの治療計画 A および B を作成した。図1に脊髄の DVH（dose volume histogram）を示す。脊髄の線量のみに着目した場合、一般的にどちらの治療計画が好ましいか、理由とともに説明せよ。`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2022-rt-A-fig2",
        prompt: `図2にある治療計画における危険臓器 A および B の DVH を示す。正常組織障害発生確率（NTCP: normal tissue complication probability）をもとに障害発生リスクを比較せよ。なお、NTCP は以下のように表される。
          <div class="eq-block">
            NTCP = <span class="frac"><span class="num">1</span><span class="den"><span class="sqrt">√<span class="rad">2<i>π</i></span></span></span></span> ∫<sub>−∞</sub><sup><i>t</i></sup> <i>e</i><sup>−<i>x</i><sup>2</sup></sup> <i>dx</i>,&nbsp;&nbsp;&nbsp;
            <i>t</i> = <span class="frac"><span class="num">gEUD − TD<sub>50</sub></span><span class="den"><i>m</i> · TD<sub>50</sub></span></span>,&nbsp;&nbsp;&nbsp;
            gEUD = ( <span class="sum">∑</span><sub><i>i</i></sub> <i>v</i><sub><i>i</i></sub> <i>D</i><sub><i>i</i></sub><sup><i>a</i></sup> )<sup>1/<i>a</i></sup>
          </div>
          ここで、TD<sub>50</sub> は50%の確率で障害が発生する線量、<i>v</i><sub><i>i</i></sub> は危険臓器内で吸収線量 <i>D</i><sub><i>i</i></sub> を受けた体積の比率であり、危険臓器 A および B の TD<sub>50</sub> をそれぞれ 40 Gy および 60 Gy、<i>m</i> は 0.25、<i>a</i> は 1 とする。なお、標準正規分布の 1<i>σ</i> 区間の積分値が 0.68 になることを利用してよい。`
      },
      {
        num: 3,
        label: "設問3",
        figure: "desc-2022-rt-A-fig3",
        prompt: `ターゲットに十分に線量が収束している治療計画を作成した後、一定期間経過してから撮像したCT画像に対して元の治療計画のまま再計算したところ、図3のようなターゲットのDVHを得た。なお再計算の際は、元のCT画像と骨構造が一致するように画像を合わせており、元の治療計画と同様の手順でターゲットの輪郭を定義した。このようなDVHの違いが生じ得る要因を2つ挙げて説明せよ。`
      }
    ]
  },

  {
    id: "desc-2022-rt-B",
    type: "descriptive",
    year: 2022,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2022年度 放射線治療物理学 問題B",
    theme: "CT値-相対電子密度変換テーブルと線量計算アルゴリズム",
    subject: "Ⅵ 放射線治療物理学",
    major: "3. 治療計画手法、線量分布",
    minor: "A. CT値と線量計算の関係",
    sub: "a. Hounsfield Unit、b. CT-電子密度変換テーブル、c. CT-Stopping power ratio 変換テーブル",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > B. 線量計算アルゴリズムと最適化 > g. 粒子輸送方程式、h. モンテカルロ法、i. 陽子線・重粒子線線量計算",
    summary: "CT-電子密度変換テーブルの名称と意義、HU定義式、非線形性の理由、粒子輸送計算・粒子線治療での代替パラメータ",
    stem: "下図についての設問に答えよ。",
    stemFigure: "desc-2022-rt-B",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `図の名称と光子線治療計画に必要な理由を説明せよ。` },
      { num: 2, label: "設問2", prompt: `Hounsfield Unit の式を記せ。` },
      { num: 3, label: "設問3", prompt: `Relative electron density を治療計画に用いる理由および CT 値との関係が非線形である理由を説明せよ。` },
      { num: 4, label: "設問4", prompt: `粒子輸送計算に基づく線量計算アルゴリズムによる治療計画での Relative electron density の代替パラメータを示し、それが用いられる理由を説明せよ。` },
      { num: 5, label: "設問5", prompt: `粒子線治療計画での Relative electron density の代替パラメータを示し、それが用いられる理由を説明せよ。` }
    ]
  },

  {
    id: "desc-2022-ms-A",
    type: "descriptive",
    year: 2022,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2022年度 放射線計測学 問題A",
    theme: "円筒形電離箱のイオン再結合補正とJafféプロット・極性効果",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "C. 電離箱",
    sub: "e. 電離電流および電離電荷計測、g. 再結合",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > E. 線量計測 > d. 線量計測プロトコル",
    summary: "2点電圧法によるイオン再結合補正係数の算出、Jafféプロットの名称と読み取れる情報、微小体積電離箱における印加電圧極性の影響",
    stem: "円筒形電離箱に関する以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `表1および表2のデータを用いて、印加電圧 400 V におけるイオン再結合補正係数を算出せよ。なお、計算の過程について詳細を説明すること。
          <div class="table-pair">
            <table class="q-table">
              <caption>表1</caption>
              <thead><tr><th><i>V</i> [V]</th><th><i>Q</i> [nC]</th></tr></thead>
              <tbody>
                <tr><td>50</td><td>14.480</td></tr>
                <tr><td>100</td><td>14.972</td></tr>
                <tr><td>200</td><td>15.213</td></tr>
                <tr><td>300</td><td>15.317</td></tr>
                <tr><td>400</td><td>15.367</td></tr>
              </tbody>
            </table>
            <table class="q-table">
              <caption>表2</caption>
              <thead><tr><th><i>V</i><sub>1</sub> / <i>V</i><sub>2</sub></th><th><i>a</i><sub>0</sub></th><th><i>a</i><sub>1</sub></th><th><i>a</i><sub>2</sub></th></tr></thead>
              <tbody>
                <tr><td>2.0</td><td>2.337</td><td>−3.636</td><td>2.299</td></tr>
                <tr><td>2.5</td><td>1.474</td><td>−1.587</td><td>1.114</td></tr>
                <tr><td>3.0</td><td>1.198</td><td>−0.875</td><td>0.677</td></tr>
                <tr><td>3.5</td><td>1.080</td><td>−0.542</td><td>0.463</td></tr>
                <tr><td>4.0</td><td>1.022</td><td>−0.363</td><td>0.341</td></tr>
                <tr><td>5.0</td><td>0.975</td><td>−0.188</td><td>0.214</td></tr>
              </tbody>
            </table>
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2022-ms-A-fig1",
        prompt: `図1に表1のデータから印加電圧 (<i>V</i>) の逆数と収集電荷量 (<i>Q</i>) の逆数をプロットしたグラフを示す。このグラフの名称と、このグラフから読み取れる情報について説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        figure: "desc-2022-ms-A-fig2",
        prompt: `図2に電離体積 0.01 cc の円筒形電離箱において中心電極への印加電圧が陽極である場合と陰極である場合の 1/<i>V</i> と 1/<i>Q</i> との関係を示す。図中の黒丸と白丸に対する印加電圧の極性を述べ、その理由について説明せよ。`
      }
    ]
  },

  {
    id: "desc-2022-ms-B",
    type: "descriptive",
    year: 2022,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2022年度 放射線計測学 問題B",
    theme: "Ge半導体検出器による2 MeV γ線エネルギースペクトルと検出効率",
    subject: "Ⅶ 放射線計測学",
    major: "3. 放射計測〈ラジオメトリ〉",
    minor: "C. 放射計測",
    sub: "g. エネルギー計測",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > A. 検出効率、分解能 > a. 検出効率; B. 計測器 > e. 半導体検出器",
    summary: "2 MeV γ線のGe検出器エネルギースペクトル図示と各ピーク形成理由、n型・p型Ge検出器の全エネルギーピーク検出効率の差異",
    stem: "2 MeV の γ 線を用いた Ge 半導体検出器によるエネルギースペクトル計測について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `エネルギースペクトル（縦軸を計数率、横軸をエネルギーとする。）をピークや分布の名称を4つ以上記載して図示せよ。また、図示したピークや分布が形成される理由について、エネルギーを付して説明せよ。` },
      { num: 2, label: "設問2", prompt: `n 型および p 型 Ge 半導体検出器におけるエネルギーと全エネルギーピーク検出効率の関係をグラフに図示せよ。また、n 型と p 型で検出効率が異なる要因を説明せよ。` }
    ]
  },

  {
    id: "desc-2022-hp-A",
    type: "descriptive",
    year: 2022,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2022年度 保健物理学/放射線防護学 問題A",
    theme: "診断参考レベル（Japan DRLs 2020）・DRR・AD",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "8. 医療放射線防護、医療放射線管理",
    minor: "B. 放射線診断",
    sub: "a. 線量指標、f. 診断参考レベル",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > E. 方法 > d. 診断参考レベルの適用",
    summary: "Japan DRLs 2020におけるDRLの目的・意義、各X線モダリティの線量指標と単位、DRRおよびADの説明",
    stem: "診断参考レベル（DRL）について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e"],
        prompt: `医療被ばく研究情報ネットワーク（J-RIME）の「日本の診断参考レベル（2020年版）」（Japan DRLs 2020）の診断参考レベル設定の目的に関する文を示す。空白（ a ）〜（ e ）に該当する語句を記せ。なお、該当する語句がすべて異なる語句とは限らない。
          <div class="desc-quote-box">
            「DRL は（ a ）のプロセスを推進するためのツールであり、DRL を活用すると、他施設より高い線量を用いている施設はそれに気付くことができる。この DRL の意義として最も強調すべき点は、（ b ）ではないということ、そして診療行為の是非を分ける境界ではないということである。施設で用いている典型的な線量を調査し、その（ c ）が DRL 値を超えている場合、臨床的に（ d ）な理由がない限り、線量が（ e ）されているかどうかを判定するための見直しを行う必要がある。」
          </div>`
      },
      { num: 2, label: "設問2", prompt: `Japan DRLs 2020 に示される、CT、一般X線撮影、マンモグラフィ、口内法X線撮影、パノラマX線撮影の線量指標と単位を記せ。` },
      { num: 3, label: "設問3", prompt: `DRL と同様に得られた線量分布を用いた考え方として、DRR および AD がある。DRR および AD について説明せよ。` }
    ]
  },

  {
    id: "desc-2022-hp-B",
    type: "descriptive",
    year: 2022,
    orderInYear: 10,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題B",
    title: "2022年度 保健物理学/放射線防護学 問題B",
    theme: "個人線量計の種類・実用量・不均等被ばく評価",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "6. 放射線防護、管理実務",
    minor: "D. 測定器 / B. 外部被ばく評価",
    sub: "a. 個人線量計、b. 個人線量当量",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "6. 放射線防護、管理実務" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "4. 線量の分類" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 4. 線量の分類 > C. 実用量 > c. 個人線量当量; 5. 放射線防護体系 > F. 防護の流れ > c. 線量限度",
    summary: "代表的な個人線量計4種類と特徴、評価される実用量と線量限度、照射ジオメトリの影響、不均等被ばく時の装着・計算方法",
    stem: "個人線量計について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `代表的な線量計の種類を4つ挙げ、それぞれの特徴を述べよ。` },
      { num: 2, label: "設問2", prompt: `測定値から評価される実用量の種類と線量限度について述べよ。` },
      { num: 3, label: "設問3", prompt: `放射線の照射ジオメトリの違いによる測定値への影響について述べよ。` },
      { num: 4, label: "設問4", prompt: `日本における不均等被ばくの場合の装着方法および被ばく線量の計算方法について述べよ。` }
    ]
  },

  // =========================================================================
  // 2023年度 記述式 物理工学系試験問題（10題：v2 CSV 完全準拠）
  // =========================================================================
  {
    id: "desc-2023-diag-A",
    type: "descriptive",
    year: 2023,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2023年度 放射線診断物理学 問題A",
    theme: "IVR用X線装置（DSA・IVR基準点・バイプレーン）",
    subject: "Ⅳ 放射線診断物理学",
    major: "1. X線撮影、透視装置",
    minor: "B. X線装置と付属機器",
    sub: "f. 診断用X線装置システム",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "1. X線撮影、透視装置" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 1. X線撮影、透視装置 > E. X線造影剤 > a. 種類、特性; Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > H. 最近の診療 > b. IVR",
    summary: "DSAの原理と対数変換の理由、IEC60601-2-43における患者照射基準点（IVR基準点）の位置、バイプレーン装置の利点",
    stem: "IVR〈interventional radiology〉用 X 線装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e"],
        prompt: `次の説明文の空欄（ a ）〜（ e ）に入る語句を記せ。
          <div class="desc-quote-box">
            血管内を流れる血液の主成分は水であるので、そのままでは周辺部との X 線吸収差が小さく、血管を明瞭に描出することができない。そのため、血管内に（ a ）造影剤を注入し、血管内壁の形状を画像化する。造影剤の注入前の画像を（ b ）と呼び、注入後の画像を（ c ）と呼ぶ。（ b ）と（ c ）の画像を（ d ）変換した後にディジタル的に減算処理をすると、血管以外の器官が消去されて血管形状の診断が容易になる。この手技を（ e ）と呼ぶ。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `（ d ）変換する理由を説明せよ。` },
      { num: 3, label: "設問3", prompt: `IEC60601-2-43 にて定められた C アーム式 IVR 用 X 線装置における患者照射基準点（IVR 基準点）の位置はどこか。` },
      { num: 4, label: "設問4", prompt: `シングルプレーンと比較したバイプレーン IVR 用 X 線装置の利点を説明せよ。` }
    ]
  },

  {
    id: "desc-2023-diag-B",
    type: "descriptive",
    year: 2023,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2023年度 放射線診断物理学 問題B",
    theme: "X線CTのハーフ再構成（投影データの冗長性）",
    subject: "Ⅳ 放射線診断物理学",
    major: "2. X線CT装置",
    minor: "A. X線CTの原理",
    sub: "a. 投影データと画像再構成、b. スキャン方式",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "2. X線CT装置" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 2. X線CT装置 > C. 画像形成 > d. フィルタ補正逆投影法; Ⅳ 放射線診断物理学 > 2. X線CT装置 > F. 画質特性 > a. ノイズ〈雑音〉、f. 線量、画質",
    summary: "投影データの冗長性と対向ビーム、平行/ファンビームの必要収集角度、冗長データの重み付け補正、再構成画像の画質特徴",
    stem: "X 線 CT 装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d"],
        prompt: `次の説明文の空欄（ a ）〜（ d ）に入る語句を記せ。
          <div class="desc-quote-box">
            解析的 CT 画像再構成アルゴリズムにおいて、投影データの冗長性を利用した再構成があり、（ a ）と呼ばれている。これは、X 線ビームによって得た投影データは、検出器と X 線焦点の位置を入れ替えて逆方向に照射された X 線ビームによって得た投影データと数学的に等価であることを利用しており、（ b ）と呼ぶ。平行投影の場合は、データ収集角度（回転角度）が 0 度〜（ c ）が必要である。ファンビーム投影の場合は、データ収集角度は、0 度〜（ d ）が必要となる。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `上記で述べた投影データの冗長性を利用した CT 再構成では、投影データが冗長（1 回）に収集されるのに対して、残りの部分は 1 回だけしか収集されておらず、そのまま冗長性を利用すると画像が正しく再構成できない。この問題の原因と、それに対して画像を正しく再構成するための対応を 2 つ述べよ。` },
      { num: 3, label: "設問3", prompt: `上記で再構成された CT 画像の画質の特徴と、その理由と原因をあわせて 3 つ述べよ。` }
    ]
  },

  {
    id: "desc-2023-nm-A",
    type: "descriptive",
    year: 2023,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2023年度 核医学物理学 問題A",
    theme: "校正用線源の壊変図と放射平衡（22Na、68Ge/68Ga）",
    subject: "Ⅴ 核医学物理学",
    major: "1. 放射性同位元素",
    minor: "B. 壊変形式",
    sub: "b. β壊変、c. γ線放射",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "1. 放射性同位元素" },
      { subject: "Ⅴ 核医学物理学", major: "6. 性能評価" },
      { subject: "Ⅴ 核医学物理学", major: "7. 保守管理" },
      { subject: "Ⅰ 放射線物理学", major: "2. 原子、原子核" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 6. 性能評価 > C. PET(PET/CT)装置 > a. 空間分解能; Ⅴ 核医学物理学 > 7. 保守管理 > A. 装置・測定機器のQA/QC > c. PET(PET/CT)装置; Ⅰ 放射線物理学 > 2. 原子、原子核 > E. 放射性壊変生成物 > b. 親核種と娘核種の関係、c. 過渡平衡、永続平衡",
    summary: "22Naと68Ge/68Gaの壊変図解析、PET性能評価・校正線源としての用途、カスケードγ線の影響、永続平衡と放射能時間変化",
    stem: "核医学イメージング装置の物理特性評価について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        figure: "desc-2023-nm-A-q1",
        prompt: `下に示す壊変図について（1）〜（5）の問に答えよ。<br>
          （1）<span class="blank">a</span> にあてはまる元素記号と質量数を記せ。<br>
          （2）<span class="blank">b</span> にあてはまる壊変について、英語略称、英語名称、日本語名称、壊変率をそれぞれ記せ。<br>
          （3）<span class="blank">c</span> にあてはまる数字とその意味を記せ。<br>
          （4）この放射性同位元素の用途とその理由を記せ。<br>
          （5）<span class="blank">d</span> で放出される放射線の名称とエネルギー、また、（4）の評価に与える影響について記せ。`
      },
      {
        num: 2,
        label: "設問2",
        figure: "desc-2023-nm-A-q2",
        prompt: `下に示す壊変図について（1）〜（4）の問に答えよ。<br>
          （1）<span class="blank">a</span> にあてはまる元素記号と質量数を記せ。<br>
          （2）この放射性同位元素の用途とその理由を記せ。<br>
          （3）<sup>68</sup>Ge と核種 <span class="blank">a</span> の間に成り立つ関係を漢字 4 文字で記せ。また、十分な時間が経過したのち、核種 <span class="blank">a</span> の放射能 <i>A</i><sub>2</sub> と <sup>68</sup>Ge の放射能 <i>A</i><sub>1</sub> の間に成り立つ関係式を記せ。<br>
          （4）<i>A</i><sub>1</sub> と <i>A</i><sub>2</sub> の初期値をそれぞれ 100 MBq、0 MBq とするとき、両放射能について 600 日までの時間変化をグラフに図示せよ。`
      }
    ]
  },

  {
    id: "desc-2023-nm-B",
    type: "descriptive",
    year: 2023,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2023年度 核医学物理学 問題B",
    theme: "ガンマカメラの構造・コリメータ・散乱線除去",
    subject: "Ⅴ 核医学物理学",
    major: "3. 測定装置",
    minor: "B. ガンマカメラ/SPECT",
    sub: "a. コリメータ",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "3. 測定装置" },
      { subject: "Ⅴ 核医学物理学", major: "4. 画像処理、画像再構成" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 3. 測定装置 > A. 検出器 > a. シンチレータ、b. 光電子増倍管、e. エネルギー弁別、f. 位置演算; Ⅴ 核医学物理学 > 4. 画像処理、画像再構成 > D. 補正法 > c. 散乱線補正(SPECT)",
    summary: "ガンマカメラの基本構成、NaI(Tl)の利点・欠点、結晶厚の決定要因、平行多孔型コリメータの視野計算、発生源別の散乱線除去法",
    stem: "ガンマカメラに関して以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d"],
        prompt: `次の説明文の空欄（ a ）〜（ d ）に入る語句を記せ。
          <div class="desc-quote-box">
            ガンマカメラは、シンチレータと（ a ）配列の（ b ）からなる検出器部と解析部で構成される。体内から放出された γ 線がシンチレータと相互作用すると蛍光が発せられ、それを複数の（ b ）で検知し、解析部ではその信号の強弱から（ c ）を割り出し、被写体の投影画像に変換される。シンチレータの前面に設置されるコリメータは、γ 線の入射に指向性を持たせる役割があり、空間（ d ）の向上につながる。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `ガンマカメラに用いられる NaI(Tl) シンチレータの利点と欠点をそれぞれ 2 つ以上記せ。` },
      { num: 3, label: "設問3", prompt: `シンチレータの厚さは通常何 cm 程度か記せ。また、それを決めている要因について 2 つ以上述べよ。` },
      { num: 4, label: "設問4", prompt: `コリメータが孔の形状が円筒形の平行多孔型であるとし、孔の直径が 2 mm、高さが 40 mm の場合、シンチレータ面から距離 10 cm での測定範囲の大きさを求めよ。` },
      { num: 5, label: "設問5", prompt: `ガンマカメラによる被写体計測において、散乱線の発生源を場合分けし、それぞれにおける散乱線除去の方法を述べよ。` }
    ]
  },

  {
    id: "desc-2023-rt-A",
    type: "descriptive",
    year: 2023,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2023年度 放射線治療物理学 問題A",
    theme: "陽子線治療のCT値-陽子線阻止能比変換テーブル",
    subject: "Ⅵ 放射線治療物理学",
    major: "3. 治療計画手法、線量分布",
    minor: "A. CT値と線量計算の関係",
    sub: "c. CT-Stopping power ratio 変換テーブル",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > A. CT値と線量計算の関係 > b. CT-電子密度変換テーブル; B. 線量計算アルゴリズムと最適化 > i. 陽子線、重粒子線、中性子線の線量計算; D. 外部照射法、治療計画 > i. 陽子線、重粒子線、中性子線治療",
    summary: "相対電子密度および陽子線阻止能比の計算、変換テーブル誤差がSFUD対向二門照射のターゲット内外線量分布に与える影響",
    stem: "陽子線治療における多くの治療計画では、治療計画用 CT 画像を撮影し、CT 値を水に対する陽子線阻止能比に変換した上で線量計算を行う。それらの変換では、予め作成された CT 値-陽子線阻止能比テーブルが用いられる。以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `物質 X の相対電子密度を有効数字 2 桁で求めよ。ただし、物質 X および水の質量組成比および物理密度は表 1 に示す通りとする。
          <div class="table-scroll">
            <table class="q-table">
              <caption>表 1</caption>
              <thead>
                <tr><th></th><th>H</th><th>C</th><th>N</th><th>O</th><th>P</th><th>Ca</th></tr>
              </thead>
              <tbody>
                <tr><td>原子番号</td><td>1</td><td>6</td><td>7</td><td>8</td><td>15</td><td>20</td></tr>
                <tr><td>質量数</td><td>1.0079</td><td>12.011</td><td>14.006</td><td>15.999</td><td>30.973</td><td>40.08</td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-scroll">
            <table class="q-table">
              <thead>
                <tr><th>材質</th><th colspan="6">質量組成比（H / C / N / O / P / Ca）</th><th>物理密度 [g/cm<sup>3</sup>]</th><th>平均励起エネルギー [eV]</th></tr>
              </thead>
              <tbody>
                <tr><td>物質 X</td><td>0.034</td><td>0.156</td><td>0.042</td><td>0.438</td><td>0.103</td><td>0.227</td><td>1.92</td><td>117.81</td></tr>
                <tr><td>水</td><td>0.1119</td><td>0</td><td>0</td><td>0.8881</td><td>0</td><td>0</td><td>1</td><td>78.73</td></tr>
              </tbody>
            </table>
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `物質 X の陽子線阻止能比を有効数字 2 桁で求めよ。<br>
          ただし、陽子線の阻止能比は以下の式で与えられ、<i>β</i><sup>2</sup> = 0.135 とする。また、平均励起エネルギーは表 1 に示す、必要であれば設問 1 の結果、2<i>m</i><sub>e</sub><i>c</i><sup>2</sup><i>β</i><sup>2</sup> / (1 − <i>β</i><sup>2</sup>) = 159 keV、ln(1.35) = 0.3001、ln(2.02) = 0.7030、ln(10) = 2.302 を用いて良い。
          <div class="eq-block">
            <i>ρ</i><sub>s</sub> = <i>ρ</i><sub>e</sub> <span class="frac">
              <span class="num">ln [ <span class="frac"><span class="num">2<i>m</i><sub>e</sub><i>c</i><sup>2</sup><i>β</i><sup>2</sup></span><span class="den"><i>I</i><sub>X</sub>(1 − <i>β</i><sup>2</sup>)</span></span> ] − <i>β</i><sup>2</sup></span>
              <span class="den">ln [ <span class="frac"><span class="num">2<i>m</i><sub>e</sub><i>c</i><sup>2</sup><i>β</i><sup>2</sup></span><span class="den"><i>I</i><sub>water</sub>(1 − <i>β</i><sup>2</sup>)</span></span> ] − <i>β</i><sup>2</sup></span>
            </span>
          </div>
          ここで、<i>ρ</i><sub>s</sub> は陽子線阻止能比、<i>ρ</i><sub>e</sub> は相対電子密度、<i>m</i><sub>e</sub><i>c</i><sup>2</sup> は電子の静止質量エネルギー、<i>β</i> は光速に対する陽子の速さ、<i>I</i><sub>X</sub> は物質 X の平均励起エネルギー、<i>I</i><sub>water</sub> は水の平均励起エネルギーとする。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `前立腺をターゲットとする対向二門照射の陽子線治療を考える。二門は、それぞれ単門でターゲット内に均一な線量分布を形成する Single Field Uniform Dose〈SFUD〉で、ターゲット中心の線量比は 1:1 とする。あらゆるマージンを付けずにターゲットに対して均一な処方線量が与えられ、ターゲット周辺の線量は可能な限り下げるような治療計画を作成した。もし、CT 値-陽子線阻止能比変換テーブル起因の誤差によって治療計画時に陽子線阻止能比が全て 10% 低く算出されていた場合、実際の線量分布はターゲット内およびターゲット外についてどのようになるか、理由を含めて述べよ。特にターゲット内については定量的に述べよ。`
      }
    ]
  },

  {
    id: "desc-2023-rt-B",
    type: "descriptive",
    year: 2023,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2023年度 放射線治療物理学 問題B",
    theme: "線量分布検証（DD・DTA・ガンマ解析）",
    subject: "Ⅵ 放射線治療物理学",
    major: "2. 線量計測",
    minor: "I. 線量と線量分布検証",
    sub: "d. ガンマ法〈DD、DTA〉",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "2. 線量計測" },
      { subject: "Ⅵ 放射線治療物理学", major: "4. 物理学的QA/QC" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 4. 物理学的QA/QC > A. QA/QCの意義 > a. 放射線治療における不確定要素",
    summary: "線量差(DD)とDTAの勾配領域での特性、離散データを用いたガンマ値計算と合否判定、ガンマ解析時のヒューマンエラー",
    stem: "線量分布評価について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `同じ線量評価位置 <b><i>r</i></b> における測定線量と基準線量の差分を <i>A</i>(<b><i>r</i></b>) とする。<i>A</i>(<b><i>r</i></b>) は線量勾配が急峻な領域における線量分布評価指標として重要ではないことが多い。その理由を説明せよ。` },
      { num: 2, label: "設問2", prompt: `線量評価位置 <b><i>r</i></b> における基準線量と等しくなる測定線量の位置のうち、<b><i>r</i></b> との距離が最小となる位置での距離を <i>B</i>(<b><i>r</i></b>) とする。<i>B</i>(<b><i>r</i></b>) は線量勾配が緩やかな領域における線量分布評価指標として重要ではないことが多い。その理由を説明せよ。` },
      {
        num: 3,
        label: "設問3",
        prompt: `線量差と位置ずれを合成して線量分布を評価するガンマ解析では、ガンマ値 <i>Γ</i>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>) を以下のように定義する。
          <div class="eq-block">
            <i>Γ</i>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>) = <span class="sqrt">√<span class="rad"><span class="frac"><span class="num"><i>r</i><sup>2</sup>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>)</span><span class="den">Δ<i>d</i><sup>2</sup></span></span> + <span class="frac"><span class="num"><i>δ</i><sup>2</sup>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>)</span><span class="den">Δ<i>D</i><sup>2</sup></span></span></span></span>
          </div>
          ここで、<b><i>r</i></b><sub>m</sub>、<b><i>r</i></b><sub>r</sub> はそれぞれ測定線量分布と基準線量分布における評価点、<i>r</i>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>) は評価点間の距離、<i>δ</i>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>) は線量差、Δ<i>d</i>、Δ<i>D</i> はそれぞれ位置ずれ、線量差に対する許容値である。以下の式により <i>γ</i>(<b><i>r</i></b><sub>r</sub>) を評価し、評価点 <b><i>r</i></b><sub>r</sub> における合格もしくは不合格を判定する。
          <div class="eq-block">
            <i>γ</i>(<b><i>r</i></b><sub>r</sub>) = min{ <i>Γ</i>(<b><i>r</i></b><sub>m</sub>, <b><i>r</i></b><sub>r</sub>) } ∀{<b><i>r</i></b><sub>m</sub>}
          </div>
          図に測定線量分布と基準線量分布を示す（各マス目は 1 mm × 1 mm）。Δ<i>d</i> を 3 mm、Δ<i>D</i> を基準線量分布の最大値の 3% として、位置 <b><i>r</i></b><sub>0</sub> における <i>γ</i>(<b><i>r</i></b><sub>0</sub>) を求め、その値がガンマ解析の合格、不合格どちらと判定されるか述べよ。なお、評価においてデータ間を補間する必要はなく、各マス目の数値はマス目の中心を評価点とした線量を表しており、測定線量分布と基準線量分布の評価点位置は一致しているものとする。
          <div class="table-pair">
            <table class="q-table opt-grid"><caption>測定線量分布（1 mm × 1 mm）</caption><tbody>
              <tr><td>97</td><td>94</td><td>100</td><td>99</td><td>95</td></tr>
              <tr><td>96</td><td>105</td><td>104</td><td>94</td><td>96</td></tr>
              <tr><td>101</td><td>96</td><td>96</td><td>104</td><td>99</td></tr>
              <tr><td>98</td><td>103</td><td>95</td><td>103</td><td>100</td></tr>
              <tr><td>100</td><td>102</td><td>95</td><td>105</td><td>103</td></tr>
            </tbody></table>
            <table class="q-table opt-grid"><caption>基準線量分布（1 mm × 1 mm）</caption><tbody>
              <tr><td>100</td><td>100</td><td>100</td><td>100</td><td>100</td></tr>
              <tr><td>100</td><td>100</td><td>100</td><td>100</td><td>100</td></tr>
              <tr><td>100</td><td>100</td><td class="cell-target">100<br>(<b><i>r</i></b><sub>0</sub>)</td><td>100</td><td>100</td></tr>
              <tr><td>100</td><td>100</td><td>100</td><td>100</td><td>100</td></tr>
              <tr><td>100</td><td>100</td><td>100</td><td>100</td><td>100</td></tr>
            </tbody></table>
          </div>`
      },
      { num: 4, label: "設問4", prompt: `ガンマ解析による線量分布評価において生じ得るヒューマンエラーを 2 つ挙げて説明せよ。` }
    ]
  },

  {
    id: "desc-2023-ms-A",
    type: "descriptive",
    year: 2023,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2023年度 放射線計測学 問題A",
    theme: "NaI(Tl)シンチレーション検出器によるγ線計測",
    subject: "Ⅶ 放射線計測学",
    major: "3. 放射計測〈ラジオメトリ〉",
    minor: "B. 計測器",
    sub: "d. シンチレーション検出器",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > A. 検出効率、分解能 > a. 検出効率、b. 空間分解能、時間分解能、エネルギー分解能; C. 放射計測 > c. γ線〈光子線〉、e. 放射能計測、g. エネルギー計測",
    summary: "光電子増倍管の動作と波高スペクトル校正、γ線エネルギー変化による固有効率・エネルギー分解能の変化、11C生成数の算出",
    stem: "NaI(Tl) シンチレータと光電子増倍管を接続したシンチレーション検出器によるガンマ線計測について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g", "h"],
        figure: "desc-2023-ms-A-q1",
        prompt: `次の説明文及び概略図の空欄（ a ）〜（ h ）に入る語句を記せ。
          <div class="desc-quote-box">
            シンチレータが発する微弱な光は光電子増倍管の（ a ）で電子に変換される。生成した電子は集束電極に導かれながら高電圧によって（ b ）され、（ c ）に衝突すると複数の電子が放出される。衝突過程の繰り返しを経て増幅された電子が（ d ）に到達すると電気信号として出力される。光電子増倍管の後段で増幅・整形された電気信号のパルス（ e ）とシンチレータが吸収した放射線のエネルギーは概ね（ f ）関係にある。そこで、ガンマ線のエネルギーが既知の（ g ）を複数用いれば、（ e ）スペクトルの（ h ）チャンネルをシンチレータが吸収した放射線のエネルギーに換算することができる。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        charLimit: { target: 140, label: "それぞれ70文字程度" },
        prompt: `ガンマ線の全エネルギーがシンチレータに付与されるイベントを考える。測定するガンマ線のエネルギーを 300 keV から 1 MeV に変えたとき、検出器の固有効率 [%] とエネルギー分解能 [%] はどのように変化するか。それぞれ 70 文字程度で理由を付けて答えよ。`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `小型サイクロトロンを用いて 10 分前に生成した <sup>11</sup>C〈半減期 20 分〉をシンチレーション検出器で 10 分間測定したところ、511 keV ガンマ線が 4.0×10<sup>7</sup> カウントだけ計測された。本測定系において測定試料から放出される 1 本の 511 keV ガンマ線が 1% の確率で検出されるとき、<sup>11</sup>C の生成数を求めよ。ただし、<sup>11</sup>C の生成過程における小型サイクロトロンの照射時間及び測定におけるバックグラウンドは無視できるものとする。`
      }
    ]
  },

  {
    id: "desc-2023-ms-B",
    type: "descriptive",
    year: 2023,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2023年度 放射線計測学 問題B",
    theme: "発光現象を利用した固体線量計（RPL・OSL・TLD）",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "D. その他計測器",
    sub: "a. 熱蛍光線量計、d. 光刺激ルミネセンス線量計、e. 蛍光ガラス線量計",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "6. 放射線防護、管理実務" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 6. 放射線防護、管理実務 > D. 測定器 > a. 個人線量計",
    summary: "蛍光ガラス(RPL)・OSL・TLD各線量計の測定原理、個人線量計としての精度・エネルギー依存性・読取回数・フェーディング等の比較",
    stem: "発光現象を利用した固体線量計について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        charLimit: { target: 600, label: "3種×各200字程度" },
        prompt: `蛍光ガラス線量計、光刺激ルミネセンス線量計、熱蛍光線量計の測定原理について、それぞれ 200 字程度で説明せよ。`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `個人線量計としての蛍光ガラス線量計、光刺激ルミネセンス線量計、熱蛍光線量計について、測定精度、エネルギー依存性、読み取り回数、フェーディングの有無、前処置の有無、等の観点から比較せよ。`
      }
    ]
  },

  {
    id: "desc-2023-hp-A",
    type: "descriptive",
    year: 2023,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2023年度 保健物理学/放射線防護学 問題A",
    theme: "医療法施行規則における診療用放射線の安全管理",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "7. 防護関連規制",
    minor: "A. 法令",
    sub: "c. 医療法(施行規則)",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "7. 防護関連規制" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" },
      { subject: "Ⅸ 放射線関連法規および勧告/医療倫理", major: "2. 医療法及び同施行規則" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 8. 医療放射線防護、医療放射線管理 > B. 放射線診断 > f. 診断参考レベル; E. 方法 > d. 診断参考レベルの適用、f. 放射線診療従事者の教育; Ⅸ 放射線関連法規および勧告/医療倫理 > 2. 医療法及び同施行規則 > B. 施行規則 > j. 診療用放射線の安全利用",
    summary: "安全利用研修の対象職種と必須5項目、DRLを用いた線量管理の具体的手順（代表値決定、超過時対応、実施頻度）",
    stem: "医療法施行規則において、2020 年以降診療用放射線に係る安全管理が求められ、放射線診療に従事する者に対する安全利用のための研修、放射線診療を受ける者の被ばく線量の管理及び記録その他の診療用放射線の安全利用を目的とした改善のための方策の実施が求められている。以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g"],
        prompt: `放射線診療に従事する者に対する安全利用のための研修の対象となる職種に関して次の空欄（ a ）〜（ g ）に入る語句を記せ。
          <div class="q-list-box">
            （1）（ a ）責任者<br>
            （2）放射線診療を（ b ）する医師及び歯科医師<br>
            （3）（ c ）等を行う医師及び歯科医師<br>
            （4）（ d ）科医師<br>
            （5）（ e ）<br>
            （6）（ f ）等を取り扱う薬剤師<br>
            （7）放射線診療を受ける者への（ g ）等を実施する看護師等
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        blanks: ["h", "i", "j", "k", "l"],
        prompt: `研修の内容として必要な項目について、次の空欄（ h ）〜（ l ）に入る語句を記せ。
          <div class="q-list-box">
            （1）患者の（ h ）の基本的な考え方に関する事項<br>
            （2）放射線診療の（ i ）に関する事項<br>
            （3）患者の医療被ばくの防護の（ j ）に関する事項<br>
            （4）放射線の（ k ）その他の放射線診療に関する事例発生時の対応等に関する事項<br>
            （5）患者への（ l ）に関する事項
          </div>`
      },
      {
        num: 3,
        label: "設問3",
        prompt: `線量管理の具体的な手順について、①最適化の基準となる指標、②自施設の代表値の決定方法、③基準値より高かった際の対応方法と④実施の頻度を示せ。`
      }
    ]
  },

  {
    id: "desc-2023-hp-B",
    type: "descriptive",
    year: 2023,
    orderInYear: 10,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題B",
    title: "2023年度 保健物理学/放射線防護学 問題B",
    theme: "骨盤部X線撮影における生殖腺遮蔽具の廃止（NCRP声明）",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "8. 医療放射線防護、医療放射線管理",
    minor: "B. 放射線診断",
    sub: "c. 医療被ばく防護",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "8. 医療放射線防護、医療放射線管理" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "11. 患者被ばく線量の低減" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "7. 防護関連規制" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "3. 放射線の生物影響" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 11. 患者被ばく線量の低減 > B. 各種放射線検査; 7. 防護関連規制 > B. 国際ガイドライン、国内ガイドライン > a. 国際機関; 3. 放射線の生物影響 > C. リスク評価(遺伝的影響)",
    summary: "NCRP声明における生殖腺遮蔽廃止の科学的根拠、遮蔽具使用時の診療上の問題点、廃止実施時の患者・家族への説明準備事項",
    stem: "米国放射線防護審議会（NCRP）や AAPM 等から骨盤部 X 線撮影における生殖腺への遮蔽具を廃止する声明が 2021 年に出された。以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e"],
        prompt: `NCRP の声明で主張されている生殖腺遮蔽具を廃止する科学的な正当性について、次の空欄（ a ）〜（ e ）に入る語句を記せ。
          <div class="q-list-box">
            （1）（ a ）のリスクは、以前推定されていたよりもはるかに小さいと考えられている。<br>
            （2）最近の X 線撮影技術の進歩により、生殖腺防護が開始された 1950 年代より 90% 以上骨盤への線量が（ b ）した。<br>
            （3）（ c ）への線量は、遮蔽具により減衰されない体内の（ d ）による寄与が大きい。<br>
            （4）（ c ）の位置は（ e ）が大きく、ほとんどの状況で生殖腺遮蔽具の使用は被ばくによるリスクの（ b ）に大きく貢献しない。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `生殖腺の遮蔽具を使用する際の診療上の問題となる可能性のある事項を 2 点挙げよ。` },
      {
        num: 3,
        label: "設問3",
        blanks: ["f", "g", "h", "i"],
        prompt: `施設の方針として生殖腺遮蔽の廃止を実施する決定をした際の、患者やその家族への説明について施設で準備しておく事項について、次の空欄（ f ）〜（ i ）に入る語句を記せ。
          <div class="q-list-box">
            （1）検査前後に患者が見ることのできる、ガイドラインに準拠した（ f ）やメッセージ発信用資料を作成する。<br>
            （2）患者と介護者からの（ g ）とその回答について、まとめを箇条書きで作成しておく。<br>
            （3）患者等から質問を受けた際の対応者への案内の明確な（ h ）を定めておく。<br>
            （4）丁寧で効果的な（ i ）を行う。
          </div>`
      }
    ]
  },

  // =========================================================================
  // 2024年度 記述式 物理工学系試験問題（9題収録・保健物理問題B除く）
  // =========================================================================
  {
    id: "desc-2024-diag-A",
    type: "descriptive",
    year: 2024,
    orderInYear: 1,
    examSubject: "放射線診断物理学",
    problemLabel: "問題A",
    title: "2024年度 放射線診断物理学 問題A",
    theme: "コーンビームCTとX線フラットパネル検出器（FPD）",
    subject: "Ⅳ 放射線診断物理学",
    major: "1. X線撮影、透視装置",
    minor: "C. 画像センサ",
    sub: "d. FPD〈フラットパネルディテクタ、平面検出器〉",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "1. X線撮影、透視装置" },
      { subject: "Ⅳ 放射線診断物理学", major: "2. X線CT装置" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 2. X線CT装置 > A. X線CTの原理 > b. スキャン方式; B. X線検出器、データ収集系",
    summary: "ファンビーム/コーンビームCTとFPD分類の空欄補充、直接・間接変換型FPDの比較特徴、検出器ゲインによるダイナミックレンジ拡大手法",
    stem: "X線CT装置について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d"],
        prompt: `次の説明文の空欄（ a ）〜（ d ）に入る語句を記せ。
          <div class="desc-quote-box">
            ヘリカルCT撮影では、撮影時間と回転軸方向の空間分解能とが相対する関係にあり、これらを両立させるために、回転の高速化あるいは検出器の回転軸方向への多列化が進められた。検出器の多列化に伴いX線ビームの幅が広がり、X線ビームの形状は（ a ）状から（ b ）状に移行する。（ a ）状のX線ビームを用いる（ a ）ビームCTに対して、回転軸方向に広がりを持った（ b ）状のX線ビームを用いるものを（ b ）ビームCTと呼び、マルチスライスCTと区別する。（ b ）ビームCT装置は、放射線診断領域だけでなく放射線治療領域でも使用されている。（ b ）ビームCTでは、フラットパネル検出器を使用する場合があり、検出方法を大別すると（ c ）型と（ d ）型がある。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `X線フラットパネル検出器の（ c ）型と（ d ）型の検出方法を述べ、両者を比較した場合の特徴を述べよ。` },
      { num: 3, label: "設問3", prompt: `X線フラットパネル検出器のアナログデジタル変換器（ADC）のビット数の制限により、ダイナミックレンジは 12-14bit が多く使用されている。ダイナミックレンジを拡大するための検出器ゲインを利用した方法を述べよ。` }
    ]
  },

  {
    id: "desc-2024-diag-B",
    type: "descriptive",
    year: 2024,
    orderInYear: 2,
    examSubject: "放射線診断物理学",
    problemLabel: "問題B",
    title: "2024年度 放射線診断物理学 問題B",
    theme: "MRIの撮像法（スピンエコー法と高速スピンエコー法）",
    subject: "Ⅳ 放射線診断物理学",
    major: "3. MRI装置〈磁気共鳴画像診断装置〉",
    minor: "E. 撮像法",
    sub: "a. 基本的パルスシーケンス",
    allMajors: [
      { subject: "Ⅳ 放射線診断物理学", major: "3. MRI装置〈磁気共鳴画像診断装置〉" }
    ],
    relatedDetail: "Ⅳ 放射線診断物理学 > 3. MRI装置〈磁気共鳴画像診断装置〉 > B. 磁気共鳴信号 > c. 縦緩和〈T1緩和〉; G. 撮像時間と画質の関係; I. 比吸収率〈SAR〉",
    summary: "スピンエコー法のRFパルス・TR/TE・画像コントラスト、縦緩和時間T1の算出、高速スピンエコー法（FSE）の時間短縮原理と欠点3つ",
    stem: "MRIの撮像法について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g", "h"],
        prompt: `次の説明文の空欄（ a ）〜（ h ）に入る語句を記せ。
          <div class="desc-quote-box">
            スピンエコー法は、（ a ）パルスを印加後、（ b ）パルスを印加し磁場ひずみの影響を補正する。（ a ）パルスから次の（ a ）パルスまでの時間を（ c ）、（ a ）パルスからエコー信号受信までの時間を（ d ）という。エコー信号が最大となるように、（ b ）パルスは（ e ）の時間に印加される。（ c ）と（ d ）が共に長い場合、横緩和の影響が強調され（ f ）強調画像が得られる。（ c ）と（ d ）が共に短い場合、縦緩和の影響が強調され（ g ）強調画像が得られる。（ c ）が長く（ d ）が短い場合には、（ h ）強調画像が得られる。
          </div>`
      },
      { num: 2, label: "設問2", prompt: `（ a ）パルスを印加後 <i>t</i> [ms] で縦磁化が 50% まで回復する組織の縦緩和時間 [ms] を求めよ。` },
      { num: 3, label: "設問3", prompt: `スピンエコー法と比較して高速スピンエコー法で撮像時間が短縮される原理を説明せよ。` },
      { num: 4, label: "設問4", prompt: `スピンエコー法に対する高速スピンエコー法の欠点とその理由を合わせて3つ述べよ。` }
    ]
  },

  {
    id: "desc-2024-nm-A",
    type: "descriptive",
    year: 2024,
    orderInYear: 3,
    examSubject: "核医学物理学",
    problemLabel: "問題A",
    title: "2024年度 核医学物理学 問題A",
    theme: "核医学治療・標的アイソトープ治療（TRT）",
    subject: "Ⅴ 核医学物理学",
    major: "2. 放射性医薬品",
    minor: "D. 核医学治療",
    sub: "a. 治療核種、b. 標識化合物",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "2. 放射性医薬品" },
      { subject: "Ⅴ 核医学物理学", major: "1. 放射性同位元素" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 1. 放射性同位元素 > B. 壊変形式 > b. β壊変、c. γ線放射; Ⅰ 放射線物理学 > 3. 電離放射線 > F. 放射線物理量 > g. LET",
    summary: "131I内用療法で治療と診断が可能な原理、標的アイソトープ治療（TRT）の定義と具体例、核医学治療で望まれる放射線と理由",
    stem: "核医学治療について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `ヨウ素（<sup>131</sup>I）内用療法で治療と診断が可能である原理について述べよ。` },
      { num: 2, label: "設問2", prompt: `標的アイソトープ治療とは何か。具体例を挙げて答えよ。` },
      { num: 3, label: "設問3", prompt: `核医学治療で望まれる放射線は何か。その理由を含めて答えよ。` }
    ]
  },

  {
    id: "desc-2024-nm-B",
    type: "descriptive",
    year: 2024,
    orderInYear: 4,
    examSubject: "核医学物理学",
    problemLabel: "問題B",
    title: "2024年度 核医学物理学 問題B",
    theme: "動態解析と1・2組織コンパートメントモデル（Logan / Patlak）",
    subject: "Ⅴ 核医学物理学",
    major: "5. トレーサ動態、定量解析",
    minor: "B. コンパートメントモデル",
    sub: "a. 1・2組織コンパートメント",
    allMajors: [
      { subject: "Ⅴ 核医学物理学", major: "5. トレーサ動態、定量解析" }
    ],
    relatedDetail: "Ⅴ 核医学物理学 > 5. トレーサ動態、定量解析 > A. 代謝パラメータ、機能情報; B. コンパートメントモデル > c. 代謝トラッピング; C. 定量解析",
    summary: "動態解析の定義（100字以内）、1組織モデルの微分方程式・Logan解析、2組織モデルの微分方程式・Patlakプロット導出",
    stem: "核医学検査の動態解析とコンパートメントモデルについて以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        charLimit: { max: 100, label: "100文字以内" },
        prompt: `動態解析とは何か、100文字以内で説明せよ。`
      },
      { num: 2, label: "設問2", prompt: `時刻 <i>t</i> における動脈血漿、組織1の放射能濃度をそれぞれ <i>C</i><sub>a</sub>(<i>t</i>)、<i>C</i><sub>1</sub>(<i>t</i>)、動脈血漿から組織1、組織1から動脈血漿への移行速度定数をそれぞれ <i>K</i><sub>1</sub>、<i>k</i><sub>2</sub> とするとき、1組織コンパートメントモデルを図示し、<i>C</i><sub>1</sub>(<i>t</i>) の時間変化に関わる微分方程式を記せ。さらに、微分方程式を時刻 0 から <i>T</i> まで積分し、式を変形することにより、あるグラフの傾きから <i>K</i><sub>1</sub>/<i>k</i><sub>2</sub> を算出できることを示せ。また、この方法の名称を記せ。` },
      { num: 3, label: "設問3", prompt: `時刻 <i>t</i> における動脈血漿、組織1、組織2の放射能濃度をそれぞれ <i>C</i><sub>a</sub>(<i>t</i>)、<i>C</i><sub>1</sub>(<i>t</i>)、<i>C</i><sub>2</sub>(<i>t</i>)、動脈血漿から組織1、組織1から動脈血漿、組織1から組織2、組織2から組織1への移行速度定数をそれぞれ <i>K</i><sub>1</sub>、<i>k</i><sub>2</sub>、<i>k</i><sub>3</sub>、<i>k</i><sub>4</sub> とするとき、2組織コンパートメントモデルを図示し、<i>C</i><sub>1</sub>(<i>t</i>)、<i>C</i><sub>2</sub>(<i>t</i>) の時間変化に関わる微分方程式をそれぞれ記せ。さらに、<i>k</i><sub>4</sub> = 0 の場合、<i>C</i><sub>1</sub>(<i>t</i>) が一定になると、あるグラフの傾きから <i>K</i><sub>1</sub><i>k</i><sub>3</sub> / (<i>k</i><sub>2</sub> + <i>k</i><sub>3</sub>) を算出できることを示せ。また、この方法の名称を記せ。` }
    ]
  },

  {
    id: "desc-2024-rt-A",
    type: "descriptive",
    year: 2024,
    orderInYear: 5,
    examSubject: "放射線治療物理学",
    problemLabel: "問題A",
    title: "2024年度 放射線治療物理学 問題A",
    theme: "治療計画の最適化計算（評価関数J）とIMRT総合評価",
    subject: "Ⅵ 放射線治療物理学",
    major: "3. 治療計画手法、線量分布",
    minor: "B. 線量計算アルゴリズムと最適化",
    sub: "j. 線量最適化〈コスト関数、勾配法、知識ベース〉",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" },
      { subject: "Ⅵ 放射線治療物理学", major: "4. 物理学的QA/QC" }
    ],
    relatedDetail: "Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > D. 外部照射法、治療計画 > f. 強度変調放射線治療〈IMRT、VMAT、IMPT〉",
    summary: "ヘヴィサイド関数を用いたコスト関数Jの算出、3パターンの線量分布比較による最適計画選択、IMRT治療計画の総合評価視点3点",
    stem: `図1に治療計画装置で定義した標的およびリスク臓器1、2の位置を示す。標的およびリスク臓器1、2は、位置座標 (<i>i</i>, <i>j</i>) で示され、(2, 2)、(1, 2)、(2, 3) の位置に、それぞれ、標的、リスク臓器1、リスク臓器2を定義した。治療計画の最適化計算において、標的の線量が 70 Gy 以上、リスク臓器1の線量が 50 Gy 以下、リスク臓器2の線量が 30 Gy 以下となるように、以下のような評価関数 <i>J</i> を設定した。
      <div class="eq-block">
        <i>J</i> = 100 · (70 − <i>d</i><sub>2,2</sub>) · <i>H</i>(70 − <i>d</i><sub>2,2</sub>) + 10 · (<i>d</i><sub>1,2</sub> − 50) · <i>H</i>(<i>d</i><sub>1,2</sub> − 50) + 10 · (<i>d</i><sub>2,3</sub> − 30) · <i>H</i>(<i>d</i><sub>2,3</sub> − 30)
      </div>
      ここで、<i>d</i><sub><i>i</i>,<i>j</i></sub> は (<i>i</i>, <i>j</i>) における線量とし、<i>H</i>(<i>x</i>) は以下のようなヘヴィサイド関数である。
      <div class="eq-block">
        <i>H</i>(<i>x</i>) = 0 （<i>x</i> ≦ 0 のとき）、&nbsp;1 （<i>x</i> ＞ 0 のとき）
      </div>
      <table class="q-table opt-grid">
        <caption>図1　標的およびリスク臓器1、2の位置座標 (<i>i</i>, <i>j</i>)</caption>
        <tbody>
          <tr><td>(1, 1)</td><td class="cell-oar"><strong>(1, 2)</strong><br>リスク臓器1</td><td>(1, 3)</td></tr>
          <tr><td>(2, 1)</td><td class="cell-target"><strong>(2, 2)</strong><br>標的</td><td class="cell-oar"><strong>(2, 3)</strong><br>リスク臓器2</td></tr>
          <tr><td>(3, 1)</td><td>(3, 2)</td><td>(3, 3)</td></tr>
        </tbody>
      </table>`,
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        prompt: `以下の図のような線量分布となった場合の評価関数 <i>J</i> の値を求めよ。ただし、図の数値の単位は Gy である。
          <table class="q-table opt-grid">
            <tbody>
              <tr><td>35</td><td class="cell-oar">57.8</td><td>35</td></tr>
              <tr><td>57.8</td><td class="cell-target">70</td><td class="cell-oar">57.8</td></tr>
              <tr><td>35</td><td>57.8</td><td>35</td></tr>
            </tbody>
          </table>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `以下の図のような3つの線量分布のうち、最適化計算された結果として最も適当なのを理由とともに答えよ。ただし、図の数値の単位は Gy である。
          <div class="table-pair">
            <table class="q-table opt-grid"><caption>A</caption><tbody>
              <tr><td>35</td><td class="cell-oar">57.8</td><td>35</td></tr>
              <tr><td>57.8</td><td class="cell-target">70</td><td class="cell-oar">57.8</td></tr>
              <tr><td>35</td><td>57.8</td><td>35</td></tr>
            </tbody></table>
            <table class="q-table opt-grid"><caption>B</caption><tbody>
              <tr><td>35</td><td class="cell-oar">31.5</td><td>14</td></tr>
              <tr><td>84</td><td class="cell-target">70</td><td class="cell-oar">31.5</td></tr>
              <tr><td>56</td><td>84</td><td>35</td></tr>
            </tbody></table>
            <table class="q-table opt-grid"><caption>C</caption><tbody>
              <tr><td>42</td><td class="cell-oar">67.7</td><td>28</td></tr>
              <tr><td>65.3</td><td class="cell-target">70</td><td class="cell-oar">30.3</td></tr>
              <tr><td>42</td><td>67.7</td><td>28</td></tr>
            </tbody></table>
          </div>`
      },
      { num: 3, label: "設問3", prompt: `評価関数の値だけでは最適化された治療計画を臨床に用いてよいかどうか判断できない。強度変調放射線治療で作成された治療計画を総合的に評価する際に考えるべき点を3つ挙げよ。` }
    ]
  },

  {
    id: "desc-2024-rt-B",
    type: "descriptive",
    year: 2024,
    orderInYear: 6,
    examSubject: "放射線治療物理学",
    problemLabel: "問題B",
    title: "2024年度 放射線治療物理学 問題B",
    theme: "放射線治療中に発生する二次中性子（X線・陽子線）",
    subject: "Ⅵ 放射線治療物理学",
    major: "1. 放射線治療関連装置、放射線治療関連機器",
    minor: "B. ビーム搬送システムと調整システム",
    sub: "b. 電子線およびX線照射の調整、c. 重荷電粒子線照射の調整",
    allMajors: [
      { subject: "Ⅵ 放射線治療物理学", major: "1. 放射線治療関連装置、放射線治療関連機器" },
      { subject: "Ⅵ 放射線治療物理学", major: "3. 治療計画手法、線量分布" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅰ 放射線物理学 > 3. 電離放射線 > B. 電磁波と物質との相互作用 > f. 光核反応; Ⅵ 放射線治療物理学 > 3. 治療計画手法、線量分布 > D. 外部照射法、治療計画 > f. IMRT、i. 陽子線治療",
    summary: "リニアックX線の光核反応による二次中性子、3DCRTとIMRTの二次中性子線量比較、二重散乱体法とスキャニング法陽子線の比較",
    stem: "放射線治療中に発生する二次中性子について以下の設問に答えよ。",
    subQuestions: [
      { num: 1, label: "設問1", prompt: `電子線形加速器を利用したX線治療において二次中性子が発生した。その要因となる放射線と物質の相互作用の一例を説明せよ。なお、相互作用に関わる放射線の種類とエネルギー、および治療装置の構成部の名称とその材質についての言及を含めること。` },
      { num: 2, label: "設問2", prompt: `3DCRTとIMRTにおいて発生した二次中性子による患者への線量を比較したところ、IMRTの場合が大きかった。考えられる理由を説明せよ。なお、3DCRTとIMRTで同一のX線エネルギー、同一の標的であり、標的に対する治療放射線による線量は概ね同様であるものとする。` },
      { num: 3, label: "設問3", prompt: `二重散乱体法による陽子線治療において二次中性子が発生した。その要因となる放射線と物質の相互作用の一例を説明せよ。なお、相互作用に関わる放射線の種類、および治療装置の構成部の名称についての言及を含めること。` },
      { num: 4, label: "設問4", prompt: `二重散乱体法およびスキャニング法による陽子線治療において、二次中性子による患者への線量はどちらが少ないと考えられるか、理由とともに説明せよ。` }
    ]
  },

  {
    id: "desc-2024-ms-A",
    type: "descriptive",
    year: 2024,
    orderInYear: 7,
    examSubject: "放射線計測学",
    problemLabel: "問題A",
    title: "2024年度 放射線計測学 問題A",
    theme: "フィルム線量計の原理・netOD校正曲線・LET依存性",
    subject: "Ⅶ 放射線計測学",
    major: "2. 線量計測〈ドシメトリ〉",
    minor: "D. その他計測器",
    sub: "b. フィルム",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "2. 線量計測〈ドシメトリ〉" },
      { subject: "Ⅰ 放射線物理学", major: "3. 電離放射線" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 2. 線量計測〈ドシメトリ〉 > E. 線量計測 > c. トレーサビリティと校正; 4. データ処理 > A. 統計 > a. 不確かさ",
    summary: "ラジオグラフィック・ラジオクロミックフィルムの原理、netOD校正曲線係数と逆二乗則による線源位置計算、高LET粒子線に対するクエンチング",
    stem: "フィルムによる放射線計測について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e"],
        prompt: `次の説明文の空欄（ a ）〜（ e ）に入る語句を記せ。なお、（ d ）に関しては設問2の問題文にも共通の語句として使用されている。
          <div class="desc-quote-box">
            フィルム線量計は（ a ）処理を必要とするラジオグラフィックフィルムと（ a ）処理を必要としないラジオクロミックフィルムの2種類に大別される。ラジオグラフィックフィルムでは感光性が高いハロゲン化（ b ）の分解反応、ラジオクロミックフィルムでは放射線感受性が高いモノマーの（ c ）反応が利用される。放射線の吸収線量によって変化するフィルムの色合いは（ d ）と呼ばれる指標を用いて定量化される。なお、化学組成の違いからラジオクロミックフィルムはラジオグラフィックフィルムに比べてX線やガンマ線に対する（ e ）依存性が小さい。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        charLimit: { target: 80, label: "(3) 80文字程度" },
        prompt: `あるラジオクロミックフィルム（以下、フィルムとする。）の吸収線量 <i>D</i> [Gy] は非照射フィルムから照射フィルムへの（ d ）の変化量 netOD を用いると、以下の二次関数で表される。
          <div class="eq-block"><i>D</i> = <i>a</i> · netOD + <i>b</i> · netOD<sup>2</sup></div>
          ここで、<i>a</i> と <i>b</i> は放射線の種類やエネルギーに依存する定数である。<br>
          （1）<sup>60</sup>Co 点線源を用いてフィルムの吸収線量 <i>D</i> が 1 Gy と 7 Gy になるようガンマ線を照射したとき、フィルムの netOD はそれぞれ 0.1 と 0.5 であった。測定における不確かさが無視できるとき、校正曲線のパラメータ <i>a</i> と <i>b</i> の値を求めよ。<br>
          （2）<sup>60</sup>Co 点線源から十分離れた2つの異なる位置 (i) と (ii) にフィルムを設置し、2つのフィルムに同じ時間だけガンマ線を照射したところ次の測定結果が得られた。線質の変化や測定における不確かさが無視できるとき、<sup>60</sup>Co 点線源の設置位置 (<i>z</i>) を求めよ。<br>
          　(i) 基準位置 (<i>z</i> = 0 cm) に設置したフィルムの netOD は 0.6<br>
          　(ii) (i) よりも線源から 200 cm 離れた位置 (<i>z</i> = −200 cm) に設置したフィルムの netOD は 0.1<br>
          （3）実際の測定には様々な不確かさが存在するため、(1) のようにフィルムの校正曲線を決定することは適切ではない。どのような線量点を選択し、どのような方法で校正曲線のパラメータを決定するべきか。80文字程度で説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        charLimit: { target: 60, label: "60文字程度" },
        prompt: `低エネルギーの陽子線や炭素線を設問2と同じフィルムに照射する。<sup>60</sup>Co 線源由来のガンマ線と同じ吸収線量が付与されたとき、フィルムの netOD はガンマ線照射時と比べてどのような値になるか。理由を含めて60文字程度で説明せよ。`
      }
    ]
  },

  {
    id: "desc-2024-ms-B",
    type: "descriptive",
    year: 2024,
    orderInYear: 8,
    examSubject: "放射線計測学",
    problemLabel: "問題B",
    title: "2024年度 放射線計測学 問題B",
    theme: "シンチレーション検出器の特性・波形弁別・ホスウィッチ検出器",
    subject: "Ⅶ 放射線計測学",
    major: "3. 放射計測〈ラジオメトリ〉",
    minor: "B. 計測器",
    sub: "d. シンチレーション検出器",
    allMajors: [
      { subject: "Ⅶ 放射線計測学", major: "3. 放射計測〈ラジオメトリ〉" }
    ],
    relatedDetail: "Ⅶ 放射線計測学 > 3. 放射計測〈ラジオメトリ〉 > A. 検出効率、分解能 > a. 検出効率、b. 時間分解能・エネルギー分解能",
    summary: "無機・有機シンチレータ分類と特性の空欄補充、発光減衰時間を利用した波形弁別法（200字）、ホスウィッチ検出器の原理と応用例（300字）",
    stem: "シンチレーション検出器の特性について以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g"],
        prompt: `次の説明文の空欄（ a ）〜（ g ）に入る語句を記せ。
          <div class="desc-quote-box">
            シンチレーション検出器は放射線によって発光するシンチレータと光電変換素子を組み合わせた放射線測定装置である。シンチレータは大別して無機物系シンチレータと有機物系シンチレータがあり、無機物系シンチレータには NaI(Tl) に代表される（ a ）系シンチレータ、BGO に代表される（ b ）系シンチレータ、ZnS(Ag) に代表される（ c ）系シンチレータなどが含まれる。また、有機物系シンチレータとしては（ d ）などが含まれる。一般的に、（ a ）シンチレータは発光量が（ e ）、（ b ）シンチレータは高密度・高原子番号で検出効率が（ f ）、有機物系シンチレータは発光減衰時間が（ g ）、タイミング測定に適しているなどの特徴がある。
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        charLimit: { target: 200, label: "200字程度" },
        prompt: `シンチレーション検出器では、発光減衰時間の違いを利用して放射線の種類を弁別する方法が良く用いられる。具体的なシンチレータ名、弁別できる放射線の種類、弁別方法について200字程度で説明せよ。`
      },
      {
        num: 3,
        label: "設問3",
        charLimit: { target: 300, label: "300字程度" },
        prompt: `ホスウィッチ（Phoswich）検出器の原理と、その技術を応用した具体例について300字程度で説明せよ。`
      }
    ]
  },

  {
    id: "desc-2024-hp-A",
    type: "descriptive",
    year: 2024,
    orderInYear: 9,
    examSubject: "保健物理学/放射線防護学",
    problemLabel: "問題A",
    title: "2024年度 保健物理学/放射線防護学 問題A",
    theme: "RI規制法における放射線測定器の信頼性確保と校正",
    subject: "Ⅲ 保健物理学/放射線防護学",
    major: "6. 放射線防護、管理実務",
    minor: "D. 測定器",
    sub: "e. 校正",
    allMajors: [
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "6. 放射線防護、管理実務" },
      { subject: "Ⅲ 保健物理学/放射線防護学", major: "7. 防護関連規制" }
    ],
    relatedDetail: "Ⅲ 保健物理学/放射線防護学 > 7. 防護関連規制 > A. 法令 > b. 放射性同位元素等規制法、c. 医療法(施行規則); Ⅶ 放射線計測学 > 2. 線量計測 > E. 線量計測 > c. トレーサビリティと校正",
    summary: "RI規制法におけるISO/IEC 17025と点検・校正要件の空欄補充、RI規制法の対象外となる医療機器3種類、校正の定義と方法",
    stem: "放射性同位元素等規制法施行規則（RI規制法）において、放射線測定器（サーベイメータ等）の信頼性の確保が求められている。以下の設問に答えよ。",
    subQuestions: [
      {
        num: 1,
        label: "設問1",
        blanks: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m"],
        prompt: `放射線測定器の信頼性確保の目的と外部被ばく線量の測定に関する対応に関して次の（ a ）から（ m ）の空欄を埋めよ。
          <div class="desc-quote-box">
            （ a ）被ばく線量に対しては許可届出使用者等に対し、ISO/IEC 17025 に基づく認定を受けた（ b ）線量測定サービス提供者を利用するか、同等の（ c ）を確保した測定により、その（ d ）を許可届出使用者等の下で一貫して管理させ、IAEAの安全基準に沿った規制機関による測定の（ c ）管理の要件の規定とその遵守を確認する、（ e ）や内部被ばく線量についてはその信頼性を許可届出使用者等の下で一貫して管理させることとし、放射線測定器の（ f ）及び校正等（調達する場合を含む）を適切に行う。
          </div>
          <div class="table-scroll">
            <table class="q-table desc-wide-table">
              <thead>
                <tr><th>対象分類</th><th>対象</th><th>主な測定器</th><th>改正後の対応</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td rowspan="2">個人の（ a ）被ばく線量</td>
                  <td>（ g ）</td>
                  <td>個人線量計（受動型）、TLD など</td>
                  <td>ISO/IEC 17025 に基づく認定を取得した機関による測定が必要</td>
                </tr>
                <tr>
                  <td>（ h ）</td>
                  <td>（ j ）、TLD など</td>
                  <td>上記認定機関による測定、または（ f ）及び校正を、（ m ）年ごとに適切に組み合わせ実施（100 μSv 以下は例外有り）</td>
                </tr>
                <tr>
                  <td rowspan="3">（ e ）</td>
                  <td>空間線量率</td>
                  <td>（ k ）・NaI(Tl)・中性子サーベイメータ、エリアモニタなど</td>
                  <td rowspan="3">（ f ）及び校正を、（ m ）年ごとに適切に組み合わせて実施</td>
                </tr>
                <tr>
                  <td>（ i ）</td>
                  <td>GMサーベイメータ、液シン、ハンドフットクロスモニタなど</td>
                </tr>
                <tr>
                  <td>排気中濃度</td>
                  <td>ガスモニタ、（ l ）など</td>
                </tr>
              </tbody>
            </table>
          </div>`
      },
      {
        num: 2,
        label: "設問2",
        prompt: `RI規制法の<u>対象外</u>となる医療機器を3種類挙げよ。
          <div class="q-list-box">
            （ア）エックス線装置<br>
            （イ）診療用高エネルギー放射線発生装置<br>
            （ウ）診療用粒子線照射装置<br>
            （エ）診療用放射線照射装置<br>
            （オ）診療用放射線照射器具（*体内に挿入されたもの）<br>
            （カ）診療用放射性同位元素<br>
            （キ）放射性同位元素診療機器
          </div>`
      },
      { num: 3, label: "設問3", prompt: `RI規制法における放射線測定器の校正とは何をすることか、また校正の方法を説明せよ。` }
    ]
  }
);
