// 2019年度 医学物理士認定試験 多肢選択式 医学生物系試験問題（全60問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;

  const questions = [
    // page 2 (Q1-Q5)
    {
      year: 2019, number: 1, selectCount: 1,
      text: "上肢の骨<u>でない</u>のはどれか。",
      choices: { a: "鎖骨", b: "尺骨", c: "橈骨", d: "肩甲骨", e: "上腕骨" }
    },
    {
      year: 2019, number: 2, selectCount: 1,
      text: "乳房の解剖で正しいのはどれか。",
      choices: {
        a: "乳房は小葉と乳管から構成される。",
        b: "乳腺後脂肪組織は高齢化で減少する。",
        c: "外側のリンパ流はまず腋窩リンパ節に注ぐ。",
        d: "クーパー靱帯は大胸筋上に接して存在する。",
        e: "乳腺組織が最も多いのは上内側領域である。"
      }
    },
    {
      year: 2019, number: 3, selectCount: 1,
      text: "胎生期血液循環の連続性で正しいのはどれか。",
      choices: {
        a: "左心房 → 大動脈",
        b: "右心房 → 左心房",
        c: "動脈管 → 肺動脈",
        d: "静脈管 → 上大静脈",
        e: "上大静脈 → 左心房"
      }
    },
    {
      year: 2019, number: 4, selectCount: 2,
      text: "腹腔内臓器はどれか。2つ選べ。",
      choices: { a: "胃", b: "肝臓", c: "腎臓", d: "膵臓", e: "腹部大動脈" }
    },
    {
      year: 2019, number: 5, selectCount: 1,
      text: "消化管の配列で、口側から2番目にある臓器はどれか。",
      choices: { a: "回腸", b: "空腸", c: "虫垂", d: "十二指腸", e: "S状結腸" }
    },
    // page 3 (Q6-Q10)
    {
      year: 2019, number: 6, selectCount: 1,
      text: "神経と機能との組合せで正しいのはどれか。",
      choices: {
        a: P("視神経", "眼球運動"),
        b: P("滑車神経", "嗅覚"),
        c: P("三叉神経", "味覚"),
        d: P("舌咽神経", "表情筋の運動"),
        e: P("内耳神経", "平衡感覚")
      }
    },
    {
      year: 2019, number: 7, selectCount: 1,
      text: "泌尿器系の解剖で正しいのはどれか。",
      choices: {
        a: "尿道は左右対にある。",
        b: "左腎は右腎より頭側に位置する。",
        c: "前立腺は膀胱の腹側に位置する。",
        d: "尿管口は膀胱の頭側に位置する。",
        e: "尿管は総腸骨動脈の背側を走行する。"
      }
    },
    {
      year: 2019, number: 8, selectCount: 1,
      text: "運動野があるのはどれか。",
      choices: { a: "延髄", b: "中脳", c: "後頭葉", d: "前頭葉", e: "頭頂葉" }
    },
    {
      year: 2019, number: 9, selectCount: 2,
      text: "鉄欠乏で低下するのはどれか。2つ選べ。",
      choices: { a: "血小板数", b: "好中球数", c: "リンパ球数", d: "ヘマトクリット値", e: "ヘモグロビン濃度" }
    },
    {
      year: 2019, number: 10, selectCount: 1,
      text: "呼気時にみられるのはどれか。",
      choices: { a: "横隔膜挙上", b: "心拍数増加", c: "静脈還流増加", d: "胸郭前後径拡大", e: "収縮期血圧低下" }
    },
    // page 4 (Q11-Q15)
    {
      year: 2019, number: 11, selectCount: 1,
      text: "消化管の機能で<u>誤っている</u>のはどれか。",
      choices: { a: "造血", b: "免疫", c: "電解質の吸収", d: "ビタミンの吸収", e: "ホルモンの分泌" }
    },
    {
      year: 2019, number: 12, selectCount: 1,
      text: "正常尿中に含まれるのはどれか。",
      choices: { a: "赤血球", b: "白血球", c: "ブドウ糖", d: "ビリルビン", e: "クレアチニン" }
    },
    {
      year: 2019, number: 13, selectCount: 1,
      text: "グルカゴンを分泌する臓器はどれか。",
      choices: { a: "膵臓", b: "副腎", c: "下垂体", d: "視床下部", e: "上皮小体" }
    },
    {
      year: 2019, number: 14, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "月経周期は約60日である。",
        b: "精巣下降は思春期に起こる。",
        c: "妊娠期間は約200日である。",
        d: "男性はXとYの性染色体をもつ。",
        e: "第二次性徴の始まりは男性で早い。"
      }
    },
    {
      year: 2019, number: 15, selectCount: 1,
      text: "<u>誤っている</u>のはどれか。",
      choices: {
        a: "乳癌は腎転移の頻度が高い。",
        b: "大腸癌は肝転移の頻度が高い。",
        c: "小細胞肺癌は脳転移の頻度が高い。",
        d: "髄芽腫は脳脊髄液を介して播種する。",
        e: "子宮頸癌の鎖骨上リンパ節転移は左側に多い。"
      }
    },
    // page 5 (Q16-Q20)
    {
      year: 2019, number: 16, selectCount: 1,
      text: "非上皮性腫瘍はどれか。",
      choices: { a: "胃癌", b: "乳癌", c: "肺癌", d: "肝細胞癌", e: "悪性リンパ腫" }
    },
    {
      year: 2019, number: 17, selectCount: 1,
      text: "免疫で正しいのはどれか。",
      choices: {
        a: "抗体は好中球が産生する。",
        b: "細胞性免疫はT細胞が主に関与する。",
        c: "免疫組織学的病理診断法は非特異的である。",
        d: "現在はリンパ球機能を賦活する免疫療法が主体である。",
        e: "免疫チェックポイント阻害剤は腫瘍に対する免疫を阻害する。"
      }
    },
    {
      year: 2019, number: 18, selectCount: 1,
      text: "<u>誤っている</u>のはどれか。",
      choices: {
        a: "アポトーシスは正常細胞でもおこる。",
        b: "テロメアは細胞の老化と関係がある。",
        c: "壊死はプログラムされた細胞死である。",
        d: "持続的酸化ストレスは発がんに関与する。",
        e: "脳死は脳のすべての機能が回復不能な状態である。"
      }
    },
    {
      year: 2019, number: 19, selectCount: 1,
      text: "腫瘍マーカーと腫瘍との組合せで正しいのはどれか。",
      choices: {
        a: P("CA125", "乳癌"),
        b: P("CEA", "膀胱癌"),
        c: P("CYFRA", "脳腫瘍"),
        d: P("hCG", "小細胞肺癌"),
        e: P("PIVKA-II", "肝細胞癌")
      }
    },
    {
      year: 2019, number: 20, selectCount: 1,
      text: "肺癌で正しいのはどれか。",
      choices: {
        a: "腺癌は末梢側に頻発する。",
        b: "大細胞癌は発生頻度が高い。",
        c: "組織型の一つに中皮腫がある。",
        d: "小細胞癌は抗癌剤の感受性が低い。",
        e: "扁平上皮癌は喫煙との関連性が少ない。"
      }
    },
    // page 6 (Q21-Q25)
    {
      year: 2019, number: 21, selectCount: 1,
      text: "肺血栓塞栓症に<u>用いない</u>治療法はどれか。",
      choices: {
        a: "経皮的血栓摘除術",
        b: "経皮的血栓破砕術",
        c: "経皮的血栓溶解術",
        d: "経皮的ステント留置術",
        e: "下大静脈フィルタ留置術"
      }
    },
    {
      year: 2019, number: 22, selectCount: 1,
      text: "くも膜下出血の原因で最も頻度が高いのはどれか。",
      choices: { a: "外傷", b: "梅毒", c: "脳動脈瘤", d: "もやもや病", e: "脳動静脈奇形" }
    },
    {
      year: 2019, number: 23, selectCount: 1,
      text: "第4脳室までの脳脊髄液の流出経路はどれか。",
      choices: {
        a: "側脳室 → 中脳水道 → モンロー孔 → 第3脳室",
        b: "側脳室 → モンロー孔 → 第3脳室 → 中脳水道",
        c: "側脳室 → モンロー孔 → 中脳水道 → 第3脳室",
        d: "第3脳室 → 中脳水道 → 側脳室 → モンロー孔",
        e: "第3脳室 → モンロー孔 → 中脳水道 → 側脳室"
      }
    },
    {
      year: 2019, number: 24, selectCount: 1,
      text: "脳幹の栄養血管はどれか。",
      choices: { a: "脳底動脈", b: "後交通動脈", c: "前大脳動脈", d: "中硬膜動脈", e: "中大脳動脈" }
    },
    {
      year: 2019, number: 25, selectCount: 1,
      text: "アスベストばく露と関係の深いのはどれか。",
      choices: { a: "中皮腫", b: "肺結核", c: "関節リウマチ", d: "サルコイドーシス", e: "全身性エリテマトーデス" }
    },
    // page 7 (Q26-Q30)
    {
      year: 2019, number: 26, selectCount: 1,
      text: "早期から右左シャントを伴うのはどれか。",
      choices: { a: "大動脈弁狭窄", b: "動脈管開存症", c: "ファロー四徴症", d: "心室中隔欠損症", e: "心房中隔欠損症" }
    },
    {
      year: 2019, number: 27, selectCount: 1,
      text: "マンモグラフィで<u>誤っている</u>のはどれか。",
      choices: {
        a: "スピキュラは悪性所見である。",
        b: "MLOとCCの2方向撮影を行う。",
        c: "乳腺は高吸収像として描出される。",
        d: "粗大なポップコーン様石灰化は悪性所見である。",
        e: "脂肪成分を含む腫瘍はほとんどの場合良性である。"
      }
    },
    {
      year: 2019, number: 28, selectCount: 1,
      text: "前立腺癌のMRI検査で正しいのはどれか。",
      choices: {
        a: "移行領域の腫瘤は癌ではない。",
        b: "経直腸コイルの使用が必須である。",
        c: "T2強調像では病変は高信号を示す。",
        d: "拡散強調画像で病変は高信号を示す。",
        e: "Dynamic造影検査では乏血性腫瘤として描出される。"
      }
    },
    {
      year: 2019, number: 29, selectCount: 1,
      text: "脳MRアンギオグラフィで描出されないのはどれか。",
      choices: { a: "出血", b: "動脈狭窄", c: "脳動脈瘤", d: "もやもや病", e: "脳動静脈奇形" }
    },
    {
      year: 2019, number: 30, selectCount: 1,
      text: "MRCP（Magnetic Resonance Cholangiopancreatography）で見えない構造はどれか。",
      choices: { a: "膵管", b: "胆嚢", c: "門脈", d: "総胆管", e: "肝内胆管" }
    },
    // page 8 (Q31-Q35)
    {
      year: 2019, number: 31, selectCount: 1,
      text: "正常像で <sup>123</sup>I-FP-CIT が強く集積するのはどこか。",
      choices: { a: "海馬", b: "視床", c: "線条体", d: "小脳皮質", e: "大脳皮質" }
    },
    {
      year: 2019, number: 32, selectCount: 1,
      text: "部分てんかんの診断に有用なのはどれか。",
      choices: {
        a: "<sup>11</sup>C-methionine PET",
        b: "<sup>11</sup>C-PIB PET",
        c: "<sup>99m</sup>Tc-MIBI SPECT",
        d: "<sup>123</sup>I-IMZ SPECT",
        e: "<sup>123</sup>I-MIBG SPECT"
      }
    },
    {
      year: 2019, number: 33, selectCount: 1,
      text: "副腎髄質シンチグラフィの対象疾患はどれか。",
      choices: { a: "褐色細胞腫", b: "クッシング病", c: "転移性副腎腫瘍", d: "クッシング症候群", e: "原発性アルドステロン症" }
    },
    {
      year: 2019, number: 34, selectCount: 2,
      text: "Plummer病で有用な放射性医薬品はどれか。2つ選べ。",
      choices: {
        a: "<sup>18</sup>F-FDG",
        b: "<sup>99m</sup>Tc-MIBI",
        c: "<sup>99m</sup>Tc-pertechnetate",
        d: "Na<sup>123</sup>I",
        e: "<sup>123</sup>I-MIBG"
      }
    },
    {
      year: 2019, number: 35, selectCount: 2,
      text: "<sup>99m</sup>Tc-MAAによる肺血流シンチグラフィで甲状腺が描出された場合に考えられるのはどれか。2つ選べ。",
      choices: {
        a: "甲状腺腫瘍の合併",
        b: "左右シャントの存在",
        c: "右左シャントの存在",
        d: "キットによる標識不良",
        e: "甲状腺機能亢進症の合併"
      }
    },
    // page 9 (Q36-Q40)
    {
      year: 2019, number: 36, selectCount: 1,
      text: "心筋血流シンチグラフィで正しいのはどれか。",
      choices: {
        a: "レビー小体型認知症の診断に使われる。",
        b: "急性心筋梗塞では梗塞部位の集積が増加する。",
        c: "負荷検査における再分布現象は虚血の所見である。",
        d: "安静時検査で冠動脈に25%の狭窄があれば集積低下を示す。",
        e: "負荷検査が正常であれば年間の心事故発生率は約20%である。"
      }
    },
    {
      year: 2019, number: 37, selectCount: 2,
      text: "骨シンチグラフィで正しいのはどれか。2つ選べ。",
      choices: {
        a: "撮影前に排尿させる。",
        b: "SPECT/CTで診断能は向上する。",
        c: "投与前4時間の絶食が必要である。",
        d: "前立腺癌の骨転移は集積欠損を示しやすい。",
        e: "多発骨転移では末梢骨に異常集積を示すことが多い。"
      }
    },
    {
      year: 2019, number: 38, selectCount: 1,
      text: "<sup>18</sup>F-FDG PETのSUVに<u>影響しない</u>のはどれか。",
      choices: {
        a: "血糖値",
        b: "絶食時間",
        c: "投与放射能",
        d: "内因性インスリン濃度",
        e: "投与から撮影までの時間"
      }
    },
    {
      year: 2019, number: 39, selectCount: 1,
      text: "<sup>18</sup>F-FDG PET検査で吸収線量が最も高いのはどれか。",
      choices: { a: "脳", b: "肺", c: "心臓", d: "肝臓", e: "赤色骨髄" }
    },
    {
      year: 2019, number: 40, selectCount: 1,
      text: "甲状腺機能亢進症の <sup>131</sup>I による内用療法で吸収線量計算に<u>必要でない</u>のはどれか。",
      choices: { a: "患者体重", b: "甲状腺重量", c: "投与放射能", d: "有効半減期", e: "甲状腺摂取率" }
    },
    // page 10 (Q41-Q45)
    {
      year: 2019, number: 41, selectCount: 1,
      text: "放射線治療の早期有害事象はどれか。",
      choices: { a: "脱毛", b: "腸閉塞", c: "脳壊死", d: "直腸潰瘍", e: "放射線脊髄症" }
    },
    {
      year: 2019, number: 42, selectCount: 1,
      text: "疾患と小線源治療との組合せで正しいのはどれか。",
      choices: {
        a: P("舌癌", "腔内照射"),
        b: P("膵臓癌", "組織内照射"),
        c: P("脳腫瘍", "組織内照射"),
        d: P("膀胱癌", "腔内照射"),
        e: P("子宮頸癌", "腔内照射")
      }
    },
    {
      year: 2019, number: 43, selectCount: 1,
      text: "体外照射における呼吸性移動対策で<u>誤っている</u>のはどれか。",
      choices: { a: "呼吸停止法", b: "呼吸同期法", c: "呼吸抑制法", d: "腹式呼吸法", e: "動体追跡照射法" }
    },
    {
      year: 2019, number: 44, selectCount: 1,
      text: "膠芽腫に対する放射線治療法はどれか。",
      choices: { a: "全脳照射", b: "全脳室照射", c: "拡大局所照射", d: "全脳全脊髄照射", e: "脳定位放射線治療" }
    },
    {
      year: 2019, number: 45, selectCount: 1,
      text: "頭頸部癌と治療法との組合せで正しいのはどれか。",
      choices: {
        a: P("舌癌", "放射性ヨウ素内用療法"),
        b: P("喉頭癌", "左右対向2門照射"),
        c: P("甲状腺癌", "組織内照射"),
        d: P("唾液腺癌", "腔内照射"),
        e: P("中咽頭癌", "定位放射線治療")
      }
    },
    // page 11 (Q46-Q50)
    {
      year: 2019, number: 46, selectCount: 1,
      text: "肺癌の放射線治療と線量分割との組合せで正しいのはどれか。",
      choices: {
        a: P("骨転移に対する緩和照射", "40 Gy / 1回"),
        b: P("小細胞肺癌に対する予防的全脳照射", "48 Gy / 4回"),
        c: P("単発脳転移に対する脳定位放射線治療", "8 Gy / 1回"),
        d: P("Ⅲ期非小細胞肺癌に対する化学放射線治療", "60 Gy / 30回"),
        e: P("Ⅰ期非小細胞肺癌に対する体幹部定位放射線治療", "25 Gy / 10回")
      }
    },
    {
      year: 2019, number: 47, selectCount: 1,
      text: "乳癌の乳房温存術後照射で<u>誤っている</u>のはどれか。",
      choices: {
        a: "接線照射を行う。",
        b: "仰臥位で治療を行う。",
        c: "4〜6 MVのX線を用いる。",
        d: "患側乳房全体へ照射を行う。",
        e: "両上肢を下げた体位で治療を行う。"
      }
    },
    {
      year: 2019, number: 48, selectCount: 2,
      text: "前立腺癌の放射線治療におけるリスク臓器はどれか。2つ選べ。",
      choices: { a: "膵臓", b: "腎臓", c: "膀胱", d: "直腸", e: "精巣" }
    },
    {
      year: 2019, number: 49, selectCount: 1,
      text: "子宮頸癌の腔内照射で用いる1回線量［Gy］はどれか。",
      choices: { a: "1", b: "2", c: "6", d: "12", e: "20" }
    },
    {
      year: 2019, number: 50, selectCount: 1,
      text: "小児の放射線治療による晩期有害事象で<u>誤っている</u>のはどれか。",
      choices: { a: "不妊", b: "食道炎", c: "心障害", d: "成長障害", e: "二次がん" }
    },
    // page 12 (Q51-Q55)
    {
      year: 2019, number: 51, selectCount: 1,
      text: "OERで正しいのはどれか。",
      choices: {
        a: "LETに依存しない。",
        b: "酸素分圧が0 mmHgで0である。",
        c: "酸素分圧が100 mmHgで約3である。",
        d: "酸素分圧が100 mmHg以上で飽和する。",
        e: "（無酸素細胞の生存率）÷（有酸素細胞の生存率）で与えられる。"
      }
    },
    {
      year: 2019, number: 52, selectCount: 1,
      text: "細胞の放射線致死効果がLQモデルに従うものとする。α = 1/5 Gy<sup>−1</sup>、α/β = 4 Gy のとき、1日1 Gyで8分割照射による細胞生存率の最適値はどれか。ただし e<sup>−1</sup> = 0.37 とする。",
      choices: { a: "0.535", b: "0.270", c: "0.135", d: "0.065", e: "0.035" }
    },
    {
      year: 2019, number: 53, selectCount: 1,
      text: "X線照射後に細胞周期の進行が停止する主な時期はどれか。",
      choices: { a: "S期", b: "M期", c: "G<sub>0</sub>期", d: "G<sub>1</sub>期", e: "G<sub>2</sub>期" }
    },
    {
      year: 2019, number: 54, selectCount: 1,
      text: "ヒト胎児被ばくで重度精神遅滞が最も誘発されやすい胎齢はどれか。",
      choices: { a: "2週未満", b: "2週から7週", c: "8週から15週", d: "16週から25週", e: "26週以降" }
    },
    {
      year: 2019, number: 55, selectCount: 1,
      text: "放射線感受性の高い腫瘍はどれか。",
      choices: { a: "膠芽腫", b: "骨肉腫", c: "食道癌", d: "肺腺癌", e: "精上皮腫" }
    },
    // page 13 (Q56-Q60)
    {
      year: 2019, number: 56, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "発がんは確定的影響である。",
        b: "確定的影響の発生頻度に閾値はない。",
        c: "確率的影響の発生頻度に閾値はない。",
        d: "確率的影響の重篤度は線量に依存する。",
        e: "確定的影響の重篤度は線量に依存しない。"
      }
    },
    {
      year: 2019, number: 57, selectCount: 2,
      text: "1回全身被ばく線量［Gy］と障害との組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("0.25〜0.5", "精巣永久不妊"),
        b: P("0.5〜1", "皮膚色素沈着"),
        c: P("1〜2", "皮膚潰瘍形成"),
        d: P("2〜4", "好中球増加"),
        e: P("4〜10", "出血")
      }
    },
    {
      year: 2019, number: 58, selectCount: 1,
      text: "放射線の体積効果で正しいのはどれか。",
      choices: {
        a: "肺ではみられない。",
        b: "晩期反応ではみられない。",
        c: "分割照射ではみられない。",
        d: "耐容線量は照射体積に比例する。",
        e: "照射野の縮小で耐容線量が大きくなる。"
      }
    },
    {
      year: 2019, number: 59, selectCount: 2,
      text: "放射線防護剤はどれか。2つ選べ。",
      choices: {
        a: "システイン",
        b: "グルタチオン",
        c: "ミソニダゾール",
        d: "5-フルオロウラシル",
        e: "ブロムデオキシウリジン"
      }
    },
    {
      year: 2019, number: 60, selectCount: 1,
      text: "粒子線治療で正しいのはどれか。",
      choices: {
        a: "炭素線治療ではRBEが1に近い。",
        b: "炭素線治療ではOERが3に近い。",
        c: "中性子捕捉療法ではα/βは小さい。",
        d: "陽子線治療では亜致死損傷回復がない。",
        e: "陽子線治療ではM期細胞がS期より高感受性である。"
      }
    }
  ];

  window.MEDBIO_QUESTIONS = (window.MEDBIO_QUESTIONS || []).concat(questions);
})();
