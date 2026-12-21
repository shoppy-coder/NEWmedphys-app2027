// 2024年度 医学物理士認定試験 多肢選択式 医学生物系試験問題（全60問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;

  const questions = [
    // page 84 (Q1-Q5)
    {
      year: 2024, number: 1, selectCount: 1,
      text: "食道に<u>接しない</u>のはどれか。",
      choices: { a: "肺", b: "気管", c: "甲状腺", d: "上大静脈", e: "下行大動脈" }
    },
    {
      year: 2024, number: 2, selectCount: 1,
      text: "脊髄に連続するのはどれか。",
      choices: { a: "橋", b: "延髄", c: "間脳", d: "小脳", e: "中脳" }
    },
    {
      year: 2024, number: 3, selectCount: 2,
      text: "消化器で正しいのはどれか。2つ選べ。",
      choices: {
        a: "胃の出口は噴門と呼ばれる。",
        b: "回腸は十二指腸に連続する。",
        c: "膵臓は頭部、体部、尾部からなる。",
        d: "空腸にはファーター乳頭がみられる。",
        e: "結腸は上行、横行、下行、およびS状結腸からなる。"
      }
    },
    {
      year: 2024, number: 4, selectCount: 2,
      text: "左右に一対あるのはどれか。2つ選べ。",
      choices: { a: "尿管", b: "尿道", c: "卵巣", d: "脳底動脈", e: "上腸間膜動脈" }
    },
    {
      year: 2024, number: 5, selectCount: 1,
      text: "乳癌が最も多く発生する領域はどれか。",
      choices: {
        a: "A（上内側）",
        b: "B（下内側）",
        c: "C（上外側）",
        d: "D（下外側）",
        e: "E（乳輪部）"
      }
    },
    // page 85 (Q6-Q8)
    {
      year: 2024, number: 6, selectCount: 1,
      text: "骨で<u>誤っている</u>のはどれか。",
      choices: {
        a: "頚椎は7つある。",
        b: "橈骨は前腕骨である。",
        c: "肋骨は左右12対ある。",
        d: "胸椎には生理的前弯がみられる。",
        e: "寛骨は腸骨、座骨、恥骨からなる。"
      }
    },
    {
      year: 2024, number: 7, selectCount: 1,
      figure: "mb-2024-07",
      text: "神経と機能との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: "言語中枢",
        b: "運動神経",
        c: "視覚の処理",
        d: "嗅覚の伝導路",
        e: "記憶の形成"
      }
    },
    {
      year: 2024, number: 8, selectCount: 1,
      text: "感覚機能と感覚器との組合せで正しいのはどれか。",
      choices: {
        a: P("嗅覚", "味蕾"),
        b: P("視覚", "蝸牛"),
        c: P("触覚", "筋紡錘"),
        d: P("聴覚", "桿体細胞"),
        e: P("平衡覚", "半規管")
      }
    },
    // page 86 (Q9-Q11)
    {
      year: 2024, number: 9, selectCount: 2,
      text: "交感神経優位で起こる生体反応はどれか。2つ選べ。",
      choices: {
        a: "血圧上昇",
        b: "膀胱収縮",
        c: "気管支拡張",
        d: "心拍数低下",
        e: "消化管運動亢進"
      }
    },
    {
      year: 2024, number: 10, selectCount: 1,
      text: "血液で正しいのはどれか。",
      choices: {
        a: "血小板は核を持つ。",
        b: "赤血球は鉄欠乏で小さくなる。",
        c: "赤血球の寿命は約30日である。",
        d: "白血球分画ではリンパ球が最多である。",
        e: "成人では脛骨と胸骨との造血能は同等である。"
      }
    },
    {
      year: 2024, number: 11, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "上大静脈は左心房に開口する。",
        b: "腎血流量は心拍出量の50%である。",
        c: "左心系は右心系の左後方に位置する。",
        d: "左冠動脈前下行枝（LAD）は左室前壁と心室中隔とを栄養する。",
        e: "平均血圧とは（収縮期血圧＋拡張期血圧）÷2で与えられる。"
      }
    },
    // page 87 (Q12-Q13)
    {
      year: 2024, number: 12, selectCount: 1,
      figure: "mb-2024-12",
      text: "肺の換気に関して、左図のように胸腔内圧−<i>P</i>、換気量<i>V</i>、肺の膨らみやすさ<i>C</i>、気道抵抗<i>R</i>とすると、吸気の過程は右図の電気回路におけるコンデンサの電気容量を換気量<i>V</i>と置き換えた時と似たような関係にある。胸腔内圧で正しい関係式はどれか。",
      choices: {
        a: `<i>P</i> = <i>CV</i> + ${F("1", "<i>R</i><sup>2</sup>")} ${F("<i>dV</i>", "<i>dt</i>")}`,
        b: `<i>P</i> = ${F("<i>V</i>", "<i>C</i>")} + <i>R</i> ${F("<i>dV</i>", "<i>dt</i>")}`,
        c: `<i>P</i> = ${F("<i>V</i>", "<i>C</i>")} − <i>R</i><sup>2</sup> ${F("<i>dV</i>", "<i>dt</i>")}`,
        d: `<i>P</i> = <i>CV</i><sup>2</sup> + ${F("<i>R</i>", "2")} (${F("<i>dV</i>", "<i>dt</i>")})<sup>2</sup>`,
        e: `<i>P</i> = <i>CV</i><sup>2</sup> + ${F("1", "<i>R</i>")} (${F("<i>dV</i>", "<i>dt</i>")})<sup>2</sup>`
      }
    },
    {
      year: 2024, number: 13, selectCount: 2,
      text: "脂肪の消化・吸収に関わるのはどれか。2つ選べ。",
      choices: { a: "胃液", b: "膵液", c: "唾液", d: "胆汁", e: "腸液" }
    },
    // page 88 (Q14-Q18)
    {
      year: 2024, number: 14, selectCount: 1,
      text: "悪性度の低い腫瘍はどれか。",
      choices: {
        a: "胃の硬癌",
        b: "炎症性乳癌",
        c: "小細胞肺癌",
        d: "悪性神経膠腫",
        e: "甲状腺分化癌"
      }
    },
    {
      year: 2024, number: 15, selectCount: 2,
      text: "スクリーニングに有用なのはどれか。2つ選べ。",
      choices: {
        a: "腎癌における内視鏡",
        b: "乳癌における血液検査",
        c: "子宮頸癌における細胞診",
        d: "胃癌における超音波検査",
        e: "前立腺癌における血液検査"
      }
    },
    {
      year: 2024, number: 16, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "センチネルリンパ節は1つである。",
        b: "転移巣の大きさは原発巣より小さい。",
        c: "微小な転移巣が多発する状態を播種性転移という。",
        d: "結腸癌の血行性転移は、肺転移から始まることが多い。",
        e: "リンパ行性転移と血行性転移との比率は組織型によって異なる。"
      }
    },
    {
      year: 2024, number: 17, selectCount: 1,
      text: "悪性腫瘍で<u>誤っている</u>のはどれか。",
      choices: {
        a: "しばしば壊死に陥る。",
        b: "細胞核は不整形である。",
        c: "がん幹細胞は放射線感受性が低い。",
        d: "正常部分よりゲノムのコピー数変化が少ない。",
        e: "がん幹細胞は自己複製能のあるがん細胞である。"
      }
    },
    {
      year: 2024, number: 18, selectCount: 2,
      text: "TNM分類で正しいのはどれか。2つ選べ",
      choices: {
        a: "加療経過中に定期的に分類を行う。",
        b: "M2は遠隔転移が2か所以上あることを示す。",
        c: "進行度〈stage〉分類との関係は臓器によって異なる。",
        d: "原発巣の進展度、リンパ節、重要臓器転移で分類される。",
        e: "T分類は原発巣以外の臓器への腫瘍の進展も関わることがある。"
      }
    },
    // page 89 (Q19-Q23)
    {
      year: 2024, number: 19, selectCount: 1,
      text: "肉腫が発生する母体組織で<u>一般的でない</u>のはどれか。",
      choices: { a: "骨", b: "脂肪", c: "心臓", d: "皮膚", e: "骨格筋" }
    },
    {
      year: 2024, number: 20, selectCount: 2,
      text: "免疫で正しいのはどれか。2つ選べ。",
      choices: {
        a: "抗体は好中球で作られる。",
        b: "細胞性免疫はB細胞が主に関与する。",
        c: "体液性免疫にはマクロファージが関与する。",
        d: "がん細胞では正常では発現しない抗原が産生される。",
        e: "免疫チェックポイント阻害剤は抗体の抗がん細胞効果を高める。"
      }
    },
    {
      year: 2024, number: 21, selectCount: 1,
      text: "腹腔内に<u>存在しない</u>のはどれか。",
      choices: { a: "胃", b: "肝臓", c: "膵臓", d: "胆嚢", e: "脾臓" }
    },
    {
      year: 2024, number: 22, selectCount: 1,
      text: "MRI撮像法で脳虚血を最も早期に検出できるのはどれか。",
      choices: {
        a: "灌流画像",
        b: "FLAIR画像",
        c: "T1強調画像",
        d: "T2強調画像",
        e: "拡散強調画像"
      }
    },
    {
      year: 2024, number: 23, selectCount: 1,
      text: "急性腎盂腎炎のCT所見で<u>誤っている</u>のはどれか。",
      choices: {
        a: "腎萎縮",
        b: "腎腫大",
        c: "Gerota筋膜の肥厚",
        d: "楔状の造影不良域",
        e: "腎周囲脂肪織の濃度上昇"
      }
    },
    // page 90 (Q24-Q26)
    {
      year: 2024, number: 24, selectCount: 1,
      text: "Gd-EOB-DTPAを用いた造影MRI検査で正しいのはどれか。",
      choices: {
        a: "血流情報は得られない。",
        b: "主に胆道から排泄される。",
        c: "嚢胞は肝細胞相で高信号を呈する。",
        d: "腎機能に関わらず安全に使用できる。",
        e: "肝細胞相は造影剤投与5分後から撮影する。"
      }
    },
    {
      year: 2024, number: 25, selectCount: 1,
      text: "骨年齢の画像評価に用いられる部位で適切なのはどれか。",
      choices: { a: "頭", b: "手", c: "下腿", d: "骨盤", e: "上腕" }
    },
    {
      year: 2024, number: 26, selectCount: 1,
      figure: "mb-2024-26",
      text: "図に健常人の胸部CT画像を示す。矢印が示す区域気管支で正しいのはどれか。",
      choices: { a: "下葉枝", b: "上葉枝", c: "舌区枝", d: "中葉枝", e: "主気管支" }
    },
    // page 91 (Q27-Q31)
    {
      year: 2024, number: 27, selectCount: 1,
      text: "乳房内腫瘤の超音波所見で悪性を疑う所見はどれか。",
      choices: {
        a: "全周性に境界明瞭",
        b: "前方境界線の断裂",
        c: "粗大高エコーの内在",
        d: "小豆大より小さく平滑",
        e: "前面に円弧状の高エコー"
      }
    },
    {
      year: 2024, number: 28, selectCount: 1,
      text: "子宮頸癌の膀胱浸潤の診断に最も有用な検査はどれか。",
      choices: {
        a: "MRI",
        b: "血管造影",
        c: "子宮卵管造影",
        d: "FDG-PET-CT",
        e: "子宮腔内超音波"
      }
    },
    {
      year: 2024, number: 29, selectCount: 1,
      text: "脊椎・脊髄の画像診断で正しいのはどれか。",
      choices: {
        a: "正常の脳脊髄液はT2強調画像で低信号を示す。",
        b: "脊椎すべり症では椎骨の左右方向のずれが多い。",
        c: "後縦靱帯骨化症では脊髄は前方から圧迫を受ける。",
        d: "変性した椎間板はT2強調画像で強い高信号を示す。",
        e: "腰椎椎間板ヘルニアの前方突出では下肢がしびれる。"
      }
    },
    {
      year: 2024, number: 30, selectCount: 1,
      text: "頭頸部癌領域リンパ節のレベルで甲状軟骨の高さのリンパ節レベルはどれか。",
      choices: { a: "Ⅰ", b: "Ⅱ", c: "Ⅲ", d: "Ⅳ", e: "Ⅶ" }
    },
    {
      year: 2024, number: 31, selectCount: 1,
      text: "物理学的半減期が最も長い核種はどれか。",
      choices: {
        a: "<sup>67</sup>Ga",
        b: "<sup>123</sup>I",
        c: "<sup>111</sup>In",
        d: "<sup>99m</sup>Tc",
        e: "<sup>201</sup>Tl"
      }
    },
    // page 92 (Q32-Q36)
    {
      year: 2024, number: 32, selectCount: 1,
      text: "受容体結合を集積機序とするのはどれか。",
      choices: {
        a: "<sup>123</sup>I-IMP",
        b: "<sup>123</sup>I-IMZ",
        c: "<sup>99m</sup>Tc-ECD",
        d: "<sup>123</sup>I-FP-CIT",
        e: "<sup>99m</sup>Tc-HMPAO"
      }
    },
    {
      year: 2024, number: 33, selectCount: 2,
      text: "アルツハイマー型認知症で特異性の高い血流低下部位はどれか。2つ選べ。",
      choices: {
        a: "楔前部",
        b: "中心前回",
        c: "後部帯状回",
        d: "後頭葉内側部",
        e: "前頭葉内側部"
      }
    },
    {
      year: 2024, number: 34, selectCount: 1,
      text: "心筋<sup>123</sup>I-MIBGシンチグラフィの心縦隔比が診断に有用な疾患はどれか。",
      choices: {
        a: "大型血管炎",
        b: "肥大型心筋症",
        c: "前頭側頭型認知症",
        d: "心サルコイドーシス",
        e: "レビー小体型認知症"
      }
    },
    {
      year: 2024, number: 35, selectCount: 2,
      text: "<sup>99m</sup>Tc-パーテクネテートシンチグラフィが診断に有用な疾患はどれか。2つ選べ。",
      choices: {
        a: "悪性黒色腫",
        b: "プランマー病",
        c: "ワルチン腫瘍",
        d: "MALTリンパ腫",
        e: "サルコイドーシス"
      }
    },
    {
      year: 2024, number: 36, selectCount: 2,
      text: "移植腎の機能を確認するための放射性医薬品はどれか。2つ選べ。",
      choices: {
        a: "<sup>99m</sup>Tc-ECD",
        b: "<sup>99m</sup>Tc-GSA",
        c: "<sup>99m</sup>Tc-HSA",
        d: "<sup>99m</sup>Tc-DTPA",
        e: "<sup>99m</sup>Tc-MAG3"
      }
    },
    // page 93 (Q37-Q41)
    {
      year: 2024, number: 37, selectCount: 1,
      text: "FDG-PETと比較してアミノ酸代謝PETが有用な疾患はどれか。",
      choices: {
        a: "肺癌",
        b: "大腸癌",
        c: "卵巣癌",
        d: "肝細胞癌",
        e: "悪性神経膠腫"
      }
    },
    {
      year: 2024, number: 38, selectCount: 1,
      text: "FDG-PETが有用な疾患はどれか。",
      choices: {
        a: "大型血管炎",
        b: "急性心筋梗塞",
        c: "肥大型心筋症",
        d: "たこつぼ型心筋症",
        e: "心アミロイドーシス"
      }
    },
    {
      year: 2024, number: 39, selectCount: 1,
      text: "バセドウ病の<sup>131</sup>I治療で甲状腺の吸収線量に<u>反比例する</u>のはどれか。",
      choices: {
        a: "<sup>131</sup>I投与量",
        b: "甲状腺重量",
        c: "甲状腺ヨウ素摂取率",
        d: "甲状腺におけるヨウ素の有効半減期",
        e: "甲状腺におけるヨウ素の生物学的半減期"
      }
    },
    {
      year: 2024, number: 40, selectCount: 1,
      text: "<sup>223</sup>Ra治療で正しいのはどれか。",
      choices: {
        a: "8週間間隔で最大4回の投与を行う。",
        b: "内臓転移を有する症例は治療適用である。",
        c: "放射線治療病室に入院して治療を行う必要がある。",
        d: "骨転移を有する内分泌治療抵抗性乳癌は治療適用である。",
        e: "1回当たりの投与放射能量はバセドウ病に対する<sup>131</sup>I治療より少ない。"
      }
    },
    {
      year: 2024, number: 41, selectCount: 1,
      text: "放射線誘発がんで正しいのはどれか。",
      choices: {
        a: "IMRTでリスクが低減できる。",
        b: "小児より高齢者でリスクが高い。",
        c: "固形がんは数ヶ月以降に発症する。",
        d: "陽子線治療でリスクは低減できる。",
        e: "白血病は数年以上の経過で発症する。"
      }
    },
    // page 94 (Q42-Q46)
    {
      year: 2024, number: 42, selectCount: 1,
      text: "放射線治療計画で用いられる体積の略語と正式名称との組合せで正しいのはどれか。",
      choices: {
        a: P("CTV", "Clinical target volume"),
        b: P("GTV", "Gross target volume"),
        c: P("ITV", "Initial target volume"),
        d: P("OAR", "Organs avoidance region"),
        e: P("PTV", "Primitive target volume")
      }
    },
    {
      year: 2024, number: 43, selectCount: 2,
      text: "パラレル〈並列〉臓器はどれか。2つ選べ。",
      choices: { a: "肺", b: "肝臓", c: "脊髄", d: "腸管", e: "脳幹" }
    },
    {
      year: 2024, number: 44, selectCount: 1,
      text: "体幹部定位放射線治療における患者の固定精度は何mm以内か。",
      choices: { a: "1", b: "2", c: "5", d: "7", e: "10" }
    },
    {
      year: 2024, number: 45, selectCount: 1,
      text: "粒子線治療に関する略語と正式名称との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("QA", "quality assurance"),
        b: P("LET", "linear energy transfer"),
        c: P("PDD", "percentage depth dose"),
        d: P("RBE", "relative biological effectiveness"),
        e: P("SOBP", "spread-out biological probability")
      }
    },
    {
      year: 2024, number: 46, selectCount: 1,
      text: "乳癌の乳房温存術後照射で正しいのはどれか。",
      choices: {
        a: "接線照射",
        b: "斜交2門照射",
        c: "直交2門照射",
        d: "左右対向2門照射",
        e: "前後対向2門照射"
      }
    },
    // page 95 (Q47-Q51)
    {
      year: 2024, number: 47, selectCount: 1,
      text: "前立腺癌の放射線治療で起こり得る有害事象で<u>誤っている</u>のはどれか。",
      choices: {
        a: "血尿",
        b: "直腸出血",
        c: "尿路閉塞",
        d: "前立腺肥大",
        e: "放射線皮膚炎"
      }
    },
    {
      year: 2024, number: 48, selectCount: 1,
      text: "全脳照射の晩期有害事象はどれか。",
      choices: {
        a: "頭痛",
        b: "脱毛",
        c: "中耳炎",
        d: "認知機能低下",
        e: "放射線皮膚炎"
      }
    },
    {
      year: 2024, number: 49, selectCount: 2,
      text: "頭頸部腫瘍の放射線治療で正しいのはどれか。2つ選べ。",
      choices: {
        a: "甲状腺癌は組織内照射の適応である。",
        b: "IMRTでは唾液腺の線量低減が可能である。",
        c: "喉頭癌Ⅰ期の5年生存率は50-70%である。",
        d: "併用薬物療法の代表はシスプラチンである。",
        e: "ヒト・パピローマウイルス関連中咽頭癌は放射線感受性が低い。"
      }
    },
    {
      year: 2024, number: 50, selectCount: 1,
      text: "腔内照射の適応となるのはどれか。",
      choices: { a: "口腔癌", b: "大腸癌", c: "膀胱癌", d: "外耳道癌", e: "子宮頸癌" }
    },
    {
      year: 2024, number: 51, selectCount: 2,
      text: "胎児被ばくで正しいのはどれか。2つ選べ。",
      choices: {
        a: "着床期では奇形が発生する。",
        b: "器官形成期では流産が発生する。",
        c: "胎児成長期では小頭症が発生する。",
        d: "発がんは全期間を通して発症の可能性がある。",
        e: "胎児期では0.1 Gyの線量で発育遅滞が生じる。"
      }
    },
    // page 96 (Q52-Q55)
    {
      year: 2024, number: 52, selectCount: 1,
      text: "放射線障害で正しいのはどれか。",
      choices: {
        a: "不妊は確率的影響である。",
        b: "白血病は確定的影響である。",
        c: "白内障は急性期障害である。",
        d: "急性期障害には確率的影響に分類されるものもある。",
        e: "急性期障害は照射部位の幹細胞が生存すれば可逆的である。"
      }
    },
    {
      year: 2024, number: 53, selectCount: 2,
      text: "タンパク質合成で正しいのはどれか。2つ選べ。",
      choices: {
        a: "5つの塩基配列により1個のアミノ酸に置き換わる。",
        b: "DNAの塩基配列はトランスファーRNAに転写される。",
        c: "タンパク質は細胞膜を貫通している構造をとるものがある。",
        d: "メッセンジャーRNAはミトコンドリアでタンパク質へ変換される。",
        e: "ゲノムDNAに存在する遺伝子はタンパク質合成に不必要なイントロンが存在する。"
      }
    },
    {
      year: 2024, number: 54, selectCount: 1,
      text: "4つのRで正しいのはどれか。",
      choices: {
        a: "sublethal damage repairは分割照射で起こる。",
        b: "reassortmentはG2M期に細胞が集まる現象である。",
        c: "repopulationは腫瘍組織にのみ適応される考えである。",
        d: "sublethal damage repairは通常照射3日後程度に起こる。",
        e: "reoxygenationは1回照射の優位性を裏付ける現象である。"
      }
    },
    {
      year: 2024, number: 55, selectCount: 1,
      text: "α/β値が10 Gyであることが見込まれる腫瘍細胞へX線を照射した際の生存曲線をLQモデルでフィッティングしたときにα＝0.5であった。80%生存率を与える線量[Gy]で最も近いのはどれか。<br>ただし、log 0.8 = −2.5とする。",
      choices: { a: "0.6", b: "1.6", c: "2.4", d: "3.6", e: "4.4" }
    },
    // page 97 (Q56-Q60)
    {
      year: 2024, number: 56, selectCount: 1,
      text: "ヒト体細胞における放射線誘発DNA二本鎖切断修復で正しいのはどれか。",
      choices: {
        a: "G<sub>2</sub>期においては、相同組換え修復は行われない。",
        b: "相同組換え修復では、相同染色体を用いて行われる。",
        c: "非相同末端結合修復は、姉妹染色体を用いて行われる。",
        d: "G<sub>1</sub>期においては、非相同末端結合による修復は行われない。",
        e: "非相同末端結合修復は、相同組換え修復に比べ誤りを起こしやすい。"
      }
    },
    {
      year: 2024, number: 57, selectCount: 1,
      text: "放射線照射で生じるラジカルやラジカル産物で正しいのはどれか。",
      choices: {
        a: "水和電子は強い酸化剤である。",
        b: "過酸化水素はDNAに損傷を与えることは無い。",
        c: "ヒドロキシルラジカルはpHを決める要因である。",
        d: "過酸化水素を分解する酵素は生体内には存在しない。",
        e: "ヒドロキシルラジカルはDNAと作用し損傷を与える。"
      }
    },
    {
      year: 2024, number: 58, selectCount: 1,
      text: "放射線感受性が最も高いのはどれか。",
      choices: { a: "B細胞", b: "T細胞", c: "好中球", d: "NK細胞", e: "マクロファージ" }
    },
    {
      year: 2024, number: 59, selectCount: 1,
      text: "皮膚にγ線を10 Gy急性被ばくした際の人体への影響で正しいのはどれか。",
      choices: {
        a: "被ばく中に痛みを感じる。",
        b: "被ばく中に軽度の熱感を感じる。",
        c: "被ばく後2日以内に脱毛が生じる。",
        d: "被ばく後に色素沈着が起こることはない。",
        e: "被ばく後2日以内に一過性の紅斑を認める。"
      }
    },
    {
      year: 2024, number: 60, selectCount: 1,
      text: "RBE〈生物学的効果比〉で正しいのはどれか。",
      choices: {
        a: "線量による影響を受けない。",
        b: "線量率による影響を受ける。",
        c: "細胞の種類による影響を受けない。",
        d: "指標とする生物学的エンドポイントによる影響を受けない。",
        e: "基準放射線としては一般に高エネルギーX線が用いられる。"
      }
    }
  ];

  window.MEDBIO_QUESTIONS = (window.MEDBIO_QUESTIONS || []).concat(questions);
})();
