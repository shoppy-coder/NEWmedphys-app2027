// 2020年度 医学物理士認定試験 多肢選択式 物理工学系試験問題（全90問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;
  const B = (t) => `<span class="blank">${t}</span>`;

  const questions = [
    // page 31 (Q1-Q4)
    {
      year: 2020, number: 1, selectCount: 1,
      text: "方位角 <i>θ</i> の方向で微小角 <i>δθ</i> が形成する立体角はどれか。",
      choices: {
        a: "<i>π</i> sin <i>θ</i> <i>δθ</i>",
        b: "2<i>π</i> cos <i>θ</i> <i>δθ</i>",
        c: "2<i>π</i> sin <i>θ</i> <i>δθ</i>",
        d: "<i>π</i> sin <i>θ</i>(1 + cos<sup>2</sup> <i>θ</i>) <i>δθ</i>",
        e: "2<i>π</i> sin <i>θ</i>(1 + cos<sup>2</sup> <i>θ</i>) <i>δθ</i>"
      }
    },
    {
      year: 2020, number: 2, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。<br>ただし、プランク定数を <i>h</i> とする。",
      choices: {
        a: "光子は運動量を持たない。",
        b: "陽電子は負の質量を持つ。",
        c: "中性子の反粒子は存在しない。",
        d: "振動数 <i>ν</i> の光子のエネルギーは <i>hν</i> である。",
        e: "運動量 <i>p</i> の粒子のド・ブロイ波長は <i>h</i> / <i>p</i> である。"
      }
    },
    {
      year: 2020, number: 3, selectCount: 1,
      text: "単位 [Pa] と等しいのはどれか。",
      choices: {
        a: "kg m<sup>−3</sup>",
        b: "kg m s<sup>−1</sup>",
        c: "kg m s<sup>−2</sup>",
        d: "kg m<sup>2</sup> s<sup>−2</sup>",
        e: "kg m<sup>−1</sup> s<sup>−2</sup>"
      }
    },
    {
      year: 2020, number: 4, selectCount: 2,
      text: "電子軌道について正しいのはどれか。2つ選べ。",
      choices: {
        a: "3d 軌道は 5 つの軌道で構成される。",
        b: "4s 軌道は 3d 軌道よりエネルギー準位が高い。",
        c: "3p 軌道は 2p 軌道より多くの電子を収容できる。",
        d: "4s 軌道は主量子数 4、方位量子数 0 の軌道である。",
        e: "副殻間のエネルギー準位の差は外側ほど大きくなる。"
      }
    },
    // page 32 (Q5-Q7)
    {
      year: 2020, number: 5, selectCount: 2,
      text: "光子と物質との相互作用で正しいのはどれか。2つ選べ。",
      choices: {
        a: "1 MeV の光子の質量減弱係数は電子対生成によるものが最大である。",
        b: "1 MeV の光子の線減弱係数は反応する物質によらずにほぼ一定である。",
        c: "光核反応で放出される中性子の運動エネルギーは連続スペクトルを示す。",
        d: "光電効果で発生する光電子の運動エネルギーは入射光子エネルギーより大きい。",
        e: "相互作用後に放出されるオージェ電子の運動エネルギーは線スペクトルを示す。"
      }
    },
    {
      year: 2020, number: 6, selectCount: 1,
      text: "コンプトン散乱するとき散乱光子のエネルギーはどれか。<br>ただし、入射光子の振動数を <i>ν</i>、プランク定数を <i>h</i>、電子の質量を <i>m</i>、散乱角を <i>θ</i> とする。",
      choices: {
        a: "<i>hν</i>(1 − cos <i>θ</i>)",
        b: `${F("<i>hν</i>", "<i>mc</i><sup>2</sup>")}(1 + sin <i>θ</i>)`,
        c: `${F("<i>hν</i>", "<i>mc</i><sup>2</sup>")}(1 + cos <i>θ</i>)`,
        d: F("<i>hν</i>", `1 + ${F("<i>hν</i>", "<i>mc</i><sup>2</sup>")}(1 − cos <i>θ</i>)`),
        e: F("<i>hν</i>", `1 − ${F("<i>hν</i>", "<i>mc</i><sup>2</sup>")}(1 + cos <i>θ</i>)`)
      }
    },
    {
      year: 2020, number: 7, selectCount: 1,
      text: "光子と物質との相互作用で正しいのはどれか。",
      choices: {
        a: "光核反応にはしきい値が存在しない。",
        b: "光電効果の起こる確率は物質の原子番号に依存する。",
        c: "レイリー散乱は自由電子による光子の散乱現象である。",
        d: "トムソン散乱では散乱光子エネルギーは入射光子エネルギーより小さい。",
        e: "コンプトン端は光子の散乱角が 0° の反跳電子の最大エネルギーに相当する。"
      }
    },
    // page 33 (Q8-Q11)
    {
      year: 2020, number: 8, selectCount: 1,
      text: "中性子について正しいのはどれか。",
      choices: {
        a: "陽子より軽い。",
        b: "自由中性子は β<sup>+</sup>壊変する。",
        c: "<sup>60</sup>Co からの γ 線と Be との反応で発生する。",
        d: "非弾性散乱のしきいエネルギーは魔法数の核で大きい。",
        e: "陽子との 1 回の弾性散乱により運動エネルギーが平均 1/4 に減少する。"
      }
    },
    {
      year: 2020, number: 9, selectCount: 1,
      text: "1 個の <sup>235</sup>U の核分裂に伴うエネルギー放出で最大になるのはどれか。",
      choices: {
        a: "即発 γ 線のエネルギーの総和",
        b: "中性子の運動エネルギーの総和",
        c: "分裂片の運動エネルギーの総和",
        d: "分裂片からの γ 線のエネルギーの総和",
        e: "分裂片からの β 線の運動エネルギーの総和"
      }
    },
    {
      year: 2020, number: 10, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "質量衝突阻止能は物質の電子密度に比例する。",
        b: "200 MeV の陽子の水中飛程は約 10 g cm<sup>−2</sup> である。",
        c: "<sup>235</sup>U の核分裂で発生する中性子は平均 1.5 個である。",
        d: "原子炉内のチェレンコフ光は核分裂で生成される中性子による。",
        e: "10 MeV の電子が <sub>82</sub>Pb に入射すると運動エネルギーの約 1/2 が制動放射で減少する。"
      }
    },
    {
      year: 2020, number: 11, selectCount: 1,
      text: "20 MeV の <sup>4</sup>He に対する物質の衝突阻止能を <i>S</i><sub>a</sub>、10 MeV の <sup>1</sup>H に対する同一物質の衝突阻止能を <i>S</i><sub>b</sub> とすると、<i>S</i><sub>a</sub> / <i>S</i><sub>b</sub> はどれか。",
      choices: { a: "2", b: "4", c: "6", d: "8", e: "10" }
    },
    // page 34 (Q12-Q15)
    {
      year: 2020, number: 12, selectCount: 1,
      text: "原子核壊変について正しいのはどれか。",
      choices: {
        a: "平均寿命は半減期の log<sub>e</sub>2 倍である。",
        b: "平均寿命と壊変定数の積は log<sub>e</sub>2 である。",
        c: "分岐壊変する核の半減期は部分半減期の総和に等しい。",
        d: "壊変せずに残っている原子核数は放射能と平均寿命の積に等しい。",
        e: "親核の壊変定数が娘核の壊変定数よりも十分に大きいと放射平衡が成立する。"
      }
    },
    {
      year: 2020, number: 13, selectCount: 1,
      text: "磁束密度 <i>B</i> [T] の静磁場中で磁気回転比 <i>γ</i> [Hz T<sup>−1</sup>] の原子核が示す共鳴周波数 [Hz] はどれか。",
      choices: {
        a: "<i>γ B</i>",
        b: "<i>γ</i> / <i>B</i>",
        c: "2<i>πγ B</i>",
        d: "<i>γB</i> / (2<i>π</i>)",
        e: "<i>B</i> / (2<i>πγ</i>)"
      }
    },
    {
      year: 2020, number: 14, selectCount: 1,
      text: "物質の音響インピーダンスはどれか。<br>ただし、物質中の音速を <i>c</i>、物質の密度を <i>ρ</i>、物質の体積弾性率を <i>K</i> とする。",
      choices: {
        a: "<i>ρc</i>",
        b: "<i>ρK</i>",
        c: "<i>c</i> / <i>ρ</i>",
        d: "<i>K</i> / <i>ρ</i>",
        e: "<i>Kc</i> / <i>ρ</i>"
      }
    },
    {
      year: 2020, number: 15, selectCount: 1,
      text: "超音波について正しいのはどれか。",
      choices: {
        a: "周波数は 20 Hz 〜 20 kHz である。",
        b: "周波数が大きいほど伝播速度が大きくなる。",
        c: "固体中では縦波および横波として伝播する。",
        d: "媒質中での伝播は Maxwell 方程式で表される。",
        e: "媒質の密度が大きいほど伝播速度が大きくなる。"
      }
    },
    // page 35 (Q16-Q19)
    {
      year: 2020, number: 16, selectCount: 1,
      text: "離散確率分布はどれか。",
      choices: {
        a: "<i>t</i> 分布",
        b: "<i>F</i> 分布",
        c: "二項分布",
        d: "正規分布",
        e: "ラプラス分布"
      }
    },
    {
      year: 2020, number: 17, selectCount: 1,
      text: "正規分布において半値全幅 (FWHM) 内の累積確率に最も近いのはどれか。",
      choices: { a: "0.50", b: "0.68", c: "0.76", d: "0.89", e: "0.95" }
    },
    {
      year: 2020, number: 18, selectCount: 1,
      text: "正規分布を想定したとき、拡張不確かさの包含係数で妥当なのはどれか。",
      choices: { a: "0", b: "1", c: "2", d: "3", e: "4" }
    },
    {
      year: 2020, number: 19, selectCount: 1,
      text: "“academic”という単語中で ’a’ の情報量 [bit] はどれか。",
      choices: { a: "0.25", b: "0.5", c: "1.0", d: "2.0", e: "2.5" }
    },
    // page 36 (Q20-Q23)
    {
      year: 2020, number: 20, selectCount: 2,
      text: "統計学の検定法で正しいのはどれか。2つ選べ。",
      choices: {
        a: "<i>χ</i><sup>2</sup> 検定は相対的頻度の検定に利用される。",
        b: "医学分野では有意水準は 5.0 がよく用いられる。",
        c: "差がないことを証明する帰無仮説に基づいている。",
        d: "<i>t</i> 検定は正規分布に従う2群の平均値の有意差をみる。",
        e: "Wilcoxon 検定は一対の標本によるパラメトリック検定法である。"
      }
    },
    {
      year: 2020, number: 21, selectCount: 1,
      text: "放射線障害の歴史の中で時計の文字盤に使われて塗料を塗る作業の従事者に障害発生を引き起こした放射性核種はどれか。",
      choices: {
        a: "ヨウ素",
        b: "コバルト",
        c: "セシウム",
        d: "ラジウム",
        e: "プルトニウム"
      }
    },
    {
      year: 2020, number: 22, selectCount: 1,
      text: "国際連合に所属していないのはどれか。",
      choices: { a: "ILO", b: "WHO", c: "IAEA", d: "ICRP", e: "UNSCEAR" }
    },
    {
      year: 2020, number: 23, selectCount: 1,
      text: "バックグラウンドの中で世界一人当たり平均で最大の被ばく源はどれか。",
      choices: {
        a: "ウラン",
        b: "ラドン",
        c: "セシウム",
        d: "ラジウム",
        e: "トリチウム"
      }
    },
    // page 37 (Q24-Q27)
    {
      year: 2020, number: 24, selectCount: 1,
      text: "ICRP Publication 103 における遺伝性影響に対する全集団の名目リスク係数 [10<sup>−2</sup> / Sv] はどれか。",
      choices: { a: "0.2", b: "0.5", c: "1.5", d: "3.0", e: "5.5" }
    },
    {
      year: 2020, number: 25, selectCount: 1,
      text: "周辺線量当量と<u>関係がない</u>のはどれか。",
      choices: {
        a: "拡張場",
        b: "整列場",
        c: "ICRU 球",
        d: "サーベイメータ",
        e: "ICRU スラブファントム"
      }
    },
    {
      year: 2020, number: 26, selectCount: 1,
      text: "ICRP Publication 103 で、骨髄（赤色骨髄）・結腸・肺・胃・乳房の組織加重係数の和はどれか。",
      choices: { a: "0.37", b: "0.48", c: "0.52", d: "0.56", e: "0.60" }
    },
    {
      year: 2020, number: 27, selectCount: 1,
      text: "緊急時被ばく状況に用いられるのはどれか。",
      choices: {
        a: "線量限度",
        b: "参考レベル",
        c: "線量拘束値",
        d: "線量拘束値と線量限度",
        e: "参考レベルと線量拘束値"
      }
    },
    // page 38 (Q28-Q31)
    {
      year: 2020, number: 28, selectCount: 1,
      text: "個人線量計で光アニーリングをするのはどれか。",
      choices: {
        a: "TLD",
        b: "OSLD",
        c: "RPLD",
        d: "ポケット線量計",
        e: "フィルムバッジ"
      }
    },
    {
      year: 2020, number: 29, selectCount: 2,
      text: "Size-Specific Dose Estimates（SSDE）の計算に用いられる数値はどれか。2つ選べ。",
      choices: {
        a: "身長",
        b: "年齢",
        c: "DLP",
        d: "CTDI<sub>vol</sub>",
        e: "体幹部の長径"
      }
    },
    {
      year: 2020, number: 30, selectCount: 1,
      text: "ホールボディカウンタで測定可能な核種はどれか。",
      choices: {
        a: "<sup>3</sup>H",
        b: "<sup>90</sup>Sr",
        c: "<sup>137</sup>Cs",
        d: "<sup>235</sup>U",
        e: "<sup>241</sup>Am"
      }
    },
    {
      year: 2020, number: 31, selectCount: 2,
      text: "乳房 X 線撮影で正しいのはどれか。2つ選べ。",
      choices: {
        a: "圧迫板を使用すると散乱 X 線の発生量が増加する。",
        b: "K 殻吸収端フィルタを使用すると高エネルギーの X 線を濾過できる。",
        c: "X 線管を陽極が胸壁側になるように配置するとヒール効果を有効利用できる。",
        d: "Mo の代わりに Rh をターゲットに使用すると特性 X 線のエネルギーが低下する。",
        e: "放射窓の材質として硬質ガラスの代わりに Be を使用すると低エネルギーの X 線の透過率を高くできる。"
      }
    },
    // page 39 (Q32-Q35)
    {
      year: 2020, number: 32, selectCount: 1,
      text: "X 線画像の被写体コントラストに<u>影響しない</u>のはどれか。",
      choices: {
        a: "入射 X 線量",
        b: "被写体の厚さ",
        c: "被写体の密度",
        d: "入射 X 線の波長",
        e: "被写体の実効原子番号"
      }
    },
    {
      year: 2020, number: 33, selectCount: 1,
      text: "硬組織の CT 値で正しいのはどれか。",
      choices: {
        a: "管電圧を高くすると低下する。",
        b: "管電流を大きくすると低下する。",
        c: "線質硬化現象によって上昇する。",
        d: "ウィンドウ値を高くすると上昇する。",
        e: "スキャン速度を速くすると低下する。"
      }
    },
    {
      year: 2020, number: 34, selectCount: 1,
      text: "X 線 CT のアーチファクトで、デュアルエネルギースキャンの応用で低減できるのはどれか。",
      choices: {
        a: "メタルアーチファクト",
        b: "リングアーチファクト",
        c: "ヘリカルアーチファクト",
        d: "モーションアーチファクト",
        e: "エリアシングアーチファクト"
      }
    },
    {
      year: 2020, number: 35, selectCount: 1,
      text: "MRI について正しいのはどれか。",
      choices: {
        a: "T1 強調画像は T2 強調画像より撮影時間が長い。",
        b: "マルチエコー法で同時に T1 強調画像と T2 強調画像が得られる。",
        c: "マルチスライス法で同時に軸位断像、矢状断像、冠状断像が得られる。",
        d: "グラディエントエコー法はスピンエコー法より小さなフリップ角を用いる。",
        e: "高速スピンエコー法でスピンエコー法より空間分解能の高い画像が得られる。"
      }
    },
    // page 40 (Q36-Q39)
    {
      year: 2020, number: 36, selectCount: 1,
      text: "強磁性体はどれか。",
      choices: {
        a: "Ag",
        b: "Au",
        c: "Co",
        d: "Fe<sup>3+</sup>",
        e: "Gd<sup>3+</sup>"
      }
    },
    {
      year: 2020, number: 37, selectCount: 1,
      text: "超音波診断装置で正しいのはどれか。",
      choices: {
        a: "音響レンズは方位分解能を向上させる。",
        b: "ビーム幅が狭いほど距離分解能が向上する。",
        c: "超音波の波長が短いほど吸収減衰が大きくなる。",
        d: "音源が小さいほど指向性の高い超音波ビームが得られる。",
        e: "媒質の音響インピーダンスが高いほど反射強度が強くなる。"
      }
    },
    {
      year: 2020, number: 38, selectCount: 2,
      text: "超音波の振動子として利用される圧電材料はどれか。2つ選べ。",
      choices: {
        a: "ニオブチタン",
        b: "チタン酸ジルコン酸鉛",
        c: "二ホウ化マグネシウム",
        d: "ポリフッ化ビニリデン",
        e: "テルビウム活性酸硫化ガドリニウム"
      }
    },
    {
      year: 2020, number: 39, selectCount: 1,
      text: "日本画像医療システム工業会の「医用画像表示用モニタの品質管理に関するガイドライン」（JESRA X-0093*B<sup>−2017</sup>）で<u>誤っている</u>のはどれか。",
      choices: {
        a: "色度均一性は目視で評価する。",
        b: "医用モニタの管理グレードを3つに分類している。",
        c: "全体評価試験の判定用臨床画像は医療機関で設定できる。",
        d: "グレースケール評価試験のテストパターンとして TG18-QC パターンを用いる。",
        e: "コントラスト応答試験は、階調特性が DICOM-GSDF に準拠しているかどうかを評価する。"
      }
    },
    // page 41 (Q40-Q42)
    {
      year: 2020, number: 40, selectCount: 2,
      text: "MRI の品質管理項目（JIS Z 4952）で、日々の不変性試験を実施する項目はどれか。2つ選べ。",
      choices: {
        a: "均一性",
        b: "空間分解能",
        c: "スライス厚",
        d: "信号対雑音比",
        e: "ゴーストアーチファクト"
      }
    },
    {
      year: 2020, number: 41, selectCount: 2,
      text: "PET 装置に用いられる光検出器（受光素子）はどれか。2つ選べ。",
      choices: { a: "Ge", b: "APD", c: "BGO", d: "LSO", e: "PMT" }
    },
    {
      year: 2020, number: 42, selectCount: 1,
      text: "RI ジェネレータの親核種の半減期が最も長いのはどれか。",
      choices: {
        a: "<sup>62</sup>Cu",
        b: "<sup>68</sup>Ga",
        c: "<sup>81m</sup>Kr",
        d: "<sup>82</sup>Rb",
        e: "<sup>99m</sup>Tc"
      }
    },
    // page 42 (Q43-Q46)
    {
      year: 2020, number: 43, selectCount: 1,
      text: "100 MBq の <sup>99m</sup>Tc-スズコロイドを注射し、70%のコロイドが肝臓に貪食されたとする。薬剤の生理的排出が無視できる場合、肝臓の累積放射能 [MBq s] はどれか。",
      choices: {
        a: "2.52×10<sup>5</sup>",
        b: "1.05×10<sup>6</sup>",
        c: "1.51×10<sup>6</sup>",
        d: "2.18×10<sup>6</sup>",
        e: "3.63×10<sup>6</sup>"
      }
    },
    {
      year: 2020, number: 44, selectCount: 1,
      text: "内用療法で利用される放射線で正しいのはどれか。",
      choices: {
        a: "α 線は低 LET 放射線である。",
        b: "β 線は高 LET 放射線である。",
        c: "オージェ電子は高 LET 放射線である。",
        d: "α 線の組織内の飛程は 1 nm 程度である。",
        e: "オージェ電子の組織内の飛程は 2 mm 程度である。"
      }
    },
    {
      year: 2020, number: 45, selectCount: 1,
      text: "PET 装置の偶発同時計数率と比例関係にあるのはどれか。",
      choices: {
        a: "感度",
        b: "計測時間",
        c: "放射能濃度",
        d: "散乱同時計数",
        e: "同時計数時間幅"
      }
    },
    {
      year: 2020, number: 46, selectCount: 1,
      text: "JESRA によるガンマカメラの性能評価法（2017 年版）の項目で<u>誤っている</u>のはどれか。",
      choices: {
        a: "感度",
        b: "均一性",
        c: "直線性",
        d: "粒状性",
        e: "空間分解能"
      }
    },
    // page 43 (Q47-Q49)
    {
      year: 2020, number: 47, selectCount: 1,
      text: "NEMA の全身用 PET 装置性能評価法（2012 年版あるいは 2018 年版）で散乱フラクション測定に用いられるのはどれか。",
      choices: {
        a: "<sup>22</sup>Na 点状線源",
        b: "<sup>137</sup>Cs 線状源線",
        c: "<sup>68</sup>Ge / <sup>68</sup>Ga 線状線源",
        d: "円筒水ファントム",
        e: "樹脂円柱ファントム"
      }
    },
    {
      year: 2020, number: 48, selectCount: 1,
      text: "SPECT 装置で直径 300 mm の円柱ファントムを拡大率 1 倍、マトリクスサイズ 128×128、画素サイズ 4 mm×4 mm で収集したい。最適なサンプリング角度 [度] はどれか。",
      choices: { a: "3", b: "5", c: "8", d: "10", e: "15" }
    },
    {
      year: 2020, number: 49, selectCount: 1,
      text: "コンプトンカメラで正しいのはどれか。",
      choices: {
        a: "同時計数を必要とする。",
        b: "コリメータを必要とする。",
        c: "光学的レンズを使用する。",
        d: "PET 装置よりも感度が高い。",
        e: "X 線 CT 装置よりも空間分解能が高い。"
      }
    },
    // page 44 (Q50-Q53)
    {
      year: 2020, number: 50, selectCount: 1,
      text: "SPECT における逐次近似画像再構成法の特徴で<u>誤っている</u>のはどれか。",
      choices: {
        a: "FBP 法より計算時間が長い。",
        b: "ART 法は雑音特性が優れている。",
        c: "投影データから元の画像を求める逆問題である。",
        d: "MLEM 法はポアソン分布に従い定式化されている。",
        e: "OSEM 法では投影データをサブセットに分割して収束を速める。"
      }
    },
    {
      year: 2020, number: 51, selectCount: 1,
      text: "中性子捕捉療法におけるホウ素と熱中性子の主な反応はどれか。",
      choices: {
        a: "<sup>10</sup>B (n, p) <sup>10</sup>Be",
        b: "<sup>10</sup>B (n, 2n) <sup>9</sup>B",
        c: "<sup>10</sup>B (n, α) <sup>7</sup>Li",
        d: "<sup>11</sup>B (n, 2n) <sup>10</sup>B",
        e: "<sup>11</sup>B (n, α) <sup>8</sup>Li"
      }
    },
    {
      year: 2020, number: 52, selectCount: 1,
      text: "放射線治療で使用する密封小線源で比放射能が最も小さいのはどれか。",
      choices: {
        a: "<sup>60</sup>Co",
        b: "<sup>125</sup>I",
        c: "<sup>137</sup>Cs",
        d: "<sup>192</sup>Ir",
        e: "<sup>198</sup>Au"
      }
    },
    {
      year: 2020, number: 53, selectCount: 2,
      text: "三次元水ファントムシステムによる線量分布取得で正しいのはどれか。2つ選べ。",
      choices: {
        a: "リファレンス線量計は水中に配置する。",
        b: "電離箱では測定深は実効中心とする。",
        c: "スキャン速度を遅くするとノイズは増加する。",
        d: "PDD の測定では浅部から深部へスキャンする。",
        e: "電離箱サイズによる体積効果を考慮して電離箱を選択する。"
      }
    },
    // page 45 (Q54)
    {
      year: 2020, number: 54, selectCount: 1,
      text: "図に肺腫瘍を伴う CT 画像を示す。a + b + c の水等価長 [cm] はどれか。<br>ただし、a = 4.0 cm、b = 5.0 cm、c = 1.5 cm で、密度は胸壁 1.0 g / cm<sup>3</sup>、肺野 0.4 g / cm<sup>3</sup>、腫瘍 0.9 g / cm<sup>3</sup> とする。",
      figure: "2020-54",
      choices: { a: "4.20", b: "4.95", c: "7.35", d: "9.45", e: "10.50" }
    },
    // page 46 (Q55-Q56)
    {
      year: 2020, number: 55, selectCount: 1,
      text: "図に電子線の深部線量分布曲線を示す。正しいのはどれか。",
      figure: "2020-55",
      choices: {
        a: "<i>R</i><sub>50</sub> は 22 mm である。",
        b: "校正深は 12 mm である。",
        c: "実用飛程は 35 mm である。",
        d: "制動放射線の混入は 5%である。",
        e: "平均入射エネルギーは 8 MeV 程度である。"
      }
    },
    {
      year: 2020, number: 56, selectCount: 2,
      text: "放射線治療における各種体積で正しいのはどれか。2つ選べ。",
      choices: {
        a: "臨床標的体積（CTV）の定義上、リスク臓器の体積と重ならない。",
        b: "臓器の生理的な動きはインターナルマージン（IM）に含まれる。",
        c: "臨床標的体積（CTV）は肉眼的腫瘍体積（GTV）にセットアップマージン（SM）を考慮した体積である。",
        d: "計画標的体積（PTV）は肉眼的腫瘍体積（GTV）にインターナルマージン（IM）を考慮した体積である。",
        e: "計画リスク標的体積（PRV）はリスク臓器に動きやセットアップマージン（SM）を考慮した体積である。"
      }
    },
    // page 47 (Q57-Q60)
    {
      year: 2020, number: 57, selectCount: 1,
      text: "小線源の吸収線量測定で使用される幾何学関数で正しいのはどれか。",
      choices: {
        a: "線量率の2乗に比例する。",
        b: "線源の空気カーマ強度に反比例する。",
        c: "線状線源では線源の材質に依存する。",
        d: "点線源では距離の逆2乗で近似される。",
        e: "線源構造内での吸収や散乱を考慮した関数である。"
      }
    },
    {
      year: 2020, number: 58, selectCount: 1,
      text: "呼吸移動対策に<u>関係ない</u>のはどれか。",
      choices: {
        a: "4 次元 CT",
        b: "ツーブス",
        c: "腹圧センサ",
        d: "赤外線カメラ",
        e: "体内マーカー"
      }
    },
    {
      year: 2020, number: 59, selectCount: 1,
      text: "放射線治療装置の QC において精度を<u>保証できない</u>のはどれか。",
      choices: {
        a: "MLC 位置",
        b: "光照射野の一致",
        c: "ガントリー位置",
        d: "アイソセンタ精度",
        e: "患者セットアップエラー"
      }
    },
    {
      year: 2020, number: 60, selectCount: 1,
      text: "線量体積ヒストグラムから<u>計算できない</u>のはどれか。",
      choices: {
        a: "maximum dose",
        b: "concordance index",
        c: "homogeneity index",
        d: "equivalent uniform dose",
        e: "normal tissue complication probability"
      }
    },
    // page 48 (Q61-Q63)
    {
      year: 2020, number: 61, selectCount: 1,
      text: "「一次粒子が均一に照射されていれば、空気等価物質の器壁で囲まれた電離領域内を通過する二次電子のフルエンスは、器壁の密度には依存しない。」の記述に密接に関係するのはどれか。",
      choices: {
        a: "Fano の定理",
        b: "Penning 効果",
        c: "Burlin の空洞理論",
        d: "Bragg-Gray の空洞理論",
        e: "Spencer-Attix の空洞理論"
      }
    },
    {
      year: 2020, number: 62, selectCount: 1,
      text: "α 線のエネルギースペクトル計測に適しているのはどれか。",
      choices: {
        a: "端窓型 GM 計数管",
        b: "CdTe 半導体検出器",
        c: "高純度 Ge 半導体検出器",
        d: "表面障壁型 Si 半導体検出器",
        e: "NaI (Tl) シンチレーション検出器"
      }
    },
    {
      year: 2020, number: 63, selectCount: 1,
      text: "ガウス分布で正しいものはどれか。",
      choices: {
        a: "分布は左右非対称である。",
        b: "分布はひとつのパラメータで決まる。",
        c: "平均値が大きくなると2項分布になる。",
        d: "半値幅 <i>Γ</i> と標準偏差 <i>σ</i> の関係は、<i>Γ</i> = 0.683<i>σ</i> である。",
        e: "平均値から標準偏差 <i>σ</i> の範囲に分布が占める面積は 68.3%である。"
      }
    },
    // page 49 (Q64-Q66)
    {
      year: 2020, number: 64, selectCount: 1,
      text: "値 <i>x</i> の標準偏差 <i>σ</i><sub><i>x</i></sub>、値 <i>y</i> の標準偏差 <i>σ</i><sub><i>y</i></sub> とすると、<i>x</i> / <i>y</i> の標準偏差の二乗はどれか。",
      choices: {
        a: `${F("<i>σ</i><sub><i>x</i></sub>", "<i>x</i>")} + ${F("<i>σ</i><sub><i>y</i></sub>", "<i>y</i>")}`,
        b: `(${F("<i>σ</i><sub><i>x</i></sub>", "<i>x</i>")} + ${F("<i>σ</i><sub><i>y</i></sub>", "<i>y</i>")})<sup>2</sup>`,
        c: `${F("<i>σ</i><sub><i>x</i></sub><sup>2</sup>", "<i>x</i>")} + ${F("<i>σ</i><sub><i>y</i></sub><sup>2</sup>", "<i>y</i>")}`,
        d: `${F("<i>σ</i><sub><i>x</i></sub><sup>2</sup>", "<i>x</i><sup>2</sup>")} + ${F("<i>σ</i><sub><i>y</i></sub><sup>2</sup>", "<i>y</i><sup>2</sup>")}`,
        e: `${F("<i>y</i> <i>σ</i><sub><i>x</i></sub><sup>2</sup>", "<i>x</i><sup>2</sup>")} + ${F("<i>x</i> <i>σ</i><sub><i>y</i></sub><sup>2</sup>", "<i>y</i><sup>2</sup>")}`
      }
    },
    {
      year: 2020, number: 65, selectCount: 1,
      text: "ラジオクロミックフィルムで正しいのはどれか。",
      choices: {
        a: "現像処理は必要ない。",
        b: "ポリマー化合物である。",
        c: "絶対線量測定が可能である。",
        d: "エネルギー依存性が大きい。",
        e: "繰り返し照射測定が可能である。"
      }
    },
    {
      year: 2020, number: 66, selectCount: 1,
      text: "ICRU Report 85 の物理量と単位との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("exposure rate", "J kg<sup>−1</sup> s<sup>−1</sup>"),
        b: P("absorbed dose", "J kg<sup>−1</sup>"),
        c: P("energy deposit", "J"),
        d: P("restricted cema", "J kg<sup>−1</sup>"),
        e: P("collision kerma", "J kg<sup>−1</sup>")
      }
    },
    // page 50 (Q67-Q68)
    {
      year: 2020, number: 67, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。",
      choices: {
        a: "セリウム線量計の読取には核磁気共鳴を用いる。",
        b: "フリッケ線量計の読取には吸光度測定を用いる。",
        c: "セリウム線量計は有機不純物の影響を受けにくい。",
        d: "アラニン線量計の読取には電子スピン共鳴を用いる。",
        e: "フリッケ線量計は放射線により Fe<sup>3+</sup> が Fe<sup>2+</sup> に変化する。"
      }
    },
    {
      year: 2020, number: 68, selectCount: 1,
      text: "電子に対する水 / 物質の質量衝突阻止能比を図に示す。水 / 空気の質量衝突阻止能比を示す曲線はどれか。",
      figure: "2020-68",
      choices: { a: "①", b: "②", c: "③", d: "④", e: "⑤" }
    },
    // page 51 (Q69-Q70)
    {
      year: 2020, number: 69, selectCount: 1,
      text: "<i>n</i> 種類の元素で構成され、密度 <i>ρ</i>、<i>i</i> 番目の元素の原子番号が <i>Z</i><sub><i>i</i></sub>、原子量が <i>A</i><sub><i>i</i></sub>、重量比が <i>w</i><sub><i>i</i></sub> であるファントムの電子密度を求める式で正しいのはどれか。<br>ただし、アボガドロ定数を <i>N</i><sub>A</sub> とする。",
      choices: {
        a: `<i>ρ</i> <span class="sum"><sup><i>n</i></sup>∑<sub><i>i</i></sub></span> ${F("<i>A</i><sub><i>i</i></sub> <i>w</i><sub><i>i</i></sub>", "<i>N</i><sub>A</sub> <i>Z</i><sub><i>i</i></sub>")}`,
        b: `<i>ρ</i> <span class="sum"><sup><i>n</i></sup>∑<sub><i>i</i></sub></span> ${F("<i>N</i><sub>A</sub> <i>w</i><sub><i>i</i></sub>", "<i>A</i><sub><i>i</i></sub> <i>Z</i><sub><i>i</i></sub>")}`,
        c: `<i>ρ</i> <span class="sum"><sup><i>n</i></sup>∑<sub><i>i</i></sub></span> ${F("<i>w</i><sub><i>i</i></sub> <i>Z</i><sub><i>i</i></sub>", "<i>N</i><sub>A</sub> <i>A</i><sub><i>i</i></sub>")}`,
        d: `<i>ρ</i> <span class="sum"><sup><i>n</i></sup>∑<sub><i>i</i></sub></span> ${F("<i>A</i><sub><i>i</i></sub> <i>N</i><sub>A</sub> <i>w</i><sub><i>i</i></sub>", "<i>Z</i><sub><i>i</i></sub>")}`,
        e: `<i>ρ</i> <span class="sum"><sup><i>n</i></sup>∑<sub><i>i</i></sub></span> ${F("<i>N</i><sub>A</sub> <i>w</i><sub><i>i</i></sub> <i>Z</i><sub><i>i</i></sub>", "<i>A</i><sub><i>i</i></sub>")}`
      }
    },
    {
      year: 2020, number: 70, selectCount: 1,
      text: "絶対温度および気圧がそれぞれ基準条件より 1%上昇したときの電離箱線量計の温度気圧補正係数で正しいのはどれか。",
      choices: { a: "0.98", b: "0.99", c: "1.00", d: "1.01", e: "1.02" }
    },
    // page 52 (Q71-Q72)
    {
      year: 2020, number: 71, selectCount: 2,
      text: "デジタル情報の表現について正しいのはどれか。2つ選べ。",
      choices: {
        a: "1 ビットは 8 バイトである。",
        b: "2 進数は小数や負値を表現できない。",
        c: "8 進数は A〜H の 8 種類の文字で数値を表現する。",
        d: "10 進数からの基数変換は基数で割って余りを出す。",
        e: "16 進数は 0〜9 と A〜F の 16 種類の英数字で数値を表現する。"
      }
    },
    {
      year: 2020, number: 72, selectCount: 1,
      text: "アナログ画像に含まれる最高の空間周波数が 10 cycles / mm のとき、デジタル画像に変換するのに必要な最大のサンプリング間隔 [mm] はどれか。",
      choices: { a: "0.01", b: "0.05", c: "0.1", d: "0.5", e: "1" }
    },
    // page 53 (Q73-Q74)
    {
      year: 2020, number: 73, selectCount: 2,
      text: "図に示す 3×3 の空間フィルタで画像が鮮鋭化されるのはどれか。2つ選べ。<br>ただし、数字は重み係数を示す。",
      figure: "2020-73",
      choices: { a: "ア", b: "イ", c: "ウ", d: "エ", e: "オ" }
    },
    {
      year: 2020, number: 74, selectCount: 1,
      text: "診療録などの電子媒体による保存の 3 原則で正しいのはどれか。",
      choices: {
        a: "機密性・完全性・可用性",
        b: "機密性・完全性・真正性",
        c: "機密性・見読性・完全性",
        d: "真正性・可用性・完全性",
        e: "真正性・見読性・保存性"
      }
    },
    // page 54 (Q75-Q78)
    {
      year: 2020, number: 75, selectCount: 2,
      text: "畳み込みニューラルネットワークによる画像認識の説明で正しいのはどれか。2つ選べ。",
      choices: {
        a: "画像そのものを入力する。",
        b: "全結合層で学習結果の総和をとる。",
        c: "畳み込み層で画像から特徴を抽出する。",
        d: "時系列データの分析に用いることはできない。",
        e: "プーリング層で画像を決められたルールに従って大きくする。"
      }
    },
    {
      year: 2020, number: 76, selectCount: 1,
      text: "DICOM 規格で<u>誤っている</u>のはどれか。",
      choices: {
        a: "OSI 参照モデルに準拠している。",
        b: "日本語の文字集合が利用できる。",
        c: "必須のデータ要素は患者氏名である。",
        d: "タグを使用してデータ要素を識別する。",
        e: "適合範囲は Conformance Statement に記載される。"
      }
    },
    {
      year: 2020, number: 77, selectCount: 1,
      text: "画像間の類似度を評価する指標として<u>誤っている</u>のはどれか。",
      choices: {
        a: "差分二乗和",
        b: "相互情報量",
        c: "画像均一度比",
        d: "変調伝達関数",
        e: "正規化相互相関係数"
      }
    },
    {
      year: 2020, number: 78, selectCount: 2,
      text: "信号処理で正しい組合せはどれか。2つ選べ。",
      choices: {
        a: P("標本化", "カーネル法"),
        b: P("量子化", "サンプリング定理"),
        c: P("雑音低減", "アフィン変換"),
        d: P("SN 比改善", "加算平均"),
        e: P("周波数解析", "フーリエ変換")
      }
    },
    // page 55 (Q79-Q81)
    {
      year: 2020, number: 79, selectCount: 1,
      text: `次の式で表される画像処理はどれか。<br>ただし、<i>S</i><sub>out</sub>(<i>x</i>, <i>y</i>) は処理後の画像、<i>S</i><sub>org</sub>(<i>x</i>, <i>y</i>) は原画像、<i>f</i>(<i>S</i><sub>us</sub>(<i>x</i>, <i>y</i>)) は平滑画像 <i>S</i><sub>us</sub>(<i>x</i>, <i>y</i>) に対する濃度変換関数である。<div class="eq-block"><i>S</i><sub>out</sub>(<i>x</i>, <i>y</i>) = <i>S</i><sub>org</sub>(<i>x</i>, <i>y</i>) + <i>f</i>(<i>S</i><sub>us</sub>(<i>x</i>, <i>y</i>))</div>`,
      choices: {
        a: "ボケマスク処理",
        b: "LoG フィルタ処理",
        c: "ガウシアンフィルタ処理",
        d: "バターワース低域通過処理",
        e: "ダイナミックレンジ圧縮処理"
      }
    },
    {
      year: 2020, number: 80, selectCount: 1,
      text: "生成モデルで用いられるのはどれか。",
      choices: {
        a: "ベイズ推定",
        b: "線形判別分析",
        c: "ロジスティック回帰",
        d: "サポートベクターマシン",
        e: "人工ニューラルネットワーク"
      }
    },
    {
      year: 2020, number: 81, selectCount: 1,
      text: `放射性同位元素等の規制に関する法律 第一章 総則（基本方針）第二条（定義）を示す。<br>「この法律において「${B("A")}」とは、放射性同位元素であつて、その放射線が${B("B")}された場合において${B("C")}に重大な影響を及ぼすおそれがあるものとして政令で定めるものをいう。」<br>空白 ${B("A")}〜${B("C")} に該当する語句の組合せで正しいのはどれか。
      <div class="choice-header-grid cols-3"><span>${B("A")}</span><span>${B("B")}</span><span>${B("C")}</span></div>`,
      choices: {
        a: `<div class="choice-row-grid cols-3"><span>放射性廃棄物</span><span>漏洩</span><span>人の健康</span></div>`,
        b: `<div class="choice-row-grid cols-3"><span>放射性廃棄物</span><span>発散</span><span>公共の安全</span></div>`,
        c: `<div class="choice-row-grid cols-3"><span>特定放射性同位元素</span><span>漏洩</span><span>人の健康</span></div>`,
        d: `<div class="choice-row-grid cols-3"><span>特定放射性同位元素</span><span>発散</span><span>人の健康</span></div>`,
        e: `<div class="choice-row-grid cols-3"><span>特定放射性同位元素</span><span>発散</span><span>公共の安全</span></div>`
      }
    },
    // page 56 (Q82-Q84)
    {
      year: 2020, number: 82, selectCount: 2,
      text: "放射性同位元素等の規制に関する法律施行規則に基づく告示の放射線を放出する同位元素の数量等を定める件で実効線量限度が 250 μSv / 3 月に規定されているのはどれか。2つ選べ。",
      choices: {
        a: "病室",
        b: "管理区域",
        c: "使用施設",
        d: "事業所境界",
        e: "事業所内の居住区域"
      }
    },
    {
      year: 2020, number: 83, selectCount: 2,
      text: "放射性同位元素等の規制に関する法律施行規則に基づく告示の放射線を放出する同位元素の数量等を定める件で定められている放射線業務従事者の被ばく線量と線量限度との組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("実効線量", "20 mSv / 年"),
        b: P("皮膚における等価線量", "500 mSv / 年"),
        c: P("妊娠中の女子の内部被ばく線量", "2 mSv"),
        d: P("緊急作業に係る水晶体等価線量", "250 mSv"),
        e: P("妊娠中の女子の腹部表面等価線量", "2 mSv")
      }
    },
    {
      year: 2020, number: 84, selectCount: 1,
      text: "放射線診療従事者が診療用放射線を安全に利用するために実施される研修の内容で、改正された医療法施行規則に<u>示されていない</u>のはどれか。",
      choices: {
        a: "放射線診療の正当化に関する事項",
        b: "患者の医療被ばくの防護の最適化に関する事項",
        c: "放射線障害を防止するための法令に関する事項",
        d: "患者の医療被ばくの基本的な考え方に関する事項",
        e: "放射線の過剰被ばくその他の放射線診療に関する事例発生時の対応等に関する事項"
      }
    },
    // page 57 (Q85-Q87)
    {
      year: 2020, number: 85, selectCount: 1,
      text: "医療法施行規則では、乳房撮影用エックス線装置で常設することが望ましい総濾過は何ミリメートルモリブデン当量以上と定められているか。",
      choices: { a: "0.03", b: "0.5", c: "1.5", d: "2.0", e: "2.5" }
    },
    {
      year: 2020, number: 86, selectCount: 1,
      text: "JIS 規格では、医用 X 線 CT 装置の X 線管焦点皮膚間距離は何 cm 以上と定められているか。",
      choices: { a: "15", b: "20", c: "25", d: "30", e: "45" }
    },
    {
      year: 2020, number: 87, selectCount: 2,
      text: "ICRP2007 年勧告における放射線と加重係数との組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("電子線", "0.5"),
        b: P("陽子線", "2"),
        c: P("ガンマ線", "1"),
        d: P("重粒子線", "10"),
        e: P("アルファ線", "5")
      }
    },
    // page 58 (Q88-Q90)
    {
      year: 2020, number: 88, selectCount: 1,
      text: "放射線防護における国際基本安全基準 (International Basic Safety Standards; BSS) を策定している機関はどれか。",
      choices: { a: "ISO", b: "IAEA", c: "ICRP", d: "ICRU", e: "UNSCEAR" }
    },
    {
      year: 2020, number: 89, selectCount: 1,
      text: "電離放射線障害防止規則の上位法令はどれか。",
      choices: {
        a: "医療法",
        b: "健康増進法",
        c: "原子力基本法",
        d: "労働安全衛生法",
        e: "放射性同位元素等の規制に関する法律"
      }
    },
    {
      year: 2020, number: 90, selectCount: 1,
      text: "医療倫理の基本原則で<u>誤っている</u>のはどれか。",
      choices: {
        a: "患者の自由意思を尊重する。",
        b: "患者に利益をもたらす医療を提供する。",
        c: "可能な限り侵襲性の少ない治療法を選択する。",
        d: "すべての患者に対して平等に医療を提供する。",
        e: "大事故の際には救急車で搬送された患者を優先的に治療する。"
      }
    }
  ];

  window.EXAM_QUESTIONS = (window.EXAM_QUESTIONS || []).concat(questions);
})();
