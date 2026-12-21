// 2022年度 医学物理士認定試験 多肢選択式 医学生物系試験問題（全60問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;
  const SQ = (r) => `<span class="sqrt"><span class="rad">${r}</span></span>`;

  const questions = [
    // page 47 (Q1-Q5)
    {
      year: 2022, number: 1, selectCount: 1,
      text: "2番目に背側に存在するのはどれか。",
      choices: { a: "精嚢", b: "恥骨", c: "直腸", d: "尿道", e: "前立腺" }
    },
    {
      year: 2022, number: 2, selectCount: 2,
      text: "延髄と近接しているのはどれか。2つ選べ。",
      choices: { a: "橋", b: "中脳", c: "側脳室", d: "第3脳室", e: "第4脳室" }
    },
    {
      year: 2022, number: 3, selectCount: 1,
      text: "中耳の構造はどれか。",
      choices: { a: "蝸牛", b: "前庭", c: "骨迷路", d: "耳小骨", e: "半規管" }
    },
    {
      year: 2022, number: 4, selectCount: 1,
      text: "肝臓で正しいのはどれか。",
      choices: {
        a: "右葉は左葉より大きい。",
        b: "栄養血管は門脈である。",
        c: "肝静脈は肝門から出る。",
        d: "10の区域に分けられる。",
        e: "鎌状靱帯で右葉と左葉に分けられる。"
      }
    },
    {
      year: 2022, number: 5, selectCount: 1,
      text: "気管で正しいのはどれか。",
      choices: {
        a: "食道の背側に位置する。",
        b: "軟骨が全周を取り囲む。",
        c: "第5胸椎レベルで分岐する。",
        d: "内腔表面に線毛は見られない。",
        e: "甲状軟骨下縁レベルから始まる。"
      }
    },
    // page 48 (Q6-Q8)
    {
      year: 2022, number: 6, selectCount: 1,
      text: "内分泌器官<u>でない</u>のはどれか。",
      choices: { a: "膵臓", b: "副腎", c: "下垂体", d: "甲状腺", e: "耳下腺" }
    },
    {
      year: 2022, number: 7, selectCount: 2,
      text: "心筋細胞の活動電位から筋収縮までにおいて細胞質内濃度が上昇するのはどれか。2つ選べ。",
      choices: {
        a: "ATP",
        b: "K<sup>+</sup>イオン",
        c: "Cl<sup>−</sup>イオン",
        d: "Na<sup>+</sup>イオン",
        e: "Ca<sup>2+</sup>イオン"
      }
    },
    {
      year: 2022, number: 8, selectCount: 1,
      figure: "mb-2022-08",
      text: "図にMRI画像を示す。運動野があるのはどれか。",
      choices: { a: "①", b: "②", c: "③", d: "④", e: "⑤" }
    },
    // page 49 (Q9)
    {
      year: 2022, number: 9, selectCount: 1,
      figure: "mb-2022-09",
      text: "図に心拍出時の大動脈の伸展性と血圧の関係を説明するための概念図および等価回路図を示す。心拍出量を <i>I</i><sub>(t)</sub>、血流の慣性を <i>L</i>、大動脈弁の抵抗を <i>R</i><sub>A</sub>、末梢血管抵抗を <i>R</i><sub>C</sub>、大動脈が弾性拡張により収縮期に広がってため込む血液量を <i>q</i>、大動脈の膨らみやすさをコンプライアンス <i>C</i>、血圧を <i>V</i><sub>(t)</sub>、心拍数を <i>f</i> とし、大動脈弁閉鎖不全は無く、収縮期開始 <i>t</i> = 0 において大動脈の弾性拡張は無いものとする。この回路図について正しいのはどれか。<br>ただし、虚数単位を <i>j</i> とする。",
      choices: {
        a: `<i>V</i><sub>AC</sub> = ${F("<i>I</i><sub>(t)</sub>", `${F("1", "<i>R</i><sub>C</sub>")} + <i>j</i>2π<i>fC</i>`)}`,
        b: `<i>V</i><sub>AC</sub> = ${F("1", SQ(`(${F("1", "<i>R</i><sub>C</sub>")})<sup>2</sup> + (2π<i>fC</i>)<sup>2</sup>`))}`,
        c: `<i>I</i><sub>(t)</sub> = ${F("<i>V</i><sub>AC(t)</sub>", "<i>R</i><sub>C</sub>")} + <i>C</i> ${F("<i>dV</i><sub>AC(t)</sub>", "<i>dt</i>")}`,
        d: `(1 + ${F("<i>R</i><sub>A</sub>", "<i>R</i><sub>C</sub>")}) <i>I</i><sub>(t)</sub> + <i>CR</i><sub>A</sub> ${F("<i>I</i><sub>(t)</sub>", "<i>dt</i>")} = ${F("<i>V</i><sub>HC(t)</sub>", "<i>R</i><sub>C</sub>")} + <i>C</i> ${F("<i>dV</i><sub>HC(t)</sub>", "<i>dt</i>")}`,
        e: `(1 + ${F("<i>R</i><sub>A</sub>", "<i>R</i><sub>C</sub>")}) <i>I</i><sub>(t)</sub> + (<i>CR</i><sub>A</sub> + ${F("<i>L</i>", "<i>R</i><sub>C</sub>")}) ${F("<i>I</i><sub>(t)</sub>", "<i>dt</i>")} + <i>LC</i> ${F("<i>d</i><sup>2</sup><i>I</i><sub>(t)</sub>", "<i>dt</i><sup>2</sup>")} = ${F("<i>V</i><sub>(t)</sub>", "<i>R</i><sub>C</sub>")} + <i>C</i> ${F("<i>dV</i><sub>(t)</sub>", "<i>dt</i>")}`
      }
    },
    // page 50 (Q10-Q14)
    {
      year: 2022, number: 10, selectCount: 1,
      text: "体性感覚が<u>ない</u>部位はどれか。",
      choices: { a: "胸膜", b: "筋肉", c: "骨髄", d: "骨膜", e: "漿膜" }
    },
    {
      year: 2022, number: 11, selectCount: 2,
      text: "副交感神経優位で起こる生体反応はどれか。2つ選べ。",
      choices: { a: "血圧低下", b: "膀胱収縮", c: "気管支拡張", d: "心拍数増加", e: "消化管運動低下" }
    },
    {
      year: 2022, number: 12, selectCount: 1,
      text: "肺機能で正しいのはどれか。",
      choices: {
        a: "COPDにより1秒量は増加する。",
        b: "間質性肺炎により拡散能は低下する。",
        c: "酸素飽和度90%は呼吸状態良好である。",
        d: "閉塞性無気肺により1秒量は増加する。",
        e: "放射線肺臓炎により拡散能は増加する。"
      }
    },
    {
      year: 2022, number: 13, selectCount: 1,
      text: "正常腎の機能で正しいのはどれか。",
      choices: {
        a: "クレアチニンの再吸収を行う。",
        b: "骨髄に対する内分泌作用を持つ。",
        c: "1日に約20 Lの原尿が産生される。",
        d: "過剰なビタミンDを不活性化する。",
        e: "心拍出量の約5%の血液量が腎臓に供給される。"
      }
    },
    {
      year: 2022, number: 14, selectCount: 1,
      text: "病理検査で正しいのはどれか。",
      choices: {
        a: "PCR検査ではRNAを増幅させて調べる。",
        b: "擦過細胞診は液状検体に対して行われる。",
        c: "センチネルリンパ節は免疫染色において判断する。",
        d: "免疫組織化学染色はがん細胞特有の抗体を染色する。",
        e: "オンコタイプ検査で乳がんの補助的な治療法が変わる。"
      }
    },
    // page 51 (Q15-Q19)
    {
      year: 2022, number: 15, selectCount: 1,
      text: "癌の発生に感染が<u>関連しない</u>のはどれか。",
      choices: { a: "胃癌", b: "肝臓癌", c: "大腸癌", d: "子宮頸癌", e: "上咽頭癌" }
    },
    {
      year: 2022, number: 16, selectCount: 1,
      text: "分子標的治療で<u>誤っている</u>のはどれか。",
      choices: {
        a: "新規薬剤が開発しやすい。",
        b: "放射線治療と併用することがある。",
        c: "一つの薬剤で多くの種類の腫瘍に効果がある。",
        d: "正常細胞全般への毒性は既存抗がん剤より少ない。",
        e: "EGFRはEGFを認識しシグナル伝達を行う受容体である。"
      }
    },
    {
      year: 2022, number: 17, selectCount: 2,
      text: "腫瘍と腫瘍マーカーとの組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("胃癌", "PIVKA-II"),
        b: P("肺腺癌", "NSE"),
        c: P("甲状腺癌", "CA19-9"),
        d: P("前立腺癌", "PSA"),
        e: P("肺扁平上皮癌", "CYFRA")
      }
    },
    {
      year: 2022, number: 18, selectCount: 1,
      text: "腫瘍と好発部位との組合せで正しいのはどれか。",
      choices: {
        a: P("胃癌", "穹隆部"),
        b: P("乳癌", "内側上部"),
        c: P("大腸癌", "直腸"),
        d: P("脳胚腫", "前頭葉"),
        e: P("前立腺癌", "移行領域")
      }
    },
    {
      year: 2022, number: 19, selectCount: 1,
      text: "TNM分類で正しいのはどれか。",
      choices: {
        a: "M分類はリンパ節転移を表す。",
        b: "病理所見がないと決定できない。",
        c: "pTNMは病理学的病期分類のことである。",
        d: "近接臓器への進展はT分類に影響しない。",
        e: "治療効果が高い場合には再評価が必要である。"
      }
    },
    // page 52 (Q20-Q24)
    {
      year: 2022, number: 20, selectCount: 2,
      text: "乳癌で正しいのはどれか。2つ選べ。",
      choices: {
        a: "移行上皮癌が多い。",
        b: "乳管に沿って進展する。",
        c: "女性の死因の第1位である。",
        d: "まず鎖骨上窩リンパ節に転移する。",
        e: "HER2やホルモン感受性でサブタイプ分類される。"
      }
    },
    {
      year: 2022, number: 21, selectCount: 2,
      text: "マンモグラフィで正しいのはどれか。2つ選べ。",
      choices: {
        a: "高濃度乳腺では乳癌を発見しやすい。",
        b: "血管に沿った石灰化は悪性が疑われる。",
        c: "微細分枝状の石灰化は悪性が疑われる。",
        d: "カテゴリー3は悪性の疑いと判断される。",
        e: "内外斜位方向〈MLO〉撮影で大胸筋が描出される。"
      }
    },
    {
      year: 2022, number: 22, selectCount: 1,
      text: "ヨード造影剤で正しいのはどれか。",
      choices: {
        a: "主な排泄経路は胆道である。",
        b: "イオン性造影剤が主流である。",
        c: "腎機能に関わらず投与が可能である。",
        d: "投与数日後に重篤な副作用が起こることはない。",
        e: "腎機能低下があればビグアナイド系糖尿病薬を休薬する。"
      }
    },
    {
      year: 2022, number: 23, selectCount: 1,
      text: "急性硬膜下血腫のCT所見で正しいのはどれか。",
      choices: {
        a: "しばしば脳挫傷を合併する。",
        b: "高率に頭蓋骨折を合併する。",
        c: "縫合線を越えて広がることは少ない。",
        d: "主な出血源は中硬膜動脈の破綻である。",
        e: "脳表に沿った凸レンズ型の高吸収域を呈する。"
      }
    },
    {
      year: 2022, number: 24, selectCount: 1,
      text: "後縦隔に含まれる構造はどれか。",
      choices: { a: "胸腺", b: "心臓", c: "甲状腺", d: "交感神経幹", e: "上行大動脈" }
    },
    // page 53 (Q25-Q29)
    {
      year: 2022, number: 25, selectCount: 1,
      text: "脳の髄鞘化の評価に最も適した検査はどれか。",
      choices: {
        a: "CT",
        b: "MRI",
        c: "<sup>18</sup>F-FDG-PET",
        d: "脳血流SPECT",
        e: "脳受容体SPECT"
      }
    },
    {
      year: 2022, number: 26, selectCount: 1,
      text: "軸断像において左腎から最も遠い構造はどれか。",
      choices: { a: "膵臓", b: "脾臓", c: "下大静脈", d: "十二指腸", e: "左腸腰筋" }
    },
    {
      year: 2022, number: 27, selectCount: 1,
      text: "正常の脊椎MRIのT2強調像で最も低信号を呈するのはどれか。",
      choices: { a: "骨髄", b: "髄核", c: "脊髄", d: "骨皮質", e: "脳脊髄液" }
    },
    {
      year: 2022, number: 28, selectCount: 1,
      text: "膵体尾部の腫瘤性病変の診断で有用性が<u>最も低い</u>と考えられるのはどれか。",
      choices: {
        a: "PET/CT",
        b: "超音波内視鏡",
        c: "MR胆管膵管撮影",
        d: "点滴静注胆のう造影",
        e: "内視鏡的逆行性胆管膵管造影"
      }
    },
    {
      year: 2022, number: 29, selectCount: 1,
      text: "28歳の女性が右下腹部痛で受診した。最初に行う画像検査はどれか。",
      choices: { a: "CT", b: "MRI", c: "超音波", d: "PET/CT", e: "単純X線" }
    },
    // page 54 (Q30-Q32)
    {
      year: 2022, number: 30, selectCount: 1,
      figure: "mb-2022-30",
      text: "矢印が指す骨はどれか。",
      choices: { a: "坐骨", b: "仙骨", c: "恥骨", d: "腸骨", e: "尾骨" }
    },
    {
      year: 2022, number: 31, selectCount: 1,
      text: "ある <sup>99m</sup>Tc製剤の生物学的半減期が6時間である場合、有効半減期として最も近いのはどれか。",
      choices: { a: "1時間", b: "2時間", c: "3時間", d: "4時間", e: "5時間" }
    },
    {
      year: 2022, number: 32, selectCount: 1,
      text: "テクネジェネレータからミルキングして <sup>99m</sup>Tc-tetrofosminを標識して投与したところ、シンチグラムで対象臓器が描出されずに甲状腺が強く描出された。最も考えやすい理由はどれか。",
      choices: { a: "腎不全", b: "標識不良", c: "重症心不全", d: "生理的集積", e: "甲状腺悪性リンパ腫" }
    },
    // page 55 (Q33-Q36)
    {
      year: 2022, number: 33, selectCount: 1,
      text: "てんかん焦点の診断に用いられる放射性薬剤はどれか。",
      choices: {
        a: "<sup>123</sup>I-IMZ",
        b: "<sup>123</sup>I-MIBG",
        c: "<sup>123</sup>I-BMIPP",
        d: "<sup>123</sup>I-FP-CIT",
        e: "<sup>123</sup>I-ヨウ化ナトリウム"
      }
    },
    {
      year: 2022, number: 34, selectCount: 1,
      text: "Warthin腫瘍の診断に有用な放射性薬剤はどれか。",
      choices: {
        a: "<sup>131</sup>I-MIBG",
        b: "<sup>99m</sup>Tc-MAA",
        c: "<sup>201</sup>Tl-塩化タリウム",
        d: "<sup>111</sup>In-塩化インジウム",
        e: "<sup>99m</sup>Tc-パーテクネテイト"
      }
    },
    {
      year: 2022, number: 35, selectCount: 2,
      text: "<sup>99m</sup>Tc-PYPシンチグラフィで心筋に集積を認めた場合に可能性が高い疾患はどれか。2つ選べ。",
      choices: { a: "心筋梗塞", b: "心房細動", c: "拡張型心筋症", d: "肥大型心筋症", e: "心アミロイドーシス" }
    },
    {
      year: 2022, number: 36, selectCount: 1,
      text: "糸球体濾過量〈GFR〉の評価に用いられる放射性薬剤はどれか。",
      choices: {
        a: "<sup>99m</sup>Tc-PYP",
        b: "<sup>99m</sup>Tc-MIBI",
        c: "<sup>99m</sup>Tc-DTPA",
        d: "<sup>99m</sup>Tc-MAG3",
        e: "<sup>99m</sup>Tc-DMSA"
      }
    },
    // page 56 (Q37-Q40)
    {
      year: 2022, number: 37, selectCount: 1,
      text: "正常の <sup>18</sup>F-FDG-PET画像において以下の臓器の中で最も強い生理的集積部位はどれか。",
      choices: { a: "脳", b: "肝臓", c: "脾臓", d: "甲状腺", e: "唾液腺" }
    },
    {
      year: 2022, number: 38, selectCount: 1,
      text: "非典型的な画像所見を示すAlzheimer病の診断に有用なのはどれか。",
      choices: {
        a: "<sup>99m</sup>Tc-PYP SPECT",
        b: "<sup>15</sup>O-標識ガス PET",
        c: "<sup>123</sup>I-FP-CIT SPECT",
        d: "<sup>11</sup>C-メチオニン PET",
        e: "<sup>18</sup>F-標識アミロイドβ PET"
      }
    },
    {
      year: 2022, number: 39, selectCount: 2,
      text: "<sup>131</sup>I内用療法の対象となる疾患はどれか。2つ選べ。",
      choices: {
        a: "甲状腺髄様癌",
        b: "甲状腺乳頭癌",
        c: "甲状腺濾胞癌",
        d: "甲状腺未分化癌",
        e: "甲状腺悪性リンパ腫"
      }
    },
    {
      year: 2022, number: 40, selectCount: 1,
      text: "RI内用療法における放射性薬剤の投与および患者管理について<u>誤っている</u>のはどれか。",
      choices: {
        a: "純β線放出核種では一般病棟で投与できる。",
        b: "純α線放出核種では外来投与後に帰宅できる。",
        c: "純β線放出核種では外来投与後に帰宅できる。",
        d: "β線と共にγ線も放出する核種では退出基準を満たすまで入院が必要である。",
        e: "β線と共にγ線も放出する核種では退出基準以下であれば外来治療が可能である。"
      }
    },
    // page 57 (Q41-Q45)
    {
      year: 2022, number: 41, selectCount: 1,
      text: "呼吸性移動対策で治療時間が延長するのはどれか。",
      choices: { a: "酸素吸入", b: "腹部圧迫", c: "呼吸同期法", d: "呼吸抑制法", e: "動体追尾照射法" }
    },
    {
      year: 2022, number: 42, selectCount: 1,
      text: "限局性の脳胚腫に対する放射線治療法はどれか。",
      choices: { a: "全身照射", b: "全脳室照射", c: "拡大局所照射", d: "全脳全脊髄照射", e: "脳定位放射線照射" }
    },
    {
      year: 2022, number: 43, selectCount: 1,
      text: "頭頸部のリスク臓器と通常分割照射時の耐容線量との組合せで正しいのはどれか。",
      choices: {
        a: P("脳", "20 Gy"),
        b: P("脊髄", "30 Gy"),
        c: P("脳幹", "26 Gy"),
        d: P("耳下腺", "60 Gy"),
        e: P("水晶体", "10 Gy")
      }
    },
    {
      year: 2022, number: 44, selectCount: 1,
      text: "小細胞肺癌の予防的全脳照射で用いる線量分割はどれか。",
      choices: { a: "8 Gy / 1回", b: "20 Gy / 5回", c: "25 Gy / 10回", d: "30 Gy / 10回", e: "42 Gy / 4回" }
    },
    {
      year: 2022, number: 45, selectCount: 2,
      text: "乳房温存術後照射でブースト照射が推奨されるのはどれか。2つ選べ。",
      choices: { a: "高齢者", b: "若年者", c: "断端陽性", d: "HER2陽性", e: "腋窩リンパ節転移" }
    },
    // page 58 (Q46-Q50)
    {
      year: 2022, number: 46, selectCount: 1,
      text: "小児白血病に対する全身照射の総線量［Gy］はどれか。",
      choices: { a: "2", b: "12", c: "24", d: "36", e: "48" }
    },
    {
      year: 2022, number: 47, selectCount: 1,
      text: "肝臓癌の定位放射線治療で起こり得る有害事象で<u>誤っている</u>のはどれか。",
      choices: {
        a: "胆管炎",
        b: "急性膵炎",
        c: "肋骨骨折",
        d: "放射線皮膚炎",
        e: "RILD（radiation-induced liver disease）"
      }
    },
    {
      year: 2022, number: 48, selectCount: 2,
      text: "前立腺癌のリスク分類に用いられるのはどれか。2つ選べ。",
      choices: {
        a: "下血",
        b: "尿回数",
        c: "治療前PSA",
        d: "Gleason score",
        e: "PS（performance status）"
      }
    },
    {
      year: 2022, number: 49, selectCount: 1,
      text: "子宮頸癌術後照射においてリスク臓器<u>でない</u>のはどれか。",
      choices: { a: "小腸", b: "膣壁", c: "直腸", d: "膀胱", e: "骨盤骨" }
    },
    {
      year: 2022, number: 50, selectCount: 1,
      text: "全頸部照射の適応となるのはどれか。",
      choices: { a: "甲状腺癌", b: "頸部食道癌", c: "早期喉頭癌", d: "唾液腺腫瘍", e: "進行下咽頭癌" }
    },
    // page 59 (Q51-Q55)
    {
      year: 2022, number: 51, selectCount: 1,
      text: "全身2 Gy急性被ばく後の反応はどれか。",
      choices: { a: "嘔吐", b: "意識障害", c: "永久脱毛", d: "皮膚潰瘍", e: "胃・腸管壊死" }
    },
    {
      year: 2022, number: 52, selectCount: 1,
      text: "腫瘍の放射線感受性の組合せで正しいのはどれか。",
      choiceHeader: P("（高）", "（低）"),
      choices: {
        a: P("膠芽腫", "中枢神経系悪性リンパ腫"),
        b: P("子宮体癌", "子宮頸癌"),
        c: P("悪性黒色腫", "基底細胞癌"),
        d: P("甲状腺乳頭癌", "甲状腺未分化癌"),
        e: P("MALTリンパ腫", "デスモイド腫瘍")
      }
    },
    {
      year: 2022, number: 53, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。",
      choices: {
        a: "H<sub>2</sub>O<sub>2</sub>はフリーラジカルである。",
        b: "OHラジカルは細胞増殖を促す。",
        c: "OHラジカルは間接作用因子である。",
        d: "システインはラジカルスカベンジャーである。",
        e: "フリーラジカルはエネルギー的に安定である。"
      }
    },
    {
      year: 2022, number: 54, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: P("α線", "細胞周期依存性が大きい。"),
        b: P("電子線", "直接作用が大きい。"),
        c: P("陽子線", "生物学的効果比が1に近い。"),
        d: P("速中性子線", "酸素増感比が大きい。"),
        e: P("炭素イオン線", "潜在的致死損傷回復が大きい。")
      }
    },
    {
      year: 2022, number: 55, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。",
      choices: {
        a: "重度の貧血は放射線増感に繋がる。",
        b: "腫瘍の微小環境が放射線感受性に関係する。",
        c: "小児患者の二次がんは照射時の年齢が関与する。",
        d: "乳房照射の有害反応の程度に個人差は生じない。",
        e: "アポトーシスの頻度は照射後7日目がピークである。"
      }
    },
    // page 60 (Q56-Q58)
    {
      year: 2022, number: 56, selectCount: 2,
      text: "遺伝子組換えに関係があるのはどれか。2つ選べ。",
      choices: {
        a: "制限酵素",
        b: "ベクター",
        c: "MTTアッセイ",
        d: "ラジオイムノアッセイ（RIA）",
        e: "酵素結合免疫吸着測定法（ELISA）"
      }
    },
    {
      year: 2022, number: 57, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。",
      choices: {
        a: "分子標的薬の効果には個人差がある。",
        b: "白金化合物は細胞にDNA損傷を与える。",
        c: "性ホルモン拮抗薬で抗腫瘍効果は得られない。",
        d: "ミソニダゾールは放射線防護剤として作用する。",
        e: "免疫チェックポイント阻害剤は腫瘍細胞を直接的に殺傷する。"
      }
    },
    {
      year: 2022, number: 58, selectCount: 1,
      text: "コロニー形成法により細胞生存率を算出するために実験を行い、6 Gy照射したある細胞Aを10000個シャーレに撒いて1週間培養した際に、100個のコロニーが観察された。0 Gyの細胞生存率を1.0として正規化した場合に細胞Aの生存率は0.05となった。細胞AのPlating Efficiencyはいくらか。",
      choices: { a: "0.1", b: "0.2", c: "1", d: "2", e: "算出不能" }
    },
    // page 61 (Q59-Q60)
    {
      year: 2022, number: 59, selectCount: 1,
      figure: "mb-2022-59",
      text: "図に、ある細胞を1回照射、分割照射（3回）を行った場合のLQモデルによる細胞生存率曲線を示す。細線は細胞A、破線は細胞Bの光子線照射、太線は細胞Bの炭素線照射を行った際の細胞生存率を示している。正しいのはどれか。<br>ただし、横軸のスケールは同一である。",
      choices: {
        a: "RBEは線量に依存しない。",
        b: "左図の破線は遅発反応性である。",
        c: "左図の太線はβの寄与が大きい。",
        d: "左図の細線は分割照射を行うと右図の①になる。",
        e: "炭素線照射では分割回数を増やすことにより、①と②の中間に曲線が位置する。"
      }
    },
    {
      year: 2022, number: 60, selectCount: 1,
      text: "細胞周期で正しいのはどれか。",
      choices: {
        a: "M期はDNA複製期である。",
        b: "G1期の細胞は次にM期へ移行する。",
        c: "G2期はDNA損傷のチェックポイントがない。",
        d: "M期にはDNA損傷のチェックポイントがない。",
        e: "Fucciにより、細胞の細胞周期分布が識別できる。"
      }
    }
  ];

  window.MEDBIO_QUESTIONS = (window.MEDBIO_QUESTIONS || []).concat(questions);
})();
