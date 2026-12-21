// 2021年度 医学物理士認定試験 多肢選択式 医学生物系試験問題（全60問）
(function () {
  const F = (n, d) => `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const P = (l, r) => `<span class="pair"><span class="pair-l">${l}</span><span class="pair-line"></span><span class="pair-r">${r}</span></span>`;

  const questions = [
    // page 29 (Q1-Q3)
    {
      year: 2021, number: 1, selectCount: 2,
      text: "大動脈弓から直接分岐するのはどれか。2つ選べ。",
      choices: { a: "腕頭動脈", b: "左総頸動脈", c: "右総頸動脈", d: "左椎骨動脈", e: "右椎骨動脈" }
    },
    {
      year: 2021, number: 2, selectCount: 1,
      figure: "mb-2021-02",
      text: "図の★の位置に発生した乳癌（乳管癌）のリンパ節進展様式について、頻度の高い順にならべたものはどれか。",
      choices: {
        a: "① → ② → ③",
        b: "① → ② → ⑤",
        c: "② → ① → ③",
        d: "② → ③ → ④",
        e: "③ → ② → ①"
      }
    },
    {
      year: 2021, number: 3, selectCount: 1,
      text: "心臓の血液循環で正しいのはどれか。",
      choices: {
        a: "右心室 → 肺動脈",
        b: "右心房 → 僧帽弁",
        c: "左心室 → 肺静脈",
        d: "左心房 → 三尖弁",
        e: "大静脈 → 左心房"
      }
    },
    // page 30 (Q4-Q8)
    {
      year: 2021, number: 4, selectCount: 1,
      text: "腹腔内臓器はどれか。",
      choices: { a: "胃", b: "膵臓", c: "尿管", d: "副腎", e: "腹部大動脈" }
    },
    {
      year: 2021, number: 5, selectCount: 1,
      text: "神経と機能との組合せで正しいのはどれか。",
      choices: {
        a: P("視神経", "眼球運動"),
        b: P("外転神経", "平衡感覚"),
        c: P("滑車神経", "聴覚"),
        d: P("三叉神経", "知覚"),
        e: P("舌下神経", "味覚")
      }
    },
    {
      year: 2021, number: 6, selectCount: 1,
      text: "言語中枢のWernicke野があるのはどれか。",
      choices: { a: "小脳", b: "後頭葉", c: "前頭葉", d: "側頭葉", e: "頭頂葉" }
    },
    {
      year: 2021, number: 7, selectCount: 1,
      text: "筋肉について正しいのはどれか。",
      choices: {
        a: "心筋は骨格筋である。",
        b: "平滑筋は随意筋である。",
        c: "活動電位により弛緩が始まる。",
        d: "カリウムイオンが収縮を調節する。",
        e: "アクチンとミオシンの相互作用で収縮する。"
      }
    },
    {
      year: 2021, number: 8, selectCount: 1,
      text: "細胞内液より細胞外液に多く含まれるイオンはどれか。",
      choices: { a: "リン酸", b: "カリウム", c: "ナトリウム", d: "タンパク質", e: "マグネシウム" }
    },
    // page 31 (Q9-Q11)
    {
      year: 2021, number: 9, selectCount: 1,
      text: "正しいのはどれか。",
      choices: {
        a: "精子は精嚢腺で作られる。",
        b: "月経周期は約60日である。",
        c: "女性の性染色体はXYである。",
        d: "思春期に第一次性徴が発現する。",
        e: "受精卵は卵管内を絨毛運動で運ばれる。"
      }
    },
    {
      year: 2021, number: 10, selectCount: 1,
      text: "脂肪を吸収するのはどこか。",
      choices: { a: "胃", b: "小腸", c: "食道", d: "大腸", e: "十二指腸" }
    },
    {
      year: 2021, number: 11, selectCount: 1,
      figure: "mb-2021-11",
      text: "肺の換気に関して、左図のように胸腔内圧−<i>P</i>、換気量 <i>V</i>、肺の膨らみやすさ（コンプライアンス）<i>C</i>、気道抵抗 <i>R</i> とすると、吸気の過程は右図の電気回路におけるコンデンサの電気容量を換気量 <i>V</i> と置き換えた時と似たような関係にある。胸腔内圧についての正しい関係式を選べ。",
      choices: {
        a: "<i>P</i> = <i>V</i>/<i>C</i> + <i>R</i>・<i>dV</i>/<i>dt</i>",
        b: "<i>P</i> = <i>V</i>/<i>C</i> − <i>dV</i>/<i>dt</i>・<i>R</i><sup>2</sup>",
        c: "<i>P</i> = <i>CV</i> + (1/<i>R</i><sup>2</sup>)・<i>dV</i>/<i>dt</i>",
        d: "<i>P</i> = <i>CV</i><sup>2</sup> + (<i>dV</i>/<i>dt</i>)<sup>2</sup>・<i>R</i>/2",
        e: "<i>P</i> = <i>CV</i><sup>2</sup> + (1/<i>R</i>)・(<i>dV</i>/<i>dt</i>)<sup>2</sup>"
      }
    },
    // page 32 (Q12-Q16)
    {
      year: 2021, number: 12, selectCount: 1,
      text: "血液で正しいのはどれか。",
      choices: {
        a: "血漿は電解質を含まない。",
        b: "赤血球は鉄欠乏で大きくなる。",
        c: "血小板の寿命は約120日である。",
        d: "白血球分画では好中球が最多である。",
        e: "日本人で2番目に多い血液型はA型である。"
      }
    },
    {
      year: 2021, number: 13, selectCount: 1,
      text: "ホルモンと生理作用との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("メラトニン", "睡眠誘発"),
        b: P("グルカゴン", "血糖値上昇"),
        c: P("パラソルモン", "血中カルシウム濃度低下"),
        d: P("成長ホルモン", "蛋白同化"),
        e: P("ノルアドレナリン", "血圧上昇")
      }
    },
    {
      year: 2021, number: 14, selectCount: 1,
      text: "感染や環境因子が発がんに<u>関与しない</u>のはどれか。",
      choices: { a: "膠芽腫", b: "子宮頸癌", c: "中咽頭癌", d: "悪性黒色腫", e: "悪性中皮腫" }
    },
    {
      year: 2021, number: 15, selectCount: 1,
      text: "腫瘍の発生と増殖で正しいのはどれか。",
      choices: {
        a: "腫瘍の発生は非常にまれな事象である。",
        b: "がん抑制遺伝子はネクローシスを誘導する。",
        c: "発がんプロセスはイニシエーションから始まる。",
        d: "多段階発がんとはがんが同時多発することをいう。",
        e: "がん遺伝子とはがんが発生しやすい家系のことをいう。"
      }
    },
    {
      year: 2021, number: 16, selectCount: 2,
      text: "正しいのはどれか。2つ選べ。",
      choices: {
        a: "腫瘍細胞に対しては液性免疫が主体である。",
        b: "細胞異型は腫瘍の悪性度と必ずしも相関しない。",
        c: "免疫チェックポイント阻害薬は現在主流の免疫療法である。",
        d: "ひとつの腫瘍組織中の腫瘍細胞はすべて同じ性質を持つ。",
        e: "すべての悪性腫瘍には前駆病変として良性腫瘍の状態がある。"
      }
    },
    // page 33 (Q17-Q21)
    {
      year: 2021, number: 17, selectCount: 2,
      text: "腫瘍と腫瘍マーカーとの組合せで正しいのはどれか。2つ選べ。",
      choices: {
        a: P("膵臓癌", "CA19-9"),
        b: P("肺腺癌", "CYFRA"),
        c: P("肝細胞癌", "PIVKA-II"),
        d: P("前立腺癌", "AFP"),
        e: P("小細胞肺癌", "CEA")
      }
    },
    {
      year: 2021, number: 18, selectCount: 1,
      text: "前立腺癌で正しいのはどれか。",
      choices: {
        a: "扁平上皮癌が多い。",
        b: "辺縁領域に好発する。",
        c: "PSAは癌でのみ高値となる。",
        d: "肺転移が高頻度にみられる。",
        e: "悪性度が高いほどGleason scoreは低くなる。"
      }
    },
    {
      year: 2021, number: 19, selectCount: 1,
      text: "腫瘍と転移（播種）しやすい部位との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("胃癌", "脳"),
        b: P("髄芽腫", "脳脊髄液腔"),
        c: P("卵巣癌", "腹膜"),
        d: P("精巣腫瘍", "傍大動脈リンパ節"),
        e: P("小細胞肺癌", "脳")
      }
    },
    {
      year: 2021, number: 20, selectCount: 1,
      text: "分子標的治療について<u>誤っている</u>のはどれか。",
      choices: {
        a: "モノクローナル抗体を用いる。",
        b: "放射線治療と併用することがある。",
        c: "乳癌で抗HER2抗体治療をおこなう。",
        d: "特異性が少なく多くの癌腫に適用できる。",
        e: "腫瘍に特異的なタンパクなどを標的とする。"
      }
    },
    {
      year: 2021, number: 21, selectCount: 1,
      text: "超音波検査に<u>関係しない</u>のはどれか。",
      choices: {
        a: "Bモード",
        b: "ドプラ法",
        c: "エラストグラフィ",
        d: "スペクトロスコピー",
        e: "造影剤（マイクロバブル）"
      }
    },
    // page 34 (Q22-Q24)
    {
      year: 2021, number: 22, selectCount: 1,
      figure: "mb-2021-22",
      text: "頭部MRI体軸断面を示す。障害されると上下肢の麻痺をきたす部位はどれか。",
      choices: { a: "①", b: "②", c: "③", d: "④", e: "⑤" }
    },
    {
      year: 2021, number: 23, selectCount: 1,
      text: "顔面神経麻痺をきたしやすいのはどれか。",
      choices: { a: "舌癌", b: "下咽頭癌", c: "甲状腺癌", d: "耳下腺癌", e: "上顎洞癌" }
    },
    {
      year: 2021, number: 24, selectCount: 1,
      text: "胸部X線写真で肺の透過性が<u>低下しない</u>のはどれか。",
      choices: { a: "肺癌", b: "肺水腫", c: "間質性肺炎", d: "気管支喘息", e: "細菌性肺炎" }
    },
    // page 35 (Q25-Q29)
    {
      year: 2021, number: 25, selectCount: 1,
      text: "進行がんのX線造影検査でapple-coreサインがみられるのはどれか。",
      choices: { a: "胃", b: "咽頭", c: "食道", d: "大腸", e: "胆管" }
    },
    {
      year: 2021, number: 26, selectCount: 1,
      text: "水腎症が臨床病期に影響するのはどれか。",
      choices: { a: "膣癌", b: "外陰癌", c: "卵巣癌", d: "子宮頸癌", e: "子宮体癌" }
    },
    {
      year: 2021, number: 27, selectCount: 1,
      text: "3番目に口腔に近い部位はどれか。",
      choices: { a: "回腸", b: "空腸", c: "噴門", d: "幽門", e: "回盲弁" }
    },
    {
      year: 2021, number: 28, selectCount: 1,
      text: "子宮頸癌のMRI T2強調像で癌病巣より高信号に描出されるのはどれか。",
      choices: { a: "膣壁", b: "直腸壁", c: "膀胱壁", d: "子宮内腔", e: "子宮筋層" }
    },
    {
      year: 2021, number: 29, selectCount: 2,
      text: "乳房腫瘤性病変の良悪性の鑑別で推奨される検査はどれか。2つ選べ。",
      choices: { a: "CT", b: "PET", c: "MRI", d: "超音波", e: "血管造影" }
    },
    // page 36 (Q30-Q34)
    {
      year: 2021, number: 30, selectCount: 1,
      text: "正常解剖で正しいのはどれか。",
      choices: {
        a: "腎臓に呼吸性移動はない。",
        b: "右副腎は腎臓と膵臓に接する。",
        c: "左腎静脈は大動脈の背側を走行する。",
        d: "尿管は腸骨動静脈の腹側を走行する。",
        e: "膵臓と左腎上極の間には腹水が貯留し易い。"
      }
    },
    {
      year: 2021, number: 31, selectCount: 1,
      text: "ジェネレータにより製造されるポジトロン核種はどれか。",
      choices: {
        a: "<sup>11</sup>C",
        b: "<sup>13</sup>N",
        c: "<sup>15</sup>O",
        d: "<sup>18</sup>F",
        e: "<sup>68</sup>Ga"
      }
    },
    {
      year: 2021, number: 32, selectCount: 1,
      text: "受容体結合を利用した放射性医薬品はどれか。",
      choices: {
        a: "<sup>99m</sup>Tc-ECD",
        b: "<sup>99m</sup>Tc-GSA",
        c: "<sup>99m</sup>Tc-MIBI",
        d: "<sup>99m</sup>Tc-PMT",
        e: "<sup>123</sup>I-MIBG"
      }
    },
    {
      year: 2021, number: 33, selectCount: 1,
      text: "<sup>123</sup>I-ioflupane（FP-CIT）SPECTで線条体集積が低下する疾患はどれか。",
      choices: {
        a: "ジストニア",
        b: "本態性振戦",
        c: "Lewy小体型認知症",
        d: "Alzheimer型認知症",
        e: "薬剤性パーキンソニズム"
      }
    },
    {
      year: 2021, number: 34, selectCount: 1,
      text: "褐色細胞腫の診断に用いるのはどれか。",
      choices: {
        a: "<sup>99m</sup>Tc-MAA",
        b: "<sup>99m</sup>Tc-MDP",
        c: "<sup>123</sup>I-IMP",
        d: "<sup>123</sup>I-IMZ",
        e: "<sup>123</sup>I-MIBG"
      }
    },
    // page 37 (Q35-Q39)
    {
      year: 2021, number: 35, selectCount: 2,
      text: "肺換気・血流シンチグラフィとして同じ日に施行できる放射性医薬品はどれか。2つ選べ。",
      choices: {
        a: "<sup>13</sup>NH<sub>3</sub>",
        b: "<sup>15</sup>O-O<sub>2</sub>",
        c: "<sup>81m</sup>Kr",
        d: "<sup>99m</sup>Tc-MAA",
        e: "<sup>201</sup>TlCl"
      }
    },
    {
      year: 2021, number: 36, selectCount: 2,
      text: "心臓核医学検査で正しいのはどれか。2つ選べ。",
      choices: {
        a: "SPECTでは心筋の脂肪酸代謝を画像化できない。",
        b: "重症虚血性心疾患の診断に <sup>18</sup>F-FDG-PETを行う。",
        c: "<sup>99m</sup>Tc-PYPは心筋血流シンチグラフィに用いられる。",
        d: "<sup>201</sup>Tl標識心筋血流製剤では再分布現象がみられる。",
        e: "運動負荷の方が薬剤負荷より心筋血流量の増加が大きい。"
      }
    },
    {
      year: 2021, number: 37, selectCount: 1,
      text: "ガリウムシンチグラフィで最も描出されにくい病変はどれか。",
      choices: {
        a: "悪性黒色腫",
        b: "間質性腎炎",
        c: "間質性肺炎",
        d: "甲状腺乳頭癌",
        e: "サルコイドーシス"
      }
    },
    {
      year: 2021, number: 38, selectCount: 1,
      text: "PET用放射性医薬品と対象疾患との組合せで<u>誤っている</u>のはどれか。",
      choices: {
        a: P("<sup>11</sup>C-メチオニン", "膠芽腫"),
        b: P("<sup>13</sup>N-アンモニア", "虚血性心疾患"),
        c: P("<sup>15</sup>O-O<sub>2</sub>ガス", "内頚動脈閉塞"),
        d: P("<sup>18</sup>F-FDG", "安静時心筋虚血"),
        e: P("<sup>18</sup>F-アミロイド製剤", "パーキンソン病")
      }
    },
    {
      year: 2021, number: 39, selectCount: 1,
      text: "<sup>90</sup>Y-イブリツモマブチウキセタンによるRI内用療法の副作用で最も問題となるのはどれか。",
      choices: { a: "脱毛", b: "貧血", c: "高血糖", d: "血小板減少", e: "消化器症状" }
    },
    // page 38 (Q40-Q44)
    {
      year: 2021, number: 40, selectCount: 1,
      text: "RI内用療法の対象となる疾患はどれか。",
      choices: {
        a: "舌癌",
        b: "橋本病",
        c: "子宮頸癌",
        d: "ホジキンリンパ腫",
        e: "去勢抵抗性前立腺癌骨転移"
      }
    },
    {
      year: 2021, number: 41, selectCount: 1,
      text: "全脳照射の晩期有害事象はどれか。",
      choices: { a: "頭痛", b: "脱毛", c: "咽頭炎", d: "皮膚炎", e: "認知機能低下" }
    },
    {
      year: 2021, number: 42, selectCount: 2,
      text: "正しい組合せはどれか。2つ選べ。",
      choices: {
        a: P("骨転移治療", "Rb"),
        b: P("陽子線治療", "He"),
        c: P("甲状腺癌治療", "Ba"),
        d: P("重粒子線治療", "C"),
        e: P("中性子捕捉療法", "B")
      }
    },
    {
      year: 2021, number: 43, selectCount: 1,
      text: "全脳全脊髄照射が行われる疾患はどれか。",
      choices: { a: "膠芽腫", b: "髄芽腫", c: "髄膜腫", d: "脳胚腫", e: "下垂体腺腫" }
    },
    {
      year: 2021, number: 44, selectCount: 1,
      text: "頭頸部扁平上皮癌の術後再発高リスク症例に対する治療法はどれか。",
      choices: {
        a: "組織内照射",
        b: "放射線単独治療",
        c: "化学放射線療法",
        d: "放射性ヨウ素内用療法",
        e: "選択的動注化学療法併用放射線治療"
      }
    },
    // page 39 (Q45-Q49)
    {
      year: 2021, number: 45, selectCount: 1,
      text: "III期非小細胞肺癌に対する化学放射線療法後の地固め療法として適切なものはどれか。",
      choices: {
        a: "プラチナ製剤",
        b: "血管新生阻害薬",
        c: "タキサン系抗癌剤",
        d: "チロシンキナーゼ阻害薬",
        e: "免疫チェックポイント阻害薬"
      }
    },
    {
      year: 2021, number: 46, selectCount: 1,
      text: "乳癌全摘術後の照射の適応となる因子はどれか。",
      choices: {
        a: "若年者",
        b: "家族性乳癌",
        c: "多発腋窩リンパ節転移",
        d: "トリプルネガティブ乳癌",
        e: "Ductal carcinoma in situ"
      }
    },
    {
      year: 2021, number: 47, selectCount: 1,
      text: "肝臓癌の定位放射線治療で起こり得る有害事象で<u>誤っている</u>のはどれか。",
      choices: {
        a: "胆管炎",
        b: "脾梗塞",
        c: "消化管出血",
        d: "放射線皮膚炎",
        e: "RILD（Radiation-induced liver disease）"
      }
    },
    {
      year: 2021, number: 48, selectCount: 2,
      text: "前立腺癌のリスク分類に用いられるのはどれか。2つ選べ。",
      choices: {
        a: "年齢",
        b: "排尿状態",
        c: "治療前PSA",
        d: "Gleason score",
        e: "PS（Performance status）"
      }
    },
    {
      year: 2021, number: 49, selectCount: 1,
      text: "子宮頸癌術後照射において<u>リスク臓器でない</u>のはどれか。",
      choices: { a: "小腸", b: "膣壁", c: "直腸", d: "膀胱", e: "骨盤骨" }
    },
    // page 40 (Q50-Q52)
    {
      year: 2021, number: 50, selectCount: 1,
      text: "根治的な放射線単独治療の対象となるのはどれか。",
      choices: {
        a: "多発性骨髄腫",
        b: "バーキットリンパ腫",
        c: "胃MALTリンパ腫",
        d: "急性骨髄性白血病",
        e: "慢性リンパ性白血病"
      }
    },
    {
      year: 2021, number: 51, selectCount: 1,
      text: "ガンマ線の細胞生存曲線をLQ modelでfittingした際の10%生存率を与える線量は6 Gyであった。一方で炭素線のコロニーアッセイの結果をLQ modelでfittingした際のα値は0.6、β値は0.06であった。10%生存率を与える線量における生物学的効果比(RBE)として最も近いのはどれか。ただし log(0.1) = −2.3 とする。",
      choices: { a: "0.5", b: "1.5", c: "2.0", d: "2.5", e: "3.0" }
    },
    {
      year: 2021, number: 52, selectCount: 1,
      figure: "mb-2021-52",
      text: "コロニーアッセイを行い、下記の結果を得た。0 Gyで正規化した場合に、6 Gy照射時のこの細胞のSurvival fractionはいくらか。",
      choices: { a: "0.001", b: "0.004", c: "0.0016", d: "0.016", e: "算出不能" }
    },
    // page 41 (Q53-Q55)
    {
      year: 2021, number: 53, selectCount: 2,
      text: "細胞の構造・機能で正しいのはどれか。2つ選べ。",
      choices: {
        a: "リソソームは核内にある。",
        b: "遺伝子はDNAの塩基配列の一部である。",
        c: "細胞がアポトーシスを起こすと、細胞膨張が見られる。",
        d: "ミトコンドリアでは電子伝達系を利用してNADHの生成が行われる。",
        e: "DNAは二重らせん構造をしており、2種類の塩基の対が連なった配列からなる。"
      }
    },
    {
      year: 2021, number: 54, selectCount: 1,
      figure: "mb-2021-54",
      text: "ハイパーサーミアおよび放射線の併用効果について<u>誤っている</u>のはどれか。",
      choices: {
        a: "図の（い）はS期である。",
        b: "図の（あ）はG2期である。",
        c: "42.5℃のハイパーサーミアと放射線の併用で増感効果が得られる。",
        d: "図の実線はハイパーサーミアにおける生存率の変化を示している。",
        e: "放射線は低酸素下で抵抗性を示すが、ハイパーサーミアでは影響は少ない。"
      }
    },
    {
      year: 2021, number: 55, selectCount: 1,
      text: "DNA損傷で<u>誤っている</u>のはどれか。",
      choices: {
        a: "抗がん剤で起こる。",
        b: "二重鎖切断の修復には相同組換修復が起こる。",
        c: "修復が不十分な場合には遺伝子突然変異が起こる。",
        d: "遺伝子突然変異の起こる確率は線量率とは無関係である。",
        e: "ガンマ線に比べ中性子線では二重鎖切断の確率が高くなる。"
      }
    },
    // page 42 (Q56-Q60)
    {
      year: 2021, number: 56, selectCount: 2,
      text: "全身2 Gy急性被ばく後の反応はどれか。2つ選べ。",
      choices: { a: "嘔吐", b: "意識障害", c: "永久脱毛", d: "胃・腸管死", e: "血小板減少" }
    },
    {
      year: 2021, number: 57, selectCount: 1,
      text: "組織耐容線量が最も低いのはどれか。",
      choices: { a: "小腸", b: "腎臓", c: "精巣", d: "唾液腺", e: "大腿骨頭" }
    },
    {
      year: 2021, number: 58, selectCount: 2,
      text: "正しい組合せはどれか。2つ選べ。",
      choices: {
        a: P("中性子線", "ブラッグピーク"),
        b: P("ステロイド", "放射線増感剤"),
        c: P("OHラジカル", "間接作用"),
        d: P("直接電離放射線", "炭素イオン線"),
        e: P("線エネルギー付与", "Gy/μm")
      }
    },
    {
      year: 2021, number: 59, selectCount: 2,
      text: "放射線防護剤はどれか。2つ選べ。",
      choices: { a: "亜鉛", b: "シスプラチン", c: "グルタチオン", d: "ミソニダゾール", e: "5-フルオウラシル" }
    },
    {
      year: 2021, number: 60, selectCount: 1,
      text: "放射線感受性の組合せで正しいのはどれか。",
      choiceHeader: P("（高）", "（低）"),
      choices: {
        a: P("膠芽腫", "中枢神経悪性リンパ腫"),
        b: P("子宮体癌", "子宮頸癌"),
        c: P("腎細胞癌", "腎ウイルムス腫瘍"),
        d: P("小細胞肺癌", "肺カルチノイド"),
        e: P("甲状腺乳頭癌", "甲状腺未分化癌")
      }
    }
  ];

  window.MEDBIO_QUESTIONS = (window.MEDBIO_QUESTIONS || []).concat(questions);
})();
