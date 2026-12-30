// Trade Theory Part 2: Detailed NIMI/NSQF Year 1 Study Notes (Chapters 6–13)
// Includes .non-exam-detail layers and embedded Hindi SVG Diagrams.

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_6_marking"] = {
  id: "tt_6_marking",
  subject: "Trade Theory (TT)",
  title: "6. Marking & Angular Measuring Tools (मार्किंग व कोणीय यंत्र)",
  summary: "Surface Plate, Angle Plate, Parallel Blocks, Marking Media, Scriber, Punches (30°/60°/90°), Divider, Trammel, Try Square, V-Block, Surface Gauge, Combination Set, Height Gauge, Vernier Bevel Protractor (5'), Sine Bar व DTI।",
  sections: [
    {
      heading: "6.1 मार्किंग का उद्देश्य, Datum & Marking Media (Quick Tricks)",
      html: `

        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: 4 Marking Media &amp; Datum नियम</div>
          <ul>
            <li><strong>Datum Edges:</strong> मार्किंग से पहले हमेशा दो संलग्न भुजाओं को <strong>90°</strong> पर समकोण बनाकर <em>Datum Edges</em> तय करते हैं ताकि त्रुटि न जुड़े।</li>
            <li><strong>Whitewash</strong> (Chalk + पानी / Spirit / White lead + Turpentine) → <strong>रफ कास्टिंग व फोर्जिंग</strong> पर।</li>
            <li><strong>Marking Blue / Prussian Blue</strong> → फाइल या मशीन्ड सतह पर (Prussian Blue सबसे साफ रेखा देता है, सूखने में थोड़ा समय लेता है)।</li>
            <li><strong>Copper Sulphate (CuSO₄ + पानी + नाइट्रिक एसिड)</strong> → मशीन्ड स्टील पर तांबे जैसा लाल रंग (<strong>जहरीला — सूखने के बाद ही मार्किंग करें</strong>)।</li>
            <li><strong>Cellulose Lacquer</strong> → सबसे तेज सूखने वाला व्यावसायिक मीडिया (विभिन्न रंगों में)।</li>
          </ul>
        </div>
        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/marking_tools.jpg" alt="चित्र: 5 प्रमुख मार्किंग एवं लेआउट टूल्स — Try Square (90°), Straight/Bent Scriber (12°–15°), Punches (30°/60°/90°), V-Block व Surface Plate" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/marking_tools.jpg', 'चित्र: 5 प्रमुख मार्किंग एवं लेआउट टूल्स — Try Square (90°), Straight/Bent Scriber (12°–15°), Punches (30°/60°/90°), V-Block व Surface Plate')"><div class="diagram-caption">चित्र: 5 प्रमुख मार्किंग एवं लेआउट टूल्स — Try Square (90°), Straight/Bent Scriber (12°–15°), Punches (30°/60°/90°), V-Block व Surface Plate</div></div>
        <p><strong>चित्र में क्या देखें:</strong> इस 5-पैनल चार्ट में वर्कशॉप लेआउट के सभी बुनियादी औज़ार एक साथ हैं — (1) <code>90°</code> <strong>Try Square</strong>, (2) <code>12°–15°</code> नोक वाला <strong>Straight &amp; Bent Scriber</strong>, (3) <strong>Prick (30°), Dot (60°), Centre (90°) Punches</strong>, (4) गोल जॉब हेतु <strong>V-Block with U-Clamp</strong>, तथा (5) रिब्ड साइड वाला भारी <strong>Cast Iron Surface Plate</strong>।</p>
      
      `
    },
    {
      heading: "6.2 Surface Plate, Angle Plate, V-Block & Marking Tools Cheat Table",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>यंत्र / टूल</th><th>धातु व मानक (BIS)</th><th>मुख्य कोण / Grade / Exam Key Point</th></tr></thead>
            <tbody>
              <tr><td><strong>Surface Plate</strong></td><td>Close-grained CI / Granite (IS:2285)</td><td>Grades 1, 2, 3 | CI में <strong>Three-Point Suspension</strong>; Granite पर जंग/Burr नहीं।</td></tr>
              <tr><td><strong>Angle Plate</strong></td><td>Close-grained CI / Steel (IS:623)</td><td>4 प्रकार: Plain, Slotted, Swivel, <strong>Box Angle Plate</strong> (Grades 1 &amp; 2, Size 1–10)।</td></tr>
              <tr><td><strong>Parallel Blocks</strong></td><td>Hardened &amp; Ground Steel (IS:4241)</td><td>Solid (Grade A/B, <strong>Matched Pair</strong>) व Adjustable (Tongue &amp; Groove)।</td></tr>
              <tr><td><strong>V-Block &amp; U-Clamp</strong></td><td>Grade A: Steel (≤100 mm) | Grade B: CI (≤300 mm)</td><td>V-कोण = <strong>90°</strong> (IS:2949) | 4 BIS प्रकार; 'M' = Matched Pair।</td></tr>
              <tr><td><strong>Scriber</strong></td><td>High Carbon Steel (H&amp;T)</td><td>नोक कोण <strong>12°–15°</strong> | जेब में न रखें, नोक पर कॉर्क लगाएँ।</td></tr>
              <tr><td><strong>Prick / Dot / Centre Punch</strong></td><td>High Carbon Steel (H&amp;T)</td><td>Prick = <strong>30°</strong> (Divider हेतु) | Dot = <strong>60°</strong> (Witness Marks) | Centre = <strong>90°</strong> (Drill सीटिंग); Hammer = 250 g।</td></tr>
              <tr><td><strong>Divider &amp; Trammel</strong></td><td>Steel (Firm / Spring Joint)</td><td>Divider = 50–200 mm (Oilstone से तेज करें); सामान्य सटीकता = <strong>0.15 mm</strong>।</td></tr>
              <tr><td><strong>Try Square</strong></td><td>Hardened Steel Blade + Stock</td><td>सटीकता = <strong>0.002 mm / 10 mm</strong> | 90° Squareness व Flatness (Light Gap Test)।</td></tr>
              <tr><td><strong>Universal Surface Gauge</strong></td><td>CI/Steel Base (V-Groove)</td><td><strong>2 Guide Pins</strong> + Rocker Arm + Fine Screw | <strong>4-Jaw Chuck Centering</strong> में प्रयुक्त।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    },
    {
      heading: "6.3 कोणीय मापन, Combination Set, Height Gauge, Sine Bar व DTI",
      html: `

        <div class="callout formula">
          <div class="callout-title">📐 Exam Numbers &amp; 1-Second Memory Tricks</div>
          <ul>
            <li><strong>Combination Set के 4 भाग:</strong> Steel Rule + <strong>Square Head (90°/45°)</strong> + <strong>Centre Head (गोल जॉब का केंद्र)</strong> + <strong>Protractor Head (1° + Spirit Level)</strong>।</li>
            <li><strong>Vernier Height Gauge:</strong> <code>LC = 0.02 mm</code> | Surface Plate पर उपयोग | निचली सतह से <code>0 mm</code> मापने हेतु <strong>Offset Scriber</strong>।</li>
            <li><strong>Vernier Bevel Protractor:</strong> <code>LC = 5 मिनट (5')</code> — क्योंकि <code>23° Main Scale = 12 Vernier भाग</code> (<code>2° − 1°55' = 5'</code>) | अधिक कोण (Obtuse) = <code>180° − Reading</code>।</li>
            <li><strong>Sine Bar:</strong> <code>sin θ = H / L</code> (मानक L = <code>100, 200, 250 mm</code>; <strong>45° से ऊपर सटीकता घटती है</strong>)।</li>
            <li><strong>Dial Test Indicator (DTI):</strong> धातु = <strong>Invar Steel</strong> | Plunger Type = <strong>Rack &amp; Pinion</strong> | Lever Type = <strong>Lever &amp; Scroll</strong>।</li>
          </ul>
        </div>
        <div id="bevelSimMount"></div>
        <div data-tool-widget="sine-bar"></div>
        <div data-tool-widget="dti"></div>
      
      `
    },
    {
      heading: "6.4 Workshop Traps & Quick Precautions",
      html: `

        <div class="callout warn">
          <div class="callout-title">⚠️ Exam Traps — ये गलतियाँ न दोहराएँ</div>
          <ul>
            <li><strong>Punch &amp; Hammer:</strong> Surface Plate पर कभी पंचिंग/चोट न मारें; Divider की नोक Grinding व्हील पर नहीं बल्कि <strong>Oilstone</strong> पर तेज करें।</li>
            <li><strong>Angle Reading Trick:</strong> Bevel Protractor में Main Scale जिस दिशा (CW या CCW) में पढ़ें, Vernier Scale भी उसी दिशा में पढ़ें!</li>
          </ul>
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "6.1",
      title: "6.1 Datum, Surface Plate, Angle Plate, Parallels & Marking Media",
      summary: "2 Datum Edges नियम, Surface Plate (Three-Point Suspension व Granite), Angle Plates (4 प्रकार), Parallel Blocks व 5 Marking Media।",
      sections: [
        {
          heading: "Marking Out क्या है और Datum Edges क्यों जरूरी हैं?",
          html: `

            <p>कच्चे या रफ धातु के टुकड़े पर मशीनिंग, फाइलिंग या ड्रिलिंग शुरू करने से पहले ड्राइंग के अनुसार रेखाएँ, केंद्र बिंदु और चाप (Arcs) खींचना <strong>Marking Out (लेआउट)</strong> कहलाता है।</p>
            <p><strong>Datum Rule (आधार किनारा नियम):</strong> जिस प्रकार घर बनाते समय एक सीधी सूत की लाइन से सारी नाप ली जाती है, उसी प्रकार जॉब की दो संलग्न भुजाओं को पहले 90° समकोण पर फाइल करके <strong>Datum Edges (Reference Edges)</strong> बनाया जाता है। यदि हर माप अलग-अलग किनारों से लिया जाए तो छोटी-छोटी गलतियाँ जुड़कर जॉब को खराब कर देती हैं।</p>
            ${window.ITI_DIAGRAMS.marking_datum_punches}
            <p><strong>चित्र में क्या देखें:</strong> बाएँ भाग (<strong>1. Datum Edges व Witness Marks नियम</strong>) में <code>90°</code> पर बनी दो आधार भुजाओं से ली गई सभी मापें, कटिंग लाइन पर <code>60° Dot Punch</code> (Witness Marks) और ड्रिल केंद्र पर <code>90° Centre Punch</code> दिखाए गए हैं; जबकि दाएँ भाग (<strong>2</strong>) में <code>30°</code>, <code>60°</code>, <code>90°</code> पंच तथा <code>12°–15°</code> Scriber की तुलना दी गई है।</p>
          
          `
        },
        {
          heading: "Surface Plate व Marking-Off Table (IS:2285)",
          html: `

            <p>पूरी मार्किंग को हवा में रखकर नहीं किया जा सकता — इसके लिए एक पूर्णतः समतल और कठोर आधार सतह चाहिए, जिसे <strong>Surface Plate</strong> (बड़े साइज में स्टैंड सहित <strong>Marking-Off Table</strong>) कहते हैं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_surface_plate.png" alt="NIMI चित्र (Ex. 1.2.24): असमतल आधार (Non-Flat Surface) पर मार्किंग करने से छिद्रों की स्थिति में होने वाली त्रुटि" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_surface_plate.png', 'NIMI चित्र (Ex. 1.2.24): असमतल आधार (Non-Flat Surface) पर मार्किंग करने से छिद्रों की स्थिति में होने वाली त्रुटि')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.24): असमतल आधार (Non-Flat Surface) पर मार्किंग करने से छिद्रों की स्थिति में होने वाली त्रुटि</div></div>
            <p><strong>चित्र में क्या देखें (समतलता क्यों जरूरी है?):</strong> इस चित्र में दिखाया गया है कि यदि नीचे का आधार बीच से थोड़ा धँसा हुआ (<em>FLATNESS ERRORS</em>) हो और उस पर <em>WORK PIECE</em> रखकर <em>SPECIFIED HEIGHT</em> पर निशान लगाएँ, तो छिद्रों का केंद्र बिंदु अपनी <em>SPECIFIED CENTRE LINE</em> से ऊपर-नीचे खिसक जाता है (<em>RESULTING ERRORS IN VERTICAL POSITION OF HOLES</em>)। यानी आधार की जितनी त्रुटि होगी, जॉब में उतनी ही बड़ी गलती आ जाएगी!</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_surface_plate_3pt.png" alt="NIMI चित्र: Cast Iron Surface Plate की समतल स्क्रैप्ड सतह व Three-Point Suspension आधार" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_surface_plate_3pt.png', 'NIMI चित्र: Cast Iron Surface Plate की समतल स्क्रैप्ड सतह व Three-Point Suspension आधार')"><div class="diagram-caption">NIMI चित्र: Cast Iron Surface Plate की समतल स्क्रैप्ड सतह व Three-Point Suspension आधार</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ दिखाया गया है कि Surface Plate की ऊपरी सतह अत्यंत सटीक स्क्रैप की हुई (<em>ACCURATELY SCRAPED FLAT SURFACE</em>) होती है और चारों किनारे आपस में सीधे व समकोण (<em>EDGE STRAIGHT AND SQUARE TO EACH OTHER</em>) होते हैं। नीचे <strong>THREE POINT SUSPENSION FOR STEADINESS</strong> बना है — ठीक तिपाई की तरह 3 बिंदुओं पर टिकने के कारण प्लेट असमतल मेज पर भी कभी हिलती या डगमगाती नहीं है!</p>
            <ul>
              <li><strong>Close-grained Cast Iron (Stress-Relieved):</strong> तनाव-मुक्त ढलवाँ लोहे को मशीनिंग और <strong>Scraping (स्क्रैपिंग)</strong> द्वारा समतल बनाया जाता है। मुड़ने (Distortion) से बचाने के लिए इसके निचले हिस्से में <strong>मजबूत रिब्स (Heavily Ribbed Underside)</strong> होती हैं, और स्थिरता व आसान लेवलिंग के लिए <strong>Three-Point Suspension (तीन बिंदुओं का सहारा)</strong> दिया जाता है।</li>
              <li><strong>Granite Surface Plate:</strong> ग्रेनाइट एक सघन व स्थायी पत्थर है — इस पर <strong>जंग नहीं लगता</strong>, चुंबकीय प्रभाव नहीं पड़ता, और यदि कोई खरोंच लग भी जाए तो धातु की तरह <strong>Burr (ऊँचा उभार) नहीं उठता</strong>!</li>
              <li><strong>Grades व BIS Specification:</strong> <strong>Grade 1</strong> (सबसे सटीक — टूल रूम/इंस्पेक्शन हेतु), <strong>Grade 2</strong> (वर्कशॉप), <strong>Grade 3</strong> (रफ कार्य)। मानक नामकरण उदाहरण: <code>Cast iron surface plate 2000 × 1000 Gr1. I.S. 2285</code>।</li>
            </ul>
          
          `
        },
        {
          heading: "Angle Plates (IS:623) व Parallel Blocks (IS:4241)",
          html: `

            <p>Surface Plate पर पतले या ऊँचे जॉब को सीधा खड़ा करके Height Gauge से समानांतर रेखाएँ खींचने के लिए <strong>Angle Plate</strong> की मदद ली जाती है। इसके दो मुख्य तल ठीक <strong>90°</strong> पर मशीन्ड होते हैं और मजबूती के लिए किनारे पर <em>Ribs</em> बनी होती हैं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_angle_plate_plain.png" alt="NIMI चित्र (Ex. 1.2.25): Plain Solid Angle Plate — 90° मशीन्ड किनारे व मजबूती हेतु Ribs" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_angle_plate_plain.png', 'NIMI चित्र (Ex. 1.2.25): Plain Solid Angle Plate — 90° मशीन्ड किनारे व मजबूती हेतु Ribs')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.25): Plain Solid Angle Plate — 90° मशीन्ड किनारे व मजबूती हेतु Ribs</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस साधारण <strong>Plain Angle Plate</strong> के दोनों बाहरी तल, किनारे और सिरे ठीक <code>90°</code> समकोण पर मशीन्ड (<em>EDGES AND ENDS MACHINED SQUARE</em>) हैं, तथा दोनों भुजाओं को झुकने से रोकने के लिए अंदर दो तिरछी <strong>RIBS</strong> (पसलियाँ) ढली हुई हैं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_angle_plate_slotted.png" alt="NIMI चित्र: Slotted Type Angle Plate — नट-बोल्ट क्लैम्पिंग हेतु आयताकार स्लॉट्स" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_angle_plate_slotted.png', 'NIMI चित्र: Slotted Type Angle Plate — नट-बोल्ट क्लैम्पिंग हेतु आयताकार स्लॉट्स')"><div class="diagram-caption">NIMI चित्र: Slotted Type Angle Plate — नट-बोल्ट क्लैम्पिंग हेतु आयताकार स्लॉट्स</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>Slotted Angle Plate</strong> की खड़ी और पड़ी दोनों दीवारों में लंबे खाँचे (Slots) कटे हैं ताकि बड़े या भारी जॉब को नट-बोल्ट से कसकर <code>90°</code> कोण पर सुरक्षित पकड़ा जा सके।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_angle_plate_box.png" alt="NIMI चित्र: Box Angle Plate — सभी 6 तल समकोण (90°) तथा ऊपर Tee Bolt Slots" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_angle_plate_box.png', 'NIMI चित्र: Box Angle Plate — सभी 6 तल समकोण (90°) तथा ऊपर Tee Bolt Slots')"><div class="diagram-caption">NIMI चित्र: Box Angle Plate — सभी 6 तल समकोण (90°) तथा ऊपर Tee Bolt Slots</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यह एक बंद बॉक्स जैसा ढाँचा है जिसके सभी बाहरी तल (<em>ALL FACES MACHINED SQUARE</em>) <code>90°</code> पर होते हैं और ऊपरी सतह पर <strong>TEE BOLT SLOTS</strong> कटे हैं। इसका सबसे बड़ा फायदा यह है कि एक बार जॉब क्लैम्प करने के बाद उसे खोले बिना ही बॉक्स को चारों तरफ घुमाकर मार्किंग या मशीनिंग की जा सकती है।</p>
            <ul>
              <li><strong>Angle Plate के 4 प्रकार:</strong> (1) <strong>Plain Solid</strong> (छोटा व सामान्य लेआउट), (2) <strong>Slotted Type</strong> (नट-बोल्ट से जॉब क्लैम्प कर 90° मोड़ने हेतु), (3) <strong>Swivel Type</strong> (अंशांकन द्वारा किसी भी कोण पर झुकाने हेतु), (4) <strong>Box Angle Plate</strong> (सभी तल समकोण होने से बिना खोले चारों ओर कार्य हेतु)।</li>
              <li><strong>Grades व Size:</strong> <strong>Grade 1</strong> (टूल रूम) व <strong>Grade 2</strong> (मशीन शॉप); कुल 10 मानक साइज (<code>Size No. 1 से 10</code>, जैसे No. 1 = <code>125×75×100 mm</code>; designation: <code>Angle plate 2 Gr 2 I.S 623</code>)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_adjustable_parallels.png" alt="NIMI चित्र: Adjustable Parallels — Tongue व Groove द्वारा खिसककर ऊँचाई बदलने वाले दो टेपर ब्लॉक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_adjustable_parallels.png', 'NIMI चित्र: Adjustable Parallels — Tongue व Groove द्वारा खिसककर ऊँचाई बदलने वाले दो टेपर ब्लॉक')"><div class="diagram-caption">NIMI चित्र: Adjustable Parallels — Tongue व Groove द्वारा खिसककर ऊँचाई बदलने वाले दो टेपर ब्लॉक</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>Adjustable Parallels</strong> दो टेपर (तिरछे) स्टील ब्लॉकों से बना होता है जो आपस में एक <em>Tongue &amp; Groove</em> खाँचे में फँसकर आगे-पीछे खिसकते हैं — ऊपर वाले ब्लॉक को आगे या पीछे खिसकाने से इसकी कुल ऊँचाई सूक्ष्मता से कम या ज्यादा की जा सकती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_parallels_use.png" alt="NIMI चित्र: मशीन वाइस में जॉब को ऊपर उठाकर समानांतर रखने हेतु Solid Parallels का उपयोग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_parallels_use.png', 'NIMI चित्र: मशीन वाइस में जॉब को ऊपर उठाकर समानांतर रखने हेतु Solid Parallels का उपयोग')"><div class="diagram-caption">NIMI चित्र: मशीन वाइस में जॉब को ऊपर उठाकर समानांतर रखने हेतु Solid Parallels का उपयोग</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ T-स्लॉटेड मशीन टेबल पर कसी वाइस के जबड़ों के बीच जॉब के ठीक नीचे दोनों ओर एक जोड़ी <strong>PARALLELS</strong> रखी गई है। इससे जॉब का निचला किनारा वाइस की सतह से ऊपर उठ जाता है और ड्रिल/कटर चलाते समय वाइस कटने से बचती है तथा जॉब बिल्कुल समानांतर रहता है।</p>
            <ul>
              <li><strong>Parallel Blocks (IS:4241):</strong> हमेशा <strong>Matched Pairs</strong> में ही प्रयोग करें! <strong>Solid Parallels</strong> Hardened &amp; Ground स्टील के आयताकार ब्लॉक (Grade A व B, साइज <code>T × W × L</code> जैसे <code>Solid parallel A5 × 10 × 100 IS:4241</code>) होते हैं।</li>
            </ul>
          
          `
        },
        {
          heading: "5 प्रमुख Marking Media और Surface Plate सुरक्षा नियम",
          html: `

            <p>धातु की काली या चमकदार सतह पर Scriber की बारीक खरोंच साफ दिखे, इसके लिए पतली कोटिंग (<strong>Marking Media</strong>) लगाई जाती है। मीडिया का चुनाव जॉब की <strong>Surface Finish</strong> और <strong>Accuracy</strong> पर निर्भर करता है:</p>
            <div class="callout exam">
              <div class="callout-title">🎯 Marking Media चयन गाइड (NIMI Ex. 1.2.22–23)</div>
              <ul>
                <li><strong>1. Whitewash:</strong> 3 विधियों से बनता है — (a) Chalk powder + पानी, (b) Chalk + Methylated Spirit, (c) White lead + Turpentine। यह <strong>रफ फोर्जिंग और कास्टिंग</strong> पर लगाया जाता है (High accuracy हेतु नहीं)।</li>
                <li><strong>2. Marking Blue:</strong> Methylated Spirit में घुली नीली डाई — सामान्य मशीन्ड सतह पर जल्दी सूखने हेतु।</li>
                <li><strong>3. Prussian Blue:</strong> फाइल या मशीन्ड चमकदार सतह पर — बहुत स्पष्ट गहरी रेखाएँ देता है, लेकिन सूखने में अधिक समय लेता है।</li>
                <li><strong>4. Copper Sulphate (CuSO₄):</strong> पानी में CuSO₄ और <em>नाइट्रिक एसिड की कुछ बूँदें</em> मिलाकर बनाते हैं। फाइल्ड/मशीन्ड स्टील पर तांबे जैसी परत जमती है। <strong>चेतावनी: यह जहरीला (Poisonous) होता है और पूरी तरह सूखने के बाद ही मार्किंग करें</strong> वरना टूल खराब होंगे।</li>
                <li><strong>5. Cellulose Lacquer &amp; Aerosol Spray:</strong> विभिन्न रंगों में उपलब्ध तुरंत सूखने वाला व्यावसायिक मीडिया।</li>
              </ul>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ Surface Plate व Marking Table सावधानियाँ</div>
              <p>Surface Plate पर कभी भी पंचिंग/हथौड़ी न चलाएँ, न ही कोई कटिंग टूल (File, Chisel) रखें। काम के बाद नरम कपड़े से पोंछकर Cast Iron सतह पर पतला तेल लगाएँ और लकड़ी के कवर से ढक दें।</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "6.2",
      title: "6.2 Scriber, Punches (30°/60°/90°), Divider व Trammel",
      summary: "Plain/Bent Scriber (12°–15°), Prick/Dot/Centre Punch, Marking Hammer (250 g), Divider (50–200 mm, Oilstone नियम) व Trammel (0.15 mm)।",
      sections: [
        {
          heading: "Scriber (स्क्राइबर — धातु की पेंसिल) व उपयोग नियम",
          html: `

            <p>धातु पर ड्राइंग की माप के अनुसार बारीक और साफ रेखाएँ खींचने के लिए <strong>Scriber</strong> का उपयोग किया जाता है। यह <strong>High Carbon Steel (HCS)</strong> से बनता है और इसकी नोक <strong>12° से 15°</strong> कोण पर हार्ड व ग्राइंड की जाती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_scriber.png" alt="NIMI चित्र (Ex. 1.2.12): Double-Ended Scriber — Straight Point, Bent Point (90°) व Knurled Grip" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_scriber.png', 'NIMI चित्र (Ex. 1.2.12): Double-Ended Scriber — Straight Point, Bent Point (90°) व Knurled Grip')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.12): Double-Ended Scriber — Straight Point, Bent Point (90°) व Knurled Grip</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस Double-Ended Scriber के तीन मुख्य हिस्से देखें — बीच में हाथ से फिसलने से बचाने वाली नर्ल्ड <strong>GRIP</strong>, बाईं ओर सपाट सतहों पर सीधी रेखा खींचने वाला <strong>STRAIGHT POINT</strong> (<code>12°–15°</code> नोक) और दाईं ओर गहरे खाँचे या भीतरी किनारे तक पहुँचने के लिए <code>90°</code> मुड़ा हुआ <strong>BENT POINT</strong>।</p>
            <ul>
              <li><strong>प्रकार:</strong> Plain Scriber (सीधी नोक) और Double-ended / Bent Scriber (एक सिरा सीधा, दूसरा 90° मुड़ा हुआ ताकि अंदरूनी सतह/स्लॉट में पहुँच सके)।</li>
              <li><strong>चलाने की सही विधि:</strong> स्क्राइबर को पेंसिल की तरह पकड़ें और Straight Edge / Try Square ब्लेड के बिल्कुल किनारे से सटाकर <strong>30°–45° झुकाकर एक ही स्ट्रोक</strong> में खींचें (बार-बार चलाने से दोहरी रेखा बनेगी)।</li>
              <li><strong>सुरक्षा नियम (NIMI Exam Point):</strong> स्क्राइबर की नोक बहुत तीखी होती है — इसे <strong>कभी जेब (Pocket) में न रखें</strong>; उपयोग न होने पर नोक पर <strong>कॉक (Cork)</strong> लगाकर रखें।</li>
            </ul>
          
          `
        },
        {
          heading: "Punches (30°, 60°, 90°) व Witness Marks",
          html: `

            <p>Scriber की खरोंच लाइन जॉब को हाथ से छूने या फाइलिंग करते समय मिट सकती है। इसलिए रेखाओं और ड्रिल केंद्रों को स्थायी बनाने के लिए <strong>Punches (HCS, Hardened &amp; Ground)</strong> का उपयोग होता है। मार्किंग के लिए सामान्यतः <strong>250 ग्राम के Engineer's Ball Pein Hammer</strong> से हल्की चोट मारी जाती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_punches.png" alt="NIMI चित्र (Ex. 1.2.14): (a) 90° Centre Punch तथा (b) 30° Prick Punch व 60° Dot Punch के नोक कोण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_punches.png', 'NIMI चित्र (Ex. 1.2.14): (a) 90° Centre Punch तथा (b) 30° Prick Punch व 60° Dot Punch के नोक कोण')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.14): (a) 90° Centre Punch तथा (b) 30° Prick Punch व 60° Dot Punch के नोक कोण</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस चित्र में पंच की नोकों का ज़ूम करके अंतर दिखाया गया है — भाग <strong>(a)</strong> में <strong>90° कोण</strong> वाला <em>Centre Punch</em> है जिसकी चौड़ी नोक ड्रिल बिट की टिप को बैठने की जगह देती है; जबकि भाग <strong>(b)</strong> में <strong>30° कोण</strong> वाला पतला <em>Prick Punch</em> (ऊपरी वृत्त) और <strong>60° कोण</strong> वाला <em>Dot Punch</em> (निचला वृत्त) दिखाए गए हैं।</p>
            <ul>
              <li><strong>1. Prick Punch (30° कोण):</strong> इसकी बहुत पतली और तीखी नोक हल्के बिंदु लगाती है ताकि वृत्त खींचते समय <strong>Divider की नोक फिसले नहीं</strong> और सटीक केंद्र पर बैठे।</li>
              <li><strong>2. Dot Punch (60° कोण):</strong> स्क्राइब्ड कटिंग लाइन के ऊपर थोड़ी-थोड़ी दूरी पर <strong>Witness Marks (गवाह निशान)</strong> लगाने के लिए उपयोग होता है — ताकि फाइलिंग या मशीनिंग करते समय आधी कटी हुई बिंदु दिखती रहे और साइज सटीक रहे। (<em>ध्यान दें: Witness Marks आपस में बहुत पास-पास नहीं होने चाहिए!</em>)</li>
              <li><strong>3. Centre Punch (90° कोण):</strong> इसका निशान चौड़ा और कम गहरा होता है। जहाँ ड्रिलिंग करनी हो, वहाँ 90° का बड़ा गड्ढा बनाते हैं ताकि <strong>118° वाले Twist Drill</strong> की नोक घूमते समय इधर-उधर न भागे।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_witness_marks.png" alt="NIMI चित्र: जॉब पर 90° Drill Centre Marks (ऊपर) और 30° Divider Centre व 60° Witness Marks (नीचे)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_witness_marks.png', 'NIMI चित्र: जॉब पर 90° Drill Centre Marks (ऊपर) और 30° Divider Centre व 60° Witness Marks (नीचे)')"><div class="diagram-caption">NIMI चित्र: जॉब पर 90° Drill Centre Marks (ऊपर) और 30° Divider Centre व 60° Witness Marks (नीचे)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर वाले जॉब में ड्रिल होने वाले छिद्रों के ठीक केंद्रों पर <strong>CENTRE PUNCH MARKS OF 90° ANGLE</strong> लगाए गए हैं। नीचे वाले जॉब में रेखाओं और चापों की बाहरी सीमा पर <strong>60° कोण के WITNESS MARKS</strong> लगे हैं, तथा जहां Divider की नोक टिकानी है वहाँ <strong>30° कोण के PRICK PUNCH MARKS</strong> बनाए गए हैं।</p>
          
          `
        },
        {
          heading: "Divider व Trammel (Beam Compass)",
          html: `

            <p>रेखाओं के बाद वृत्त (Circles), चाप (Arcs) खींचने और स्टील रूल से समान दूरियाँ (Step-off) लेने के लिए Divider और Trammel का प्रयोग होता है:</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_divider.png" alt="NIMI चित्र: Spring Joint Divider के 7 प्रमुख भाग — Peg, Spring, Fulcrum, Ball, Knurled Nut, Washer, Leg व Size" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_divider.png', 'NIMI चित्र: Spring Joint Divider के 7 प्रमुख भाग — Peg, Spring, Fulcrum, Ball, Knurled Nut, Washer, Leg व Size')"><div class="diagram-caption">NIMI चित्र: Spring Joint Divider के 7 प्रमुख भाग — Peg, Spring, Fulcrum, Ball, Knurled Nut, Washer, Leg व Size</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस Spring Joint Divider के सभी हिस्से स्पष्ट देखें — सबसे ऊपर पकड़ने हेतु <strong>PEG</strong> और दोनों टाँगों को बाहर धकेलने वाला गोल <strong>SPRING</strong>, दोनों टाँगों का जोड़ <strong>FULCRUM</strong> (Pivot), दाईं ओर <strong>BALL</strong> व <strong>WASHER</strong> के बीच घूमने वाला <strong>KNURLED NUT</strong>, और नीचे <strong>LEG</strong>। ध्यान दें: इसका <strong>SIZE</strong> नोक से <em>Fulcrum के केंद्र</em> तक मापा जाता है!</p>
            <ul>
              <li><strong>Divider (50–200 mm):</strong> दो प्रकार — <em>Firm Joint</em> और <em>Spring Joint</em>। दोनों टाँगें (Legs) बिल्कुल बराबर लंबाई की होनी चाहिए।</li>
              <li><strong>नोक तेज करने का NIMI नियम:</strong> Divider की नोक को हमेशा <strong>Oilstone (ऑयलस्टोन)</strong> से तेज करें — कभी Grinding Machine पर न घिसें, वरना गर्मी से नोक नरम (Soft) हो जाएगी!</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_trammel.png" alt="NIMI चित्र (Ex. 1.3.45): Beam Trammel — Wooden Beam, Tram Heads, Clamping Screw, Fine Adjustment Screw व Special Bowed Scriber" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_trammel.png', 'NIMI चित्र (Ex. 1.3.45): Beam Trammel — Wooden Beam, Tram Heads, Clamping Screw, Fine Adjustment Screw व Special Bowed Scriber')"><div class="diagram-caption">NIMI चित्र (Ex. 1.3.45): Beam Trammel — Wooden Beam, Tram Heads, Clamping Screw, Fine Adjustment Screw व Special Bowed Scriber</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बड़े वृत्त बनाने के लिए एक लंबी <strong>WOODEN BEAM</strong> पर दो स्लाइडिंग <strong>TRAM OR HEAD</strong> लगे हैं, जिन्हें ऊपर से <strong>BEAM CLAMPING SCREW</strong> से लॉक किया जाता है। सूक्ष्म सेटिंग के लिए सामने <strong>FINE ADJUSTMENT SCREW</strong> और सटीक त्रिज्या के लिए हल्का घुमावदार <strong>SPECIAL BOWED SCRIBER</strong> लगा होता है।</p>
            <ul>
              <li><strong>Trammel (Beam Compass):</strong> जब Divider से बड़े वृत्त (जैसे 300–1000 mm व्यास के टैंक या शीट मेटल लेआउट) या 90° लंब रेखाएँ बनानी हों, तब इसका उपयोग करते हैं। Divider और Trammel से सामान्य मार्किंग सटीकता <strong>0.15 mm</strong> तक मिलती है।</li>
            </ul>
          
          `
        }
      ]
    },
    {
      id: "6.3",
      title: "6.3 Try Square, V-Block & U-Clamp, और Surface Gauge",
      summary: "Try Square (0.002 mm / 10 mm व Light Gap Test), V-Block के 4 BIS प्रकार व Grade A/B, और Universal Surface Gauge (Lathe Centering)।",
      sections: [
        {
          heading: "Try Square — भाग, सटीकता (0.002 mm/10 mm) व 4 उपयोग",
          html: `

            <p><strong>Try Square (ट्राई स्क्वायर)</strong> वर्कशॉप में हर फिटर का सबसे बुनियादी समकोण जाँच यंत्र है। इसमें एक भारी <strong>Stock (Cast Iron/Steel)</strong> और उससे ठीक <strong>90°</strong> पर जुड़ा <strong>Hardened Steel Blade</strong> होता है। इसका साइज Blade की लंबाई (जैसे <code>100, 150, 200 mm</code>) से बताया जाता है और इसकी सटीकता लगभग <strong>0.002 mm प्रति 10 mm लंबाई</strong> होती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_try_square.png" alt="NIMI चित्र (Ex. 1.2.17): Try Square के भाग — Stock, Hardened Blade, Straight Edge तथा अंदर-बाहर 90° कोण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_try_square.png', 'NIMI चित्र (Ex. 1.2.17): Try Square के भाग — Stock, Hardened Blade, Straight Edge तथा अंदर-बाहर 90° कोण')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.17): Try Square के भाग — Stock, Hardened Blade, Straight Edge तथा अंदर-बाहर 90° कोण</div></div>
            <p><strong>चित्र में क्या देखें:</strong> नीचे का मोटा आधार <strong>STOCK</strong> है जिससे ठीक <strong>90°</strong> (अंदर और बाहर दोनों तरफ) पर पतला <strong>BLADE</strong> जुड़ा है और बाईं किनारी <strong>STRAIGHT EDGE</strong> कहलाती है। ध्यान से देखें कि Stock व Blade के ठीक अंदरूनी कोने पर एक छोटा-सा खाँचा (Burr Groove) बना होता है ताकि जॉब के कोने की हल्की बबर रीडिंग में बाधा न डाले।</p>
            <ul>
              <li><strong>1. Squareness (90° समकोणता) जाँचना:</strong> Stock को Datum Edge से सटाकर Blade को दूसरी भुजा पर टिकाएँ।</li>
              <li><strong>2. Flatness (समतलता) जाँचना (Light Gap Test):</strong> Blade के पतले किनारे को सतह पर रखकर रोशनी की तरफ देखें — जहाँ से प्रकाश दिखे, वहाँ धातु नीची है।</li>
              <li><strong>3. 90° पर रेखा खींचना:</strong> Stock को किनारे से सटाकर Blade के साथ Scriber चलाएँ।</li>
              <li><strong>4. मशीन पर 90° सेटिंग:</strong> वाइस या मशीन टेबल पर जॉब को ठीक समकोण सेट करने हेतु।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q177.png" alt="असली NIMI CBT PYQ #177 चित्र: Try Square द्वारा जॉब के दो संलग्न तलों का 90° चौकोरपन (Squareness) जाँचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q177.png', 'असली NIMI CBT PYQ #177 चित्र: Try Square द्वारा जॉब के दो संलग्न तलों का 90° चौकोरपन (Squareness) जाँचना')"><div class="diagram-caption">असली NIMI CBT PYQ #177 चित्र: Try Square द्वारा जॉब के दो संलग्न तलों का 90° चौकोरपन (Squareness) जाँचना</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #177):</strong> चित्र में बाएँ हाथ से जॉब को पकड़ा गया है और दाएँ हाथ से Try Square का <em>Stock</em> जॉब के खड़ी भुजा (Datum Edge) से कसकर सटाया गया है, जबकि ऊपरी <em>Blade</em> को शीर्ष सतह पर टिकाकर रोशनी के विरुद्ध <strong>Squareness (चौकोरपन / 90°)</strong> जाँची जा रही है।</p>
          
          `
        },
        {
          heading: "V-Block & U-Clamp (IS:2949) — 4 प्रकार व Grade A/B",
          html: `

            <p>गोल छड़, शाफ्ट या पाइप Surface Plate पर लुढ़क जाते हैं, इसलिए उन पर मार्किंग या ड्रिलिंग करने के लिए उन्हें <strong>V-Block</strong> में रखकर <strong>U-Clamp</strong> से कसा जाता है। सभी V-Blocks में V का भीतरी कोण हमेशा <strong>90°</strong> होता है और किनारों पर क्लैम्प फँसाने के लिए <em>Side Grooves</em> कटे होते हैं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_v_blocks.png" alt="NIMI चित्र (Ex. 1.2.14): (a) Single Level Single Groove तथा (b) Single Level Double Groove V-Block" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_v_blocks.png', 'NIMI चित्र (Ex. 1.2.14): (a) Single Level Single Groove तथा (b) Single Level Double Groove V-Block')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.14): (a) Single Level Single Groove तथा (b) Single Level Double Groove V-Block</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाएँ चित्र <strong>(a)</strong> में एक V-खाँचा और प्रत्येक <strong>SIDE FACE</strong> पर क्लैम्पिंग के लिए एक ही <strong>GROOVE FOR CLAMPING</strong> बना है, जबकि दाएँ चित्र <strong>(b)</strong> में प्रत्येक ओर दो-दो खाँचे बने हैं ताकि छोटे या बड़े व्यास के जॉब को अलग-अलग ऊँचाई पर कसा जा सके। दोनों में ऊपर <strong>TOP FACE</strong> और <code>90°</code> पर झुके <strong>FLANKS OF VEE</strong> दिखते हैं (नीचे छोटा स्लॉट कटिंग क्लीयरेंस के लिए होता है)।</p>
            <ul>
              <li><strong>BIS के 4 प्रकार:</strong> (1) <em>Single level single groove</em>, (2) <em>Single level double groove</em> (दो ऊँचाइयों पर क्लैम्पिंग), (3) <em>Double level single groove</em> (ऊपर और नीचे दो V-ग्रूव), (4) <strong>Matched Pair ('M')</strong> — लंबी शाफ्ट को एक समान ऊँचाई पर सहारा देने के लिए एक जैसी जोड़ी!</li>
              <li><strong>Grade A vs Grade B:</strong> <strong>Grade A</strong> अधिक सटीक और <strong>High Quality Steel</strong> का होता है (केवल <code>100 mm</code> लंबाई तक उपलब्ध)। <strong>Grade B</strong> सामान्य कार्य के लिए <strong>Close-grained Cast Iron</strong> का होता है (<code>300 mm</code> लंबाई तक उपलब्ध)।</li>
              <li><strong>BIS Designation उदाहरण:</strong> <code>'V' Block M 50/5 - 40 A - I.S.2949</code> (यहाँ <code>M</code> = Matched Pair, <code>50</code> = लंबाई mm, <code>5–40</code> = जॉब व्यास रेंज mm, <code>A</code> = Grade A)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_v_block_clamp.png" alt="NIMI चित्र: V-Block के साइड ग्रूव में 'U' Clamp फँसाकर गोल छड़ को मजबूती से कसना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_v_block_clamp.png', 'NIMI चित्र: V-Block के साइड ग्रूव में ')"><div class="diagram-caption">NIMI चित्र: V-Block के साइड ग्रूव में 'U' Clamp फँसाकर गोल छड़ को मजबूती से कसना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ <strong>'U' CLAMPS BODY</strong> की दोनों भुजाएँ V-Block के दोनों साइड ग्रूव्स में फँसी हुई हैं (<em>'U' CLAMP ASSEMBLY ON TO 'V' BLOCK</em>), और बीच का नर्ल्ड क्लैम्पिंग स्क्रू ऊपर से गोल शाफ्ट को दबाकर V-की दोनों फलकों पर मजबूती से जकड़े हुए है।</p>
          
          `
        },
        {
          heading: "Surface Gauge (Scribing Block) — Fixed व Universal Type",
          html: `

            <p>Surface Plate पर रखकर Datum सतह के समानांतर रेखाएँ खींचने, ऊँचाई/समानांतरता जाँचने और मशीन स्पिंडल पर जॉब को केंद्र में (Concentric) करने के लिए <strong>Surface Gauge</strong> उपयोग होता है। इसके 2 प्रकार हैं — <strong>Fixed Type</strong> (स्थिर स्पिंडल) और <strong>Universal Type</strong>।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_surface_gauge_universal.png" alt="NIMI चित्र (Ex. 1.2.20): Universal Surface Gauge के सभी भाग — Base, Vee Groove, Guide Pins, Rocker Arm, Fine Adjustment Screw, Spindle, Snug, Clamping Nut व Scriber" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_surface_gauge_universal.png', 'NIMI चित्र (Ex. 1.2.20): Universal Surface Gauge के सभी भाग — Base, Vee Groove, Guide Pins, Rocker Arm, Fine Adjustment Screw, Spindle, Snug, Clamping Nut व Scriber')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.20): Universal Surface Gauge के सभी भाग — Base, Vee Groove, Guide Pins, Rocker Arm, Fine Adjustment Screw, Spindle, Snug, Clamping Nut व Scriber</div></div>
            <p><strong>चित्र में क्या देखें (Universal Surface Gauge के 8 मुख्य भाग):</strong></p>
            <ul>
              <li><strong>BASE व "VEE" GROOVE:</strong> भारी आधार जिसके निचले हिस्से में गोल शाफ्ट पर टिकाने के लिए V-ग्रूव बना है।</li>
              <li><strong>GUIDE PINS (चित्र में GUIDE PEN):</strong> बेस में लगी दो नीचे सरकने वाली पिनें — इन्हें Surface Plate या जॉब के किनारे से सटाकर स्लाइड करने पर बिल्कुल सीधी समानांतर रेखाएँ खिंचती हैं।</li>
              <li><strong>ROCKER ARM व FINE ADJUSTMENT SCREW:</strong> स्प्रिंग-लोडेड रॉकर आर्म और फाइन एडजस्टिंग स्क्रू से <strong>SPINDLE</strong> के झुकाव व स्क्राइबर की ऊँचाई को अत्यंत सूक्ष्मता से सेट किया जाता है।</li>
              <li><strong>SNUG, CLAMPING NUT व SCRIBER:</strong> स्पिंडल पर ऊपर-नीचे खिसकने वाला <em>Snug</em> और नर्ल्ड <em>Clamping Nut</em>, एक सीधे और एक 90° मुड़े सिरे वाले <em>Scriber</em> को किसी भी कोण पर पकड़ते हैं।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_surface_gauge_lathe.png" alt="NIMI चित्र: Lathe Machine के 4-Jaw Chuck / टेबल पर Surface Gauge द्वारा जॉब को True (Concentric) करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_surface_gauge_lathe.png', 'NIMI चित्र: Lathe Machine के 4-Jaw Chuck / टेबल पर Surface Gauge द्वारा जॉब को True (Concentric) करना')"><div class="diagram-caption">NIMI चित्र: Lathe Machine के 4-Jaw Chuck / टेबल पर Surface Gauge द्वारा जॉब को True (Concentric) करना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ Universal Surface Gauge को मशीन बेड/टेबल पर रखकर उसके लंबे Bent Scriber की नोक को जॉब के ऊपरी व बाहरी हिस्से से सटाया गया है — जॉब को घुमाते समय जहाँ नोक अधिक या कम छूती है, उसी के अनुसार जॉब को ठीक केंद्र (True) में सेट किया जाता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q172.png" alt="असली NIMI CBT PYQ #172 चित्र: Surface Gauge में Scriber को पकड़ने वाला हिस्सा 'X' = Snug" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q172.png', 'असली NIMI CBT PYQ #172 चित्र: Surface Gauge में Scriber को पकड़ने वाला हिस्सा ')"><div class="diagram-caption">असली NIMI CBT PYQ #172 चित्र: Surface Gauge में Scriber को पकड़ने वाला हिस्सा 'X' = Snug</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #172):</strong> इस प्रश्न चित्र में वर्टिकल स्पिंडल पर स्लाइड करने वाले उस क्लैम्पिंग ब्लॉक की ओर <strong>'X'</strong> का तीर लगा है जो स्क्राइबर को पकड़कर रखता है — इसका सही नाम <strong>Snug (स्नग)</strong> है।</p>
          
          `
        }
      ]
    },
    {
      id: "6.4",
      title: "6.4 Combination Set, Vernier Height Gauge व मार्किंग चरण",
      summary: "Bevel Gauge, Combination Set के 4 भाग (Square/Centre/Protractor Head), Vernier Height Gauge (Offset Scriber व Jaw Thickness) और 6 मार्किंग चरण।",
      sections: [
        {
          heading: "Semi-Precision Angular Tools व Combination Set",
          html: `

            <p>प्रत्येक कोण को चेक करने के लिए पहले अस्थायी या अर्ध-सटीक (Semi-precision) यंत्र समझ लें: <strong>Bevel Gauge / Universal Bevel Gauge</strong> एक <em>अप्रत्यक्ष (Indirect)</em> यंत्र है जिस पर स्केल नहीं होता (कोण कॉपी कर Protractor से नापा जाता है), जबकि साधारण <strong>Bevel Protractor</strong> से <strong>1°</strong> की सटीकता तक कोण सीधे पढ़ा जाता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_combination_set.png" alt="NIMI चित्र (Ex. 1.2.19): Combination Set — (1) Protractor Head, (2) Square Head, (3) Centre Head व (4) Steel Rule" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_combination_set.png', 'NIMI चित्र (Ex. 1.2.19): Combination Set — (1) Protractor Head, (2) Square Head, (3) Centre Head व (4) Steel Rule')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.19): Combination Set — (1) Protractor Head, (2) Square Head, (3) Centre Head व (4) Steel Rule</div></div>
            <p><strong>चित्र में क्या देखें (नंबर 1–4 की पहचान):</strong> एक ही खाँचेदार स्टेनलेस स्टील रूल <strong>(4)</strong> पर तीन हेड एक साथ या अलग-अलग स्लाइड करते दिख रहे हैं — <strong>(1) Protractor Head</strong> बीच में है जिस पर <code>0–180°</code> कोण अंशांकित है; बाईं ओर <strong>(2) Square Head</strong> है जिसमें <code>45°</code> व <code>90°</code> भुजाएँ, एक छोटा <strong>SCRIBER</strong>, अंदर <strong>SPIRIT LEVEL</strong> और <strong>CLAMP NUT</strong> लगा है; तथा दाईं ओर <strong>(3) Centre Head</strong> है जिसकी दोनों भुजाएँ <code>90°</code> V-आकार में हैं।</p>
            <p><strong>Combination Set</strong> एक बहुउपयोगी लेआउट व मापन टूल है जिसमें तीनों हेड्स के कार्य अलग-अलग हैं:</p>
            <ul>
              <li><strong>1. Square Head (90° व 45°):</strong> इसमें एक तल <code>90°</code> और दूसरा <code>45°</code> पर होता है। इसके अंदर एक <strong>Spirit Level</strong> और छोटा <strong>Scriber</strong> भी लगा होता है। यह 90°/45° जाँचने, मार्किंग करने और स्लॉट की गहराई मापने के काम आता है।</li>
              <li><strong>2. Centre Head:</strong> इसका V-आकार का तल रूल की ठीक मध्य रेखा से गुजरता है — जिससे किसी भी <strong>गोल छड़ या सिलिंडर के सिरे का केंद्र (Centre)</strong> सेकंडों में मिल जाता है!</li>
              <li><strong>3. Protractor Head (1° सटीकता):</strong> 0°–180° तक घूमने वाला हेड जिसमें <strong>Spirit Level</strong> जुड़ा रहता है — यह 1° की सटीकता से कोण मापने व जॉब को हॉरिज़ॉन्टल लेवल करने के काम आता है।</li>
            </ul>
          
          `
        },
        {
          heading: "Vernier Height Gauge (LC = 0.02 mm, 0–1000 mm)",
          html: `

            <p><strong>Vernier Height Gauge</strong> हमेशा <strong>Surface Plate</strong> पर रखकर सटीक ऊँचाई मापने (<code>0.02 mm</code>) और समानांतर रेखाएँ खींचने के लिए उपयोग होता है। इसकी बनावट Vernier Caliper जैसी ही होती है, बस यह एक भारी, समतल <strong>Base</strong> पर सीधा खड़ा रहता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vernier_height_gauge.png" alt="NIMI चित्र (Ex. 1.2.35): Vernier Height Gauge के A से L तक सभी भागों का विस्तृत लेबल्ड आरेख" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vernier_height_gauge.png', 'NIMI चित्र (Ex. 1.2.35): Vernier Height Gauge के A से L तक सभी भागों का विस्तृत लेबल्ड आरेख')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.35): Vernier Height Gauge के A से L तक सभी भागों का विस्तृत लेबल्ड आरेख</div></div>
            <p><strong>चित्र में क्या देखें (A से L तक हर अक्षर का नाम व कार्य):</strong></p>
            <ul>
              <li><strong>A – Beam:</strong> ऊर्ध्वाधर स्टील स्तंभ; &nbsp; <strong>B – Base:</strong> समतल व भारी आधार (Surface Plate पर टिकता है); &nbsp; <strong>C – Main Slide:</strong> ऊपर-नीचे खिसकने वाला स्लाइडर।</li>
              <li><strong>D – Jaw:</strong> स्लाइडर से आगे निकली भुजा; &nbsp; <strong>E – Jaw / Scriber Clamp:</strong> स्क्राइबर कसने का क्लैम्प; &nbsp; <strong>F – Vernier Scale:</strong> स्लाइडर विंडो में <code>0.02 mm</code> स्केल; &nbsp; <strong>G – Main Scale:</strong> बीम पर खुदी मुख्य स्केल।</li>
              <li><strong>H – Fine Adjusting Screw, I – Fine Adjusting Nut, J – Carrier Locking Screw, K – Main Slide Locking Screw</strong> (सूक्ष्म सेटिंग व लॉक हेतु), और <strong>L – Offset Scriber</strong> (कठोर नोक वाला मार्किंग ब्लेड)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_offset_scriber.png" alt="NIMI चित्र: Straight Scriber (बायाँ) बनाम Offset Scriber (दायाँ — निचली 0.00 mm सतह मापन हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_offset_scriber.png', 'NIMI चित्र: Straight Scriber (बायाँ) बनाम Offset Scriber (दायाँ — निचली 0.00 mm सतह मापन हेतु)')"><div class="diagram-caption">NIMI चित्र: Straight Scriber (बायाँ) बनाम Offset Scriber (दायाँ — निचली 0.00 mm सतह मापन हेतु)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर के <strong>STRAIGHT SCRIBER</strong> की नोक Jaw के ऊपर होने के कारण वह कभी Base के निचले तल तक नहीं पहुँच सकती। दाईं ओर के <strong>OFFSET SCRIBER</strong> को नीचे की ओर मोड़ा गया है — जिससे उसकी नोक ठीक Base के <code>0.00 mm</code> तल को छू सकती है और बिना Jaw मोटाई घटाए सीधे ऊँचाई पढ़ी जाती है।</p>
            <ul>
              <li><strong>Jaw Thickness की सावधानी:</strong> यदि Straight Scriber या Dial Test Indicator को Jaw के ऊपर या नीचे क्लैम्प किया गया है, तो रीडिंग पढ़ते समय <strong>Jaw की मोटाई</strong> का ध्यान रखना जरूरी है।</li>
              <li><strong>आधुनिक प्रकार व उपयोग:</strong> कुछ आधुनिक Height Gauge में स्क्रू-रॉड या <strong>Rack &amp; Pinion</strong> लगा होता है तथा त्वरित शून्य सेटिंग के लिए <em>Sliding Main Scale</em> होती है। Dial Indicator लगाकर इससे <em>Hole Location, Pitch, Concentricity व Eccentricity</em> भी जाँची जाती है।</li>
            </ul>
          
          `
        },
        {
          heading: "वर्कशॉप में सही Marking करने के 6 क्रमबद्ध चरण",
          html: `

            <ol>
              <li><strong>सफाई व बबर (Burr) हटाना:</strong> कच्चे जॉब के तेज किनारे फाइल से हल्के साफ करें ताकि हाथ न कटे और Surface Plate पर खरोंच न आए।</li>
              <li><strong>Datum Edge बनाना:</strong> दो संलग्न किनारों को 90° समकोण फाइल करके Try Square से चेक करें।</li>
              <li><strong>Marking Media लगाना:</strong> सतह के अनुसार Whitewash या Prussian Blue की पतली परत लगाएँ और सूखने दें।</li>
              <li><strong>सेंटर व समानांतर रेखाएँ:</strong> Surface Plate पर Angle Plate व Vernier Height Gauge (या Surface Gauge) से सभी रेखीय माप खींचें — हर लाइन <strong>एक ही स्ट्रोक</strong> में खींचें।</li>
              <li><strong>वृत्त व चाप:</strong> Prick Punch (30°) से हल्का केंद्र लगाकर Divider / Trammel से वृत्त खींचें।</li>
              <li><strong>Witness &amp; Drill Punching:</strong> कटिंग लाइन पर Dot Punch (60°) से हर 3–5 mm पर बिंदु लगाएँ और जहाँ ड्रिलिंग करनी हो वहाँ <strong>Centre Punch (90°)</strong> से गहरा निशान बनाएँ।</li>
            </ol>
          
          `
        }
      ]
    },
    {
      id: "6.5",
      title: "6.5 Vernier Bevel Protractor (5' LC) — बनावट, Reading व सिम्युलेटर",
      summary: "23° = 12 Vernier भाग (LC = 5'), Acute (41° 50') व Obtuse (180° − Reading) रीडिंग विधि, असली NIMI PYQ चित्र व लाइव सिम्युलेटर।",
      sections: [
        {
          heading: "बनावट, भाग और 5 मिनट (5') Least Count की गणित",
          html: `

            <p>कोण की मूल इकाई <strong>Degree (°)</strong> है: 1 पूरा वृत्त = <code>360°</code>, <code>1° = 60 मिनट (60')</code>, और <code>1' = 60 सेकंड (60")</code>। सामान्य Bevel Protractor केवल 1° तक पढ़ सकता है, लेकिन जब <strong>5 मिनट (1° का 12वाँ भाग)</strong> तक सटीक कोण मापना हो तब <strong>Vernier / Universal Bevel Protractor</strong> प्रयोग होता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vernier_bevel_protractor.png" alt="NIMI चित्र (Ex. 1.2.36): Vernier Bevel Protractor के मुख्य भाग — Stock, Dial, Disc, Main Scale, Vernier Scale, Locking Screws व Adjustable Blade" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vernier_bevel_protractor.png', 'NIMI चित्र (Ex. 1.2.36): Vernier Bevel Protractor के मुख्य भाग — Stock, Dial, Disc, Main Scale, Vernier Scale, Locking Screws व Adjustable Blade')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.36): Vernier Bevel Protractor के मुख्य भाग — Stock, Dial, Disc, Main Scale, Vernier Scale, Locking Screws व Adjustable Blade</div></div>
            <p><strong>चित्र में क्या देखें:</strong> नीचे सीधी पट्टी <strong>STOCK</strong> है, जिस पर बाहरी गोलाकार रिंग <strong>DISC</strong> (<code>0–90°–0°</code> <strong>MAIN SCALE</strong> सहित) और अंदर घूमने वाली प्लेट <strong>DIAL</strong> (<code>60–30–0–30–60</code> <strong>VERNIER SCALE</strong> सहित) जुड़ी हैं। बीच में दो <strong>LOCKING SCREWS</strong> (एक डिस्क को और दूसरा <strong>ADJUSTABLE BLADE</strong> को लॉक करने हेतु) लगे हैं; ब्लेड का एक सिरा <code>60°</code> व दूसरा <code>45°</code> पर बेवेल्ड है।</p>
            <ul>
              <li><strong>मुख्य भाग:</strong> (1) <strong>Stock</strong>, (2) <strong>Dial</strong> (Stock से जुड़ा वृत्ताकार भाग), (3) <strong>Disc</strong> (घूमने वाला भाग जिस पर Vernier Scale व <em>Magnifying Glass</em> होता है), (4) <strong>Adjustable Blade</strong>, (5) <strong>2 Locking Screws</strong>, और (6) <strong>Acute Angle Attachment</strong> (अत्यंत छोटे न्यून कोण मापने हेतु)।</li>
              <li><strong>Main Scale व Vernier Scale:</strong> Dial के 360° को 4 क्वाड्रेंट में <code>0°–90°–0°</code> बाँटा जाता है (1 MSD = <code>1°</code>)। Disc पर <strong>Main Scale के 23°</strong> को <strong>12 बराबर भागों</strong> में बाँटा जाता है (<code>0</code> के दोनों तरफ <code>0, 15, 30, 45, 60</code> लिखा होता है)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_bevel_protractor_lc.png" alt="NIMI चित्र: 23° Main Scale = 12 Vernier Divisions — Least Count = 5 मिनट की ज्यामिति" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_bevel_protractor_lc.png', 'NIMI चित्र: 23° Main Scale = 12 Vernier Divisions — Least Count = 5 मिनट की ज्यामिति')"><div class="diagram-caption">NIMI चित्र: 23° Main Scale = 12 Vernier Divisions — Least Count = 5 मिनट की ज्यामिति</div></div>
            <p><strong>चित्र में क्या देखें (5' LC की ज्यामिति):</strong> ऊपर मुख्य स्केल पर <code>0</code> से दाएँ ओर कुल <strong>23° MAIN SCALE</strong> की दूरी को नीचे Vernier Scale पर <strong>12 PARTS</strong> (<code>0, 15, 30, 45, 60</code>) में बाँटा गया है। इस प्रकार 1 Vernier डिवीज़न = <code>23° / 12 = 1 11/12°</code> (<code>1° 55'</code>), जो कि मुख्य स्केल के <strong>2°</strong> निशान से ठीक <code>2° − 1° 55' = <strong>5'</strong></code> छोटा है!</p>
            <div class="callout formula">
              <div class="callout-title">📐 5 मिनट (5') Least Count कैसे आता है? (Exam Numerical!)</div>
              <ul>
                <li><code>12 Vernier Scale Divisions (VSD) = 23°</code> ⇒ <code>1 VSD = 23°/12 = 1° 55'</code></li>
                <li>चूँकि 1 VSD लगभग 2° के करीब है, इसलिए अंतर 2 MSD से निकाला जाता है:</li>
                <li>⇒ <strong>Least Count = 2 MSD − 1 VSD = 2° − 1° 55' = <code>5 मिनट (5')</code></strong> (या <code>(24 − 23)/12 = 1°/12 = 60'/12 = 5'</code>)।</li>
              </ul>
            </div>
          
          `
        },
        {
          heading: "Acute व Obtuse Angle पढ़ने की विधि, NIMI PYQ व लाइव सिम्युलेटर",
          html: `

            <p><strong>सबसे महत्वपूर्ण नियम (Direction Rule):</strong> Main Scale को <code>0°</code> से जिस दिशा में (Clockwise या Anticlockwise) पढ़ा जाए, Vernier Scale के मिनट भी <code>0</code> से <strong>उसी दिशा</strong> में गिने जाते हैं!</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_bevel_acute_reading.png" alt="NIMI चित्र: Acute Angle (< 90°) मापने के लिए Stock और Adjustable Blade की स्थिति" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_bevel_acute_reading.png', 'NIMI चित्र: Acute Angle (< 90°) मापने के लिए Stock और Adjustable Blade की स्थिति')"><div class="diagram-caption">NIMI चित्र: Acute Angle (< 90°) मापने के लिए Stock और Adjustable Blade की स्थिति</div></div>
            <p><strong>चित्र में क्या देखें (Acute Angle सेटअप):</strong> यहाँ Stock जॉब की क्षैतिज सतह पर और Adjustable Blade तिरछी सतह पर इस तरह सटे हैं कि दोनों के बीच <code>90°</code> से छोटा (न्यून कोण) बन रहा है — ऐसे केस में स्केल पर मिलने वाली रीडिंग ही सीधे वास्तविक कोण होती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q164.png" alt="असली NIMI CBT PYQ #164 चित्र: Vernier Bevel Protractor Reading (41° + 10 × 5' = 41° 50')" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q164.png', 'असली NIMI CBT PYQ #164 चित्र: Vernier Bevel Protractor Reading (41° + 10 × 5')"><div class="diagram-caption">असली NIMI CBT PYQ #164 चित्र: Vernier Bevel Protractor Reading (41° + 10 × 5' = 41° 50')</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #164 हल):</strong> ऊपर बने बड़े खोखले तीर को देखें — Main Scale की गिनती <code>0, 10, 20, 30, 40...</code> बाएँ से दाएँ (Clockwise) बढ़ रही है। Vernier का <code>0</code> निशान <code>40°</code> के एक रेखा आगे यानी <strong>41°</strong> को पार कर चुका है (ऊपर छोटा काला तीर)। अब नियम के अनुसार Vernier Scale भी <code>0</code> से दाएँ तरफ पढ़ें — नीचे छोटा काला तीर <code>45</code> से एक रेखा आगे यानी <strong>50'</strong> (<code>10वाँ</code> भाग × <code>5'</code>) पर मिल रहा है ⇒ सही उत्तर = <code><strong>41° 50'</strong></code>!</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_bevel_obtuse_reading.png" alt="NIMI चित्र: Obtuse Angle (&gt; 90°) मापने का सेटअप — स्केल रीडिंग को 180° में से घटाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_bevel_obtuse_reading.png', 'NIMI चित्र: Obtuse Angle (&gt; 90°) मापने का सेटअप — स्केल रीडिंग को 180° में से घटाना')"><div class="diagram-caption">NIMI चित्र: Obtuse Angle (> 90°) मापने का सेटअप — स्केल रीडिंग को 180° में से घटाना</div></div>
            <p><strong>चित्र में क्या देखें (Obtuse Angle सेटअप):</strong> जब जॉब की तिरछी भुजा <code>90°</code> से अधिक कोण (अधिक कोण) बना रही हो, तब Blade और Stock के बीच बना बड़ा कोण <code>180°</code> का पूरक होता है — इसलिए स्केल पर पढ़े गए न्यून कोण (जैसे <code>22° 30'</code>) को <code>180°</code> में से घटाकर वास्तविक Obtuse Angle (<code>157° 30'</code>) निकाला जाता है।</p>
            <div class="callout tip">
              <div class="callout-title">📌 Acute vs Obtuse Reading के 2 Solved Examples</div>
              <ul>
                <li><strong>1. Acute Angle (&lt; 90° — असली PYQ <code>pyq_tt_q164</code>):</strong> Main Scale पर <code>41°</code> और उसी दिशा में Vernier की <code>50'</code> रेखा मिली:<br/>
                ⇒ <code>Total Angle = 41° + (10 × 5') = <strong>41° 50'</strong></code>।</li>
                <li><strong>2. Obtuse Angle (&gt; 90° — NIMI चित्र):</strong> जब Blade और Stock के बीच का कोण 90° से अधिक हो और स्केल पर Acute सप्लीमेंट <code>22° 30'</code> पढ़ा जाए:<br/>
                ⇒ <code>Obtuse Angle = 180° − 22° 30' = 179° 60' − 22° 30' = <strong>157° 30'</strong></code>।</li>
              </ul>
            </div>
            <div id="bevelSimMount"></div>
        <div data-tool-widget="sine-bar"></div>
        <div data-tool-widget="dti"></div>
            <div class="callout warn">
              <div class="callout-title">⚠️ रखरखाव व भारी दबाव से बचाव</div>
              <p>Bevel Protractor से कोण मापते समय हल्का दबाव (Light Pressure) ही लगाएँ — भारी दबाव डालने से दोनों स्केल समानांतर नहीं रहेंगे और गलत रीडिंग आएगी। उपयोग के बाद साफ कर पतला तेल लगाएँ।</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "6.6",
      title: "6.6 Sine Bar (Trigonometry) व Dial Test Indicator (DTI)",
      summary: "Sine Bar (sin θ = H/L, मानक L = 100/200/250 mm, 45° सीमा), Plunger व Lever Type Dial Test Indicator (Invar Steel, Rack-Pinion vs Lever-Scroll)।",
      sections: [
        {
          heading: "Sine Bar — सिद्धांत, मानक लंबाई, 45° सीमा व Numericals",
          html: `

            <p>जहाँ Vernier Bevel Protractor केवल <code>5 मिनट (5')</code> तक कोण मापता है, वहीं <strong>Sine Bar</strong> की मदद से <strong>1 मिनट (1') से भी कम</strong> त्रुटि के साथ कोण मापा व मशीन पर टेपर सेट किया जा सकता है। यह एक सटीक घिसी हुई Stabilized Chromium Steel की पट्टी होती है जिसके दोनों सिरों पर ठीक एक बराबर व्यास के दो सटीक रोलर (Rollers) लगे होते हैं (बॉडी में वजन कम करने व क्लैम्पिंग हेतु <em>Relief Holes</em> होते हैं)।</p>
            ${window.ITI_DIAGRAMS.sine_bar_diagram}
            <p><strong>चित्र में क्या देखें:</strong> <strong>Surface Plate</strong> की समतल सतह पर बाएँ रोलर को टिकाया गया है और दाएँ रोलर के नीचे <strong>H</strong> ऊँचाई के <strong>Slip Gauges</strong> रखे हैं। दोनों रोलरों के केंद्रों की दूरी <strong>L</strong> (<code>100 / 200 / 250 mm</code>) समकोण त्रिभुज का कर्ण (Hypotenuse) बनाती है और <code>sin θ = H / L</code> मिलता है (कोण <code>45°</code> से अधिक नहीं रखा जाता)।</p>
            <ul>
              <li><strong>कार्य सिद्धांत:</strong> यह <strong>Trigonometry (त्रिकोणमिति)</strong> के समकोण त्रिभुज नियम पर काम करता है, जहाँ Sine Bar की लंबाई <code>L</code> (दोनों रोलरों के केंद्रों के बीच की दूरी) <em>Hypotenuse (कर्ण)</em> बनती है और नीचे रखे गए <strong>Slip Gauges की ऊँचाई H</strong> <em>Perpendicular (लंब)</em> बनती है: <code>sin θ = H / L</code>।</li>
              <li><strong>मानक लंबाई (L):</strong> <strong>100 mm, 200 mm, 250 mm</strong> (या 500 mm)।</li>
              <li><strong>45° की अधिकतम सीमा क्यों?</strong> जैसे-जैसे कोण 45° से बढ़ता है, <code>sin θ</code> के मान में बदलाव धीमा हो जाता है — अर्थात Slip Gauge की ऊँचाई में मामूली गलती होने पर भी कोण <code>θ</code> में बहुत बड़ी त्रुटि आ जाती है। इसलिए <strong>Sine Bar का प्रयोग 45° से अधिक कोण के लिए नहीं किया जाता</strong>!</li>
              <li><strong>Slight Angle Check (DTI के साथ):</strong> टेपर जॉब को Sine Bar पर रखकर उसके ऊपरी तल के ऊपर <strong>Dial Test Indicator (DTI)</strong> चलाते हैं — जब पूरे जॉब पर DTI की सुई <code>0</code> पर स्थिर रहे, तब टेपर का कोण Sine Bar के बराबर होता है।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">📌 Sine Bar Solved Numericals</div>
              <ol>
                <li><strong>उदाहरण 1:</strong> यदि <code>200 mm</code> के Sine Bar को <code>30°</code> कोण पर सेट करना हो, तो Slip Gauge की ऊँचाई H कितनी होगी? (<code>sin 30° = 0.5</code>)<br/>
                ⇒ <code>H = L × sin θ = 200 × 0.5 = <strong>100.00 mm</strong></code>।</li>
                <li><strong>उदाहरण 2:</strong> यदि <code>100 mm</code> Sine Bar पर <code>25.88 mm</code> के Slip Gauge लगाने पर जॉब समानांतर मिले, तो कोण कितना होगा?<br/>
                ⇒ <code>sin θ = 25.88 / 100 = 0.2588 ⇒ <strong>θ = 15°</strong></code>।</li>
              </ol>
            </div>
            <div data-tool-widget="sine-bar"></div>
          
          `
        },
        {
          heading: "Dial Test Indicator (DTI) — Plunger बनाम Lever Type (NIMI Ex. 1.6.89)",
          html: `

            <p><strong>Dial Test Indicator (DTI)</strong> एक अत्यधिक संवेदनशील <strong>Comparator (तुलनात्मक यंत्र)</strong> है। ध्यान दें: यह Micrometer की तरह सीधा साइज नहीं मापता, बल्कि किसी Master Piece या Datum सतह की तुलना में साइज के अंतर (Variation), <strong>Flatness, Parallelism, Run-out व Concentricity</strong> को सुई की बड़ी चाल (Magnification) के रूप में दिखाता है (अधिकांश का LC = <code>0.01 mm</code> या <code>0.001 mm</code> होता है)।</p>
            <div class="callout exam">
              <div class="callout-title">🎯 NIMI Exam Highlight: DTI किस धातु व किस मैकेनिज्म पर काम करता है?</div>
              <ul>
                <li><strong>धातु:</strong> NIMI टेक्स्टबुक (Ex. 1.6.89) के अनुसार Dial Test Indicators <strong>Invar Steel (इंवार स्टील)</strong> के बनाए जाते हैं!</li>
                <li><strong>1. Plunger Type DTI:</strong> इसमें Plunger की छोटी सीधी चाल को <strong>Rack and Pinion</strong> मैकेनिज्म द्वारा सुई की वृत्ताकार गति में बदला जाता है।</li>
                <li><strong>2. Lever Type DTI:</strong> इसमें एक Ball-type Contact <strong>Stylus</strong> होता है जो क्षैतिज तल में काम करता है; यह <strong>Lever and Scroll (लीवर और स्क्रॉल)</strong> मैकेनिज्म द्वारा सुई को घुमाता है। (सँकरी जगह व गहरे बोर में बहुत उपयोगी!)।</li>
              </ul>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_dti_plunger.png" alt="NIMI चित्र (Ex. 1.6.89): Surface Plate व Magnetic Base के साथ Plunger Type Dial Test Indicator का सेटअप" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_dti_plunger.png', 'NIMI चित्र (Ex. 1.6.89): Surface Plate व Magnetic Base के साथ Plunger Type Dial Test Indicator का सेटअप')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.89): Surface Plate व Magnetic Base के साथ Plunger Type Dial Test Indicator का सेटअप</div></div>
            <p><strong>चित्र में क्या देखें (Plunger Type DTI सेटअप):</strong> <strong>SURFACE PLATE</strong> पर एक <strong>MAGNETIC BASE</strong> और उस पर लगे ऊर्ध्वाधर <strong>STEM</strong> से <strong>DIAL TEST INDICATOR</strong> कसा गया है। इसका निचला प्लंजर ऊर्ध्वाधर दिशा में <strong>COMPONENT</strong> की ऊपरी सतह को छू रहा है — जॉब या बेस को खिसकाने पर सतह का सूक्ष्म अंतर डायल की सुई पर दिखता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_dti_lever.png" alt="NIMI चित्र: Lever Type Dial Test Indicator — Holder, Rotatable Bezel and Dial, Body, Clamp व Stylus Movement" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_dti_lever.png', 'NIMI चित्र: Lever Type Dial Test Indicator — Holder, Rotatable Bezel and Dial, Body, Clamp व Stylus Movement')"><div class="diagram-caption">NIMI चित्र: Lever Type Dial Test Indicator — Holder, Rotatable Bezel and Dial, Body, Clamp व Stylus Movement</div></div>
            <p><strong>चित्र में क्या देखें (Lever Type DTI):</strong> बाईं ओर के साइड व्यू में दो खोखले तीर <strong>STYLUS MOVEMENT</strong> दिखाते हैं (इसकी नोक ऊपर-नीचे नहीं, बल्कि दाएँ-बाएँ झूलती है!)। दाईं ओर के फ्रंट व्यू में ऊपर पकड़ने वाला <strong>HOLDER</strong>, शून्य सेट करने वाला <strong>ROTATABLE BEZEL AND DIAL</strong>, मुख्य <strong>BODY</strong>, कसने हेतु <strong>CLAMP</strong> और नीचे बॉल-टिप वाला <strong>STYLUS</strong> स्पष्ट है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q195.png" alt="असली NIMI CBT PYQ #195 चित्र: Plunger DTI में 'X' से चिह्नित भाग = Pointer (सुई)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q195.png', 'असली NIMI CBT PYQ #195 चित्र: Plunger DTI में ')"><div class="diagram-caption">असली NIMI CBT PYQ #195 चित्र: Plunger DTI में 'X' से चिह्नित भाग = Pointer (सुई)</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #195):</strong> इस प्लंजर डायल इंडिकेटर के सामने वाले डायल पर <strong>'X'</strong> का तीर मुख्य घूमने वाली सुई की ओर इशारा कर रहा है — इसे <strong>Pointer</strong> कहते हैं (डायल के अंदर एक छोटा <em>Revolution Counter</em> भी दिख रहा है जो पूरे चक्कर गिनता है)।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q122.png" alt="असली NIMI CBT PYQ #122 चित्र: Lever Type DTI के कट-अवे में 'X' से चिह्नित भाग = Stylus" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q122.png', 'असली NIMI CBT PYQ #122 चित्र: Lever Type DTI के कट-अवे में ')"><div class="diagram-caption">असली NIMI CBT PYQ #122 चित्र: Lever Type DTI के कट-अवे में 'X' से चिह्नित भाग = Stylus</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #122):</strong> यह Lever-Type DTI का अंदरूनी कट-अवे आरेख है — इसमें अंदर का लीवर, रिटर्न स्प्रिंग और स्क्रॉल गियर दिख रहा है, तथा बाईं ओर बाहर निकले हुए बॉल-टिप संपर्क लीवर पर <strong>'X'</strong> चिह्नित है, जिसे <strong>Stylus</strong> कहते हैं।</p>
            <div data-tool-widget="dti"></div>
            <div class="callout exam">
              <div class="callout-title">🎯 अध्याय 6 Complete Viva &amp; CBT Revision Checklist</div>
              <p><strong>1. Scriber:</strong> 12°–15° HCS | <strong>2. Punches:</strong> Prick 30° / Dot 60° / Centre 90° | <strong>3. Try Square:</strong> 0.002 mm/10 mm | <strong>4. V-Block:</strong> 90° (Grade A Steel ≤100, Grade B CI ≤300) | <strong>5. Surface Plate:</strong> 3-Point Suspension, Granite (No Burr/Rust) | <strong>6. Bevel Protractor:</strong> 5' LC (23°=12 भाग) | <strong>7. Sine Bar:</strong> sin θ = H/L (≤45°) | <strong>8. DTI:</strong> Invar Steel, Plunger (Rack-Pinion) &amp; Lever (Lever-Scroll)।</p>
            </div>
          
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_7_basic_fitting"] = {
  id: "tt_7_basic_fitting",
  subject: "Trade Theory (TT)",
  title: "7. Basic Fitting (Bench Vice, Files, Hacksaw, Chisel, Hammer)",
  summary: "फिटर की रीढ़: Bench Vice व 6 प्रकार की वाइस, File (Cuts/Grades/Shapes/Needle/Special/Pinning/Convexity), Hacksaw (Pitch/TPI/Setting), Cold Chisel (α/β/γ व Crowning) व Hammers.",
  sections: [
    {
      heading: "7.1 Bench Vice व Vices के 6 प्रकार (Quick Exam Matrix)",
      html: `

        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: Bench Vice ऊँचाई, धातु व विशेष वाइस</div>
          <ul>
            <li><strong>Bench Vice ऊँचाई:</strong> कारीगर की <strong>कोहनी की ऊँचाई (~106 cm)</strong> | साइज = <strong>जबड़ों की चौड़ाई (100/125/150 mm)</strong> | Box Nut = <strong>Phosphor Bronze</strong> (महंगा MS Spindle बचाने हेतु)।</li>
            <li><strong>Quick Releasing Vice:</strong> ट्रिगर दबाकर तुरंत खोलना | <strong>Pipe Vice:</strong> गोल पाइप को <strong>4 बिंदुओं</strong> पर जकड़ना (Vertical Screw)।</li>
            <li><strong>Hand Vice:</strong> 125–150 mm (पेंच/रिवेट) | <strong>Pin Vice:</strong> Collet chuck (बहुत पतली पिन) | <strong>Toolmaker's Vice:</strong> Mild Steel (सरफेस प्लेट मार्किंग) | <strong>Leg Vice:</strong> Mild Steel (फोर्जिंग/हथौड़ी कार्य, Line Contact)।</li>
          </ul>
        </div>
        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/basic_fitting_tools.jpg" alt="चित्र: 4 बेसिक फिटिंग हैंड टूल्स — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/basic_fitting_tools.jpg', 'चित्र: 4 बेसिक फिटिंग हैंड टूल्स — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer')"><div class="diagram-caption">चित्र: 4 बेसिक फिटिंग हैंड टूल्स — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer</div></div>
        <p><strong>चित्र में क्या देखें:</strong> इस ओवरव्यू चार्ट में फिटिंग शॉप के चारों मुख्य हैंड टूल्स एक साथ दिखाए गए हैं — (1) <strong>Metal File</strong> (Tang, Shoulder, Heel, Face, Edge, Tip), (2) <strong>Hacksaw Frame</strong> (Wing Nut सहित), (3) 4 प्रकार की <strong>Cold Chisel Tips</strong> (Flat, Cross-Cut, Half-Round, Diamond Point) और (4) <strong>Ball Peen Hammer</strong> (Pein, Cheek, Face, Eye Hole, Wedge, Handle)।</p>
      
      `
    },
    {
      heading: "7.2 File (रेती) — Cuts, Grades, Shapes & Pinning Tricks",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>आधार</th><th>प्रकार / कोण / मानक</th><th>1-Second Exam Memory Point</th></tr></thead>
            <tbody>
              <tr><td><strong>भाग व लंबाई</strong></td><td>Tip से Heel (Tang छोड़कर)</td><td>HCS/Cast Steel | Tang नरम रहता है | <strong>Ferrule</strong> लकड़ी के हैंडल को फटने से बचाता है।</td></tr>
              <tr><td><strong>Cut (दाँते)</strong></td><td>Single (60°) | Double (70°/51°) | Rasp | Curved</td><td>Single = सॉफ्ट मेटल फिनिश | Double = Overcut 70° + Upcut 51° | <strong>Rasp = लकड़ी/चमड़ा (Half-round)</strong> | Curved = Flat (सॉफ्ट मेटल)।</td></tr>
              <tr><td><strong>Grade</strong></td><td>Rough, Bastard, Second Cut, Smooth, Dead Smooth</td><td>Bastard = भारी कटाई | Second Cut = हार्ड मेटल/साइज के करीब | Needle Files (<code>IS:3152</code>): <strong>Bastard = Cut 0</strong>, <strong>Smooth = Cut 2</strong>।</td></tr>
              <tr><td><strong>Shape</strong></td><td>Flat, <strong>Hand (Safe Edge)</strong>, Square, Round, Half-Round, Triangular (&gt;60°), Knife (&gt;10°)</td><td><strong>Hand File</strong> पूरी लंबाई समानांतर + 1 बिना दाँते का किनारा (90° दीवार बचाने हेतु) | <strong>Crossing</strong> = Fish-back file | <strong>Barrette</strong> = एक तरफ दाँते।</td></tr>
              <tr><td><strong>Pinning &amp; Convex</strong></td><td>File Card / Brass-Copper Strip</td><td>नई फाइल केवल <strong>पीतल/ताँबे की पट्टी</strong> से साफ करें | <strong>Chalk</strong> लगाने से Pinning कम होती है | Convexity से किनारे गोल नहीं होते।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    },
    {
      heading: "7.3 Hacksaw Blade Pitch (TPI) व Teeth Setting Cheat Sheet",
      html: `

        <div class="callout formula">
          <div class="callout-title">📐 Hacksaw Pitch / TPI व Teeth Setting (100% CBT!)</div>
          <ul>
            <li><strong>Coarse (1.8 mm / 14 TPI):</strong> नरम धातु (Brass, Copper, Al, MS) व मोटे सेक्शन → <strong>Staggered Set</strong>।</li>
            <li><strong>Medium (1.4 mm / 18 TPI):</strong> Tool Steel, HCS, सामान्य कार्य → <strong>Staggered Set</strong>।</li>
            <li><strong>Medium-Fine (1.0 mm / 24 TPI):</strong> Angle Iron, Brass Tubing, Iron Pipe → <strong>Wave या Staggered Set</strong>।</li>
            <li><strong>Fine (0.8 mm / 32 TPI):</strong> Conduit, Thin Tubing व पतली Sheet Metal → <strong>Wave Set</strong>।</li>
            <li><strong>नियम:</strong> दाँते आगे (Wing Nut की ओर) | <strong>कम से कम 2–3 दाँते</strong> जॉब पर टिकें | पुराने कट में नया ब्लेड कभी न चलाएँ!</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "7.4 Cold Chisel Angles (α/β/γ) व Hammers Quick Table",
      html: `

        <div class="callout exam">
          <div class="callout-title">🎯 Chisel Point Angle (β) &amp; Hammer Pein Tricks</div>
          <ul>
            <li><strong>Point Angles (हल्के से सख्त क्रम):</strong> Al = <strong>30°</strong> | Copper = <strong>45°</strong> | Brass = <strong>50°</strong> | Mild Steel = <strong>55°</strong> | Cast Iron = <strong>60°</strong> | HCS = <strong>65°</strong>।</li>
            <li><strong>Chisel कोण:</strong> <strong>γ</strong> = Rake Angle | <strong>β</strong> = Point Angle | <strong>α</strong> = Clearance Angle | <strong>Crowning</strong> = धार पर हल्की गोलाई (कोने टूटने से बचाने हेतु)।</li>
            <li><strong>Chisel Types:</strong> Cross-Cut (Cape) = Keyway | Half-Round Nose = Oil Groove | Diamond Point = 90° कोने | Web = Chain Drilling के बाद।</li>
            <li><strong>Engineer's Hammer (125–750 g; Marking = 250 g):</strong> Cheek नरम (वजन छपा); Face व Pein Case-hardened | Ball Peen = Riveting | Cross Peen = एक दिशा में फैलाना | Straight Peen = कोने।</li>
          </ul>
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "7.1",
      title: "7.1 Bench Vice व सभी 6 प्रकार की Vices",
      summary: "Bench Vice भाग, Phosphor Bronze Box Nut क्यों?, ऊँचाई (~106 cm), Soft Jaws और Quick-Releasing, Pipe, Hand, Pin, Toolmaker's व Leg Vice।",
      sections: [
        {
          heading: "Bench Vice (Engineer's Parallel Jaw Vice) की बनावट व सही ऊँचाई",
          html: `

            <p>फ़िटर वर्कशॉप में फ़ाइलिंग, हैकसॉइंग, चिपिंग या टैपिंग करते समय जॉब को पूरी मजबूती से जकड़कर रखने के लिए वर्कबेंच के किनारे पर <strong>Bench Vice</strong> बोल्ट किया जाता है। इसका साइज हमेशा इसके <strong>जबड़ों की चौड़ाई (Width of the Jaws — जैसे 100 mm, 125 mm, 150 mm)</strong> से व्यक्त किया जाता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_bench_vice_parts.png" alt="NIMI चित्र (Ex. 1.2.15): Bench Vice के भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Width of Jaws, Spindle व Handle" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_bench_vice_parts.png', 'NIMI चित्र (Ex. 1.2.15): Bench Vice के भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Width of Jaws, Spindle व Handle')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.15): Bench Vice के भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Width of Jaws, Spindle व Handle</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर वर्कबेंच पर बोल्ट से कसा <strong>FIXED JAW</strong> है और आगे स्लाइड होने वाला <strong>MOVABLE JAW</strong> है जिसे नीचे लगे <strong>SPINDLE</strong> और <strong>HANDLE</strong> को घुमाकर खोला-बंद किया जाता है। दोनों जबड़ों पर पेंचों से कसी हुई दाँतेदार <strong>HARD JAWS</strong> लगी हैं, और इन्हीं जबड़ों की चौड़ाई (<strong>WIDTH OF THE JAWS</strong>) से वाइस का साइज बताया जाता है।</p>
            <ul>
              <li><strong>मुख्य भाग व धातु:</strong> Fixed &amp; Movable Jaw Body = <strong>Cast Iron / Cast Steel</strong> (कंपन सोखने व मज़बूती हेतु); Serrated Hard Jaws = Hardened Tool Steel; Spindle = Mild Steel (<em>Square</em> या <em>Buttress thread</em>); आंतरिक भाग = <strong>Box Nut</strong> व <strong>Spring</strong>।</li>
              <li><strong>Box Nut, Phosphor Bronze का क्यों होता है?</strong> यह स्टील स्पिंडल की तुलना में नरम धातु है — लगातार खोलने-कसने पर घिसाव केवल सस्ते <em>Box Nut</em> में होता है और महंगा <em>Spindle</em> सुरक्षित रहता है।</li>
              <li><strong>Soft Jaws (Vice Clamps):</strong> तैयार या पॉलिश किए गए जॉब पर हार्ड जबड़ों के दाँतों के निशान न पड़ें, इसके लिए जबड़ों के ऊपर <strong>Aluminium, Copper या Lead</strong> के कवर (Vice Clamps) लगाए जाते हैं।</li>
              <li><strong>सही ऊँचाई (~106 cm):</strong> वाइस का टॉप कारीगर की <strong>कोहनी की ऊँचाई (Elbow height)</strong> पर होना चाहिए — अर्थात् मुट्ठी ठुड्डी के नीचे रखने पर कोहनी वाइस के ऊपरी जबड़े को छुए।</li>
              <li><strong>रखरखाव नियम (NIMI):</strong> जब वाइस उपयोग में न हो, तो जबड़ों में हल्का गैप छोड़कर <strong>Handle को सीधी खड़ी (Vertical) स्थिति</strong> में रखें और हैंडल को कभी भी हथौड़े से मारकर न कसें।</li>
            </ul>
          
          `
        },
        {
          heading: "अन्य 6 विशेष Vices (NIMI Ex. 1.2.16)",
          html: `

            <p>हर जॉब सामान्य बेंच वाइस में नहीं पकड़ा जा सकता — छोटे, गोल, अत्यधिक पतले या गर्म लोहे के कार्यों के लिए अलग-अलग 6 विशेष वाइस बनाए जाते हैं:</p>

            <h3>1. Quick Releasing Vice (त्वरित खुलने वाला वाइस)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_quick_release.png" alt="NIMI चित्र: Quick Releasing Vice — Fixed Jaw, Moving Jaw, Body, Guide व आगे लगा Quick Release Lever" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_quick_release.png', 'NIMI चित्र: Quick Releasing Vice — Fixed Jaw, Moving Jaw, Body, Guide व आगे लगा Quick Release Lever')"><div class="diagram-caption">NIMI चित्र: Quick Releasing Vice — Fixed Jaw, Moving Jaw, Body, Guide व आगे लगा Quick Release Lever</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसके हैंडल के ठीक नीचे <strong>MOVING JAW</strong> के सामने एक छोटा <strong>QUICK RELEASE LEVER (Trigger)</strong> लगा है — इसे दबाते ही अंदर का हाफ-नट <strong>GUIDE</strong> व स्पिंडल थ्रेड से अलग हो जाता है और जबड़ा बिना हैंडल घुमाए तुरंत आगे-पीछे खिसकाया जा सकता है (मास प्रोडक्शन में बहुत तेज़)।</p>

            <h3>2. Pipe Vice (पाइप वाइस)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_pipe.png" alt="NIMI चित्र: Pipe Vice — Handle, Vertical Spindle, V-आकार Upper Jaw व Lower Jaw" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_pipe.png', 'NIMI चित्र: Pipe Vice — Handle, Vertical Spindle, V-आकार Upper Jaw व Lower Jaw')"><div class="diagram-caption">NIMI चित्र: Pipe Vice — Handle, Vertical Spindle, V-आकार Upper Jaw व Lower Jaw</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसमें क्षैतिज नहीं बल्कि ऊपर से नीचे चलने वाला ऊर्ध्वाधर <strong>SPINDLE</strong> व <strong>HANDLE</strong> है। इसके V-आकार के दाँतेदार <strong>UPPER JAW</strong> और <strong>LOWER JAW</strong> गोल पाइप या ट्यूब को <strong>4 बिंदुओं (Four Points)</strong> पर मज़बूती से पकड़ते हैं ताकि हैकसॉइंग या थ्रेडिंग के समय पाइप घूमे नहीं।</p>

            <h3>3. Hand Vice (हैंड वाइस)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_hand.png" alt="NIMI चित्र: Hand Vice — दोनों Jaws, अंदर लगा Spring व कसने हेतु Wing Nut" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_hand.png', 'NIMI चित्र: Hand Vice — दोनों Jaws, अंदर लगा Spring व कसने हेतु Wing Nut')"><div class="diagram-caption">NIMI चित्र: Hand Vice — दोनों Jaws, अंदर लगा Spring व कसने हेतु Wing Nut</div></div>
            <p><strong>चित्र में क्या देखें:</strong> दोनों भुजाएँ नीचे एक पिवट पर जुड़ी हैं और बीच में लगी पत्तीदार <strong>SPRING</strong> जबड़ों को बाहर खोलकर रखती है। बाहर लगे <strong>Wing Nut</strong> को कसकर छोटे पेंच, रिवेट, चाबियाँ आदि पकड़ी जाती हैं (लंबाई: <code>125–150 mm</code>, जबड़े: <code>40–44 mm</code> — PYQ <code>pyq_tt_q40</code>)।</p>

            <h3>4. Pin Vice (पिन वाइस)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_pin.png" alt="NIMI चित्र: Pin Vice — Handle तथा छोटे तार/पिन पकड़ने वाला Collet Chuck व Jaws" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_pin.png', 'NIMI चित्र: Pin Vice — Handle तथा छोटे तार/पिन पकड़ने वाला Collet Chuck व Jaws')"><div class="diagram-caption">NIMI चित्र: Pin Vice — Handle तथा छोटे तार/पिन पकड़ने वाला Collet Chuck व Jaws</div></div>
            <p><strong>चित्र में क्या देखें:</strong> देखने में यह स्क्रूड्राइवर जैसा दिखता है — पीछे <strong>HANDLE</strong> और आगे नर्ल्ड स्लीव वाला <strong>CHUCK</strong> है जिसके भीतर छोटे तीन/चार-फांक वाले <strong>JAWS (Collet)</strong> दिख रहे हैं। अत्यंत पतली पिन, तार या छोटे ड्रिल बिट पकड़कर हाथ से घुमाने हेतु प्रयुक्त होता है (PYQ <code>pyq_tt_q216</code>)।</p>

            <h3>5. Toolmaker's Vice (टूलमेकर वाइस)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_toolmaker.png" alt="NIMI चित्र: Toolmaker's Vice — Surface Plate पर सटीक मार्किंग व छोटे जॉब मशीनिंग हेतु Mild Steel वाइस" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_toolmaker.png', 'NIMI चित्र: Toolmaker')"><div class="diagram-caption">NIMI चित्र: Toolmaker's Vice — Surface Plate पर सटीक मार्किंग व छोटे जॉब मशीनिंग हेतु Mild Steel वाइस</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यह छोटे, कॉम्पैक्ट और चारों ओर से सटीक ग्राइंड किए गए <strong>Mild Steel</strong> का वाइस है जिसे T-स्लॉट टेबल या Surface Plate पर रखकर छोटे प्रिसिज़न जॉब की मार्किंग, फ़ाइलिंग व ड्रिलिंग की जाती है।</p>

            <h3>6. Leg Vice (लेग वाइस — फोर्जिंग कार्य हेतु)</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_leg.png" alt="NIMI चित्र: Leg Vice के 1 से 8 तक सभी भाग — Fixed/Movable Jaw, Handle, Leaf Spring, Pivot Pin व Long Leg" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_leg.png', 'NIMI चित्र: Leg Vice के 1 से 8 तक सभी भाग — Fixed/Movable Jaw, Handle, Leaf Spring, Pivot Pin व Long Leg')"><div class="diagram-caption">NIMI चित्र: Leg Vice के 1 से 8 तक सभी भाग — Fixed/Movable Jaw, Handle, Leaf Spring, Pivot Pin व Long Leg</div></div>
            <p><strong>चित्र में क्या देखें (नंबर 1–8 की पहचान):</strong></p>
            <ul>
              <li><strong>1 – Fixed Jaw</strong> (बेंच से जुड़ा) और <strong>2 – Movable Jaw</strong> (लंबी टाँग से जुड़ा); &nbsp; <strong>3 – Spindle Collar/Nut</strong> व <strong>4 – Handle</strong>।</li>
              <li><strong>5 – Leaf Spring</strong> (दोनों जबड़ों को खोलकर रखने वाली पत्ती स्प्रिंग) और <strong>6 – Pivot / Hinge Pin</strong> (जिसके चारों ओर जबड़ा चाप में घूमता है)।</li>
              <li><strong>7 – Long Leg</strong> (फर्श/बॉक्स तक जाने वाली टाँग जो हथौड़े का झटका जमीन में भेजती है) और <strong>8 – Support Bracket</strong>।</li>
            </ul>
            <p><strong>उपयोग व सीमा:</strong> यह लोहार शॉप (Forge Shop) में गर्म लोहे पर मोड़ने व हथौड़ी मारने हेतु <strong>Mild Steel</strong> का बनता है ताकि चोट से टूटे नहीं। चूँकि इसका हिंज्ड जबड़ा गोल चाप (Radial Path) में घूमता है, इसलिए यह जॉब पर केवल <strong>Line Contact</strong> बनाता है और सामान्य फ़िटिंग कार्य के लिए उपयुक्त नहीं है।</p>
          
          `
        }
      ]
    },
    {
      id: "7.2",
      title: "7.2 File (रेती) — भाग, Cuts (60°/70°/51°), Grades, Pinning व Convexity",
      summary: "File के 8 भाग (Ferrule सहित), Single/Double/Rasp/Curved Cut, BIS 10 mm Cuts Table, Pinning (Brass Strip नियम), Convexity व 3 Filing Methods।",
      sections: [
        {
          heading: "File के भाग, धातु व Cuts (दाँतों के प्रकार)",
          html: `

            <p>अतिरिक्त धातु को छोटे-छोटे बुरादे (Filings) के रूप में काटकर जॉब को सही साइज व समतल फिनिश देने वाला मुख्य कटिंग टूल <strong>File (रेती)</strong> है। यह <strong>High Carbon Steel (HCS)</strong> या High-Grade Cast Steel की बनती है — इसकी पूरी बॉडी Hardened व Tempered होती है, जबकि <strong>Tang को नरम (Unhardened)</strong> रखा जाता है ताकि हैंडल लगाते समय झटके से टूटे नहीं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_parts.png" alt="NIMI चित्र (Ex. 1.2.17): File के मुख्य भाग — Tip/Point, Side, Edge, Heel, Shoulder, Tang, Ferrule, Handle व File Length" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_parts.png', 'NIMI चित्र (Ex. 1.2.17): File के मुख्य भाग — Tip/Point, Side, Edge, Heel, Shoulder, Tang, Ferrule, Handle व File Length')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.17): File के मुख्य भाग — Tip/Point, Side, Edge, Heel, Shoulder, Tang, Ferrule, Handle व File Length</div></div>
            <p><strong>चित्र में क्या देखें (फाइल के प्रत्येक भाग का कार्य):</strong> चित्र में स्पष्ट दिखाया गया है कि <strong>FILE LENGTH</strong> हमेशा आगे के <strong>TIP or POINT</strong> से लेकर दाँते खत्म होने वाले बिना-दाँते के हिस्से <strong>HEEL</strong> तक मापी जाती है (<strong>TANG</strong> इसमें शामिल नहीं!)।</p>
            <ul>
              <li><strong>Side (Face) व Edge:</strong> चौड़ी सतह जहाँ मुख्य दाँते कटे होते हैं <em>Side</em> है; पतली बगल वाली किनारी <em>Edge</em> कहलाती है।</li>
              <li><strong>Heel, Shoulder व Tang:</strong> बिना दाँते वाला चौड़ा भाग <em>Heel</em>, बॉडी और टैंग का घुमाव <em>Shoulder</em> तथा हैंडल में जाने वाली पतली नोक <em>Tang</em> कहलाती है।</li>
              <li><strong>Handle व Ferrule:</strong> लकड़ी के <em>Handle</em> को फटने से बचाने के लिए आगे लगा धातु का मजबूत छल्ला <em>Ferrule</em> कहलाता है।</li>
            </ul>

            <h3>दाँतों के कट (Cuts of Files) — चारों प्रकार के चित्र व अंतर</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_single_cut.png" alt="NIMI चित्र: Single Cut File — केंद्र रेखा से 60° कोण पर एक ही समानांतर पंक्ति के दाँते" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_single_cut.png', 'NIMI चित्र: Single Cut File — केंद्र रेखा से 60° कोण पर एक ही समानांतर पंक्ति के दाँते')"><div class="diagram-caption">NIMI चित्र: Single Cut File — केंद्र रेखा से 60° कोण पर एक ही समानांतर पंक्ति के दाँते</div></div>
            <p><strong>1. Single Cut (60°):</strong> चित्र में देखें कि दाँतों की केवल एक समानांतर पंक्ति केंद्र रेखा/किनारे से <strong>60°</strong> पर कटी है। यह एक साथ कम धातु हटाती है, लेकिन <strong>Brass, Aluminium, Bronze, Copper</strong> जैसी नरम धातुओं पर बहुत चिकनी व साफ सतह देती है (लकड़ी आरी तेज करने की Mill Saw फाइलें भी Single Cut होती हैं)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_double_cut.png" alt="NIMI चित्र: Double Cut File — Overcut 70° व विपरीत दिशा में Upcut 51° दाँते" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_double_cut.png', 'NIMI चित्र: Double Cut File — Overcut 70° व विपरीत दिशा में Upcut 51° दाँते')"><div class="diagram-caption">NIMI चित्र: Double Cut File — Overcut 70° व विपरीत दिशा में Upcut 51° दाँते</div></div>
            <p><strong>2. Double Cut (Overcut 70° + Upcut 51°):</strong> चित्र में दो तिरछी पंक्तियाँ एक-दूसरे को काटती हुई दिखती हैं — पहली गहरी पंक्ति (<strong>Overcut = 70°</strong>) और दूसरी विपरीत हल्की पंक्ति (<strong>Upcut = 51°</strong>)। इससे प्रत्येक दाँता छोटे-छोटे नुकीले पॉइंट्स में टूट जाता है और यह Single Cut से कहीं अधिक तेज़ धातु काटती है (Mild Steel, Cast Iron व सामान्य कार्य हेतु)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_rasp_cut.png" alt="NIMI चित्र: Rasp Cut File — अलग-अलग उभरे नुकीले दाँते (केवल Half-Round आकार में)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_rasp_cut.png', 'NIMI चित्र: Rasp Cut File — अलग-अलग उभरे नुकीले दाँते (केवल Half-Round आकार में)')"><div class="diagram-caption">NIMI चित्र: Rasp Cut File — अलग-अलग उभरे नुकीले दाँते (केवल Half-Round आकार में)</div></div>
            <p><strong>3. Rasp Cut:</strong> चित्र में देखें कि इसमें सीधी लाइनों के बजाय एक-एक अलग, उभरे हुए त्रिभुजाकार नुकीले दाँते (Individual Punched Teeth) बने हैं — यह लकड़ी, चमड़ा, रबर, सींग, प्लास्टिक व खुर जैसे नरम पदार्थों को तेज़ी से घिसने हेतु प्रयुक्त होती है (केवल <strong>Half-Round</strong> आकार में उपलब्ध)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_curved_cut.png" alt="NIMI चित्र: Curved Cut (Vixen) File — गहरे अर्ध-चंद्राकार दाँते (केवल Flat आकार में)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_curved_cut.png', 'NIMI चित्र: Curved Cut (Vixen) File — गहरे अर्ध-चंद्राकार दाँते (केवल Flat आकार में)')"><div class="diagram-caption">NIMI चित्र: Curved Cut (Vixen) File — गहरे अर्ध-चंद्राकार दाँते (केवल Flat आकार में)</div></div>
            <p><strong>4. Curved Cut (Vixen):</strong> चित्र में पूरे फेस पर गहरे घुमावदार (Arc-shaped) दाँते दिखते हैं जिनका गहरा खाँचा नरम धातु के बड़े चिप्स को अटकने से बचाकर बाहर धकेल देता है — यह एल्युमिनियम, टिन, ताँबा, सीसा व प्लास्टिक की तेज़ व गहरी कटाई हेतु होती है (केवल <strong>Flat</strong> आकार में उपलब्ध)।</p>
          
          `
        },
        {
          heading: "BIS Grades (Cuts per 10 mm), Filing Methods, Pinning & Convexity",
          html: `

            <p><strong>File Grades:</strong> दाँतों के बीच की दूरी के आधार पर BIS द्वारा निर्धारित प्रमुख ग्रेड — <strong>Rough</strong> (रफ कास्टिंग ट्रिमिंग), <strong>Bastard</strong> (तेजी से भारी धातु हटाना), <strong>Second Cut</strong> (कठोर धातु व साइज के करीब लाना), <strong>Smooth</strong> (अच्छी फिनिश), व <strong>Dead Smooth</strong> (अति सूक्ष्म सटीक फिनिश)। <em>ध्यान दें:</em> फाइल की लंबाई बढ़ने पर उसी ग्रेड के दाँते थोड़े मोटे (Coarser) हो जाते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>File Length</th><th>Rough</th><th>Bastard</th><th>Second Cut</th><th>Smooth</th><th>Dead Smooth (प्रति 10 mm दाँते)</th></tr></thead>
                <tbody>
                  <tr><td><strong>150 mm</strong></td><td>8</td><td>13</td><td>17</td><td>24</td><td>33</td></tr>
                  <tr><td><strong>200 mm</strong></td><td>7</td><td>11</td><td>16</td><td>22</td><td>31</td></tr>
                  <tr><td><strong>250 mm</strong></td><td>6</td><td>10</td><td>15</td><td>20</td><td>30</td></tr>
                  <tr><td><strong>300 mm</strong></td><td>5</td><td>9</td><td>14</td><td>19</td><td>28</td></tr>
                </tbody>
              </table>
            </div>
            ${window.ITI_DIAGRAMS.basic_fitting_file_methods}
            <p><strong>चित्र में क्या देखें (फाइलिंग की विधियाँ):</strong> भाग <strong>1. Cross Filing</strong> में <code>45°</code> बाएँ व दाएँ तिरछा चलाकर ऊँचे स्थान (High Spots) देखे जाते हैं; भाग <strong>2. Draw Filing</strong> में दोनों हाथों से <code>90°</code> आड़ा पकड़कर दर्पण जैसी फिनिश दी जाती है; और भाग <strong>3</strong> में <strong>Safe Edge</strong> वाली Hand File से <code>90°</code> कोने को बचाते हुए फाइलिंग दिखाई गई है।</p>

            <h3>Pinning of File, सफाई व Convexity का रहस्य</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_card.png" alt="NIMI चित्र (Ex. 1.2.18): File Card (Wire Brush) को Overcut दाँतों की सीध में चलाकर Pinning साफ करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_card.png', 'NIMI चित्र (Ex. 1.2.18): File Card (Wire Brush) को Overcut दाँतों की सीध में चलाकर Pinning साफ करना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.18): File Card (Wire Brush) को Overcut दाँतों की सीध में चलाकर Pinning साफ करना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ <strong>FILE BRUSH (File Card)</strong> को ठीक उसी दिशा (तीर का निशान देखें) में रगड़ा जा रहा है जिस दिशा में <strong>OVER CUT</strong> (<code>70°</code>) दाँते बने हैं (जबकि <em>UNDER CUT</em> को डॉटेड लाइन से दिखाया गया है) — हमेशा ओवरकट की दिशा में ब्रश चलाने से फँसे कण तुरंत बाहर निकल आते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_brass_strip.png" alt="NIMI चित्र: नई फाइल के दाँते बचाने हेतु Brass या Copper Strip द्वारा Pinning निकालना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_brass_strip.png', 'NIMI चित्र: नई फाइल के दाँते बचाने हेतु Brass या Copper Strip द्वारा Pinning निकालना')"><div class="diagram-caption">NIMI चित्र: नई फाइल के दाँते बचाने हेतु Brass या Copper Strip द्वारा Pinning निकालना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> नई फाइल पर स्टील वायर ब्रश चलाने से उसकी नई धार खराब हो जाती है — इसलिए चित्र में एक पतली <strong>BRASS OR COPPER STRIP</strong> को <em>Overcut</em> की दिशा में (तीर के अनुसार) धकेला जा रहा है। नरम पीतल/ताँबा दाँतों के अनुरूप खुद को काटकर अंदर फँसे कण बाहर निकाल देता है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_convexity.png" alt="NIMI चित्र: Convexity of File — बीच में हल्का उभार (3 स्थितियों में सीधी सतह फाइलिंग)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_convexity.png', 'NIMI चित्र: Convexity of File — बीच में हल्का उभार (3 स्थितियों में सीधी सतह फाइलिंग)')"><div class="diagram-caption">NIMI चित्र: Convexity of File — बीच में हल्का उभार (3 स्थितियों में सीधी सतह फाइलिंग)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर से नीचे तीन अलग-अलग झुकाव वाली स्थितियों में देखें कि फाइल बिल्कुल सीधी न होकर लंबाई में बीच से हल्की उभरी (Convex) होती है। यही हल्का उभार हाथ की झूलती चाल (See-saw motion) के बावजूद जॉब के किनारों को गोल कटने से बचाता है और समतल सतह बनाना आसान करता है।</p>

            <div class="callout exam">
              <div class="callout-title">🎯 Exam Highlights: Pinning &amp; Convexity (NIMI Page 49–50)</div>
              <ul>
                <li><strong>Pinning of File:</strong> नरम धातु फाइल करते समय कण दाँतों में फँस जाना। बचाव के लिए फाइल पर <strong>Chalk</strong> लगाएँ। सफाई के लिए <strong>File Card</strong> उपयोग करें — लेकिन <strong>नई फाइलों पर केवल पीतल या ताँबे की पट्टी (Brass/Copper Strip)</strong> उपयोग करें!</li>
                <li><strong>Convexity के 3 लाभ:</strong> (1) हीट-ट्रीटमेंट में फाइल मुड़कर अवतल (Concave) न हो जाए, (2) जॉब के किनारे गोल न कटें, और (3) एक बार में कम दाँते संपर्क में आने से कम बल लगे।</li>
                <li><strong>रखरखाव:</strong> फाइल केवल <strong>Forward (Push) Stroke</strong> में काटती है (वापसी में दबाव हटाएँ); फाइलिंग के समय कभी तेल न लगाएँ, केवल लंबे भंडारण हेतु हल्का तेल लगाएँ।</li>
              </ul>
            </div>
          
          `
        }
      ]
    },
    {
      id: "7.3",
      title: "7.3 File Shapes, Needle Files (IS:3152) व Special Files",
      summary: "Flat vs Hand (Safe Edge) File, Square/Round/Half-Round/Triangular/Knife-Edge, Needle Files (Cut 0 & Cut 2) और Riffler/Crossing/Barrette/Tinker's Files।",
      sections: [
        {
          heading: "7 सामान्य File Shapes (क्रॉस-सेक्शन के आधार पर)",
          html: `

            <p>फाइल का नाम उसके क्रॉस-सेक्शन (आकार) के अनुसार रखा जाता है। मानक फाइलों की कुल लंबाई के पहले <strong>2/3 भाग समानांतर</strong> और अंतिम <strong>1/3 भाग आगे की ओर टेपर</strong> होते हैं (केवल <strong>Hand File</strong> को छोड़कर!):</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_hand_safe_edge.png" alt="NIMI चित्र (Ex. 1.2.18): Hand File — पूरी लंबाई समानांतर तथा क्रॉस-सेक्शन BB' में एक किनारा बिना दाँते (Safe Edge)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_hand_safe_edge.png', 'NIMI चित्र (Ex. 1.2.18): Hand File — पूरी लंबाई समानांतर तथा क्रॉस-सेक्शन BB')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.18): Hand File — पूरी लंबाई समानांतर तथा क्रॉस-सेक्शन BB' में एक किनारा बिना दाँते (Safe Edge)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर फाइल की चौड़ाई सिर से पूँछ तक बिल्कुल समानांतर दिखती है (कोई टेपर नहीं)। दाईं ओर का क्रॉस-सेक्शन <strong>BB'</strong> ध्यान से देखें — ऊपर और नीचे के चौड़े फेस पर दाँते हैं और निचले एक किनारे पर भी दाँते हैं, लेकिन <strong>ऊपरी किनारे पर दाँते बिल्कुल नहीं हैं</strong> — यही <strong>Safe Edge</strong> है जो <code>90°</code> की बगल वाली तैयार दीवार को कटने से बचाता है!</p>
            <ul>
              <li><strong>1. Flat File:</strong> आयताकार क्रॉस-सेक्शन (2/3 समानांतर, 1/3 टेपर)। दोनों Face Double Cut और दोनों Edge Single Cut — सामान्य कार्य हेतु।</li>
              <li><strong>2. Hand File (Safe Edge File):</strong> इसकी चौड़ाई <strong>पूरी लंबाई में समानांतर</strong> रहती है; एक किनारे पर Single Cut और दूसरे किनारे पर दाँते नहीं होते (<strong>Safe Edge</strong>)। 90° कोने (Shoulder) के पास तैयार दीवार को नुकसान पहुँचाए बिना फ़ाइल करने हेतु।</li>
              <li><strong>3. Square File:</strong> चौकोर छिद्र, अंदरूनी 90° कोने, Keyways व Splines बनाने हेतु।</li>
              <li><strong>4. Round File (Rat-tail):</strong> गोल छिद्र बड़ा करने व अंदरूनी गोलाई (Fillets) बनाने हेतु।</li>
              <li><strong>5. Half-Round File:</strong> एक सतह चपटी व दूसरी अर्ध-वृत्ताकार — अंदरूनी वक्राकार (Concave) सतहों हेतु।</li>
              <li><strong>6. Triangular (Three-Square) File:</strong> <strong>60° से अधिक</strong> के अंदरूनी कोने व कोणीय स्लॉट फाइल करने हेतु।</li>
              <li><strong>7. Knife-Edge File:</strong> चाकू जैसी पतली त्रिकोणीय धार — <strong>10° से अधिक</strong> के अत्यंत सँकरे खाँचों व कोनों हेतु।</li>
            </ul>
          
          `
        },
        {
          heading: "Needle Files (IS:3152) व Special Files (NIMI Ex. 1.2.18)",
          html: `

            <p>नाज़ुक व सूक्ष्म कार्यों (Die-making, घड़ी, ज्वेलरी, इंस्ट्रूमेंट) के लिए <strong>Needle Files</strong> के सेट आते हैं जिनकी मानक लंबाई <strong>120 से 180 mm</strong> होती है। इनमें Cut को नंबर से पहचानते हैं: <strong>Bastard = Cut 0</strong> और <strong>Smooth = Cut 2</strong> (उदाहरण: <code>Flat edge needle file bastard, 160 IS 3152</code>)।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_needle_files.png" alt="NIMI चित्र: Needle Files के 12 मानक आकार और उनके ज़ूम क्रॉस-सेक्शन (Round Edge से Marking तक)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_needle_files.png', 'NIMI चित्र: Needle Files के 12 मानक आकार और उनके ज़ूम क्रॉस-सेक्शन (Round Edge से Marking तक)')"><div class="diagram-caption">NIMI चित्र: Needle Files के 12 मानक आकार और उनके ज़ूम क्रॉस-सेक्शन (Round Edge से Marking तक)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर ज़ूम किए गए क्रॉस-सेक्शन के साथ सभी 12 मानक Needle File आकार ऊपर से नीचे क्रमशः देखें — <em>Round Edge, Flat Edge, Flat Taper, Half Round, Three Square (Triangular), Square, Round, Knife, Feather Edge, Crossing, Barrette</em> और <em>Marking</em> (जिनकी नर्ल्ड गोल शैंक खुद हैंडल का काम करती है)।</p>

            <h3>विशेष कार्यों की 4 स्पेशल फाइलें</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_riffler.png" alt="NIMI चित्र: Riffler File के तीन वक्राकार रूप व क्रॉस-सेक्शन (Die-sinking, साँचे व नक्काशी हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_riffler.png', 'NIMI चित्र: Riffler File के तीन वक्राकार रूप व क्रॉस-सेक्शन (Die-sinking, साँचे व नक्काशी हेतु)')"><div class="diagram-caption">NIMI चित्र: Riffler File के तीन वक्राकार रूप व क्रॉस-सेक्शन (Die-sinking, साँचे व नक्काशी हेतु)</div></div>
            <p><strong>1. Riffler File:</strong> चित्र में आगे से मुड़े हुए तीन अलग-अलग क्रॉस-सेक्शन (Flat, Half-Round, Triangular) दिखाए गए हैं। इनका उपयोग डाई-सिंकिंग, साँचों के अंदरूनी कोनों, चाँदी/नक्काशी (Engraving) में सँकरी घुमावदार जगहों को फाइल करने हेतु किया जाता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q79.png" alt="असली NIMI CBT PYQ #79 चित्र: मुड़ी हुई आकृति वाली Riffler File की पहचान" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q79.png', 'असली NIMI CBT PYQ #79 चित्र: मुड़ी हुई आकृति वाली Riffler File की पहचान')"><div class="diagram-caption">असली NIMI CBT PYQ #79 चित्र: मुड़ी हुई आकृति वाली Riffler File की पहचान</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #79):</strong> परीक्षा में यही तीन मुड़ी हुई प्रोफ़ाइल और बाईं ओर उनके क्रॉस-सेक्शन दिखाकर फाइल का नाम पूछा जाता है — बिना किसी संदेह के इसका उत्तर <strong>Riffler File</strong> चुनें!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_mill_saw.png" alt="NIMI चित्र: Mill Saw File — लकड़ी काटने वाली आरी के दाँते तेज करने हेतु Single-Cut फाइलें" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_mill_saw.png', 'NIMI चित्र: Mill Saw File — लकड़ी काटने वाली आरी के दाँते तेज करने हेतु Single-Cut फाइलें')"><div class="diagram-caption">NIMI चित्र: Mill Saw File — लकड़ी काटने वाली आरी के दाँते तेज करने हेतु Single-Cut फाइलें</div></div>
            <p><strong>2. Mill Saw File:</strong> चित्र में इसके तीन रूप (Diamond/Bevelled edge, Rectangular/Round edge, Triangular) दिखाए गए हैं। यह चौकोर या गोल किनारों वाली <strong>Single Cut</strong> फाइल होती है जो लकड़ी काटने वाली आरी (Wood Saw) के दाँते तेज करने के काम आती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_file_tinker.png" alt="NIMI चित्र: Tinker's File — ऊपर Curved-Cut ब्लेड व नीचे हैंडल-नॉब वाला होल्डर (ऑटोमोबाइल बॉडी कार्य)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_file_tinker.png', 'NIMI चित्र: Tinker')"><div class="diagram-caption">NIMI चित्र: Tinker's File — ऊपर Curved-Cut ब्लेड व नीचे हैंडल-नॉब वाला होल्डर (ऑटोमोबाइल बॉडी कार्य)</div></div>
            <p><strong>3. Tinker's File:</strong> चित्र के ऊपरी हिस्से में दोनों सिरों पर छेद वाला Curved-Cut फाइल ब्लेड है, और निचले हिस्से में इसे एक हैंडल व सामने गोलाकार नॉब वाले होल्डर पर कसा दिखाया गया है। इसमें दाँते केवल नीचे की सतह पर होते हैं और यह <strong>ऑटोमोबाइल बॉडी की टिंकरिंग/फिनिशिंग</strong> में प्रयुक्त होती है।</p>
            <ul>
              <li><strong>Crossing File ('Fish Back' File):</strong> Half-round के स्थान पर प्रयुक्त — इसके दोनों तरफ <strong>अलग-अलग त्रिज्या के वक्र (Curves)</strong> होते हैं।</li>
              <li><strong>Barrette File:</strong> चपटी त्रिकोणीय फाइल, जिसमें दाँते केवल एक चौड़ी सतह पर होते हैं (दूसरी चिकनी सतह बगल की दीवार बचाती है — तेज कोनों की फिनिशिंग हेतु)।</li>
              <li><strong>Rotary File &amp; Machine File:</strong> Round shank वाली Rotary File पोर्टेबल मोटर/फ्लेक्सिबल शाफ्ट से डाई-सिंकिंग में चलती है; Machine File फ़ाइलिंग मशीन में लगती है।</li>
            </ul>
          
          `
        }
      ]
    },
    {
      id: "7.4",
      title: "7.4 Hacksaw — Frames, Blades, Pitch (TPI) व Teeth Setting",
      summary: "3 Hacksaw Frames, All-Hard vs Flexible Blade, Staggered/Wave Setting, Pitch चयन (1.8/1.4/1.0/0.8 mm) व 2–3 दाँते नियम।",
      sections: [
        {
          heading: "Hacksaw Frame व Blade के प्रकार और Setting of Teeth",
          html: `

            <p>धातु की छड़, पाइप, एंगल या चादर काटने के लिए <strong>Hacksaw</strong> उपयोग होती है। इसका साइज फ्रेम के प्रकार और अधिकतम ब्लेड लंबाई से बताया जाता है (जैसे <code>Adjustable hacksaw frame - tubular - 250 - 300 mm</code>)। ब्लेड की लंबाई <strong>दोनों पिन होल्स के केंद्र के बीच</strong> मापी जाती है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hacksaw_frame.png" alt="NIMI चित्र (Ex. 1.2.15): (a) Solid Frame व (b) Adjustable Tubular Hacksaw Frame के 1–7 भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hacksaw_frame.png', 'NIMI चित्र (Ex. 1.2.15): (a) Solid Frame व (b) Adjustable Tubular Hacksaw Frame के 1–7 भाग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.15): (a) Solid Frame व (b) Adjustable Tubular Hacksaw Frame के 1–7 भाग</div></div>
            <p><strong>चित्र में क्या देखें (Solid vs Adjustable Frame व भाग 1–7):</strong></p>
            <ul>
              <li><strong>(a) Solid Frame:</strong> इसमें केवल एक निश्चित लंबाई का ब्लेड लगता है।</li>
              <li><strong>(b) Adjustable Tubular Frame (भाग 1–7):</strong> <strong>1</strong> – पिस्टल-ग्रिप हैंडल; &nbsp; <strong>2</strong> – अंदर सरकने वाला ट्यूबलर फ्रेम; &nbsp; <strong>3</strong> – ब्लेड लंबाई (<code>250/300 mm</code>) सेट करने के छेद; &nbsp; <strong>4</strong> – ब्लेड पिन (Retaining Pin); &nbsp; <strong>5</strong> – पिछला स्थिर ब्लेड होल्डर; &nbsp; <strong>6</strong> – अगला चलने वाला टेंशनिंग स्क्रू; &nbsp; <strong>7</strong> – ब्लेड कसने वाला <strong>Wing Nut</strong>।</li>
            </ul>
            <ul>
              <li><strong>3 प्रकार के Frames:</strong> (1) <em>Solid Frame</em>, (2) <em>Adjustable Flat Frame</em>, (3) <em>Adjustable Tubular Frame</em> (सबसे अधिक प्रयुक्त — बेहतर ग्रिप व नियंत्रण)।</li>
              <li><strong>2 प्रकार के Blades (Low Alloy Steel या HSS):</strong>
                <ul>
                  <li><strong>All-Hard Blade:</strong> पिन होल्स के बीच पूरी लंबाई हार्ड होती है — कठोर धातुओं (Tool Steel, Die Steel, HCS) को सीधी रेखा में काटने हेतु।</li>
                  <li><strong>Flexible Blade:</strong> केवल दाँते हार्ड होते हैं, बॉडी लचीली रहती है — मुड़ी हुई (Curved) कटिंग व पाइप/शीट में टूटने से बचाने हेतु।</li>
                </ul>
              </li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hacksaw_blade.png" alt="NIMI चित्र: Hacksaw Blade के भाग — Pin Holes के केंद्रों के बीच Length, Back Edge, Side, Centre Line व आगे मुड़े दाँते" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hacksaw_blade.png', 'NIMI चित्र: Hacksaw Blade के भाग — Pin Holes के केंद्रों के बीच Length, Back Edge, Side, Centre Line व आगे मुड़े दाँते')"><div class="diagram-caption">NIMI चित्र: Hacksaw Blade के भाग — Pin Holes के केंद्रों के बीच Length, Back Edge, Side, Centre Line व आगे मुड़े दाँते</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ध्यान दें कि ब्लेड की <strong>LENGTH</strong> उसके सिरों से नहीं, बल्कि दोनों <strong>PIN HOLE</strong> के ठीक केंद्रों के बीच मापी जाती है। ऊपर का बिना-दाँते वाला किनारा <strong>BACK EDGE</strong> है, और ज़ूम किए गए वृत्त में दाँते आगे की दिशा (Wing Nut की तरफ) झुके हुए दिखते हैं ताकि केवल Forward Stroke में कटिंग हो।</p>

            <h3>Teeth Setting (दाँतों की सेटिंग) — Staggered बनाम Wave Set</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hacksaw_staggered_set.png" alt="NIMI चित्र: Staggered Teeth Set (&gt; 1.0 mm Pitch में वैकल्पिक दाँते दाएँ-बाएँ मोड़कर Free Cutting Action)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hacksaw_staggered_set.png', 'NIMI चित्र: Staggered Teeth Set (&gt; 1.0 mm Pitch में वैकल्पिक दाँते दाएँ-बाएँ मोड़कर Free Cutting Action)')"><div class="diagram-caption">NIMI चित्र: Staggered Teeth Set (> 1.0 mm Pitch में वैकल्पिक दाँते दाएँ-बाएँ मोड़कर Free Cutting Action)</div></div>
            <p><strong>1. Staggered Set:</strong> चित्र में <em>VIEW FROM BELOW</em> देखें — इसमें एक दाँता बाएँ, अगला दाँता दाएँ (और बीच-बीच में सीधा) मुड़ा होता है। इससे बनने वाला कट (Kerf) ब्लेड की बॉडी से चौड़ा होता है (<em>FREE CUTTING ACTION</em>) और चिप्स आसानी से बाहर निकलते हैं (<code>1.0 mm</code> से अधिक Pitch में प्रयुक्त)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hacksaw_wave_set.png" alt="NIMI चित्र: Wave Teeth Set (0.8 mm Fine Pitch ब्लेड में लहर की तरह मुड़े दाँते)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hacksaw_wave_set.png', 'NIMI चित्र: Wave Teeth Set (0.8 mm Fine Pitch ब्लेड में लहर की तरह मुड़े दाँते)')"><div class="diagram-caption">NIMI चित्र: Wave Teeth Set (0.8 mm Fine Pitch ब्लेड में लहर की तरह मुड़े दाँते)</div></div>
            <p><strong>2. Wave Set:</strong> चित्र के निचले दृश्य में दाँतों की पंक्ति एक के बाद एक तीखे मोड़ के बजाय साँप की लहर (Wave) की तरह धीरे-धीरे दाएँ-बाएँ झूलती दिखती है — बहुत बारीक दाँतों वाले <strong>0.8 mm Pitch</strong> ब्लेड में इसी Wave Set का उपयोग होता है।</p>
          
          `
        },
        {
          heading: "Pitch / TPI का चुनाव और काटने के मुख्य नियम",
          html: `

            <div class="callout formula">
              <div class="callout-title">📐 Hacksaw Blade Pitch चयन (NIMI Ex. 1.2.15 Table)</div>
              <ul>
                <li><strong>1.8 mm (Coarse — 14 TPI):</strong> नरम धातु (Brass, Bronze, Soft Steel, Cast Iron) व मोटे सेक्शन।</li>
                <li><strong>1.4 mm (Medium — 18 TPI):</strong> Tool Steel, High Carbon Steel, High Speed Steel।</li>
                <li><strong>1.0 mm (Medium-Fine — 24 TPI):</strong> Angle Iron, Brass Tubing, Copper व Iron Pipe।</li>
                <li><strong>0.8 mm (Fine — 32 TPI):</strong> Conduit, Thin Tubing व Sheet Metal कार्य।</li>
              </ul>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ हैकसॉ चलाने के 4 गोल्डन नियम</div>
              <ol>
                <li>ब्लेड हमेशा <strong>Forward Direction (Wing Nut की ओर दाँते)</strong> में फिट करें; काटने की गति <strong>40–50 strokes/min</strong> रखें।</li>
                <li><strong>At least 2–3 Teeth Rule:</strong> काटते समय कम से कम 2 से 3 दाँते एक साथ धातु की सतह पर टिकने चाहिए वरना दाँते टूट जाएँगे।</li>
                <li>वाइस के जबड़ों के बिल्कुल पास से काटें ताकि जॉब कंपन (Flex/Bend) न करे; दबाव केवल Forward stroke में डालें।</li>
                <li><strong>पुराने कट में नया ब्लेड न चलाएँ:</strong> पुराना कट घिसे ब्लेड के कारण संकरा होता है; नया ब्लेड उसमें फँसकर टूट जाता है!</li>
              </ol>
            </div>
          
          `
        }
      ]
    },
    {
      id: "7.5",
      title: "7.5 Cold Chisel — प्रकार, कोण (α/β/γ), Table व Crowning",
      summary: "Flat/Cross-Cut/Half-Round/Diamond/Web Chisel, Rake/Point/Clearance Angles, NIMI Angle Table (Al 30° से HCS 65°) व Crowning।",
      sections: [
        {
          heading: "Cold Chisel के 5 प्रकार व भाग (NIMI Ex. 1.2.21)",
          html: `

            <p><strong>Cold Chisel (ठंडी छेनी)</strong> <strong>High Carbon Steel</strong> या <strong>Chrome Vanadium Steel</strong> (Hexagonal या Octagonal क्रॉस-सेक्शन) की बनी होती है। इसके 3 भाग — <strong>Head, Body, Point</strong>; केवल कटिंग एज को Hardened &amp; Tempered रखा जाता है। साइज लंबाई, धार की चौड़ाई, प्रकार व क्रॉस-सेक्शन से बताते हैं।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_chisel_parts.png" alt="NIMI चित्र (Ex. 1.2.21): Cold Chisel के मुख्य 3 भाग — Head, Body व Point" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_chisel_parts.png', 'NIMI चित्र (Ex. 1.2.21): Cold Chisel के मुख्य 3 भाग — Head, Body व Point')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.21): Cold Chisel के मुख्य 3 भाग — Head, Body व Point</div></div>
            <p><strong>चित्र में क्या देखें (छेनी के तीनों भाग):</strong> बाएँ (फ्रंट व्यू) व दाएँ (साइड व्यू) दोनों में इसके 3 मुख्य भाग दिखते हैं — सबसे ऊपर चैंफर्ड <strong>HEAD</strong> (जिसे नरम रखकर चैंफर किया जाता है ताकि हथौड़े की चोट से छिटके नहीं), बीच में अष्टकोणीय/षट्कोणीय <strong>BODY</strong> (हाथ से मजबूत पकड़ के लिए और मेज से लुढ़कने से बचाने हेतु) और सबसे नीचे टेपर व हार्ड किया हुआ कटिंग सिरा <strong>POINT</strong>।</p>

            <h3>पाँच प्रकार की Cold Chisels व उनका वर्कशॉप उपयोग</h3>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_chisel_flat_crosscut.png" alt="NIMI चित्र: (a) Flat Chisel तथा (b) Cross-Cut / Cape Chisel द्वारा कीवे व नाली काटना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_chisel_flat_crosscut.png', 'NIMI चित्र: (a) Flat Chisel तथा (b) Cross-Cut / Cape Chisel द्वारा कीवे व नाली काटना')"><div class="diagram-caption">NIMI चित्र: (a) Flat Chisel तथा (b) Cross-Cut / Cape Chisel द्वारा कीवे व नाली काटना</div></div>
            <p><strong>1. Flat व 2. Cross-Cut (Cape) Chisel:</strong> चित्र में <strong>(a) FLAT CHISEL</strong> की धार चौड़ी व चपटी है (सपाट सतह से अतिरिक्त धातु, वेल्ड बीड व कास्टिंग उभार साफ करने हेतु), जबकि <strong>(b) CROSS CUT CHISEL</strong> की धार संकरी व पीछे की ओर चौड़ी होती है ताकि नाली में फँसे नहीं। दाईं ओर के जॉब में देखें — बड़े स्लॉट या कीवे बनाते समय पहले Cross-Cut छेनी से समानांतर नालियाँ काटी जाती हैं, फिर बीच की बची पट्टी को Flat Chisel से आसानी से छील लिया जाता है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_chisel_halfround.png" alt="NIMI चित्र: Half-Round Nose Chisel — ज़ूम की गई गोलाकार नोक व बेयरिंग बुश में Oil Groove काटना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_chisel_halfround.png', 'NIMI चित्र: Half-Round Nose Chisel — ज़ूम की गई गोलाकार नोक व बेयरिंग बुश में Oil Groove काटना')"><div class="diagram-caption">NIMI चित्र: Half-Round Nose Chisel — ज़ूम की गई गोलाकार नोक व बेयरिंग बुश में Oil Groove काटना</div></div>
            <p><strong>3. Half-Round Nose Chisel:</strong> गोलाकार ज़ूम में इसकी आधी-गोल (Curved) कटिंग नोक देखें — ऊपर वाले चित्र में इससे अर्ध-बेलनाकार बेयरिंग बुश के अंदर घुमावदार <strong>Oil Groove (तेल की नाली)</strong> काटी जा रही है और नीचे दाएँ चित्र में ठोस ब्लॉक पर कोनों पर मुड़ती हुई वक्र नाली बनाई जा रही है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_chisel_diamond.png" alt="NIMI चित्र: Diamond Point Chisel — हीरे जैसी चौकोर नोक से 90° अंदरूनी कोने साफ करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_chisel_diamond.png', 'NIMI चित्र: Diamond Point Chisel — हीरे जैसी चौकोर नोक से 90° अंदरूनी कोने साफ करना')"><div class="diagram-caption">NIMI चित्र: Diamond Point Chisel — हीरे जैसी चौकोर नोक से 90° अंदरूनी कोने साफ करना</div></div>
            <p><strong>4. Diamond Point Chisel:</strong> ज़ूम किए गए वृत्त में इसकी चौकोर/हीरे के आकार की तीखी नोक देखें — दाईं ओर दिखाए अनुसार यह <code>90°</code> के अंदरूनी कोनों, V-ग्रूव की जड़ तथा छेनी/बोल्ट हेड टूटने पर कोनों को बिल्कुल साफ (Squaring Corners) करने के काम आती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q149.png" alt="असली NIMI CBT PYQ #149 चित्र: Web (Punching) Chisel — Chain Drilling के बाद बीच की धातु अलग करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q149.png', 'असली NIMI CBT PYQ #149 चित्र: Web (Punching) Chisel — Chain Drilling के बाद बीच की धातु अलग करना')"><div class="diagram-caption">असली NIMI CBT PYQ #149 चित्र: Web (Punching) Chisel — Chain Drilling के बाद बीच की धातु अलग करना</div></div>
            <p><strong>5. Web (Punching) Chisel (NIMI PYQ #149):</strong> बाईं ओर डबल-बेवेल वाली चपटी <strong>Web Chisel</strong> है और दाईं ओर मोटी प्लेट में एक कतार में पास-पास ड्रिल किए गए छिद्रों (<em>Chain Drilling</em>) के बीच बचे पतले धातु के जोड़ (Web) को काटकर अंदरूनी हिस्सा अलग करते दिखाया गया है।</p>
          
          `
        },
        {
          heading: "Chisel के कोण (γ, β, α), NIMI Table 1 व Crowning",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_chisel_angles.png" alt="NIMI चित्र: Cold Chisel Angles — Rake Angle (γ), Point Angle (β), Clearance Angle (α) व Angle of Inclination" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_chisel_angles.png', 'NIMI चित्र: Cold Chisel Angles — Rake Angle (γ), Point Angle (β), Clearance Angle (α) व Angle of Inclination')"><div class="diagram-caption">NIMI चित्र: Cold Chisel Angles — Rake Angle (γ), Point Angle (β), Clearance Angle (α) व Angle of Inclination</div></div>
            <p><strong>चित्र में क्या देखें:</strong> कार्य सतह (नीचे क्षैतिज रेखा) और सतह के लंब <code>90°</code> (ऊर्ध्वाधर रेखा) के बीच छेनी को झुकाकर रखा गया है:</p>
            <ul>
              <li><strong>Point Angle (β):</strong> छेनी के दोनों बेवेल्ड फलकों के बीच का कटिंग कोण (धातु जितनी नरम, कोण उतना कम; जितनी कठोर, कोण उतना अधिक)।</li>
              <li><strong>Clearance Angle (α):</strong> छेनी के निचले फलक और कार्य सतह के बीच का कोण — कम होगा तो छेनी <strong>फिसल (Slip)</strong> जाएगी; अधिक होगा तो धार गहरी <strong>धँस (Dig in)</strong> जाएगी।</li>
              <li><strong>Rake Angle (γ):</strong> छेनी के ऊपरी फलक और सतह के लंब (<code>90°</code>) के बीच का कोण (झुकाव बढ़ने पर γ घटता है)।</li>
              <li><strong>Angle of Inclination:</strong> छेनी की केंद्रीय अक्ष (Axis) और क्षैतिज कार्य सतह के बीच का झुकाव कोण।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q206.png" alt="असली NIMI CBT PYQ #206 चित्र: Chisel पर γ (Rake), β (Point) व α (Clearance) कोण की पहचान" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q206.png', 'असली NIMI CBT PYQ #206 चित्र: Chisel पर γ (Rake), β (Point) व α (Clearance) कोण की पहचान')"><div class="diagram-caption">असली NIMI CBT PYQ #206 चित्र: Chisel पर γ (Rake), β (Point) व α (Clearance) कोण की पहचान</div></div>
            <p><strong>चित्र में क्या देखें (NIMI PYQ #206 हल):</strong> इस परीक्षा प्रश्न में तीनों प्रतीक स्पष्ट हैं — सबसे ऊपर लंब और ऊपरी फलक के बीच <strong>γ = Rake Angle</strong> है, बीच में कटिंग टिप का <strong>β = Point (Wedge) Angle</strong> है और सबसे नीचे <strong>α = Clearance Angle</strong> है।</p>
            ${window.ITI_DIAGRAMS.basic_fitting_chisel_crowning}
            <p><strong>चित्र में क्या देखें (झुकाव का प्रभाव व Crowning):</strong> भाग <strong>1</strong> में देखें — यदि झुकाव बहुत कम हो (<code>α ≈ 0°</code>) तो छेनी ऊपर फिसलेगी, बहुत अधिक हो तो धातु में धँसेगी, और सही झुकाव (MS हेतु <code>34.5°</code>) पर संतुलित चिपिंग होगी। भाग <strong>2. Crowning</strong> दिखाता है कि धार को बिल्कुल सीधा न रखकर बीच से हल्का उभार (Convex) दिया जाता है ताकि कोने न टूटें।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>काटी जाने वाली धातु</th><th>Point Angle (β)</th><th>Angle of Inclination (झुकाव कोण)</th></tr></thead>
                <tbody>
                  <tr><td><strong>High Carbon Steel (HCS)</strong></td><td><strong>65°</strong></td><td>39.5°</td></tr>
                  <tr><td><strong>Cast Iron</strong></td><td><strong>60°</strong></td><td>37°</td></tr>
                  <tr><td><strong>Mild Steel</strong></td><td><strong>55°</strong></td><td>34.5°</td></tr>
                  <tr><td><strong>Brass</strong></td><td><strong>50°</strong></td><td>32°</td></tr>
                  <tr><td><strong>Copper</strong></td><td><strong>45°</strong></td><td>29.5°</td></tr>
                  <tr><td><strong>Aluminium</strong></td><td><strong>30°</strong></td><td>22°</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ सुरक्षा चेतावनी (Mushroom Head &amp; Goggles)</div>
              Mushroom Head वाली छेनी (जिसका ऊपरी सिरा ठोकते-ठोकते फैल गया हो) का कभी प्रयोग न करें — उसे ग्राइंड कर ठीक करें, वरना टुकड़ा छिटककर चोट पहुँचा सकता है। चिपिंग करते समय हमेशा <strong>Safety Goggles</strong> और <strong>Chipping Screen</strong> लगाएँ।
            </div>
          
          `
        }
      ]
    },
    {
      id: "7.6",
      title: "7.6 Engineer's Hammers — भाग, Wedge, Pein उपयोग व सुरक्षा",
      summary: "Drop-Forged Carbon Steel Hammer (Face, Pein, Cheek, Eyehole + Wedge), 125–750 g (Marking 250 g), Ball/Cross/Straight Pein व Mallet।",
      sections: [
        {
          heading: "Engineer's Hammer के भाग व धातु (NIMI Ex. 1.2.14)",
          html: `

            <p>चिपिंग, पंचिंग, बेंडिंग, रिवेटिंग व स्ट्रेटनिंग के लिए प्रयुक्त <strong>Engineer's Hammer</strong> का हेड <strong>Drop-forged Carbon Steel</strong> से और हैंडल झटका सोखने वाली मजबूत लकड़ी (Hickory/Ash) से बनता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hammer_parts.png" alt="NIMI चित्र (Ex. 1.2.14): Engineer's Hammer के 1–4 भाग — (1) Face, (2) Pein, (3) Cheek, (4) Eyehole" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hammer_parts.png', 'NIMI चित्र (Ex. 1.2.14): Engineer')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.14): Engineer's Hammer के 1–4 भाग — (1) Face, (2) Pein, (3) Cheek, (4) Eyehole</div></div>
            <p><strong>चित्र में क्या देखें (भाग 1 से 4):</strong> <strong>1 – Face</strong> (नीचे चोट मारने वाला सिरा, हल्की गोलाई सहित); <strong>2 – Pein</strong> (ऊपर आकार देने वाला बॉल सिरा); <strong>3 – Cheek</strong> (बीच का नरम हिस्सा जिस पर वजन छपा होता है); और <strong>4 – Eyehole</strong> (अंडाकार सुराख जिसमें हैंडल व पच्चर लगा है)।</p>
            <ul>
              <li><strong>1. Face (फेस):</strong> चोट मारने वाला सिरा (Case-hardened)। किनारों को धातु में धँसने से रोकने के लिए इस पर <strong>हल्की गोलाई (Slight Convexity)</strong> दी जाती है।</li>
              <li><strong>2. Pein (पीन):</strong> विपरीत सिरा (Case-hardened) जो आकार देने (Shaping/Riveting/Bending) के काम आता है।</li>
              <li><strong>3. Cheek (चीक):</strong> हेड का बीच वाला हिस्सा — इसे <strong>नरम (Soft)</strong> रखा जाता है और इसी पर हथौड़े का <strong>वजन (Weight)</strong> छपा होता है!</li>
              <li><strong>4. Eyehole &amp; Wedge:</strong> हैंडल फँसाने का अंडाकार सुराख, जिसमें <strong>Wedges (पच्चर)</strong> ठोककर हैंडल को कसा जाता है ताकि चलते समय हेड बाहर न निकले।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hammer_peins.png" alt="NIMI चित्र: 3 Pein प्रकार — (a) Ball Pein, (b) Cross Pein व (c) Straight Pein" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hammer_peins.png', 'NIMI चित्र: 3 Pein प्रकार — (a) Ball Pein, (b) Cross Pein व (c) Straight Pein')"><div class="diagram-caption">NIMI चित्र: 3 Pein प्रकार — (a) Ball Pein, (b) Cross Pein व (c) Straight Pein</div></div>
            <p><strong>चित्र में क्या देखें (तीनों Pein की दिशा):</strong> <strong>(a) Ball Pein</strong> में अर्ध-गोलाकार बॉल है (रिवेटिंग व चिपिंग हेतु); <strong>(b) Cross Pein</strong> में वेज की धार हैंडल के सुराख से <strong>90° आड़ी</strong> (Across) है (धातु को एक दिशा में फैलाने हेतु); जबकि <strong>(c) Straight Pein</strong> में धार हैंडल के <strong>समानांतर (Inline)</strong> है (सँकरे कोनों व नालियों हेतु)।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hammer_wedge.png" alt="NIMI चित्र: Eyehole में Wedge (पच्चर) ठोककर लकड़ी के हैंडल को मज़बूती से लॉक करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hammer_wedge.png', 'NIMI चित्र: Eyehole में Wedge (पच्चर) ठोककर लकड़ी के हैंडल को मज़बूती से लॉक करना')"><div class="diagram-caption">NIMI चित्र: Eyehole में Wedge (पच्चर) ठोककर लकड़ी के हैंडल को मज़बूती से लॉक करना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> कट-अवे व्यू में देखें कि हैंडल के आगे के हिस्से में एक छोटा चीरा बना है और <em>Eyehole</em> अंदर से दोनों तरफ चौड़ा (Double-tapered) है — सामने से <strong>WEDGE</strong> ठोकने पर लकड़ी का सिरा अंदर फैलकर हेड को पक्का जकड़ लेता है।</p>
          
          `
        },
        {
          heading: "Pein के प्रकार, Specification व Workshop Rules",
          html: `

            <ul>
              <li><strong>Ball Pein Hammer:</strong> सामान्य फिटिंग व चिपिंग कार्य तथा <strong>Riveting (रिवेट हेड फैलाने)</strong> हेतु।</li>
              <li><strong>Cross Pein Hammer:</strong> पीन हैंडल के <strong>90° आड़ा</strong> — धातु को एक दिशा में फैलाने (Spreading) व चैनल मोड़ने हेतु।</li>
              <li><strong>Straight Pein Hammer:</strong> पीन हैंडल के <strong>समानांतर</strong> — 90° कोनों व संकीर्ण जगहों पर ठोकने हेतु।</li>
              <li><strong>Sledge Hammer (2–10 kg) व Mallet:</strong> भारी फोर्जिंग हेतु Sledge; शीट मेटल को बिना निशान मोड़ने हेतु <strong>Mallet (लकड़ी/रबर/नायलॉन)</strong>।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 Hammer Exam Points &amp; Safety</div>
              <p><strong>Specification:</strong> वजन + पीन के आकार से (सामान्य रेंज: <code>125 g से 750 g</code>; <strong>Marking के लिए: <code>250 g</code></strong>)। हैंडल में दरार हो, ढीला हो या Face पर तेल/ग्रीस लगा हो तो कभी उपयोग न करें; हैंडल को अंतिम सिरे से <strong>15–30 mm</strong> अंदर पकड़ें।</p>
            </div>
          
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_8_materials"] = {
  id: "tt_8_materials",
  subject: "Trade Theory (TT)",
  title: "8. Engineering Materials & Heat Treatment (धातुएँ व ऊष्मा उपचार)",
  summary: "Physical & 7 Mechanical Properties, Blast/Cupola/Puddling भट्टी, Cast/Wrought Iron, Carbon Steels & HSS (18-4-1), Brass/Bronze/Al/Babbitt Alloys व Heat Treatment।",
  sections: [
    {
      heading: "8.1 Physical व 7 Mechanical Properties (Quick Exam Tricks)",
      html: `

          <div class="callout exam">
            <div class="callout-title">🎯 Exam Guarantee: Properties 1-Second Memory Tricks</div>
            <ul>
              <li><strong>Structure (आंतरिक बनावट):</strong> <strong>Fibrous (रेशेदार)</strong> = Wrought Iron व Aluminium | <strong>Granular (दानेदार)</strong> = Cast Iron व Bronze।</li>
              <li><strong>Fusibility (गलनांक):</strong> Tin = <strong>232°C</strong> | Lead = 327°C | Zinc = 420°C | Al = 660°C | Cu = <strong>1083°C</strong> | Tungsten = <strong>3370°C</strong>।</li>
              <li><strong>Specific Gravity:</strong> Aluminium = <strong>2.8</strong> (हल्का) | Lead = <strong>9–11.3</strong> (भारी)।</li>
              <li><strong>7 Mechanical Properties:</strong> खींचकर तार = <strong>Ductility</strong> | पीटकर चादर = <strong>Malleability</strong> | झटका सहना = <strong>Toughness</strong> | बिना मुड़े टूटना = <strong>Brittleness</strong> (CI) | खरोंच/धँसाव रोध = <strong>Hardness</strong> | खिंचाव सहना = <strong>Tenacity</strong> | मूल आकार में लौटना = <strong>Elasticity</strong> (<strong>Steel &gt; Rubber!</strong>)।</li>
            </ul>
          </div>
        
      `
    },
    {
      heading: "8.2 Ferrous Metals, Furnaces & Carbon % Cheat Table",
      html: `

          <div class="table-wrap">
            <table>
              <thead><tr><th>धातु</th><th>भट्टी / कार्बन %</th><th>1-Second Exam Key Point</th></tr></thead>
              <tbody>
                <tr><td><strong>Pig Iron</strong></td><td><strong>Blast Furnace</strong> (3–4% C; 1000–1700°C)</td><td>Ore (Magnetite/Haematite) + Coke + <strong>Limestone (Flux)</strong> → Slag व Pig Iron।</td></tr>
                <tr><td><strong>Cast Iron</strong></td><td><strong>Cupola Furnace</strong> (2–4.5% C)</td><td>Grey CI = कंपन रोधी/मशीन बेड | <strong>White CI = वेल्ड नहीं हो सकता</strong> | Malleable = 30 hr HT | SG = बिना HT।</td></tr>
                <tr><td><strong>Wrought Iron</strong></td><td><strong>Puddling / Aston</strong> (&lt;0.1% C)</td><td><strong>99.9% शुद्ध</strong>, पिघलता नहीं (Pasty), <strong>हार्ड/टेम्पर नहीं होता</strong>, क्रेन हुक/चेन।</td></tr>
                <tr><td><strong>Plain Carbon Steel</strong></td><td>Dead Mild (0.1–0.125%) | MS (0.15–0.3%) | Med (0.3–0.7%) | HCS (0.7–1.4%)</td><td>0.9–1.1% C = छेनी/पंच | <strong>1.1–1.4% C = फाइल, ड्रिल, गेज</strong>।</td></tr>
                <tr><td><strong>HSS &amp; Stainless</strong></td><td>HSS = <strong>18-4-1</strong> (W-Cr-V) | SS = <strong>18-8</strong> (Cr-Ni)</td><td>HSS में <strong>600°C Red Hardness</strong> | Stainless में जंगरोधी मुख्य तत्व = <strong>Chromium</strong>।</td></tr>
              </tbody>
            </table>
          </div>
          ${window.ITI_DIAGRAMS.materials_steel_carbon_chart}
          <p><strong>चित्र सार:</strong> ऊपर दिया गया चार्ट दिखाता है कि जैसे-जैसे कार्बन % बढ़ता है (Wrought Iron से Cast Iron की ओर), धातु की कठोरता व भंगुरता बढ़ती है, जबकि तन्यता (Ductility) और वेल्डेबिलिटी घटती है।</p>
        
      `
    },
    {
      heading: "8.3 Non-Ferrous Metals & Alloys (अयस्क + Composition Tricks)",
      html: `

          <div class="callout formula">
            <div class="callout-title">📐 अयस्क व मिश्रधातु रटने की 1-Line Tricks</div>
            <ul>
              <li><strong>अयस्क (Ores):</strong> Fe = Haematite/Magnetite | Al = <strong>Bauxite</strong> | Cu = <strong>Malachite (55%) / Pyrites</strong> | Pb = <strong>Galena</strong> | Zn = <strong>Calamine / Blende</strong> | Sn = <strong>Cassiterite</strong>।</li>
              <li><strong>Brass (Cu + Zn):</strong> Cartridge (70:30 Deep draw) | Standard (65:35) | <strong>Muntz (60:40 Hot work)</strong> | Admiralty (70:29:1 Sn)।</li>
              <li><strong>Bronze (Cu + Sn):</strong> Cast Phosphor Bronze (89.75:10 + P) | <strong>Admiralty Gun Metal = 88 Cu : 10 Sn : 2 Zn</strong> | Red Brass (85-5-5-5)।</li>
              <li><strong>Other Alloys:</strong> <strong>Babbitt</strong> = Pb/Sn + Sb + Cu (Bearing) | <strong>Soft Solder</strong> = Pb + Sn | <strong>Duralumin</strong> = 95% Al + Cu/Mg/Mn (Aircraft)।</li>
            </ul>
          </div>
        
      `
    },
    {
      heading: "8.4 Heat Treatment & Case Hardening (Cooling Rate Rule)",
      html: `

          <div class="callout exam">
            <div class="callout-title">🎯 ठंडा करने की दर ही पहचान है!</div>
            <ul>
              <li><strong>1. Annealing:</strong> भट्टी के अंदर <em>बहुत धीरे</em> ठंडा करना → नरम व Machinable बनाना।</li>
              <li><strong>2. Normalizing:</strong> <em>शांत हवा (Still Air)</em> में ठंडा करना → आंतरिक तनाव व Grain सुधार।</li>
              <li><strong>3. Hardening:</strong> <em>Brine / पानी / तेल</em> में तेज Quenching → कठोरता बढ़ाना।</li>
              <li><strong>4. Tempering:</strong> 200–500°C पुनः गर्म → भंगुरता घटाना व Toughness बढ़ाना (230°C Straw, 280°C Purple, 300°C Blue)।</li>
              <li><strong>Case Hardening (Mild Steel &lt;0.3% C हेतु):</strong> Carburizing, Nitriding (NH₃ 500°C), Cyaniding, Flame/Induction।</li>
            </ul>
          </div>
          ${window.ITI_DIAGRAMS.heat_treatment_curves}
          <p><strong>चित्र सार:</strong> कूलिंग कर्व स्पष्ट दिखाता है कि Critical तापमान (~723–850°C) से जितनी तेज़ी से ठंडा करेंगे (Brine/Water Quench), कठोरता उतनी बढ़ेगी; जबकि भट्टी में धीमी कूलिंग (Annealing) से धातु नरम होती है।</p>
        
      `
    }
  ],
  subSections: [
    {
      id: "8.1",
      title: "8.1 धातुओं के भौतिक व यांत्रिक गुण (Physical & Mechanical Properties)",
      summary: "6 Physical Properties (Structure Fibrous vs Granular, Fusibility, Magnetic) व 7 Mechanical Properties (Ductility, Malleability, Hardness, Toughness/Brittleness, Tenacity, Elasticity) NIMI चित्रों के साथ।",
      sections: [
        {
          heading: "6 भौतिक गुण (Physical Properties — NIMI Ex. 1.2.26–30)",
          html: `

              <p>मशीन या टूल बनाने के लिए सही धातु चुनने से पहले उसके <strong>भौतिक गुण (Physical Properties)</strong> — यानी बिना किसी बाहरी बल लगाए दिखने या महसूस होने वाले गुण — समझना ज़रूरी है। NIMI के अनुसार धातु के 6 प्रमुख भौतिक गुण हैं:</p>
              <ul>
                <li><strong>1. Colour (रंग):</strong> धातुओं की प्राथमिक पहचान — जैसे Copper का विशिष्ट लालिमा रंग और Mild Steel की नीली-काली चमक (Blue/black sheen)।</li>
                <li><strong>2. Weight / Specific Gravity (भार):</strong> समान आयतन के पानी की तुलना में धातु कितनी भारी है — <strong>Aluminium</strong> बहुत हल्का (Specific Gravity ≈ <code>2.8</code>), जबकि <strong>Lead</strong> बहुत भारी (<code>~9–11.3</code>) होता है।</li>
                <li><strong>3. Conductivity (चालकता):</strong> ऊष्मा व बिजली प्रवाहित करने की क्षमता — <strong>Copper और Aluminium</strong> सर्वोत्तम सुचालक हैं।</li>
                <li><strong>4. Magnetic Property (चुंबकीय गुण):</strong> लगभग सभी <em>Ferrous धातुएँ</em> चुंबक से चिपकती हैं (कुछ विशेष <em>Stainless Steel</em> को छोड़कर), जबकि सभी <em>Non-Ferrous धातुएँ</em> अचुंबकीय होती हैं।</li>
              </ul>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_structure.png" alt="NIMI चित्र (Ex. 1.2.26): धातु की आंतरिक बनावट (Structure) — (a) Wrought Iron की Fibrous व (b) Cast Iron की Granular संरचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_structure.png', 'NIMI चित्र (Ex. 1.2.26): धातु की आंतरिक बनावट (Structure) — (a) Wrought Iron की Fibrous व (b) Cast Iron की Granular संरचना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.26): धातु की आंतरिक बनावट (Structure) — (a) Wrought Iron की Fibrous व (b) Cast Iron की Granular संरचना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Structure (आंतरिक बनावट)</div>
                <p>किसी धातु को तोड़कर माइक्रोस्कोप से देखने पर उसकी <strong>Structure</strong> दिखती है:</p>
                <ul>
                  <li><strong>पैनल (a) WROUGHT IRON:</strong> क्रिस्टलों के बीच समानांतर लंबी काली रेशेदार पट्टियाँ (Slag Fibres) दिखती हैं — इसे <strong>Fibrous Structure (रेशेदार बनावट)</strong> कहते हैं (Aluminium में भी यही होती है)।</li>
                  <li><strong>पैनल (b) CAST IRON:</strong> कणों के बीच बिखरे हुए मोटे और मुड़े हुए ग्रेफाइट फ्लेक्स व दानेदार कण दिखते हैं — इसे <strong>Granular Structure (दानेदार बनावट)</strong> कहते हैं (Bronze में भी दानेदार होती है)।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_fusibility.png" alt="NIMI चित्र: Fusibility — गर्म करने पर धातु का ठोस से पिघलकर द्रव बूँदों में बदलना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_fusibility.png', 'NIMI चित्र: Fusibility — गर्म करने पर धातु का ठोस से पिघलकर द्रव बूँदों में बदलना')"><div class="diagram-caption">NIMI चित्र: Fusibility — गर्म करने पर धातु का ठोस से पिघलकर द्रव बूँदों में बदलना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Fusibility (गलनीयता)</div>
                <p>चित्र में गैस टॉर्च की तेज लपट धातु की छड़ के सिरे को गर्म कर रही है और सिरे से पिघली हुई धातु <strong>बूँद-बूँद (Molten Drops)</strong> नीचे टपक रही है। गर्म करने पर ठोस से द्रव में बदलने का यही गुण <strong>Fusibility</strong> कहलाता है। कम तापमान पर पिघलने वाली धातु (जैसे <strong>Tin = 232°C</strong>, <strong>Lead = 327°C</strong>, Zinc = 420°C) की Fusibility उच्च होती है, जबकि <strong>Copper (1083°C)</strong> व <strong>Tungsten (3370°C)</strong> बहुत अधिक तापमान पर पिघलते हैं।</p>
              </div>
            
          `
        },
        {
          heading: "7 यांत्रिक गुण (Mechanical Properties) — हर चित्र का स्पष्ट विश्लेषण",
          html: `

              <p>जब धातु पर खिंचाव, दबाव, चोट, मोड़ या खरोंच जैसा बाहरी यांत्रिक बल लगता है, तो वह कैसा व्यवहार करती है — यही उसके <strong>7 यांत्रिक गुण (Mechanical Properties)</strong> तय करते हैं:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_ductility.png" alt="NIMI चित्र: Ductility — शंक्वाकार Die से खींचकर पतला तार (Wire-Drawing) बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_ductility.png', 'NIMI चित्र: Ductility — शंक्वाकार Die से खींचकर पतला तार (Wire-Drawing) बनाना')"><div class="diagram-caption">NIMI चित्र: Ductility — शंक्वाकार Die से खींचकर पतला तार (Wire-Drawing) बनाना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 1. Ductility (तन्यता)</div>
                <p>चित्र में मोटी गोल छड़ को बीच में लगी हैच की हुई <strong>DIE</strong> (डाई) के शंक्वाकार छेद से गुजारकर दाईं ओर (तीर की दिशा में) खींचा जा रहा है, जिससे बाहर निकलने वाला सिरा <strong>METAL BEING DRAWN</strong> पतले तार में बदल गया है। बिना टूटे खिंचकर पतला तार बनने का यही गुण <strong>Ductility</strong> है — जैसे <em>Copper, Aluminium, Gold, Mild Steel</em>।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_malleability.png" alt="NIMI चित्र: Malleability — बिना चटकाए पीटकर या दबाकर पतली चादर फैलाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_malleability.png', 'NIMI चित्र: Malleability — बिना चटकाए पीटकर या दबाकर पतली चादर फैलाना')"><div class="diagram-caption">NIMI चित्र: Malleability — बिना चटकाए पीटकर या दबाकर पतली चादर फैलाना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 2. Malleability (आघातवर्धनीयता)</div>
                <p>चित्र में एक ब्लॉक पर रखे धातु के टुकड़े को ऊपर से हैमर/फुलर से पीटकर दबाया जा रहा है ताकि वह बिना किनारों से फटे या टूटे चारों दिशाओं में फैलकर पतली शीट बन जाए। दबाव (Compression) के अंतर्गत बिना टूटे चादर बनने का यही गुण <strong>Malleability</strong> कहलाता है (जैसे <em>Lead, Gold, Copper, Wrought Iron</em>)।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_hardness.png" alt="NIMI चित्र: Hardness — Constant Load से बॉल का धँसाव (Shallow = अधिक कठोर, Deep = नरम)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_hardness.png', 'NIMI चित्र: Hardness — Constant Load से बॉल का धँसाव (Shallow = अधिक कठोर, Deep = नरम)')"><div class="diagram-caption">NIMI चित्र: Hardness — Constant Load से बॉल का धँसाव (Shallow = अधिक कठोर, Deep = नरम)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 3. Hardness (कठोरता)</div>
                <p>चित्र में दो अलग-अलग धातु प्लेटों पर एक ही बराबर <strong>CONSTANT LOAD</strong> से एक <strong>HARD STEEL BALL</strong> को दबाया जा रहा है:</p>
                <ul>
                  <li><strong>बाईं प्लेट (SHALLOW):</strong> बॉल बहुत कम गहराई तक धँसी है — अर्थात यह धातु खरोंच, घिसाव (Abrasion) व धँसाव का कड़ा विरोध करती है, इसलिए यह <strong>अधिक Hard</strong> है।</li>
                  <li><strong>दाईं प्लेट (DEEP):</strong> उसी लोड से बॉल अधिक गहराई तक धँस गई है — अर्थात यह धातु अपेक्षाकृत <strong>नरम (Soft)</strong> है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_brittleness.png" alt="NIMI चित्र (Fig 9): Toughness (चिमड़ापन) — 'CHISEL TAKES IMPACT' बनाम Brittleness (भंगुरता)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_brittleness.png', 'NIMI चित्र (Fig 9): Toughness (चिमड़ापन) — ')"><div class="diagram-caption">NIMI चित्र (Fig 9): Toughness (चिमड़ापन) — 'CHISEL TAKES IMPACT' बनाम Brittleness (भंगुरता)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 4. Toughness बनाम 5. Brittleness (भंगुरता)</div>
                <p>NIMI <code>Fig 9</code> में बॉल-पीन हैमर से एक कोल्ड चिज़ल के सिरे पर तेज़ चोट लगती दिखाई गई है और स्पष्ट लिखा है — <strong>'CHISEL TAKES IMPACT'</strong>।</p>
                <ul>
                  <li><strong>Toughness (चिमड़ापन):</strong> अचानक लगने वाले झटके (Shock / Impact) को बिना टूटे सहने का गुण — जैसे छेनी, Wrought Iron व Mild Steel।</li>
                  <li><strong>Brittleness (भंगुरता):</strong> यह Toughness का ठीक उल्टा गुण है! भंगुर धातु (जैसे <strong>Cast Iron</strong> या काँच) पर झटका या चोट लगते ही वह बिना मुड़े या फैले तुरंत चूर-चूर होकर टूट जाती है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_tenacity.png" alt="NIMI चित्र: Tenacity (टेनैसिटी) — भारी Tensile Load के विरुद्ध बिना टूटे टिके रहने की शक्ति" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_tenacity.png', 'NIMI चित्र: Tenacity (टेनैसिटी) — भारी Tensile Load के विरुद्ध बिना टूटे टिके रहने की शक्ति')"><div class="diagram-caption">NIMI चित्र: Tenacity (टेनैसिटी) — भारी Tensile Load के विरुद्ध बिना टूटे टिके रहने की शक्ति</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 6. Tenacity (तन्य दृढ़ता)</div>
                <p>चित्र में ऊपर लगी <strong>BEAM</strong> से नट-बोल्ट के सहारे एक पतली <strong>ROD UNDER LOAD</strong> नीचे लटकी है, जिसके निचले हुक पर भारी <strong>LOAD</strong> लटकाया गया है। इस भारी खिंचाव (Tensile Force) को बिना टूटे सहन कर लेने की क्षमता ही धातु की <strong>Tenacity / Tensile Strength</strong> कहलाती है (जैसे <em>Mild Steel, Wrought Iron, Copper</em>)।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_metal_elasticity.png" alt="NIMI चित्र: Elasticity — भार हटाने पर स्प्रिंग का तुरंत अपनी मूल स्थिति में लौट आना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_metal_elasticity.png', 'NIMI चित्र: Elasticity — भार हटाने पर स्प्रिंग का तुरंत अपनी मूल स्थिति में लौट आना')"><div class="diagram-caption">NIMI चित्र: Elasticity — भार हटाने पर स्प्रिंग का तुरंत अपनी मूल स्थिति में लौट आना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 7. Elasticity (प्रत्यास्थता)</div>
                <p>चित्र में एक पिवट वाले लीवर से हेलिकल टेंशन स्प्रिंग जुड़ी है। बिंदुवार (Dashed) स्थिति <strong>POSITION UNDER LOAD</strong> दिखाती है कि भार लगने पर स्प्रिंग व लीवर खिंचकर झुक गए हैं; डबल-हेड तीर दिखाता है कि भार हटाते ही स्प्रिंग तुरंत अपनी मूल लंबाई (ठोस रेखा) में लौट आती है। नीचे अलग से एक कॉइल स्प्रिंग बनी है। <em>याद रखें: इंजीनियरिंग में Steel, रबर से अधिक Elastic है!</em></p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "8.2",
      title: "8.2 लौह अयस्क, Blast/Cupola/Puddling भट्टी, Pig, Cast व Wrought Iron",
      summary: "4 Iron Ores, Blast Furnace के 6 भाग (1000–1700°C), Grey/White/Malleable/SG Cast Iron और Puddling/Aston Process से Wrought Iron (99.9%)।",
      sections: [
        {
          heading: "लौह अयस्क व Blast Furnace से Pig Iron का निर्माण (NIMI Ex. 1.6.80)",
          html: `

              <p>जिन धातुओं में मुख्य तत्व लोहा (Iron) होता है, उन्हें <strong>Ferrous Metals</strong> कहते हैं। पृथ्वी से लोहा 4 प्रमुख अयस्कों (Ores) के रूप में मिलता है — <strong>Magnetite</strong> (काला, ~72% Fe), <strong>Haematite</strong> (लाल, ~70% Fe), <strong>Limonite</strong> व <strong>Carbonate (Siderite)</strong>। अयस्क के रासायनिक अपचयन (Smelting) द्वारा <strong>Blast Furnace</strong> में पहला धातु उत्पाद <strong>Pig Iron</strong> बनता है:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_blast_furnace.png" alt="NIMI चित्र (Ex. 1.6.80): Blast Furnace की आंतरिक संरचना — Double Bell से Hearth व Tapping Hole तक सभी भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_blast_furnace.png', 'NIMI चित्र (Ex. 1.6.80): Blast Furnace की आंतरिक संरचना — Double Bell से Hearth व Tapping Hole तक सभी भाग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.80): Blast Furnace की आंतरिक संरचना — Double Bell से Hearth व Tapping Hole तक सभी भाग</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Blast Furnace के सभी लेबल्ड भाग</div>
                <ul>
                  <li><strong>TOP व DOUBLE BELL:</strong> सबसे ऊपर दोहरे शंक्वाकार ढक्कन लगे होते हैं ताकि कच्चा माल अंदर गिरते समय भट्टी की गर्म गैस बाहर न भागे; पास में <strong>EXHAUST GAS</strong> निकलने के पाइप हैं।</li>
                  <li><strong>THROAT व STACK:</strong> गर्दन (Throat) के नीचे मुख्य चौड़ा टावर (Stack) है जिसमें <strong>COKE</strong>, <strong>ORE</strong> और <strong>LIME STONE</strong> की परतें नीचे खिसकते हुए क्रमशः <code>200°C → 250°C → 500°C</code> तक गर्म होती हैं।</li>
                  <li><strong>BOSH व TUYERES:</strong> नीचे संकरा होता भाग Bosh है; यहाँ चारों तरफ लगे <strong>TUYERES</strong> (नोज़ल) से <strong>HOT AIR SUPPLY FROM STOVES</strong> की गर्म हवा झोंकी जाती है, जिससे तापमान <strong>1000°C से 1700°C</strong> पहुँचकर लोहा पिघल जाता है।</li>
                  <li><strong>HEARTH, MOLTEN SLAG व MOLTEN IRON:</strong> सबसे निचली तली (Hearth) में भारी <strong>MOLTEN IRON</strong> नीचे बैठता है (जिसे <strong>TAPPING HOLE</strong> से बाहर निकालते हैं), जबकि हल्का <strong>MOLTEN SLAG</strong> ऊपर तैरता है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_blast_furnace_plant.png" alt="NIMI चित्र: Blast Furnace प्लांट का कार्यप्रवाह — Stock House व Skip Hoist से Molten Iron तक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_blast_furnace_plant.png', 'NIMI चित्र: Blast Furnace प्लांट का कार्यप्रवाह — Stock House व Skip Hoist से Molten Iron तक')"><div class="diagram-caption">NIMI चित्र: Blast Furnace प्लांट का कार्यप्रवाह — Stock House व Skip Hoist से Molten Iron तक</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: पूरा प्लांट लेआउट</div>
                <ul>
                  <li><strong>कच्चे माल की चार्जिंग:</strong> बाईं तरफ <strong>IRON ORE</strong>, <strong>COKE</strong> और <strong>LIME STONE</strong> (Flux) को <strong>STOCK HOUSE</strong> में तौलकर तिरछी ट्रॉली <strong>SKIP HOIST</strong> द्वारा भट्टी के शीर्ष पर पहुँचाया जाता है।</li>
                  <li><strong>DUST CATCHER व आउटपुट:</strong> दाईं तरफ भट्टी से निकलती गैसों की धूल साफ करने हेतु <strong>DUST CATCHER</strong> लगा है। नीचे बाएँ अलग रास्ते से <strong>MOLTEN SLAG FOR DISPOSAL</strong> और दाएँ साँचों/लैडल में <strong>MOLTEN IRON (Pig Iron)</strong> निकलता है।</li>
                </ul>
                <p><strong>Pig Iron:</strong> इसमें 3%–4% कार्बन व अशुद्धियाँ होती हैं; यह बहुत भंगुर होने से सीधे काम में नहीं आता बल्कि Cast Iron और Steel बनाने का कच्चा माल है।</p>
              </div>
              ${window.ITI_DIAGRAMS.materials_steel_carbon_chart}
              <p><strong>चार्ट में क्या देखें:</strong> कार्बन % स्केल पर <strong>Wrought Iron (&lt;0.1% C)</strong> सबसे तन्य व शुद्ध है, बीच में <strong>Mild/Medium/High Carbon Steel (0.15–1.4% C)</strong> आते हैं, और <strong>Cast Iron (2–4.5% C)</strong> सबसे कठोर व भंगुर है। नीचे तीनों प्रमुख भट्टियों — Blast, Cupola व Puddling — का तुलनात्मक सार दिया गया है।</p>
            
          `
        },
        {
          heading: "Cast Iron (4 प्रकार) और Wrought Iron (Puddling & Aston Process)",
          html: `

              <p><strong>Cast Iron (ढलवाँ लोहा — 2% से 4% कार्बन + सिलिकॉन):</strong> Pig Iron को स्क्रैप के साथ <strong>Cupola Furnace</strong> में पिघलाकर बनता है। इसके 4 मुख्य प्रकार हैं:</p>
              <ul>
                <li><strong>1. Grey Cast Iron:</strong> इसमें कार्बन ग्रेफाइट फ्लेक्स के रूप में होता है — बेहतरीन मशीनेबिलिटी, कम घिसाव और <strong>कंपन सोखने (Vibration Damping)</strong> के कारण मशीन बेड, सरफेस प्लेट व वाइस बॉडी बनती हैं। Pre-heating करके वेल्ड हो सकता है।</li>
                <li><strong>2. White Cast Iron (Chilled CI):</strong> सिलिकॉन कम रखकर <strong>तेजी से ठंडा (Rapid Cooling)</strong> करने से बनता है। अत्यंत कठोर, घिसाव-रोधी लेकिन <strong>मशीनिंग व वेल्डिंग के अयोग्य</strong>!</li>
                <li><strong>3. Malleable Cast Iron:</strong> White Cast Iron को लगभग <strong>30 घंटे</strong> के लंबे Heat Treatment द्वारा तन्य व टफ बनाया जाता है (पाइप फिटिंग हेतु)।</li>
                <li><strong>4. Nodular / Ductile / Spheroidal Graphite (SG) Iron:</strong> यह <strong>बिना किसी Heat Treatment</strong> के (Mg मिलाकर) बनता है और स्टील कास्टिंग का सस्ता विकल्प है।</li>
              </ul>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_wrought_iron_structure.png" alt="NIMI चित्र: Wrought Iron की सूक्ष्म संरचना — Pure Iron Crystals + Slag Threads" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_wrought_iron_structure.png', 'NIMI चित्र: Wrought Iron की सूक्ष्म संरचना — Pure Iron Crystals + Slag Threads')"><div class="diagram-caption">NIMI चित्र: Wrought Iron की सूक्ष्म संरचना — Pure Iron Crystals + Slag Threads</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Wrought Iron की सूक्ष्म संरचना (Fig 3)</div>
                <p>चित्र में <strong>PURE IRON CRYSTALS</strong> (सफेद दानेदार शुद्ध लोहे के कण) के बीच काली मोटी समानांतर रेखाएँ <strong>SLAG THREADS</strong> (स्लैग के रेशे) दिखाई गई हैं। रोलिंग/हैमरिंग के कारण यही स्लैग रेशे एक दिशा में खिंचकर Wrought Iron को उच्च <strong>Fibrous (रेशेदार)</strong> मजबूती और जंगरोधी गुण देते हैं।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_puddling_furnace.png" alt="NIMI चित्र: Puddling Furnace (Reverberatory Furnace) — ईंधन सीधे लोहे के संपर्क में नहीं आता" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_puddling_furnace.png', 'NIMI चित्र: Puddling Furnace (Reverberatory Furnace) — ईंधन सीधे लोहे के संपर्क में नहीं आता')"><div class="diagram-caption">NIMI चित्र: Puddling Furnace (Reverberatory Furnace) — ईंधन सीधे लोहे के संपर्क में नहीं आता</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Puddling Furnace की कार्यप्रणाली (Fig 4)</div>
                <ul>
                  <li><strong>FIRE DOOR व FIRE:</strong> बाईं तरफ कोयले की आग जलती है और बीच की ईंट की दीवार (Fire Bridge) कोयले को पिघले लोहे में मिलने से रोकती है।</li>
                  <li><strong>गुंबददार छत व HEARTH:</strong> धनुषाकार छत से आग की लपटें व गर्मी परावर्तित होकर सीधे <strong>HEARTH</strong> पर रखे Pig Iron को गर्म करती हैं।</li>
                  <li><strong>PUDDLERS HOLE व FLUE:</strong> बीच के छेद से कारीगर लंबी छड़ डालकर कार्बन जलाते हुए लोहे का गोला (Puddle Ball) निकालता है; धुआँ दाईं ओर <strong>FLUE</strong> चिमनी से बाहर निकलता है।</li>
                </ul>
                <p><strong>Wrought Iron (99.9% शुद्ध Fe, कार्बन 0.02–0.03%):</strong> इसे Puddling Furnace में ~50 kg के Blooms (Muck/Puddle bars) बनाकर या <strong>Aston / Byers Process</strong> से बनाते हैं।</p>
              </div>
              <div class="callout exam">
                <div class="callout-title">🎯 Wrought Iron के विशेष NIMI गुण (100% Exam!)</div>
                <p>यह गर्म करने पर पिघलता नहीं बल्कि लेई जैसा (<strong>Pasty</strong>) हो जाता है (फोर्जिंग तापमान: <code>850°C–1350°C</code>)। इसे <strong>न तो Hardened किया जा सकता है न Tempered</strong>; खारे पानी का असर नहीं होता; चुंबकत्व नहीं रोकता (Temporary Magnets / Dynamo Core); तथा क्रेन हुक, चेन लिंक व रेलवे कपलिंग में प्रयुक्त होता है।</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "8.3",
      title: "8.3 Plain Carbon Steels व Alloy Steels (HSS 18-4-1 व Stainless Steel)",
      summary: "NIMI Table 1 के अनुसार Dead Mild से 1.4% High Carbon Steel तक कार्बन %, HSS (18-4-1) Red Hardness व Stainless Steel (18-8)।",
      sections: [
        {
          heading: "Plain Carbon Steels — कार्बन % के अनुसार NIMI वर्गीकरण",
          html: `

              <p><strong>Steel</strong> लोहा और कार्बन (<code>1.5%</code> तक Combined Carbon) की मिश्रधातु है। जैसे-जैसे कार्बन % बढ़ता है, स्टील की कठोरता और मजबूती बढ़ती जाती है लेकिन तन्यता (Ductility) व वेल्डेबिलिटी घटती जाती है (NIMI Table 1):</p>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>स्टील का प्रकार</th><th>कार्बन %</th><th>गुण व प्रमुख उपयोग (NIMI Table 1)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Dead Mild Steel</strong></td><td><code>0.1% – 0.125%</code></td><td>अत्यंत तन्य — वायर रॉड, पतली शीट व सॉलिड ड्रॉन ट्यूब।</td></tr>
                    <tr><td><strong>Mild Steel (LCS)</strong></td><td><code>0.15% – 0.3%</code></td><td>नरम व तन्य — सामान्य वर्कशॉप कार्य, बॉयलर प्लेट, ब्रिज, स्ट्रक्चर व ड्रॉप फोर्जिंग।</td></tr>
                    <tr><td><strong>Medium Carbon Steel</strong></td><td><code>0.3% – 0.5%</code></td><td>एक्सल, हाई टेंसाइल ट्यूब, वायर व कृषि औज़ार।</td></tr>
                    <tr><td><strong>Medium Carbon Steel (Harder)</strong></td><td><code>0.5% – 0.7%</code></td><td>अधिक कठोर व टफ — स्प्रिंग, लोकोमोटिव टायर, बड़े फोर्जिंग डाई, वायर रोप, <strong>हैमर व रिवेट स्नैप</strong>।</td></tr>
                    <tr><td><strong>High Carbon Steel (1)</strong></td><td><code>0.7% – 0.9%</code></td><td>स्प्रिंग, छोटे फोर्जिंग डाई, शियर ब्लेड व लकड़ी की छेनी।</td></tr>
                    <tr><td><strong>High Carbon Steel (2)</strong></td><td><code>0.9% – 1.1%</code></td><td><strong>Cold Chisels, Press Dies, Punches</strong>, कुल्हाड़ी व वुड-वर्किंग टूल।</td></tr>
                    <tr><td><strong>High Carbon Steel (3)</strong></td><td><code>1.1% – 1.4%</code></td><td>अत्यधिक कठोर — <strong>Hand Files, Drills, Gauges</strong>, मेटल कटिंग टूल्स व रेज़र।</td></tr>
                  </tbody>
                </table>
              </div>
            
          `
        },
        {
          heading: "प्रमुख Alloy Steels (HSS 18-4-1 व Stainless Steel 18-8)",
          html: `

              <ul>
                <li><strong>High Speed Steel (HSS — 18-4-1):</strong> इसमें <strong>18% Tungsten, 4% Chromium, 1% Vanadium</strong> होता है। साधारण HCS टूल 200–250°C पर नरम हो जाते हैं, जबकि HSS <strong>600°C (Red Hot)</strong> होने पर भी अपनी कठोरता बनाए रखता है — इसे <strong>Red Hardness</strong> कहते हैं! इससे Twist Drill, Reamer, Milling Cutter व Lathe Tools बनते हैं।</li>
                <li><strong>Stainless Steel (18-8):</strong> इसमें <strong>18% Chromium + 8% Nickel</strong> होता है। इसमें जंग-रोधी (Corrosion Resistance) गुण मुख्यतः <strong>Chromium</strong> के कारण आता है। इसका उपयोग Steel Rule, सर्जिकल व केमिकल उपकरणों में होता है।</li>
                <li><strong>अन्य विशेष तत्वों का प्रभाव:</strong> <em>Nickel</em> (Toughness व जंगरोधी), <em>Chromium</em> (Hardness व जंगरोधी), <em>Manganese</em> (घिसाव रोध — रेलवे क्रॉसिंग), <em>Cobalt</em> (Red Hardness बढ़ाने हेतु Super HSS में)।</li>
              </ul>
            
          `
        }
      ]
    },
    {
      id: "8.4",
      title: "8.4 अलौह धातुएँ व मिश्र धातुएँ (Copper, Brass, Bronze, Lead, Al, Babbitt)",
      summary: "अयस्क (Malachite, Galena, Calamine, Cassiterite, Bauxite), NIMI Brass Table (Cartridge/Muntz/Admiralty), Bronze Table, Gun Metal, Babbitt व Duralumin।",
      sections: [
        {
          heading: "Non-Ferrous धातुएँ (Copper, Aluminium, Lead, Zinc, Tin) व उनके अयस्क",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lead_battery.png" alt="NIMI चित्र (Ex. 1.6.82): Lead (सीसा) — अम्ल-प्रतिरोधी होने से कार बैटरी टर्मिनल व प्लेटों में प्रयुक्त" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lead_battery.png', 'NIMI चित्र (Ex. 1.6.82): Lead (सीसा) — अम्ल-प्रतिरोधी होने से कार बैटरी टर्मिनल व प्लेटों में प्रयुक्त')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.82): Lead (सीसा) — अम्ल-प्रतिरोधी होने से कार बैटरी टर्मिनल व प्लेटों में प्रयुक्त</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Lead का औद्योगिक उपयोग (Fig 7)</div>
                <p>चित्र में एक स्टोरेज बैटरी दिख रही है जिसके दोनों मुख्य टर्मिनल पोस्ट व इंटर-सेल कनेक्टर <strong>LEAD</strong> के बने हैं। Lead बहुत भारी व नरम धातु है, पर इसकी सबसे बड़ी खूबी सल्फ्यूरिक एसिड (H₂SO₄), HCl और न्यूक्लियर रेडिएशन का विरोध करना है — इसलिए यह बैटरी, एसिड टैंक लाइनिंग व रेडिएशन शील्ड में प्रयुक्त होता है।</p>
              </div>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>धातु</th><th>अयस्क (Ore)</th><th>गलनांक (MP)</th><th>विशेष गुण व उपयोग</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Copper (ताँबा)</strong></td><td><strong>Malachite (55%)</strong> व Pyrites (32%)</td><td><code>1083°C</code></td><td>लाल रंग; उत्तम विद्युत/ऊष्मा चालक — तार, बॉयलर फायर बॉक्स, सोल्डरिंग बिट।</td></tr>
                    <tr><td><strong>Aluminium</strong></td><td><strong>Bauxite</strong></td><td><code>660°C</code></td><td>बहुत हल्का (Sp. Gr. 2.8) — विमान बॉडी, केबल, बर्तन; Fibrous संरचना।</td></tr>
                    <tr><td><strong>Lead (सीसा)</strong></td><td><strong>Galena</strong></td><td><code>327°C</code></td><td>बहुत भारी, नरम, <strong>Acid (H₂SO₄/HCl) व Nuclear Radiation रोधी</strong> — बैटरी, एसिड टैंक।</td></tr>
                    <tr><td><strong>Zinc (जस्ता)</strong></td><td><strong>Calamine / Blende</strong></td><td><code>420°C</code></td><td>लोहे पर जंगरोधी कोटिंग (<strong>Galvanizing / GI Sheet</strong>) व बैटरी कंटेनर।</td></tr>
                    <tr><td><strong>Tin (टिन)</strong></td><td><strong>Cassiterite (Tinstone)</strong></td><td><code>231–232°C</code></td><td>चमकदार सफेद, खाद्य डिब्बों की कोटिंग, सॉफ्ट सोल्डर व काँसा बनाने हेतु।</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_soft_solder.png" alt="NIMI चित्र (Fig 8): Lead + Tin मिश्रधातु (Soft Solder) से सोल्डरिंग बिट द्वारा जोड़ लगाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_soft_solder.png', 'NIMI चित्र (Fig 8): Lead + Tin मिश्रधातु (Soft Solder) से सोल्डरिंग बिट द्वारा जोड़ लगाना')"><div class="diagram-caption">NIMI चित्र (Fig 8): Lead + Tin मिश्रधातु (Soft Solder) से सोल्डरिंग बिट द्वारा जोड़ लगाना</div></div>
              <p><strong>चित्र में क्या देखें:</strong> यहाँ सोल्डरिंग आयरन की गर्म कॉपर टिप से <strong>SOFT SOLDER</strong> (Lead और Tin की कम गलनांक वाली मिश्रधातु) की स्टिक को पिघलाकर जोड़/टर्मिनल पर लगाया जा रहा है। Tin मिलाने से सोल्डर का गलनांक शुद्ध Lead (327°C) व शुद्ध Tin (232°C) से भी नीचे आ जाता है।</p>
            
          `
        },
        {
          heading: "Brass (Cu+Zn), Bronze (Cu+Sn), Gun Metal, Babbitt व Duralumin (NIMI Tables)",
          html: `

              <p><strong>Brass (पीतल — Cu + Zn, गलनांक 880°–930°C):</strong></p>
              <ul>
                <li><strong>Cartridge Brass (70% Cu, 30% Zn):</strong> सबसे अधिक तन्य — Deep Drawing व कारतूस खोल बनाने हेतु।</li>
                <li><strong>Standard Brass (65:35) व Basic Brass (63:37):</strong> सामान्य इंजीनियरिंग कार्य (Basic सबसे सस्ता)।</li>
                <li><strong>Muntz Metal (60% Cu, 40% Zn):</strong> <strong>Hot-working (गर्म अवस्था में फोर्जिंग/एक्सट्रूज़न)</strong> हेतु सर्वश्रेष्ठ (Cold work नहीं)।</li>
                <li><strong>Free-cutting Brass (58% Cu, 39% Zn, 3% Lead):</strong> हाई-स्पीड मशीनिंग हेतु।</li>
                <li><strong>Admiralty Brass (70:29 + 1% Tin) व Naval Brass (62:37 + 1% Tin):</strong> 1% Tin खारे पानी के जंग से बचाता है।</li>
              </ul>
              <p><strong>Bronze (काँसा — Cu + Sn, गलनांक ~1005°C) व अन्य Alloys:</strong></p>
              <ul>
                <li><strong>Cast Phosphor Bronze (~89.8% Cu, 10% Sn, P):</strong> उच्च घर्षण-रोध — <strong>Bearing Bushes, Worm Wheels</strong> व बेंच वाइस का Box Nut!</li>
                <li><strong>Admiralty Gun-Metal (88% Cu, 10% Sn, 2% Zn):</strong> बॉयलर फिटिंग, पंप बॉडी व स्टीम वाल्व।</li>
                <li><strong>Leaded Gun-Metal ('Red Brass' — 85% Cu, 5% Sn, 5% Zn, 5% Pb):</strong> आसान मशीनिंग व प्रेशर-टाइट कास्टिंग।</li>
                <li><strong>Babbitt Metal (White Metal):</strong> Lead/Tin + Antimony + Copper — इंजन क्रैंकशाफ्ट की सॉफ्ट Anti-friction बेयरिंग लाइनिंग।</li>
                <li><strong>Duralumin (~95% Al + 4.2% Cu + Mg + Mn + Si):</strong> Heat-treatable, हल्का व अत्यंत मजबूत — <strong>विमान संरचना (Aircraft)</strong> हेतु।</li>
                <li><strong>Monel Metal (~67% Ni + 30% Cu):</strong> समुद्री पानी व केमिकल पंप शाफ्ट (अति-जंगरोधी)।</li>
              </ul>
            
          `
        }
      ]
    },
    {
      id: "8.5",
      title: "8.5 ऊष्मा उपचार (Heat Treatment) व Case Hardening",
      summary: "Annealing, Normalizing, Hardening, Tempering (रंग व तापमान), Brine/Oil Quenching व Mild Steel के लिए Case Hardening विधियाँ।",
      sections: [
        {
          heading: "Heat Treatment के 4 मुख्य प्रोसेस — ठंडा करने की दर ही पहचान है!",
          html: `

              ${window.ITI_DIAGRAMS.heat_treatment_curves}
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Cooling Curves व Tempering रंग-कोड</div>
                <p>ग्राफ में X-अक्ष पर समय (Time) और Y-अक्ष पर तापमान (Temp °C) है। सभी प्रोसेस में स्टील को पहले <strong>Critical Temperature (~723°C से 850°C)</strong> तक गर्म करते हैं, फिर तीन अलग गति से ठंडा करते हैं:</p>
                <ul>
                  <li><strong>सबसे खड़ी (तीव्र) ढलान — Hardening:</strong> Brine/Water में अचानक ठंडा करना।</li>
                  <li><strong>मध्यम ढलान — Normalizing:</strong> कमरे की शांत हवा (Still Air) में ठंडा करना।</li>
                  <li><strong>सबसे धीमी ढलान — Annealing:</strong> बंद भट्टी के अंदर धीरे-धीरे ठंडा करना।</li>
                </ul>
                <p>दाएँ बॉक्स में Tempering के चार मानक रंग व तापमान दिखाए गए हैं (<code>230°C Pale Straw</code> से <code>300°C Blue</code>)।</p>
              </div>
              <ul>
                <li><strong>1. Annealing (भट्टी में अति धीमी कूलिंग):</strong> स्टील को गर्म करने के बाद भट्टी बंद करके अंदर ही (या सूखी राख/चूने में दबाकर) <em>बहुत धीरे-धीरे</em> ठंडा करते हैं। इससे धातु अधिकतम नरम (Soft), तन्य व मशीनिंग/फाइलिंग योग्य बनती है और आंतरिक तनाव हटते हैं।</li>
                <li><strong>2. Normalizing (शांत हवा में कूलिंग):</strong> स्टील को गर्म कर <em>कमरे की शांत हवा (Still Air)</em> में ठंडा करते हैं। यह फोर्जिंग, रोलिंग या वेल्डिंग से बिगड़े ग्रेन स्ट्रक्चर को समान (Refine) कर आंतरिक तनाव दूर करता है।</li>
                <li><strong>3. Hardening (तेज़ Quenching):</strong> हाई/मीडियम कार्बन स्टील को लाल गर्म कर <strong>Brine (नमक का पानी — सबसे तेज), सादा पानी या तेल</strong> में अचानक डुबोकर ठंडा करते हैं (Martensite बनता है)। इससे कठोरता व घिसाव-रोध बहुत बढ़ जाता है, लेकिन धातु काँच की तरह <em>भंगुर (Brittle)</em> हो जाती है।</li>
                <li><strong>4. Tempering (भंगुरता घटाकर Toughness लाना):</strong> Hardening के ठीक बाद टूल को <strong>200°C से 500°C</strong> तक पुनः हल्का गर्म कर ठंडा करते हैं। इससे कठोरता थोड़ी कम होती है लेकिन झटका सहने की क्षमता (Toughness) आ जाती है ताकि टूल काम करते समय टूटे नहीं (रंग कोड: <strong>230°C Pale Straw</strong> = Scriber/Razor, <strong>250°C Brown</strong> = Tap/Die, <strong>280°C Purple</strong> = Chisel/Punch, <strong>300°C Blue</strong> = Springs)।</li>
              </ul>
            
          `
        },
        {
          heading: "Case Hardening (Surface Hardening) — Mild Steel के लिए",
          html: `

              <p><strong>Mild Steel (0.15%–0.30% कार्बन)</strong> में कार्बन कम होने से इसे सीधे Hardening नहीं किया जा सकता। इसलिए गियर, कैमशाफ्ट, गजन पिन व कैलीपर टिप जैसे पुर्जों में बाहरी सतह को कठोर (Wear-resistant) और अंदरूनी कोर को नरम/टफ (Shock-resistant) रखने के लिए <strong>Case Hardening</strong> करते हैं:</p>
              <ul>
                <li><strong>1. Carburizing (Pack/Gas/Liquid):</strong> Mild Steel को चारकोल/कार्बन युक्त माध्यम में ~900°C पर गर्म कर सतह में कार्बन बढ़ाते हैं, फिर क्वेंच करते हैं।</li>
                <li><strong>2. Nitriding:</strong> ~500°C पर <strong>अमोनिया गैस (NH₃)</strong> प्रवाहित कर नाइट्राइड की अति-कठोर परत बनाना (इसमें Quenching की जरूरत नहीं होती, अतः जॉब टेढ़ा नहीं होता!)।</li>
                <li><strong>3. Cyaniding:</strong> पिघले सोडियम साइनाइड बाथ में कार्बन और नाइट्रोजन दोनों प्रवेश कराना।</li>
                <li><strong>4. Flame व Induction Hardening:</strong> Medium/High कार्बन स्टील के केवल चुनिंदा हिस्से (जैसे गियर के दाँते या लेथ बेड) को तेज़ी से गर्म कर तुरंत पानी के स्प्रे से क्वेंच करना।</li>
              </ul>
              <div class="callout exam">
                <div class="callout-title">🎯 अध्याय 8 Complete Viva &amp; CBT Revision Checklist</div>
                <p><strong>1.</strong> Fibrous = Wrought Iron/Al; Granular = Cast Iron/Bronze | <strong>2.</strong> Blast Furnace = Pig Iron; Cupola = Cast Iron; Puddling = Wrought Iron (99.9%) | <strong>3.</strong> Brass = Cu+Zn; Bronze = Cu+Sn; Gun Metal = 88:10:2 | <strong>4.</strong> HSS = 18-4-1; SS = 18-8 | <strong>5.</strong> Annealing (भट्टी) → Normalizing (हवा) → Hardening (Quench) → Tempering (200–500°C)।</p>
              </div>
            
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_9_sheet_metal"] = {
  id: "tt_9_sheet_metal",
  subject: "Trade Theory (TT)",
  title: "9. Sheet Metal, Riveting, Soldering & Brazing",
  summary: "SWG (Slot बनाम Circle), Snips (87°), Stakes (9 प्रकार), Groover व Seam Allowances, Notches, Riveting (Defects + Caulking/Fullering), Eutectic Solder (63/37) व Brazing।",
  sections: [
    {
      heading: "9.1 SWG, Snips, Stakes व Sheet Metal Tools (Quick Tricks)",
      html: `

          <div class="callout exam">
            <div class="callout-title">🎯 Exam Guarantee: SWG, Snips &amp; Stakes Tricks</div>
            <ul>
              <li><strong>SWG (0–36):</strong> नंबर जितना बड़ा, शीट उतनी पतली (<code>22 SWG &lt; 14 SWG</code>) | शीट/तार को <strong>Slot</strong> में नापते हैं (गोल Relieving hole में नहीं!)।</li>
              <li><strong>Straight Snip:</strong> सीधी व बाहरी वक्र (<code>20 SWG</code> तक), <strong>Cutting Angle = 87°</strong> | <strong>Bent Snip:</strong> अंदरूनी गोल कट | <strong>Hand Lever Shear:</strong> <code>3 mm (10 SWG)</code>, Blade clearance <code>≤ 10%</code>।</li>
              <li><strong>Stakes:</strong> <strong>Hatchet</strong> = 90° तेज मोड़ | <strong>Funnel</strong> = शंकु/कीप | <strong>Bick Iron</strong> = टोंटी/कोने | <strong>Half-Moon</strong> = डिस्क Flanging | <strong>Round Bottom</strong> = गोल तला | <strong>Creasing Iron</strong> = बीडिंग व पतले पाइप | <strong>Tinman's Horse</strong> = interchangeable heads।</li>
            </ul>
          </div>
        
      `
    },
    {
      heading: "9.2 Hems, Seams, Notches व NIMI Allowances Cheat Sheet",
      html: `

          <div class="callout formula">
            <div class="callout-title">📐 Allowances &amp; Notches 1-Second Formulas</div>
            <ul>
              <li><strong>Hemming:</strong> <code>3T – 4T (min 4 mm)</code> | <strong>Wired Edge:</strong> <code>2.5d + t</code> (<em>False Wiring</em> गोल किनारों पर नहीं होती!)।</li>
              <li><strong>Grooved Seam:</strong> <code>W + 3T</code> | <strong>Double Grooved:</strong> <code>4W + 4T</code> | <strong>Fold Width:</strong> <code>Groover − 3T</code>।</li>
              <li><strong>Paned-Down (P):</strong> <code>2W + 2T</code> | <strong>Knocked-Up (K):</strong> <code>2W + 3T</code>।</li>
              <li><strong>Notches:</strong> Square (बॉक्स), <strong>Slant 45°</strong> (Single Hem), V-Notch (90° जोड़), Wire Notch (Wired edge)।</li>
            </ul>
          </div>
          ${window.ITI_DIAGRAMS.sheet_metal_notches_seams}
          <p><strong>चित्र सार:</strong> ऊपर के स्केच में कोनों पर शीट चढ़ने से रोकने वाले सभी 5 Notches व नीचे हर सीम और वायरिंग का सीधा सूत्र दिखाया गया है।</p>
        
      `
    },
    {
      heading: "9.3 Riveting — Types, Spacing, Defects & Hand Tools",
      html: `

          <div class="table-wrap">
            <table>
              <thead><tr><th>अवधारणा</th><th>मुख्य सूत्र / मानक / टूल</th><th>Exam Trap / उपयोग</th></tr></thead>
              <tbody>
                <tr><td><strong>दूरी सूत्र</strong></td><td>Margin = <code>1.5d</code> (या <code>2d</code>) | Pitch = <code>3d</code> | Max Pitch = <code>24T</code></td><td>बहुत कम Edge = <strong>Splitting</strong> | अधिक Edge = <strong>Gaping</strong> | अधिक Pitch = <strong>Buckling</strong> | पास Pitch = <strong>Tearing</strong>।</td></tr>
                <tr><td><strong>Rivet Types</strong></td><td>Snap (मजबूत), Pan (बॉयलर), Countersunk/Flush, <strong>Bifurcated</strong>, <strong>Tinman's</strong></td><td><strong>Bifurcated</strong> = चेन/नरम कार्य | <strong>Tinman's</strong> = वजन प्रति 1000 रिवेट से माप | Tail = <code>1/4 D</code>।</td></tr>
                <tr><td><strong>Riveting Tools</strong></td><td>Drift, Rivet Set, Dolly, Rivet Snap, <strong>Caulking &amp; Fullering</strong></td><td><strong>Caulking</strong> = किनारा/हेड दबाना | <strong>Fullering</strong> = पूरी प्लेट सतह दबाकर <strong>Fluid-tight</strong> बनाना।</td></tr>
              </tbody>
            </table>
          </div>
        
      `
    },
    {
      heading: "9.4 Soldering vs Brazing & Pattern Development",
      html: `

          <div class="callout exam">
            <div class="callout-title">🎯 Eutectic Solder (183°C), Fluxes &amp; Development</div>
            <ul>
              <li><strong>Soldering (&lt;450°C):</strong> <strong>Eutectic Solder = 63% Tin + 37% Lead (183°C)</strong> | <em>खाद्य बर्तन में Lead मना (Pure Tin)!</em></li>
              <li><strong>Corrosive Flux (बाद में धोएँ):</strong> Dilute HCl/Muriatic Acid (GI/Zinc), Killed Spirits/ZnCl₂ (Cu/Brass), <strong>Phosphoric Acid (Stainless Steel)</strong>।</li>
              <li><strong>Non-Corrosive Flux:</strong> <strong>Resin/Rosin</strong> (Electrical), Tallow (Lead) | <strong>Brazing (&gt;450°C):</strong> Spelter (Cu+Zn) + <strong>Borax</strong> | <strong>Silver Brazing (600–850°C):</strong> Carbide tips।</li>
              <li><strong>Pattern Development:</strong> Cylinder/Elbow = <strong>Parallel Line</strong> | Cone/Funnel = <strong>Radial Line</strong> | Square-to-Round = <strong>Triangulation</strong>।</li>
            </ul>
          </div>
          ${window.ITI_DIAGRAMS.sheet_metal_development}
          <p><strong>चित्र सार:</strong> किसी 3D जॉब को मोड़ने से पहले उसकी चपटी चादर का खाका (Development) निकालने की तीनों मानक विधियाँ — Parallel, Radial व Triangulation।</p>
        
      `
    }
  ],
  subSections: [
    {
      id: "9.1",
      title: "9.1 Sheet Metal चादरें, SWG, Snips, Mallets व Stakes",
      summary: "SWG Slot नियम, Straight/Bent Snips (87°), Hand Lever Shear, Mallets, 8 Sheet Metal Hammers व 9 Stakes (NIMI Ex. 1.3.43–48)।",
      sections: [
        {
          heading: "चादरें, SWG, Tinman's Square व कटिंग टूल्स (Snips & Shears — NIMI Ex. 1.3.44–47)",
          html: `

              <p>शीट मेटल कार्य में Black Iron, <strong>Galvanized Iron (GI — जिंक कोटिंग)</strong>, Tin Plate, Stainless Steel, Copper व Aluminium की चादरें उपयोग होती हैं। किसी भी काम को शुरू करने से पहले <strong>Standard Wire Gauge (SWG — 0 से 36)</strong> से शीट की सही मोटाई जाँचते हैं:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_swg.png" alt="NIMI चित्र (Ex. 1.3.45): Standard Wire Gauge (0–36) — बाहरी Slot में मोटाई जाँचें, गोल Relieving Hole में नहीं!" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_swg.png', 'NIMI चित्र (Ex. 1.3.45): Standard Wire Gauge (0–36) — बाहरी Slot में मोटाई जाँचें, गोल Relieving Hole में नहीं!')"><div class="diagram-caption">NIMI चित्र (Ex. 1.3.45): Standard Wire Gauge (0–36) — बाहरी Slot में मोटाई जाँचें, गोल Relieving Hole में नहीं!</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Standard Wire Gauge (SWG)</div>
                <ul>
                  <li>गोल स्टील डिस्क की परिधि पर <strong>0 से 36</strong> तक खाँचे बने हैं — <code>0</code> का खाँचा सबसे चौड़ा और <code>36</code> का सबसे संकरा है (<strong>नंबर जितना बड़ा, शीट/तार उतना पतला!</strong> जैसे <code>20 SWG</code>, <code>10 SWG</code> से पतली है)।</li>
                  <li><strong>SLOT बनाम RELIEVING HOLE:</strong> तार या शीट को हमेशा बाहरी आयताकार <strong>SLOT</strong> में फँसाकर नापें; अंदर का बड़ा गोल छेद <strong>RELIEVING HOLE</strong> केवल निर्माण व तनाव-मुक्ति के लिए होता है — उसमें माप कभी न लें!</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tinmans_l_square.png" alt="NIMI चित्र: Tinman's 'L' Square — Body/Blade, Tongue व Heel" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tinmans_l_square.png', 'NIMI चित्र: Tinman')"><div class="diagram-caption">NIMI चित्र: Tinman's 'L' Square — Body/Blade, Tongue व Heel</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Tinman's 'L' Square</div>
                <p>यह शीट मेटल मार्किंग व 90° जाँच का मुख्य औज़ार है। चित्र में इसकी तीन पहचानें दिखती हैं — लंबी ग्रेजुएटेड भुजा <strong>BODY OR BLADE</strong>, छोटी समकोण भुजा <strong>TONGUE</strong>, और बाहरी 90° कोना <strong>HEEL</strong>।</p>
              </div>
              <p><strong>Hand Lever &amp; Guillotine Shear:</strong> Hand Lever Shear <code>3 mm (10 SWG)</code> तक की मोटी शीट काटती है। ब्लेड के बीच <strong>Clearance शीट की मोटाई के 10% से अधिक नहीं</strong> होना चाहिए (अधिक Clearance = नीचे Burr; शून्य Clearance = किनारा चपटा/ओवरस्ट्रेन)। पतली शीट काटने हेतु Snips प्रयुक्त होते हैं:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_snips_straight.png" alt="NIMI चित्र (Fig 1): Straight Snip के मुख्य भाग व Overall Length" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_snips_straight.png', 'NIMI चित्र (Fig 1): Straight Snip के मुख्य भाग व Overall Length')"><div class="diagram-caption">NIMI चित्र (Fig 1): Straight Snip के मुख्य भाग व Overall Length</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Straight Snip के भाग</div>
                <ul>
                  <li><strong>BLADE व FACE OF BLADE:</strong> सीधे कटिंग जबड़े जो <code>20 SWG</code> तक सीधी व बाहरी वक्र (External Curve) कटाई करते हैं।</li>
                  <li><strong>PIVOT व STOPPER:</strong> बीच में पिवट पिन दोनों ब्लेड जोड़ती है; हैंडल पर बना <strong>STOPPER</strong> कटाई के समय उँगलियों को हैंडलों के बीच दबने से बचाता है।</li>
                  <li><strong>HANDLES व OVER ALL LENGTH:</strong> नोक से हैंडल सिरे तक कुल लंबाई (<code>150–400 mm</code>) इसका साइज बताती है। अंदरूनी गोल छेद/वक्र काटने हेतु <strong>Bend Snip</strong> (मुड़े ब्लेड वाली) प्रयोग होती है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_snips_bent.png" alt="NIMI चित्र (Fig 4): Snip ब्लेड का 87° Cutting Angle व ग्राइंडिंग नियम (अंदरूनी Face समतल रखें)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_snips_bent.png', 'NIMI चित्र (Fig 4): Snip ब्लेड का 87° Cutting Angle व ग्राइंडिंग नियम (अंदरूनी Face समतल रखें)')"><div class="diagram-caption">NIMI चित्र (Fig 4): Snip ब्लेड का 87° Cutting Angle व ग्राइंडिंग नियम (अंदरूनी Face समतल रखें)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Snip ब्लेड का 87° कटिंग एंगल (Fig 4)</div>
                <p>यह चित्र बताता है कि Straight व Bend दोनों Snips के ब्लेड पर धार कैसे लगाई जाती है — कटाई किनारा <strong>87° (EDGE TO BE GROUND)</strong> के कोण पर ग्राइंड होता है, जबकि ब्लेड की अंदरूनी सतह <strong>FACE TO BE KEPT FLAT</strong> को कभी भी ग्राइंड नहीं करना चाहिए, वरना दोनों ब्लेडों के बीच गैप आ जाएगा! <em>अन्य Snips/Shears:</em> Tinman's Shears (18 SWG तक), Hawk-billed (तीव्र अंदरूनी मोड़), Double Cutting Shears (3 ब्लेड — पाइप/कैन काटने हेतु)।</p>
              </div>
            
          `
        },
        {
          heading: "Mallets, Sheet Metal Hammers व सभी 9 Stakes (NIMI Ex. 1.3.48)",
          html: `

              <p>धातु की पतली चादर को पीटने के लिए स्टील हथौड़े के बजाय लकड़ी/रबर/रॉहाइड के <strong>Mallet</strong> (Face पर हल्की Convexity ताकि किनारा शीट में न धँसे — साइज <code>50, 75, 100 mm</code> dia) का उपयोग होता है। विशेष कार्यों के लिए <strong>Setting, Riveting, Creasing, Stretching, Hollowing, Bullet, Planishing</strong> और <strong>Peening Hammer</strong> होते हैं।</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_mallets.png" alt="NIMI चित्र (Fig 1): 4 प्रमुख Mallets — Ordinary Wooden, Bossing, End-Packed व Rawhide Mallet" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_mallets.png', 'NIMI चित्र (Fig 1): 4 प्रमुख Mallets — Ordinary Wooden, Bossing, End-Packed व Rawhide Mallet')"><div class="diagram-caption">NIMI चित्र (Fig 1): 4 प्रमुख Mallets — Ordinary Wooden, Bossing, End-Packed व Rawhide Mallet</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 4 प्रकार के Mallets</div>
                <ul>
                  <li><strong>1. ORDINARY WOODEN MALLET:</strong> इसमें बेलनाकार <strong>BODY</strong>, दो समतल/हल्के उत्तल <strong>FACE</strong> व <strong>HANDLE</strong> दिखता है — सामान्य शीट सीधा करने व मोड़ने हेतु।</li>
                  <li><strong>2. BOOSING (BOSSING) MALLET:</strong> ऊपर से गुंबद/अंडाकार सिरे वाला मैलेट — चादर को गड्ढे में पीटकर कटोरी या गुंबद जैसा खोखला (Hollowing/Bossing) बनाने हेतु।</li>
                  <li><strong>3. END-PACKED MALLET:</strong> किनारे पर चम्फर सिरा — कोनों व फोल्ड को सेट करने हेतु।</li>
                  <li><strong>4. RAWHIDE MALLET:</strong> पिन से जुड़ा कच्चे चमड़े का रोल — ताँबा, पीतल व एल्युमिनियम की तैयार सतह पर बिना दाग छोड़े काम करने हेतु।</li>
                </ul>
              </div>
              <p>शीट को मोड़ने, आकार देने और सीमिंग के लिए एनविल के रूप में उपयोग होने वाले सहारा औज़ार <strong>Stakes (स्टेक)</strong> कहलाते हैं। प्रत्येक स्टेक की नीचे एक वर्गाकार टेपर टैंग होती है जो बेंच सॉकेट या स्टेक होल्डर में बैठती है:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_stake_hatchet.png" alt="NIMI चित्र (Fig 2): Hatchet Stake — तेज 90° मोड़ (Sharp Bend) व किनारे मोड़ने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_stake_hatchet.png', 'NIMI चित्र (Fig 2): Hatchet Stake — तेज 90° मोड़ (Sharp Bend) व किनारे मोड़ने हेतु')"><div class="diagram-caption">NIMI चित्र (Fig 2): Hatchet Stake — तेज 90° मोड़ (Sharp Bend) व किनारे मोड़ने हेतु</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Hatchet Stake</div>
                <p>इसके ऊपर कुल्हाड़ी (Hatchet) की धार जैसा सीधा और तीखा बेवेल्ड किनारा बना है। दाईं ओर दिखाए अनुसार चादर की मार्किंग लाइन को इस धार पर रखकर मैलेट से पीटकर <strong>तेज़ 90° मोड़ (Sharp Bend)</strong> व हुक बनाए जाते हैं।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_stake_halfmoon.png" alt="NIMI चित्र (Fig 3): Half Moon Stake — गोल डिस्क के किनारों पर Flange उठाने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_stake_halfmoon.png', 'NIMI चित्र (Fig 3): Half Moon Stake — गोल डिस्क के किनारों पर Flange उठाने हेतु')"><div class="diagram-caption">NIMI चित्र (Fig 3): Half Moon Stake — गोल डिस्क के किनारों पर Flange उठाने हेतु</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Half Moon Stake</div>
                <p>इसका ऊपरी सिरा आधे चाँद (Semi-circular) जैसा चपटा और एक तरफ से तीखा बेवेल्ड है। दाईं ओर दिखाए अनुसार गोल कटी डिस्क के किनारे को इस वक्र धार पर घुमाते हुए मैलेट से पीटकर <strong>गोल Flanging</strong> की जाती है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_stake_bick_iron.png" alt="NIMI चित्र (Fig 5): Beak / Bick Iron Stake — टोंटी (Spouts), टेपर व छोटे कोने बनाने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_stake_bick_iron.png', 'NIMI चित्र (Fig 5): Beak / Bick Iron Stake — टोंटी (Spouts), टेपर व छोटे कोने बनाने हेतु')"><div class="diagram-caption">NIMI चित्र (Fig 5): Beak / Bick Iron Stake — टोंटी (Spouts), टेपर व छोटे कोने बनाने हेतु</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Beak / Bick Iron Stake</div>
                <p>यह T-आकार का स्टेक है जिसके एक तरफ लंबी शंक्वाकार नुकीली <strong>BEAK (चोंच)</strong> और दूसरी तरफ चौकोर समतल हॉर्न है। नीचे इनसेट में दिखाया गया है कि इसकी चोंच पर <strong>टोंटी (Spouts)</strong> व शंक्वाकार पाइप कैसे मोड़े जाते हैं।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_stake_creasing.png" alt="NIMI चित्र (Fig 6): Creasing Iron — छोटे पाइप मोड़ने व बीडिंग के लिए खाँचे" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_stake_creasing.png', 'NIMI चित्र (Fig 6): Creasing Iron — छोटे पाइप मोड़ने व बीडिंग के लिए खाँचे')"><div class="diagram-caption">NIMI चित्र (Fig 6): Creasing Iron — छोटे पाइप मोड़ने व बीडिंग के लिए खाँचे</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Creasing Iron</div>
                <p>इसके चौकोर सिरे पर अलग-अलग व्यास के कई अर्ध-गोलाकार खाँचे (Grooves) कटे हैं। दाईं व निचली आकृति में दिखाया गया है कि इन खाँचों की मदद से <strong>पतले पाइप/ट्यूब</strong> मोड़े जाते हैं और तार डालकर किनारों पर <strong>Wiring/Beading</strong> बनाई जाती है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_stake_horse.png" alt="NIMI चित्र (Fig 9): Tinman's Horse — दोनों सिरों पर अलग Stake Heads लगाने का होल्डर" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_stake_horse.png', 'NIMI चित्र (Fig 9): Tinman')"><div class="diagram-caption">NIMI चित्र (Fig 9): Tinman's Horse — दोनों सिरों पर अलग Stake Heads लगाने का होल्डर</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Tinman's Horse</div>
                <p>इसके दोनों सिरों पर चौकोर टेपर सॉकेट बने हैं जिनमें जरूरत के अनुसार दो अलग-अलग छोटे स्टेक हेड्स फिट किए जा सकते हैं। बाईं ओर के छोटे चित्र में दिखाया गया है कि इसकी भुजा पर बेलनाकार ड्रम/बर्तन चढ़ाकर <strong>Seaming व Planishing</strong> कैसे होती है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q16.png" alt="NCVT CBT प्रश्न चित्र: Round Bottom Stake (गोल तले की सीमिंग व होलोइंग हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q16.png', 'NCVT CBT प्रश्न चित्र: Round Bottom Stake (गोल तले की सीमिंग व होलोइंग हेतु)')"><div class="diagram-caption">NCVT CBT प्रश्न चित्र: Round Bottom Stake (गोल तले की सीमिंग व होलोइंग हेतु)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र पहचान (NCVT CBT PYQ): Round Bottom Stake</div>
                <p>ऊपर से गोल सपाट डिस्क जैसा सिर और नीचे वर्गाकार टैंग — यह <strong>Round Bottom Stake</strong> है। बाल्टी, ड्रम या बेलनाकार बर्तन का गोल तला मोड़ने, किनारा सेट करने व Double Seam पक्का करने के लिए इसी स्टेक के ऊपर रखकर मैलेट से चोट मारी जाती है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q224.png" alt="NCVT CBT प्रश्न चित्र: Funnel Stake (शंक्वाकार कीप व टेपर पाइप मोड़ने हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q224.png', 'NCVT CBT प्रश्न चित्र: Funnel Stake (शंक्वाकार कीप व टेपर पाइप मोड़ने हेतु)')"><div class="diagram-caption">NCVT CBT प्रश्न चित्र: Funnel Stake (शंक्वाकार कीप व टेपर पाइप मोड़ने हेतु)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र पहचान (NCVT CBT PYQ): Funnel Stake</div>
                <p>क्षैतिज दिशा में लंबा तिरछा शंक्वाकार (Conical) सिरा और नीचे वर्गाकार टैंग — यह <strong>Funnel Stake</strong> है। कीप (Funnel), शंकु और टेपर सिलेंडर जैसी आकृतियों को गोल मोड़ने व सीमिंग करने के लिए इसका उपयोग होता है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q126.png" alt="NCVT CBT प्रश्न चित्र: Sheet Metal Trammel (बड़े वृत्त, चाप व 90° लेआउट हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q126.png', 'NCVT CBT प्रश्न चित्र: Sheet Metal Trammel (बड़े वृत्त, चाप व 90° लेआउट हेतु)')"><div class="diagram-caption">NCVT CBT प्रश्न चित्र: Sheet Metal Trammel (बड़े वृत्त, चाप व 90° लेआउट हेतु)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र पहचान (NCVT CBT PYQ): Sheet Metal Trammel</div>
                <p>लंबी गोल छड़ (Beam) पर दो स्लाइडिंग स्क्राइबर हेड व फाइन-एडजस्टमेंट स्क्रू वाला यह औज़ार <strong>Trammel (Beam Compass)</strong> है। जब साधारण डिवाइडर की सीमा से बड़ा वृत्त, चाप या 90° लेआउट मार्क करना हो, तब इसका उपयोग करते हैं। (<em>अन्य Stakes:</em> <strong>Tinman's Anvil / Coppersmith Stake</strong> = Planishing/चपटा करना, <strong>Pipe / Square Edge Stake</strong> = सीधे मोड़।)</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "9.2",
      title: "9.2 Hems, Wired Edge, Seams, Allowances व 5 Notches",
      summary: "Single/Double/False Wiring (2.5d + t), Grooved/Pittsburgh/Dovetail/Double/Slip Seams, Hand Groover व 5 Notches (NIMI Ex. 1.3.49)।",
      sections: [
        {
          heading: "Edge Stiffening (Hemming & Wiring) व 5 Notches",
          html: `

              <p>कटी चादर का किनारा बेहद तेज और कमजोर होता है, इसलिए उसे सुरक्षित व सख्त बनाने (<strong>Edge Stiffening</strong>) के लिए Hemming या Wiring की जाती है:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_single_hem.png" alt="NIMI चित्र (Ex. 1.3.49): Single Hem के चरण — 90° Fold → Open → Tight" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_single_hem.png', 'NIMI चित्र (Ex. 1.3.49): Single Hem के चरण — 90° Fold → Open → Tight')"><div class="diagram-caption">NIMI चित्र (Ex. 1.3.49): Single Hem के चरण — 90° Fold → Open → Tight</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Single Hem बनाने के 3 चरण</div>
                <p>शीर्ष से नीचे तक तीन क्रॉस-सेक्शन दिखते हैं: पहले <strong>90° FOLD</strong> मोड़ते हैं, फिर उसे झुकाकर <strong>OPEN</strong> (लगभग 180° खुला मोड़) बनाते हैं, और अंत में मैलेट से दबाकर <strong>TIGHT</strong> चपटा <strong>SINGLE HEM</strong> तैयार करते हैं। इसके लिए Allowance शीट मोटाई का <strong>3T से 4T (न्यूनतम 4 mm)</strong> रखा जाता है। अधिक मजबूती (ट्रे आदि) हेतु दो बार मोड़कर <em>Double Hem</em> बनाते हैं।</p>
              </div>
              <p><strong>Solid Wiring बनाम False Wiring:</strong> किनारों में स्टील/GI तार डालकर मोड़ना Wiring कहलाता है (<strong>Wiring Allowance = <code>2.5 × d + t</code></strong>)। यदि मोड़ने के बाद तार बाहर निकाल लिया जाए ताकि किनारा हल्का, सस्ता और खोखला रहे, तो उसे <strong>False Wiring</strong> कहते हैं (<em>NIMI नियम: False wiring वक्राकार/Curved किनारों पर नहीं की जा सकती!</em>)।</p>
              ${window.ITI_DIAGRAMS.sheet_metal_notches_seams}
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 5 Notches व Allowances सूत्र</div>
                <p>मोड़ते समय कोनों पर अतिरिक्त शीट को टकराने (Overlapping) से बचाने हेतु 5 प्रकार के कट लगाए जाते हैं: <strong>Square Notch</strong> (चौकोर ट्रे/डिब्बा), <strong>Slant 45° Notch</strong> (Single Hem कोने), <strong>V-Notch</strong> (90°/कोणीय जोड़), <strong>Wire Notch</strong> (Wired Edge कोना) व <strong>Straight Notch</strong>। नीचे हर सीम के NIMI Allowance सूत्र दिए हैं।</p>
              </div>
            
          `
        },
        {
          heading: "7 प्रकार के Sheet Metal Seams व Hand Groover (Allowances सहित)",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_groover_tool.png" alt="NIMI चित्र (Fig 1): Anvil/Stake पर Hand Grooving Tool द्वारा Grooved Seam लॉक करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_groover_tool.png', 'NIMI चित्र (Fig 1): Anvil/Stake पर Hand Grooving Tool द्वारा Grooved Seam लॉक करना')"><div class="diagram-caption">NIMI चित्र (Fig 1): Anvil/Stake पर Hand Grooving Tool द्वारा Grooved Seam लॉक करना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Hand Grooving Tool कैसे लॉक करता है?</div>
                <p>नीचे <strong>ANVIL OR STAKE</strong> पर दोनों शीटों के आपस में फँसे हुए हुकों को रखा गया है और ऊपर से खाँचेदार <strong>HAND GROOVING TOOL</strong> पर हथौड़े की सीधी चोट (नीचे जाता तीर) से सीम को दबाकर लॉक किया जा रहा है। ग्रूवर का साइज <code>3, 4, 5 mm...</code> होता है (ग्रूवर चौड़ाई फोल्ड से <code>1.5 mm</code> या मोटी शीट में <code>3 mm</code> अधिक रखी जाती है)। <strong>Fold width = <code>Groover width − 3T</code></strong> (जैसे 6 mm ग्रूवर और 0.5 mm शीट में <code>6 − 1.5 = 4.5 mm</code>); कुल सीम चौड़ाई = <strong><code>W + 3T</code></strong>; <em>Double Grooved Seam</em> = <strong><code>4W + 4T</code></strong>।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_seam_grooved.png" alt="NIMI चित्र (Fig 1): Grooved Seam बनाने के 3 चरण (A, B, C)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_seam_grooved.png', 'NIMI चित्र (Fig 1): Grooved Seam बनाने के 3 चरण (A, B, C)')"><div class="diagram-caption">NIMI चित्र (Fig 1): Grooved Seam बनाने के 3 चरण (A, B, C)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Grooved Seam के चरण A → B → C</div>
                <ul>
                  <li><strong>चरण A:</strong> दोनों शीटों के सिरों पर विपरीत दिशा में समान चौड़ाई के खुले हुक मोड़े जाते हैं।</li>
                  <li><strong>चरण B:</strong> दोनों हुकों को आपस में फँसाया जाता है (जोड़ चौड़ाई <strong>W</strong>)।</li>
                  <li><strong>चरण C:</strong> Hand Groover व मैलेट से ठोककर ऊपर से लॉक व समतल सीम तैयार कर दी जाती है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_seam_locked_grooved.png" alt="NIMI चित्र (Fig 12): Slip Joint / Locked Seam — (A) सही बनावट बनाम (B) गलत बनावट" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_seam_locked_grooved.png', 'NIMI चित्र (Fig 12): Slip Joint / Locked Seam — (A) सही बनावट बनाम (B) गलत बनावट')"><div class="diagram-caption">NIMI चित्र (Fig 12): Slip Joint / Locked Seam — (A) सही बनावट बनाम (B) गलत बनावट</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: सही बनाम गलत Slip Joint Seam (Fig 12)</div>
                <ul>
                  <li><strong>(A) PROPER CONSTRUCTION:</strong> ज़ूम इनसेट में दिखता है कि अंदरूनी मोड़ पॉकेट के अंदर पूरी तरह बैठकर लॉक है — इससे आयताकार डक्ट मजबूत रहता है।</li>
                  <li><strong>(B) IMPROPER CONSTRUCTION:</strong> ज़ूम इनसेट में दिखता है कि अंदरूनी सिरा ठीक से मुड़कर फँसा नहीं है, जिससे दबाव पड़ते ही जोड़ खुल सकता है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_seam_pittsburgh.png" alt="NIMI चित्र (Fig 2): Pittsburgh Seam (Hammer/Hobo Lock) बनाने के 4 चरण — A, B, C, D" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_seam_pittsburgh.png', 'NIMI चित्र (Fig 2): Pittsburgh Seam (Hammer/Hobo Lock) बनाने के 4 चरण — A, B, C, D')"><div class="diagram-caption">NIMI चित्र (Fig 2): Pittsburgh Seam (Hammer/Hobo Lock) बनाने के 4 चरण — A, B, C, D</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Pittsburgh Seam (AC डक्ट कॉर्नर लॉक)</div>
                <p>AC व वेंटिलेशन डक्ट के कोनों के लिए यह सबसे मजबूत सीम है: <strong>A</strong> में एक शीट पर 90° सिंगल फ्लैंज मुड़ता है; <strong>B</strong> में उसे दूसरी शीट के <strong>POCKET</strong> में डाला जाता है; <strong>C</strong> में <strong>FLANGE</strong> ऊपर खड़ा दिखता है; और <strong>D</strong> में हैमर से <strong>FLANGE FLATTENED</strong> कर पूरी तरह लॉक कर दिया जाता है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_seam_dovetail.png" alt="NIMI चित्र (Fig 4): Flange, Plain व Beaded Dovetail Seams की तुलना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_seam_dovetail.png', 'NIMI चित्र (Fig 4): Flange, Plain व Beaded Dovetail Seams की तुलना')"><div class="diagram-caption">NIMI चित्र (Fig 4): Flange, Plain व Beaded Dovetail Seams की तुलना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: तीन प्रकार के Dovetail Seams</div>
                <p>गोल पाइप या कॉलर को बिना सोल्डर/रिवेट के फ्लैंज या दूसरी प्लेट से जोड़ने के लिए पाइप के सिरे पर छोटे-छोटे स्लॉट (Tabs) काटकर मोड़ते हैं — (1) <strong>FLANGE DOVETAIL SEAM</strong> (फ्लैंज किनारों पर मुड़े टैब), (2) <strong>PLAIN DOVETAIL SEAM</strong> (टैब बारी-बारी अंदर व बाहर मुड़े हुए), और (3) <strong>BEADED DOVETAIL SEAM</strong> (पाइप की बीड स्टॉप पर टिककर अंदर मुड़े टैब)।</p>
                <p><em>अन्य प्रमुख Seams:</em> <strong>Double Seam / Knocked-Up Seam</strong> बाल्टी/टंकी के गोल तले जोड़ने हेतु प्रयुक्त होता है (<strong>Paned-down = <code>2W + 2T</code></strong>; <strong>Knocked-up = <code>2W + 3T</code></strong>)।</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "9.3",
      title: "9.3 Rivets (9 प्रकार), Joints, Spacing/Defects व Hand-Riveting Tools",
      summary: "Rivet भाग (Tail 1/4 D), 9 प्रकार (Bifurcated/Tinman's), Chain vs Zigzag, Gaping/Buckling/Tearing दोष व Caulking vs Fullering (NIMI Ex. 1.3.52–55)।",
      sections: [
        {
          heading: "Rivet के भाग, 9 प्रकार और Riveted Joints (Chain vs Zigzag)",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_parts.png" alt="NIMI चित्र (Ex. 1.3.52): Rivet के 3 मुख्य भाग — Head, Body/Shank व Tapered Tail" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_parts.png', 'NIMI चित्र (Ex. 1.3.52): Rivet के 3 मुख्य भाग — Head, Body/Shank व Tapered Tail')"><div class="diagram-caption">NIMI चित्र (Ex. 1.3.52): Rivet के 3 मुख्य भाग — Head, Body/Shank व Tapered Tail</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Rivet के 3 भाग</div>
                <p>ऊपर अर्ध-गोलाकार <strong>HEAD</strong>, बीच का बेलनाकार भाग <strong>BODY OR SHANK</strong> (जिसका व्यास <code>D</code> रिवेट का मुख्य साइज होता है), और सबसे नीचे हल्का टेपर सिरा <strong>TAIL</strong> (टेपर लंबाई ≈ <code>1/4 D</code> ताकि रिवेट आसानी से छेद में घुस सके)।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_snap_head.png" alt="NIMI चित्र (Fig 2): Snap / Cup Head Rivet के मानक अनुपात — चौड़ाई 1.6D, ऊँचाई 0.7D" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_snap_head.png', 'NIMI चित्र (Fig 2): Snap / Cup Head Rivet के मानक अनुपात — चौड़ाई 1.6D, ऊँचाई 0.7D')"><div class="diagram-caption">NIMI चित्र (Fig 2): Snap / Cup Head Rivet के मानक अनुपात — चौड़ाई 1.6D, ऊँचाई 0.7D</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Snap / Cup Head Rivet</div>
                <p>यह सबसे आम और सबसे मजबूत रिवेट है (पुल, बॉयलर, टंकी व स्ट्रक्चर कार्य हेतु)। चित्र में इसके मानक अनुपात सीधे अंकित हैं — हेड का व्यास = <strong><code>1.6D</code></strong> और हेड की ऊँचाई = <strong><code>0.7D</code></strong>।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_countersunk.png" alt="NIMI चित्र (Fig 5): Countersunk Head Rivet — समतल सतह (90° ± 2°) व कुल लंबाई L" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_countersunk.png', 'NIMI चित्र (Fig 5): Countersunk Head Rivet — समतल सतह (90° ± 2°) व कुल लंबाई L')"><div class="diagram-caption">NIMI चित्र (Fig 5): Countersunk Head Rivet — समतल सतह (90° ± 2°) व कुल लंबाई L</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Countersunk Head Rivet</div>
                <p>जहाँ हेड को सतह के बराबर (Flush/सपाट) रखना हो वहाँ इसका उपयोग होता है। चित्र में दिखते मानक: हेड चौड़ाई = <strong><code>1.5D</code></strong>, हेड ऊँचाई = <strong><code>0.5D</code></strong>, शामिल कोण = <strong><code>90° ± 2°</code></strong> (कुछ विशेष कार्यों में 60°), और कुल लंबाई <strong><code>L</code></strong> में <em>हेड भी शामिल रहता है</em> (जबकि Snap/Pan में L केवल शैंक की लंबाई होती है)! </p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_bifurcated.png" alt="NIMI चित्र (Fig 7): Bifurcated Rivet — दो हिस्सों में बँटी टेल (A, H, L, D)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_bifurcated.png', 'NIMI चित्र (Fig 7): Bifurcated Rivet — दो हिस्सों में बँटी टेल (A, H, L, D)')"><div class="diagram-caption">NIMI चित्र (Fig 7): Bifurcated Rivet — दो हिस्सों में बँटी टेल (A, H, L, D)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Bifurcated Rivet व अन्य प्रकार</div>
                <p>चित्र में हेड चौड़ाई <code>A</code>, ऊँचाई <code>H</code>, शैंक व्यास <code>D</code> व लंबाई <code>L</code> के साथ शैंक का निचला सिरा दो पट्टियों (Forked/Split Tail) में बँटा दिखता है, जिन्हें आर-पार डालकर दोनों ओर मोड़ दिया जाता है (चमड़ा, कैनवास, गत्ता व हल्की चेन जोड़ने हेतु)।</p>
                <p><strong>9 प्रमुख Rivets:</strong> (1) <em>Snap/Cup Head</em> (सबसे मजबूत), (2) <em>Pan Head</em> (भारी बॉयलर कार्य), (3) <em>Conical Head</em> (हल्का कार्य), (4) <em>Countersunk</em> (सपाट सतह), (5) <em>Flat Head</em> (पतली शीट), (6) <em>Bifurcated</em> (फटी टेल), (7) <em>Hollow Rivet</em> (चलने वाले पार्ट्स), (8) <strong>Tinman's Rivet</strong> (शीट मेटल — इसका साइज <strong>प्रति 1000 रिवेट के वजन</strong> से तय होता है!), (9) <em>Flush Rivet</em> (विमान बॉडी)।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_zigzag.png" alt="NIMI चित्र (Fig 8): Zigzag Riveting (त्रिभुजाकार पैटर्न — 2d Edge, 3d Pitch)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_zigzag.png', 'NIMI चित्र (Fig 8): Zigzag Riveting (त्रिभुजाकार पैटर्न — 2d Edge, 3d Pitch)')"><div class="diagram-caption">NIMI चित्र (Fig 8): Zigzag Riveting (त्रिभुजाकार पैटर्न — 2d Edge, 3d Pitch)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Chain बनाम Zigzag Riveting</div>
                <p><em>Single/Double Lap Joint</em> व <em>Strap Butt Joint</em> (कवर प्लेट = <strong>Strap</strong>) में यदि रिवेटें सीधी चौकोर पंक्तियों में लगें तो <strong>Chain Riveting</strong> कहलाती हैं। चित्र में दिखाए अनुसार जब दूसरी पंक्ति की रिवेटें पहली पंक्ति के बीच (<strong>त्रिभुजाकार / Staggered पैटर्न</strong>) में <strong>Edge = <code>2d</code></strong> व <strong>Pitch = <code>3d</code></strong> पर लगाई जाएँ, तो इसे <strong>Zigzag Riveting</strong> कहते हैं — यह अधिक मजबूत व रिसाव-रोधी होती है।</p>
              </div>
            
          `
        },
        {
          heading: "Spacing सूत्र, Riveting दोष (Gaping/Buckling) व Hand Tools",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_spacing.png" alt="NIMI चित्र (Fig 9): मानक Spacing — Edge Distance = 2D व Pitch = 3D" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_spacing.png', 'NIMI चित्र (Fig 9): मानक Spacing — Edge Distance = 2D व Pitch = 3D')"><div class="diagram-caption">NIMI चित्र (Fig 9): मानक Spacing — Edge Distance = 2D व Pitch = 3D</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: मानक Rivet Spacing (Fig 9)</div>
                <p><code>T</code> मोटाई वाली दो प्लेटों में <code>D</code> व्यास की दो रिवेटें लगी हैं — दोनों बाहरी किनारों से केंद्र की दूरी (Margin/Edge Distance) = <strong><code>2D</code></strong> (शीट मेटल में न्यूनतम <code>1.5D</code>) तथा दोनों रिवेटों के केंद्रों के बीच की दूरी (Pitch) = <strong><code>3D</code></strong> दिखाई गई है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_gaping.png" alt="NIMI चित्र (Fig 11): Gaping दोष — Edge Distance बहुत अधिक होने पर प्लेट किनारों का खुलना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_gaping.png', 'NIMI चित्र (Fig 11): Gaping दोष — Edge Distance बहुत अधिक होने पर प्लेट किनारों का खुलना')"><div class="diagram-caption">NIMI चित्र (Fig 11): Gaping दोष — Edge Distance बहुत अधिक होने पर प्लेट किनारों का खुलना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Gaping दोष (Fig 11)</div>
                <p>चित्र में प्लेटों के किनारे बाहर की ओर फैले/खुले हुए दिख रहे हैं। जब Edge Distance <strong><code>10T</code> से अधिक</strong> हो जाए (रिवेट किनारे से बहुत दूर लगे) या प्लेटें पहले सेट न की जाएँ, तो किनारे खुल जाते हैं — इसे <strong>Gaping</strong> कहते हैं! (इसके उलट Edge Distance <code>1.5d</code> से कम होने पर किनारा फटने को <strong>Splitting</strong> कहते हैं।)</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_buckling.png" alt="NIMI चित्र (Fig 14): Buckling दोष — Pitch बहुत अधिक होने पर प्लेटों का बीच से उभरना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_buckling.png', 'NIMI चित्र (Fig 14): Buckling दोष — Pitch बहुत अधिक होने पर प्लेटों का बीच से उभरना')"><div class="diagram-caption">NIMI चित्र (Fig 14): Buckling दोष — Pitch बहुत अधिक होने पर प्लेटों का बीच से उभरना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Buckling दोष (Fig 14)</div>
                <p>चित्र में दो रिवेटों के बीच का हिस्सा ऊपर-नीचे फूलकर बीच में खाली जगह बनाता दिख रहा है — यही <strong>BUCKLING</strong> है! यह तब होता है जब दो रिवेटों के बीच Pitch <strong><code>24T</code> से अधिक</strong> हो जाए। (इसके उलट Pitch बहुत कम होने पर केंद्र रेखा से प्लेट फटने को <strong>Tearing</strong> कहते हैं।)</p>
              </div>
              <div class="callout formula">
                <div class="callout-title">📐 Riveting के 100% Exam सूत्र</div>
                <p><strong>Edge Distance:</strong> न्यूनतम <code>1.5d</code> (शीट) या <code>2d</code> (प्लेट); अधिकतम <code>10T</code> | <strong>Pitch:</strong> न्यूनतम <code>3d</code>; अधिकतम <code>24T</code> | <strong>Rivet Dia:</strong> <code>d = (2.5–3) × T</code> या Unwin's <strong><code>d = 6√t</code></strong> | <strong>Snap Tail Length:</strong> <code>L = T + 1.5d</code>।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_set_dolly.png" alt="NIMI चित्र (Fig 1): Rivet Set (प्लेटें सटाने) व Dolly (निचले हेड का सहारा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_set_dolly.png', 'NIMI चित्र (Fig 1): Rivet Set (प्लेटें सटाने) व Dolly (निचले हेड का सहारा)')"><div class="diagram-caption">NIMI चित्र (Fig 1): Rivet Set (प्लेटें सटाने) व Dolly (निचले हेड का सहारा)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Rivet Set व Dolly (Fig 1)</div>
                <p>नीचे कटोरीनुमा <strong>DOLLY</strong> पहले से बने निचले रिवेट हेड को सहारा दे रही है ताकि वह पिचके नहीं। ऊपर से <strong>RIVET SET</strong> (जिसमें सीधा बेलनाकार छेद बना है) रिवेट शैंक के ऊपर बैठकर दोनों प्लेटों को कसकर आपस में सटा देती है। यदि दोनों प्लेटों के छेद बिल्कुल सीध में न हों, तो पहले टेपर पिन <em>Drift</em> से छेदों को संरेखित (Align) किया जाता है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_snap_tool.png" alt="NIMI चित्र (Fig 2): Rivet Snap द्वारा ऊपरी गोल Snap Head बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_snap_tool.png', 'NIMI चित्र (Fig 2): Rivet Snap द्वारा ऊपरी गोल Snap Head बनाना')"><div class="diagram-caption">NIMI चित्र (Fig 2): Rivet Snap द्वारा ऊपरी गोल Snap Head बनाना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Rivet Snap (Fig 2)</div>
                <p>शैंक के सिरे को बॉल-पीन हैमर से थोड़ा चपटा करने के बाद, ऊपर से <strong>RIVET SNAP</strong> (जिसके निचले चेहरे पर अर्ध-गोलाकार कप बना है) रखकर हैमर से सीधी चोट (तीर) मारी जाती है, जबकि नीचे <strong>DOLLY</strong> सहारा देती है — इससे सुंदर गोल Snap Head बन जाता है। (ब्लाइंड होल में मैंड्रल तोड़कर <em>Pop Riveter</em> से रिवेटिंग करते हैं।)</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_caulking.png" alt="NIMI चित्र (Fig 7): Caulking Tool — प्लेट किनारा व रिवेट हेड किनारे दबाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_caulking.png', 'NIMI चित्र (Fig 7): Caulking Tool — प्लेट किनारा व रिवेट हेड किनारे दबाना')"><div class="diagram-caption">NIMI चित्र (Fig 7): Caulking Tool — प्लेट किनारा व रिवेट हेड किनारे दबाना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Caulking Tool (Fig 7)</div>
                <p>यह पतली कुंद छेनी जैसा औज़ार है। चित्र में यह रिवेट हेड के आधार (ठोस रेखा) और प्लेट के बेवेल्ड किनारे (बिंदुवार रेखा) को अंदर की ओर दबाकर सील करता दिखाया गया है ताकि रिसाव रुक सके। सावधानी न रखने पर यह निचली प्लेट पर खाँचा बना सकता है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rivet_fullering.png" alt="NIMI चित्र (Fig 8): Fullering Tool — प्लेट की पूरी मोटाई दबाकर Fluid-Tight बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rivet_fullering.png', 'NIMI चित्र (Fig 8): Fullering Tool — प्लेट की पूरी मोटाई दबाकर Fluid-Tight बनाना')"><div class="diagram-caption">NIMI चित्र (Fig 8): Fullering Tool — प्लेट की पूरी मोटाई दबाकर Fluid-Tight बनाना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Fullering Tool (Fig 8)</div>
                <p>इसका अगला सिरा प्लेट की पूरी बेवेल्ड मोटाई के बराबर चौड़ा और समतल होता है। यह एक साथ पूरे प्लेट किनारे को निचली प्लेट पर दबाकर बॉयलर व प्रेशर टैंक के जोड़ को <strong>पूरी तरह Fluid-Tight (Leak-proof)</strong> बनाता है — यह Caulking से अधिक सुरक्षित व टिकाऊ विधि है और निचली प्लेट को नुकसान नहीं पहुँचाती!</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "9.4",
      title: "9.4 Soldering (Eutectic 63/37, Fluxes) व Brazing / Silver Brazing",
      summary: "Eutectic 63/37 (183°C), Soft Solder सारणी, Corrosive vs Non-Corrosive Flux (Phosphoric Acid SS), Sweating, Blow Lamp व Silver Brazing (NIMI Ex. 1.3.50–51)।",
      sections: [
        {
          heading: "Soft Solder (Eutectic 63/37 = 183°C), Soldering Bit व Fluxes",
          html: `

              <p>मूल धातु को बिना पिघलाए कम गलनांक वाली फिलर धातु को <strong>Capillary Action</strong> (गैप <code>0.05–0.13 mm</code>) द्वारा जोड़ना Soldering/Brazing कहलाता है। Soft Solder में <strong>Tin हमेशा पहले</strong> लिखा जाता है (जैसे 60/40 = 60% Tin + 40% Lead):</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_solder_eutectic.png" alt="NIMI चित्र (Fig 2): Tin-Lead Melting Graph — Eutectic Alloy (63% Tin + 37% Lead = 183°C)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_solder_eutectic.png', 'NIMI चित्र (Fig 2): Tin-Lead Melting Graph — Eutectic Alloy (63% Tin + 37% Lead = 183°C)')"><div class="diagram-caption">NIMI चित्र (Fig 2): Tin-Lead Melting Graph — Eutectic Alloy (63% Tin + 37% Lead = 183°C)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Tin-Lead गलनांक ग्राफ (Eutectic Point)</div>
                <ul>
                  <li><strong>X-अक्ष व Y-अक्ष:</strong> नीचे बाएँ से दाएँ <code>TIN 0%→100%</code> (व <code>LEAD 100%→0%</code>) और बाएँ तापमान <code>°C</code> है। शुद्ध Lead <strong>327°C</strong> पर व शुद्ध Tin <strong>232°C</strong> पर पिघलता है।</li>
                  <li><strong>SOLIDUS (183°C) व LIQUIDUS:</strong> <code>183°C</code> की क्षैतिज रेखा से नीचे सब कुछ <strong>SOLID</strong> है और ऊपर V-आकार की Liquidus रेखा के ऊपर सब <strong>LIQUID</strong>; दोनों के बीच अर्ध-ठोस <strong>PLASTIC</strong> क्षेत्र होता है।</li>
                  <li><strong>EUTECTIC ALLOY (63/37):</strong> ठीक <strong>63% Tin + 37% Lead</strong> पर Liquidus और Solidus एक बिंदु (<code>183°C</code>) पर मिल जाते हैं — यानी यह मिश्रधातु बिना किसी Plastic अवस्था के सीधे <code>183°C</code> (सबसे कम तापमान!) पर पिघलती व जमती है।</li>
                </ul>
                <p><strong>अन्य Soft Solders (NIMI):</strong> Common (50:50) = जनरल शीट मेटल | Fine (60:40 / 70:30) = इलेक्ट्रिकल व पानी टैंक | Coarse (40:60) = GI शीट। (<em>चेतावनी: खाने के बर्तन में Lead वाला सोल्डर जहरीला है — केवल Pure Tin उपयोग करें!</em>)</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_soft_soldering_process.png" alt="NIMI चित्र (Fig 1): Soft Soldering में Tinned Copper Bit, Flux व Liquid Solder का बहाव" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_soft_soldering_process.png', 'NIMI चित्र (Fig 1): Soft Soldering में Tinned Copper Bit, Flux व Liquid Solder का बहाव')"><div class="diagram-caption">NIMI चित्र (Fig 1): Soft Soldering में Tinned Copper Bit, Flux व Liquid Solder का बहाव</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: सोल्डरिंग की 4 अवस्थाएँ (दाएँ से बाएँ गति)</div>
                <p>ऊपर तीर बताता है कि <strong>SOLDERING BIT</strong> (ताँबे की, जिसकी <strong>TINNED FACE</strong> पर सोल्डर चढ़ा है) दाएँ से बाईं ओर बढ़ रही है: सबसे आगे <strong>LIQUID FLUX REDUCES OXIDES</strong> व <strong>BOILING FLUX INCREASES REACTION</strong> ऑक्साइड हटाते हैं → बिट के नीचे <strong>SURFACE WETTED BY SOLDER</strong> पर <strong>SOLDER-LIQUID</strong> फैलता है → पीछे ठंडा होते समय <strong>SOLDER-PLASTIC (SOLDER-SURFACE ALLOYED)</strong> होकर <strong>SOLDER-SOLID</strong> मजबूत जोड़ बनाता है!</p>
                <p><strong>Soldering Bit नियम:</strong> ताँबा उत्तम ऊष्मा सुचालक होने से कॉपर बिट प्रयुक्त होती है। सफाई हेतु <em>Dipping Solution</em> (1 भाग Sal-ammoniac/ZnCl₂ + 4 भाग पानी) उपयोग होता है। <em>Sweating</em> = दोनों सतहों को पहले Tin कर दबाकर गर्म करना (लीकेज पैच रिपेयर हेतु)।</p>
              </div>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Flux का वर्ग</th><th>मुख्य Flux नाम</th><th>किस धातु पर उपयोग? (NIMI Table 1)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Inorganic (Corrosive — काम के बाद धोना अनिवार्य!)</strong></td><td><strong>Muriatic Acid (Dilute HCl)</strong></td><td>केवल Zinc व <strong>Galvanized Iron (GI)</strong> पर</td></tr>
                    <tr><td><strong>Inorganic (Corrosive)</strong></td><td><strong>Zinc Chloride (Killed Spirits)</strong></td><td>Copper, Brass, Tin व Steel शीट (Zn + HCl से बनता है)</td></tr>
                    <tr><td><strong>Inorganic (Corrosive)</strong></td><td><strong>Sal-Ammoniac (NH₄Cl)</strong></td><td>Copper, Brass, Iron, Steel व Bit Tinning</td></tr>
                    <tr><td><strong>Inorganic (Corrosive)</strong></td><td><strong>Phosphoric Acid</strong></td><td><strong>Stainless Steel</strong> हेतु (प्लास्टिक में स्टोर करें क्योंकि यह काँच को गला देता है!)</td></tr>
                    <tr><td><strong>Organic (Non-Corrosive)</strong></td><td><strong>Resin / Rosin</strong></td><td><strong>Electrical कार्य</strong>, Copper, Brass, Silver, Gold</td></tr>
                    <tr><td><strong>Organic (Non-Corrosive)</strong></td><td><strong>Tallow</strong></td><td>Lead (सीसा) व Pewter</td></tr>
                  </tbody>
                </table>
              </div>
            
          `
        },
        {
          heading: "Brazing, Silver Brazing (Hard Soldering) व Blow Lamp",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_silver_brazing.png" alt="NIMI चित्र (Fig 1): Silver Brazing — Copper व Brass पाइप का उच्च-शक्ति जोड़" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_silver_brazing.png', 'NIMI चित्र (Fig 1): Silver Brazing — Copper व Brass पाइप का उच्च-शक्ति जोड़')"><div class="diagram-caption">NIMI चित्र (Fig 1): Silver Brazing — Copper व Brass पाइप का उच्च-शक्ति जोड़</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Silver Brazing Method (Fig 1)</div>
                <p>चित्र में नीचे के फ्लेयर्ड <strong>COPPER</strong> पाइप में ऊपर का <strong>BRASS</strong> पाइप बैठा है। जोड़ पर फ्लक्स पेस्ट लगाकर <strong>SMALL SIZE HEATING FLAME</strong> से 600°C–850°C तक गर्म करते ही <strong>SILVER BRAZING ROD</strong> (चाँदी युक्त फिलर) पिघलकर पतले गैप में कैपिलरी एक्शन से समा जाती है।</p>
              </div>
              <ul>
                <li><strong>Brazing (&gt; 450°C):</strong> इसमें <strong>Spelter (Copper + Zinc)</strong> फिलर और <strong>Borax (सुहागा)</strong> फ्लक्स उपयोग होता है (60% Cu + 40% Zn कॉमन ब्रेज़िंग = <code>850°C</code>; 80:20 फेरस धातु = <code>600°C</code>)।</li>
                <li><strong>Silver Brazing / Hard Soldering (600°C–850°C):</strong> Silver (40–60%) + Cu + Zn मिश्रण — यह <strong>Tungsten Carbide Tips को कटिंग टूल/रॉक ड्रिल पर जोड़ने</strong>, स्टेनलेस स्टील, कॉपर पाइप और असमान धातुएँ जोड़ने में प्रयुक्त होता है।</li>
                <li><strong>Blow Lamp:</strong> पीतल टैंक में Kerosene भरकर पंप से प्रेशर देते हैं; जलाने के लिए पहले <em>Priming Trough</em> में Methylated Spirit जलाया जाता है।</li>
              </ul>
            
          `
        }
      ]
    },
    {
      id: "9.5",
      title: "9.5 Sheet Metal Pattern Development (सतह विकास व गणित)",
      summary: "Parallel Line (Cylinder/Elbow), Radial Line (Cone/Funnel) व Triangulation विधि और परिधि/Unwin न्यूमेरिकल।",
      sections: [
        {
          heading: "चादर काटने से पहले Pattern Development की 3 विधियाँ",
          html: `

              ${window.ITI_DIAGRAMS.sheet_metal_development}
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: सतह विकास (Pattern Development) की 3 विधियाँ</div>
                <p>किसी भी 3D खोखली वस्तु को मोड़ने से पहले चपटी शीट पर खोलकर उसका सही 2D खाका बनाना <strong>Pattern Development</strong> कहलाता है। चित्र में तीन प्रमुख विधियाँ दिखती हैं:</p>
                <ul>
                  <li><strong>1. Parallel Line Method:</strong> जहाँ वस्तु के सिरे से सिरे तक की लाइनें समानांतर हों — जैसे <em>Cylinder (बेलन — लंबाई <code>πD + Allowance</code>), Square/Hexagonal Prism, Pipe Elbow और T-Joint</em>।</li>
                  <li><strong>2. Radial Line Method:</strong> जहाँ सारी तिरछी लाइनें एक शीर्ष बिंदु (Apex) से निकलती हों — जैसे <em>Cone, Funnel (कीप), बाल्टी (Frustum of Cone) और Pyramid</em>।</li>
                  <li><strong>3. Triangulation Method:</strong> जब आकार एक सिरे से दूसरे सिरे पर बदल रहा हो — जैसे <em>Square-to-Round Transition Piece / Duct Hopper</em> (सतह को छोटे त्रिभुजों में बाँटकर)।</li>
                </ul>
              </div>
            
          `
        },
        {
          heading: "Pattern व Rivet के Solved Numericals",
          html: `

              <div class="callout tip">
                <div class="callout-title">🧮 उदाहरण 1: सिलेंडर व Grooved Seam की गणना</div>
                <ul>
                  <li><strong>सिलेंडर की शीट लंबाई:</strong> यदि <code>D = 140 mm</code> व्यास और <code>200 mm</code> ऊँचाई का पाइप बनाना हो (Seam allowance = <code>12 mm</code>):<br/>
                  ⇒ लंबाई = <code>π × D + Seam Allowance = (22/7 × 140) + 12 = 440 + 12 = <strong>452 mm</strong></code>।</li>
                  <li><strong>Hand Groover Fold Width:</strong> यदि <code>6 mm</code> ग्रूवर से <code>0.5 mm</code> शीट जोड़नी हो:<br/>
                  ⇒ <code>Fold Width = 6 − (3 × 0.5) = <strong>4.5 mm</strong></code>।</li>
                </ul>
              </div>
              <div class="callout formula">
                <div class="callout-title">📐 Unwin's Formula (प्लेट की मोटाई से रिवेट व्यास)</div>
                <p><code>d = 6 × √t</code> (mm में) | <em>उदाहरण:</em> यदि <code>4 mm</code> मोटी प्लेट जोड़नी हो, तो Rivet व्यास <code>d = 6 × √4 = 6 × 2 = <strong>12 mm</strong></code> होगा।</p>
              </div>
              <div class="callout exam">
                <div class="callout-title">🎯 अध्याय 9 Complete Viva &amp; CBT Revision Checklist</div>
                <p><strong>1.</strong> SWG बड़ा = पतली शीट (Slot में जाँच) | <strong>2.</strong> Snips = 87° | <strong>3.</strong> Grooved Seam = W+3T; Wired Edge = 2.5d+t | <strong>4.</strong> Rivet Edge = 1.5d/2d, Pitch = 3d; Fullering = Fluid-tight | <strong>5.</strong> Eutectic Solder = 63/37 (183°C); SS Flux = Phosphoric Acid; Brazing = Spelter + Borax।</p>
              </div>
            
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_10_welding"] = {
  id: "tt_10_welding",
  subject: "Trade Theory (TT)",
  title: "10. Arc Welding & Gas Welding (वेल्डिंग तकनीक)",
  summary: "Oxy-Acetylene सिलेंडर रंग/क्षमता/थ्रेड, 3 ज्वालाएँ (Neutral/Carburizing/Oxidizing), Gas Cutting (Kerf), Arc Polarity (DCEN/DCEP), AWS Electrode Coding, Welding Joints, MIG/TIG व वेल्डिंग दोष।",
  sections: [
    {
      heading: "10.1 Quick Formula & Exam Cheat Sheet: Gas सिलेंडर बनाम DC Polarity",
      html: `

          <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/welding_flames_arc.jpg" alt="चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व सरल इलेक्ट्रिक आर्क वेल्डिंग सेटअप" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/welding_flames_arc.jpg', 'चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व सरल इलेक्ट्रिक आर्क वेल्डिंग सेटअप')"><div class="diagram-caption">चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व सरल इलेक्ट्रिक आर्क वेल्डिंग सेटअप</div></div>
          <div class="callout exam">
            <div class="callout-title">🎯 Exam Guarantee: सिलेंडर रंग, दाब व थ्रेड (NIMI Table 1)</div>
            <ul>
              <li><strong>Oxygen (O₂):</strong> रंग = <strong>Black</strong> | क्षमता = <code>7 m³</code> (दाब <code>120–150 kg/cm²</code>, टेस्ट <code>225 kg/cm²</code>) | थ्रेड = <strong>Right-Hand (RH)</strong> | तेल/ग्रीस <strong>सख्त वर्जित</strong>!</li>
              <li><strong>Dissolved Acetylene (C₂H₂):</strong> रंग = <strong>Maroon</strong> | क्षमता = <code>6 m³</code> (दाब <code>15–16 kg/cm²</code>, टेस्ट <code>100 kg/cm²</code>) | थ्रेड = <strong>Left-Hand (LH)</strong> + नट कोनों पर <strong>Notch/Groove</strong> | अंदर <strong>Acetone + Porous Mass</strong> | Safety <strong>Fuse Plug (~100°C)</strong>।</li>
              <li><strong>अन्य गैसें:</strong> Argon = <em>Blue (RH)</em> | CO₂ = <em>Black + White Neck (RH)</em> | Hydrogen/LPG = <em>Red (LH)</em>।</li>
            </ul>
          </div>
          ${window.ITI_DIAGRAMS.weld_cylinders_polarity_guide}
          <p><strong>चित्र सार:</strong> बाएँ हिस्से में Oxygen (Black, RH Thread, 120–150 kg/cm²) बनाम Acetylene (Maroon, LH Notch Thread, 15–16 kg/cm² Acetone में घुली) तुलना और दाएँ हिस्से में DC Polarity का नियम (<strong>2/3 ऊष्मा हमेशा Positive (+) सिरे पर</strong>) दिखाया गया है — मोटी प्लेट हेतु DCEN और पतली/CI हेतु DCEP चुनें।</p>
        
      `
    },
    {
      heading: "10.2 Oxy-Acetylene Flames, Gas Cutting व Blowpipe तुलना",
      html: `

          ${window.ITI_DIAGRAMS.oxy_flames}
          <div class="table-wrap">
            <table>
              <thead><tr><th>ज्वाला (Flame)</th><th>O₂ : C₂H₂ अनुपात</th><th>तापमान</th><th>प्रमुख उपयोग</th></tr></thead>
              <tbody>
                <tr><td><strong>Neutral Flame</strong></td><td><strong>1 : 1</strong> (बराबर)</td><td>~3200°C</td><td>Mild Steel, Cast Iron, Stainless Steel, Copper, Aluminium (सबसे आम)</td></tr>
                <tr><td><strong>Carburizing (Reducing)</strong></td><td>एसिटिलीन अधिक (3 कोन)</td><td>~3100°C</td><td>High Carbon Steel, Alloy Steel, <strong>Stellite Hard Facing</strong></td></tr>
                <tr><td><strong>Oxidizing Flame</strong></td><td>ऑक्सीजन अधिक (सरसराहट)</td><td>~3300°C</td><td><strong>Brass (पीतल — जिंक वाष्पन रोकने हेतु)</strong>, Bronze, Brazing</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout formula">
            <div class="callout-title">📐 Gas Cutting &amp; Blowpipe मुख्य संख्याएँ</div>
            <p>स्टील Ignition तापमान = <strong>875°C–900°C</strong> | 1 kg लोहा ऑक्सीकृत करने हेतु <strong>300 लीटर O₂</strong> | कट की नाली = <strong>Kerf</strong> | Cutting Nozzle कोण = <strong>90°</strong> (5 preheat + 1 central O₂ hole) | Welding Blowpipe कोण = <strong>120°</strong>।</p>
          </div>
        
      `
    },
    {
      heading: "10.3 Arc Welding Polarity, AWS Coding (E6013) व Filter Glass Shades",
      html: `

          <div class="callout exam">
            <div class="callout-title">🎯 DC Polarity (2/3 ऊष्मा हमेशा Positive (+) सिरे पर!)</div>
            <ul>
              <li><strong>Straight Polarity (DCEN):</strong> Electrode (−), Workpiece (+) ⇒ <strong>2/3 गर्मी वर्कपीस</strong> पर (मोटी प्लेट व गहरी Penetration हेतु)।</li>
              <li><strong>Reverse Polarity (DCEP):</strong> Electrode (+), Workpiece (−) ⇒ <strong>2/3 गर्मी इलेक्ट्रोड</strong> पर (पतली शीट, Cast Iron व Non-ferrous हेतु)।</li>
              <li><strong>AC Welding:</strong> कोई Polarity नहीं; सस्ता व <strong>Arc Blow मुक्त</strong>!</li>
            </ul>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Current Range (Amp)</th><th>Filter Glass Shade No. (NIMI)</th><th>प्रमुख Electrodes / Baking</th></tr></thead>
              <tbody>
                <tr><td>Up to 100 A</td><td><strong>Shade 8–9</strong></td><td>नमी वाले इलेक्ट्रोड बेकिंग: <strong>110°C–150°C (1 घंटा)</strong></td></tr>
                <tr><td>100 – 300 A</td><td><strong>Shade 10–11</strong></td><td><strong>E6013:</strong> 60 = 60,000 psi | 1 = All position | 3 = Rutile (AC/DC)</td></tr>
                <tr><td>Above 300 A</td><td><strong>Shade 12–14</strong></td><td>Stub End <strong>40–50 mm</strong> से बड़ा न फेंकें; Slag हेतु <strong>Chipping Hammer</strong></td></tr>
              </tbody>
            </table>
          </div>
        
      `
    },
    {
      heading: "10.4 Welding Defects व PPE सुरक्षा Checklist",
      html: `

          <div class="table-wrap">
            <table>
              <thead><tr><th>दोष (Defect)</th><th>मुख्य कारण</th><th>बचाव / सुधार</th></tr></thead>
              <tbody>
                <tr><td><strong>Undercut</strong></td><td>बहुत अधिक करंट या तेज स्पीड</td><td>करंट कम करें, किनारों पर रुककर वेल्ड भरें</td></tr>
                <tr><td><strong>Porosity / Blowholes</strong></td><td>नमी वाला इलेक्ट्रोड या तेल/जंग</td><td>110–150°C पर बेक करें, जॉब साफ रखें</td></tr>
                <tr><td><strong>Slag Inclusion</strong></td><td>पिछला स्लैग न हटाना, कम करंट</td><td>हर पास के बाद Chipping Hammer + Brush</td></tr>
                <tr><td><strong>Spatter</strong></td><td>लंबी आर्क या अधिक करंट</td><td>आर्क लंबाई = कोर वायर व्यास रखें</td></tr>
                <tr><td><strong>Lack of Fusion</strong></td><td>कम करंट या तेज ट्रैवल</td><td>करंट बढ़ाएँ व रूट गैप ठीक रखें</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout warn">
            <div class="callout-title">⚠️ अनिवार्य सुरक्षा (100% Exam!)</div>
            आर्क से निकलती <strong>UV व IR किरणों</strong> से Arc Eye बचाने हेतु <strong>Dark Filter Glass Helmet/Screen</strong> पहनें; स्लैग छीलते समय <strong>Plain/Clear Safety Goggles</strong>; होज़ लीक जाँच में <strong>साबुन पानी</strong> (तेल/ग्रीस कभी नहीं!) और फ्लैशबैक रोकने हेतु <strong>Hose Protector / Flashback Arrestor</strong> लगाएँ।
          </div>
        
      `
    }
  ],
  subSections: [
    {
      id: "10.1",
      title: "10.1 Oxy-Acetylene Gas Welding, सिलेंडर, रेगुलेटर व सुरक्षा (NIMI Ex. 1.4.56–58)",
      summary: "Gas Plant सेटअप, Oxygen (Black/RH) vs Acetylene (Maroon/LH Notch), Acetone + Porous Mass, Fuse Plug (100°C), Regulators, Hose Protector व Backfire vs Flashback।",
      sections: [
        {
          heading: "गैस वेल्डिंग प्लांट, रासायनिक अभिक्रिया व सिलेंडर की बनावट",
          html: `

              <p><strong>Oxy-Acetylene Gas Welding</strong> में <em>ऑक्सीजन</em> (जलने में सहायक गैस) और <em>एसिटिलीन</em> (ईंधन गैस) को ब्लोपाइप (Torch) में मिलाकर लगभग <strong>3100°C–3300°C</strong> की तेज ज्वाला पैदा की जाती है, जिससे धातुओं के किनारे पिघलकर स्थायी जोड़ बनाते हैं। एसिटिलीन गैस का रासायनिक निर्माण: <code>CaC₂ (Calcium Carbide) + 2H₂O → C₂H₂ (Acetylene) + Ca(OH)₂</code>।</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_gas_plant.png" alt="NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley के सभी भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_gas_plant.png', 'NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley के सभी भाग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley के सभी भाग</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: पूरा Gas Welding Plant (Fig 1)</div>
                <ul>
                  <li><strong>CYLINDER TROLLY व CHAINING ATTACHMENT:</strong> पहियों वाली ट्रॉली पर दोनों सिलेंडर चेन से सीधे बांधे गए हैं ताकि कभी गिरें नहीं।</li>
                  <li><strong>बायाँ व दायाँ सिलेंडर:</strong> ऊँचा बायाँ सिलेंडर <strong>OXYGEN GAS CYLINDER</strong> (ऊपर <strong>CYLINDER KEY</strong> व <strong>OXYGEN GAS REGULATOR</strong>) और छोटा दायाँ सिलेंडर <strong>DISSOLVED ACETYLENE GAS CYLINDER</strong> (ऊपर <strong>ACETYLENE GAS REGULATOR</strong>)।</li>
                  <li><strong>होज़ पाइप व एक्सेसरीज़:</strong> दोनों से निकलती <strong>OXYGEN RUBBER HOSEPIPE</strong> (काली) व <strong>RUBBER ACETYLENE HOSEPIPE</strong> (लाल/मैरून) साइड में रखे <strong>WELDING BLOWPIPE</strong> से जुड़ती हैं। ट्रॉली हैंडल पर <strong>GOGGLE</strong> व <strong>SPARK LIGHTER</strong> टंगे हैं।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_cylinders_color.png" alt="NIMI चित्र (Fig 2): Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_cylinders_color.png', 'NIMI चित्र (Fig 2): Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)')"><div class="diagram-caption">NIMI चित्र (Fig 2): Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: दोनों सिलेंडरों की रंग व आकार पहचान (Fig 2)</div>
                <p>चित्र में दाईं तरफ लंबा और अपेक्षाकृत पतला <strong>OXYGEN CYLINDER (BLACK COLOUR)</strong> तथा बाईं तरफ छोटा लेकिन चौड़ा <strong>ACETYLENE CYLINDER (MAROON COLOUR)</strong> दिखाया गया है। दोनों के ऊपर डबल-गेज रेगुलेटर लगे हैं जिनसे ट्विन होज़ निकलकर बाईं ओर के <strong>BLOWPIPE</strong> में जुड़ते हैं।</p>
                <ul>
                  <li><strong>Oxygen Cylinder (Black):</strong> सीमलेस ड्रॉन स्टील, क्षमता सामान्यतः <code>7 m³</code> (रेंज <code>3.5–8.5 m³</code>), भरने का दाब <strong>120–150 kg/cm²</strong> (हाइड्रोलिक टेस्ट <code>225 kg/cm²</code>), आउटलेट पर <strong>Right-Hand Thread</strong> व सुरक्षा हेतु <strong>Safety Disc</strong>।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_da_cylinder.png" alt="NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene (DA) सिलेंडर की आंतरिक बनावट" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_da_cylinder.png', 'NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene (DA) सिलेंडर की आंतरिक बनावट')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene (DA) सिलेंडर की आंतरिक बनावट</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Dissolved Acetylene (DA) सिलेंडर में Acetone क्यों?</div>
                <p>शुद्ध एसिटिलीन को <code>1–1.5 kg/cm²</code> से ऊपर दबाने पर विस्फोट हो जाता है! इसलिए <strong>BODY PAINTED MAROON</strong> (ऊँचाई <code>40.5" / 1.03 m</code>, व्यास <code>12" / 0.30 m</code>) के सीमलेस स्टील सिलेंडर के अंदर:</p>
                <ul>
                  <li><strong>POROUS SUBSTANCES व ASBESTOS:</strong> ऊपर <strong>LONG FIBRE ASBESTOS</strong> व अंदर <strong>FINE ASBESTOS / झरझरा पदार्थ</strong> भरकर उसमें <strong>Acetone</strong> द्रव मिलाया जाता है, जो <strong>15–16 kg/cm²</strong> दाब पर <code>25 × 15 = 375</code> गुना <strong>DISSOLVED ACETYLENE</strong> सुरक्षित सोख लेता है!</li>
                  <li><strong>SAFETY FUSE PLUG:</strong> ऊपर <strong>CYLINDER VALVE</strong> (जिस पर <strong>REMOVABLE STEEL CAP</strong> लगता है) के पास और नीचे तली में दो <strong>SAFETY FUSE PLUG</strong> होते हैं जो आग लगने पर ~<strong>100°C</strong> पर पिघलकर गैस सुरक्षित निकाल देते हैं।</li>
                </ul>
              </div>
            
          `
        },
        {
          heading: "Pressure Regulators, Hose Protectors (NRV) व सिलेंडर सुरक्षा नियम",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_acetylene_regulator.png" alt="NIMI चित्र (Fig 4): Acetylene Pressure Regulator के भाग, डबल गेज व LH Thread" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_acetylene_regulator.png', 'NIMI चित्र (Fig 4): Acetylene Pressure Regulator के भाग, डबल गेज व LH Thread')"><div class="diagram-caption">NIMI चित्र (Fig 4): Acetylene Pressure Regulator के भाग, डबल गेज व LH Thread</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Two-Gauge Pressure Regulator (Fig 4)</div>
                <ul>
                  <li><strong>CYLINDER PRESSURE GAUGE:</strong> सिलेंडर के अंदर बची गैस का उच्च दाब बताता है।</li>
                  <li><strong>WORKING PRESSURE GAUGE:</strong> ब्लोपाइप को जाने वाली गैस का घटा हुआ कार्यशील दाब बताता है।</li>
                  <li><strong>REGULATOR PRESSURE TOP SCREW ADJUST:</strong> दाब कम-ज्यादा करने का टी-हैंडल — नियम है कि <strong>काम न होने पर इसे ढीला (SLACKEN) छोड़ दें!</strong></li>
                  <li><strong>L.H. THREAD TO CYLINDER:</strong> <em>GAS FROM CYLINDER ENTERS HERE</em> — एसिटिलीन में बाएँ हाथ की चूड़ी (Left-Hand Thread) होती है जिसकी पहचान नट के कोनों पर बने <strong>Notch/Groove</strong> से होती है (जबकि ऑक्सीजन में Right-Hand Thread होता है)।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_hose_protector.png" alt="NIMI चित्र (Fig 7): Hose Protector (Non-Return Valve) की आंतरिक बनावट" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_hose_protector.png', 'NIMI चित्र (Fig 7): Hose Protector (Non-Return Valve) की आंतरिक बनावट')"><div class="diagram-caption">NIMI चित्र (Fig 7): Hose Protector (Non-Return Valve) की आंतरिक बनावट</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Hose Protector कैसे Backflow रोकता है? (Fig 7)</div>
                <p>ब्लोपाइप के इनलेट पर लगने वाले इस सुरक्षा वाल्व में बाईं तरफ <strong>FREE SECURING NUT</strong> (ऑक्सीजन हेतु <strong>RIGHT HAND THREAD</strong>; एसिटिलीन हेतु <strong>LEFT HAND THREAD</strong>) है। तीर <strong>NORMAL DIRECTION OF FLOW</strong> (दाएँ से बाएँ) दिखाता है। बीच में स्प्रिंग-युक्त <strong>STAINLESS STEEL DISC VALVE</strong> लगा है जो गैस की दिशा उलटी होते ही (Backflow होने पर) तुरंत सीट पर बैठकर मार्ग बंद कर देता है!</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_no_oil_valve.png" alt="NIMI चित्र (Fig 4): सख्त चेतावनी — Oxygen सिलेंडर वाल्व पर कभी तेल या ग्रीस न लगाएँ!" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_no_oil_valve.png', 'NIMI चित्र (Fig 4): सख्त चेतावनी — Oxygen सिलेंडर वाल्व पर कभी तेल या ग्रीस न लगाएँ!')"><div class="diagram-caption">NIMI चित्र (Fig 4): सख्त चेतावनी — Oxygen सिलेंडर वाल्व पर कभी तेल या ग्रीस न लगाएँ!</div></div>
              <div class="callout warn">
                <div class="callout-title">⚠️ चित्र में क्या देखें: तेल/ग्रीस क्यों सख्त वर्जित है?</div>
                <p>चित्र में हाथ से ऑक्सीजन सिलेंडर वाल्व के पास <strong>OIL</strong> की कैन ले जाते हुए बड़ा क्रॉस (<strong>✕</strong>) दिखाया गया है — उच्च दाब की शुद्ध ऑक्सीजन तेल, ग्रीस या चिकने हाथों के संपर्क में आते ही बिना किसी चिंगारी के भी <strong>भयंकर विस्फोट</strong> कर देती है!</p>
              </div>
              <ul>
                <li><strong>Backfire बनाम Flashback:</strong> गलत दाब या नोजल अधिक गर्म होने पर टिप पर पट-पट आवाज़ के साथ लौ बुझना = <em>Backfire</em>; जबकि लौ का होज़ पाइप के अंदर से पीछे रेगुलेटर/सिलेंडर की ओर भागना = <em>Flashback</em> (यह अत्यंत खतरनाक है — तुरंत सिलेंडर वाल्व बंद करें व <em>Flashback Arrestor</em> उपयोग करें!)।</li>
                <li><strong>लीकेज व जलाने के नियम:</strong> सिलेंडर हमेशा <strong>सीधे (Upright)</strong> खड़ा रखें; लीक जाँच में एसिटिलीन पर <strong>साबुन पानी</strong> व ऑक्सीजन पर सादा/साबुन पानी लगाएँ; गैस जलाने हेतु केवल <strong>Spark Lighter</strong> उपयोग करें (माचिस कभी नहीं!)।</li>
              </ul>
              ${window.ITI_DIAGRAMS.weld_cylinders_polarity_guide}
              <p><strong>त्वरित तुलना सारांश:</strong> बाईं ओर के इस गाइड से Oxygen (Black, RH, 120–150 kg/cm²) बनाम Acetylene (Maroon, LH Notch, 15–16 kg/cm²) के सभी मानक एक नज़र में दोहराएँ।</p>
            
          `
        }
      ]
    },
    {
      id: "10.2",
      title: "10.2 Blowpipes (HP vs LP), 3 ज्वालाएँ व Gas Cutting (NIMI Ex. 1.4.58 & 1.4.60)",
      summary: "Equal/High Pressure vs Low Pressure Injector Blowpipe, Neutral/Carburizing/Oxidizing Flames, Oxy-Hydrogen/LPG तापमान व 900°C Gas Cutting (Kerf)।",
      sections: [
        {
          heading: "Welding Blowpipe के प्रकार (HP बनाम LP Injector Torch)",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_blowpipe_parts.png" alt="NIMI चित्र (Fig 8): High Pressure (Equal Pressure) Gas Welding Blowpipe के 1 से 7 तक भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_blowpipe_parts.png', 'NIMI चित्र (Fig 8): High Pressure (Equal Pressure) Gas Welding Blowpipe के 1 से 7 तक भाग')"><div class="diagram-caption">NIMI चित्र (Fig 8): High Pressure (Equal Pressure) Gas Welding Blowpipe के 1 से 7 तक भाग</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Blowpipe के सभी 7 नंबर वाले भाग (Fig 8)</div>
                <p>यह <strong>High Pressure (Equal Pressure) Blowpipe</strong> है जहाँ दोनों गैसें सिलेंडरों से बराबर दाब (~<code>0.15 kg/cm²</code>) पर आती हैं। चित्र के नंबरों का मिलान करें:</p>
                <ul>
                  <li><strong>1. HANDLE:</strong> नर्ल्ड पकड़ने का हैंडल।</li>
                  <li><strong>2. ACETYLENE INLET CONNECTION:</strong> नीचे वाला प्रवेश सिरा (LH थ्रेड — लाल/मैरून होज़)।</li>
                  <li><strong>3. OXYGEN INLET CONNECTION:</strong> ऊपर वाला प्रवेश सिरा (RH थ्रेड — काला होज़)।</li>
                  <li><strong>4. ACETYLENE CONTROL VALVE:</strong> नीचे का नॉब।</li>
                  <li><strong>5. OXYGEN CONTROL VALVE:</strong> ऊपर का नॉब।</li>
                  <li><strong>6. MIXING CHAMBER:</strong> वह कक्ष जहाँ दोनों गैसें आपस में मिलती हैं।</li>
                  <li><strong>7. NECK PIPE WITH NOZZLE:</strong> कॉपर नोज़ल वाली मुड़ी गर्दन (<em>सावधानी: HP ब्लोपाइप को कभी Low Pressure जनरेटर पर न चलाएँ!</em>)।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_lp_injector_torch.png" alt="NIMI चित्र (Fig 3): Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_lp_injector_torch.png', 'NIMI चित्र (Fig 3): Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना')"><div class="diagram-caption">NIMI चित्र (Fig 3): Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Low Pressure Injector Blowpipe (Fig 3)</div>
                <p>जब एसिटिलीन कम दाब वाले जनरेटर से आती है, तो दाईं ओर <strong>OXYGEN CONNECTION</strong> व <strong>ACETYLENE CONNECTION</strong> (क्रमशः <strong>OXYGEN CONTROL</strong> व <strong>ACETYLENE CONTROL</strong> वाल्व सहित) के बाद बीच में एक संकरा <strong>INJECTOR</strong> लगा होता है। तेज़ गति से निकलती ऑक्सीजन यहाँ वैक्यूम बनाकर कम दाब की एसिटिलीन को अंदर खींच लेती है (यह Backfire रोकता है और दोनों सिस्टम पर चल सकता है)। बाईं ओर <strong>INTERCHANGEABLE HEAD</strong> शीट की मोटाई अनुसार बदला जा सकता है।</p>
                <p><strong>Nozzle सफाई व कूलिंग:</strong> कॉपर नोजल का छेद केवल विशेष <strong>Tip Cleaner</strong> से साफ करें (तार या ड्रिल से नहीं!) और गर्म टिप को ठंडे पानी में डुबोकर ठंडा करें।</p>
              </div>
            
          `
        },
        {
          heading: "तीन ऑक्सी-एसिटिलीन ज्वालाएँ व अन्य ईंधन गैसें",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/welding_flames_arc.jpg" alt="चित्र: तीनों Oxy-Acetylene ज्वालाओं की तुलना (ऊपर) व Arc Welding सर्किट (नीचे)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/welding_flames_arc.jpg', 'चित्र: तीनों Oxy-Acetylene ज्वालाओं की तुलना (ऊपर) व Arc Welding सर्किट (नीचे)')"><div class="diagram-caption">चित्र: तीनों Oxy-Acetylene ज्वालाओं की तुलना (ऊपर) व Arc Welding सर्किट (नीचे)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: ज्वालाओं की बनावट व Arc सेटअप</div>
                <p>ऊपरी हिस्से में तीनों ज्वालाओं के रंग व आकार स्पष्ट दिखते हैं: <strong>Neutral Flame</strong> में साफ गोल Inner Cone + Outer Envelope; <strong>Carburizing Flame</strong> में Inner Cone के ठीक बाहर अतिरिक्त सफेद <em>Acetylene Feather</em>; तथा <strong>Oxidizing Flame</strong> में छोटा नुकीला Inner Cone। निचले हिस्से में <em>Power Source → Welding Cable → Electrode Holder → Coated Electrode → Electric Arc → Molten Weld Pool &amp; Slag → Earth Clamp</em> पूरा सर्किट दिखता है।</p>
              </div>
              <p>टॉर्च जलाते समय पहले एसिटिलीन वाल्व खोलकर स्पार्क लाइटर से जलाते हैं (पीली धुएँ वाली लौ), फिर धीरे-धीरे ऑक्सीजन बढ़ाकर वांछित ज्वाला बनाते हैं। बंद करते समय <strong>पहले एसिटिलीन (Acetylene)</strong> फिर ऑक्सीजन बंद करते हैं ताकि Backfire न हो।</p>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>ज्वाला (Flame Type)</th><th>गैस अनुपात (O₂ : C₂H₂)</th><th>पहचान व तापमान</th><th>उपयोग (Applications)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Neutral Flame</strong></td><td><strong>1 : 1</strong></td><td>2 साफ क्षेत्र: गोल चमकदार Inner Cone + बाहरी नीला लिफाफा (~<code>3200°C</code>)</td><td>Mild Steel, Cast Iron, Stainless Steel, Copper, Al</td></tr>
                    <tr><td><strong>Carburizing (Reducing)</strong></td><td>एसिटिलीन अधिक</td><td><strong>3 क्षेत्र:</strong> Inner Cone + सफेद <strong>Acetylene Feather</strong> + Outer Envelope (~<code>3100°C</code>)</td><td>High Carbon Steel, Alloy Steel, <strong>Stellite Hard Facing</strong></td></tr>
                    <tr><td><strong>Oxidizing Flame</strong></td><td>ऑक्सीजन अधिक</td><td>छोटा, नुकीला चमकदार कोन व तेज़ सरसराहट (~<code>3300°C</code>)</td><td><strong>Brass (जिंक वाष्पन रोकने हेतु)</strong>, Bronze</td></tr>
                  </tbody>
                </table>
              </div>
              ${window.ITI_DIAGRAMS.oxy_flames}
              <p><strong>अन्य गैस ज्वालाएँ (NIMI):</strong> Oxy-Hydrogen = <code>2400°C–2700°C</code> (ब्रेज़िंग व पानी के नीचे कटिंग) | Oxy-LPG = <code>2700°C–2800°C</code> (स्टील कटिंग व हीटिंग) | Oxy-Coal Gas = <code>1800°C–2200°C</code> (सिल्वर सोल्डरिंग व ब्रेज़िंग)।</p>
            
          `
        },
        {
          heading: "Oxy-Acetylene Gas Cutting सिद्धांत व Kerf (NIMI Ex. 1.4.60)",
          html: `

              <p>गैस कटिंग धातु को पिघलाने की नहीं, बल्कि <strong>तेज़ ऑक्सीकरण (Rapid Oxidation / Burning)</strong> की प्रक्रिया है:</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_cutting_torch.png" alt="NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड, 2 समानांतर पाइप व Cutting Oxygen Lever)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_cutting_torch.png', 'NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड, 2 समानांतर पाइप व Cutting Oxygen Lever)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड, 2 समानांतर पाइप व Cutting Oxygen Lever)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Cutting Torch बनाम Welding Blowpipe (Fig 1)</div>
                <ul>
                  <li><strong>बाहरी बनावट (ऊपर):</strong> <strong>BODY</strong> पर दो नियंत्रण वाल्व (<strong>OXYGEN VALVE</strong> व <strong>ACETYLENE VALVE</strong>) के अलावा ऊपर एक <strong>CUTTING OXYGEN LEVER</strong> लगा होता है, आगे दो समानांतर नलियां (<strong>CUTTING OXYGEN PIPE</strong> व <strong>PIPE FOR MIXED OXY-ACETYLENE GASES</strong>) हैं और <strong>HEAD</strong> हमेशा <strong><code>90°</code></strong> कोण पर मुड़ा होता है (जबकि वेल्डिंग ब्लोपाइप 120° पर होता है)।</li>
                  <li><strong>आंतरिक Cutaway (नीचे):</strong> पैटर्न कोड दिखाते हैं — बिंदुवार = <strong>OXYGEN</strong>, काला = <strong>ACETYLENE</strong>, जालीदार = <strong>MIXED GASES</strong>। प्री-हीटिंग के लिए मिश्रित गैसें चारों तरफ के 4–6 छोटे छेदों से निकलती हैं, और लीवर दबाते ही शुद्ध ऑक्सीजन बीच के केंद्रीय छेद से तेज़ धार बनकर निकलती है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_kerf_cutting.png" alt="NIMI चित्र (Fig 2): Gas Cutting के 2 चरण — 900°C Preheating व 'Kerf' निर्माण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_kerf_cutting.png', 'NIMI चित्र (Fig 2): Gas Cutting के 2 चरण — 900°C Preheating व ')"><div class="diagram-caption">NIMI चित्र (Fig 2): Gas Cutting के 2 चरण — 900°C Preheating व 'Kerf' निर्माण</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Gas Cutting कैसे होती है? (Fig 2)</div>
                <ul>
                  <li><strong>ऊपर (STARTING OF CUT):</strong> <strong>GAS CUTTING TORCH</strong> को प्लेट के किनारे (<strong>PREHEAT EDGE OF PLATE</strong>) पर <strong><code>90°</code></strong> कोण और ~<code>3–5 mm</code> ऊँचाई पर रखकर Neutral ज्वाला से लोहे को <strong>875°C–900°C (चमकदार लाल / Ignition Point)</strong> तक गर्म करते हैं।</li>
                  <li><strong>नीचे (CUT IN PROGRESS):</strong> अंगूठे से <strong>HIGH PRESSURE CUTTING OXYGEN LEVER</strong> दबाते ही शुद्ध O₂ का तेज़ जेट लोहे को ऑक्सीकृत कर <strong>MOLTEN SLAG (IRON OXIDE)</strong> के रूप में नीचे उड़ा देता है और <strong>DIRECTION OF CUT</strong> की दिशा में एक साफ संकरी खाँच बन जाती है जिसे <strong>"KERF"</strong> कहते हैं!</li>
                </ul>
                <p><strong>विशेष नियम:</strong> <code>1 kg</code> लोहे को पूरी तरह ऑक्सीकृत करने में लगभग <strong>300 लीटर शुद्ध ऑक्सीजन</strong> लगती है। Non-ferrous धातुएँ व Cast Iron सामान्य गैस कटिंग से नहीं कटतीं क्योंकि उनके ऑक्साइड का गलनांक मूल धातु से अधिक होता है।</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "10.3",
      title: "10.3 Electric Arc Welding, Polarity, Electrodes, Joints व MIG/TIG (NIMI Ex. 1.4.56–59)",
      summary: "AC Transformer vs DC Rectifier (Arc Blow), DCEN vs DCEP, Electrode Coding (E6013), Moisture Baking (110–150°C), 5 Basic Joints, Weld Nomenclature व CO₂/MIG-TIG।",
      sections: [
        {
          heading: "AC बनाम DC आर्क वेल्डिंग मशीन और DC Polarity (DCEN/DCEP)",
          html: `

              <p><strong>Electric Arc Welding</strong> में इलेक्ट्रोड व जॉब के बीच <code>2–3 mm</code> के छोटे एयर-गैप से उच्च करंट (<code>50–450 A</code>) और कम आर्क वोल्टेज (<code>20–30 V</code>; Open Circuit <code>60–100 V</code>) गुजारकर लगभग <strong>3600°C–4000°C</strong> तापमान पैदा किया जाता है।</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_ac_transformer.png" alt="NIMI चित्र (Fig 2): AC Arc Welding Transformer सर्किट (Step-down, No Polarity)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_ac_transformer.png', 'NIMI चित्र (Fig 2): AC Arc Welding Transformer सर्किट (Step-down, No Polarity)')"><div class="diagram-caption">NIMI चित्र (Fig 2): AC Arc Welding Transformer सर्किट (Step-down, No Polarity)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: AC Transformer कैसे काम करता है?</div>
                <p>चित्र में बाएँ <strong>PRIMARY WINDING</strong> (उच्च वोल्टेज मुख्य AC सप्लाई) और दाएँ कम फेरों वाली मोटी <strong>SECONDARY WINDING</strong> (स्टेप-डाउन कम वोल्टेज, उच्च करंट) दिखती है। करंट को <strong>REGULATOR</strong> की टैपिंग से कम-ज्यादा कर <strong>WELDING LEAD</strong> द्वारा इलेक्ट्रोड होल्डर और <strong>RETURN LEAD</strong> द्वारा <strong>EARTH</strong> (जॉब) से जोड़ा जाता है। AC मशीन सस्ती होती है और इसमें <strong>Arc Blow (चुंबकीय बल से आर्क का भटकना)</strong> नहीं होता, जबकि DC में स्थिर आर्क व Polarity बदलने की सुविधा मिलती है।</p>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_arc_polarity.png" alt="NIMI चित्र: बाएँ Reverse Polarity (DCEP — Electrode +) बनाम दाएँ Straight Polarity (DCEN — Electrode −)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_arc_polarity.png', 'NIMI चित्र: बाएँ Reverse Polarity (DCEP — Electrode +) बनाम दाएँ Straight Polarity (DCEN — Electrode −)')"><div class="diagram-caption">NIMI चित्र: बाएँ Reverse Polarity (DCEP — Electrode +) बनाम दाएँ Straight Polarity (DCEN — Electrode −)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: DC Polarity (100% Exam Question!)</div>
                <p>DC आर्क में कुल ऊष्मा का <strong>2/3 (67%) भाग Positive (+) सिरे</strong> पर और <strong>1/3 (33%) भाग Negative (−) सिरे</strong> पर बनता है:</p>
                <ul>
                  <li><strong>बाएँ (Fig 1 — REVERSE POLARITY / DCEP):</strong> <strong>WELDING MACHINE DC</strong> का <strong>(+)</strong> सिरा <strong>ELECTRODE CABLE</strong> से <strong>ELECTRODE HOLDER (+)</strong> को और <strong>(−)</strong> सिरा <strong>EARTH CABLE (−)</strong> द्वारा जॉब को जुड़ा है ⇒ 2/3 गर्मी इलेक्ट्रोड पर ⇒ <em>पतली शीट, Cast Iron व Non-ferrous</em> हेतु।</li>
                  <li><strong>दाएँ (Fig 2 — STRAIGHT POLARITY / DCEN):</strong> <strong>(−)</strong> सिरा <strong>ELECTRODE HOLDER (−)</strong> को और <strong>(+)</strong> सिरा <strong>BASE METAL (+)</strong> को जुड़ा है ⇒ 2/3 गर्मी जॉब पर ⇒ <em>मोटी प्लेटों व गहरी Penetration</em> हेतु।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_electrode_holder.png" alt="NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder — स्प्रिंग जॉ, हैंड गार्ड व ग्रिप लीवर" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_electrode_holder.png', 'NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder — स्प्रिंग जॉ, हैंड गार्ड व ग्रिप लीवर')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder — स्प्रिंग जॉ, हैंड गार्ड व ग्रिप लीवर</div></div>
              <p><strong>चित्र में क्या देखें (Fig 16):</strong> दाँतेदार खाँचों वाले कॉपर-अलॉय जबड़े इलेक्ट्रोड को 45°, 90° आदि कोणों पर मजबूती से पकड़ते हैं; बीच में हैंड गार्ड स्पैटर/गर्मी से बचाता है और नर्ल्ड इंसुलेटेड लीवर व हैंडल वेल्डर को बिजली के झटके से सुरक्षित रखते हैं।</p>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_chipping_hammer.png" alt="NIMI चित्र (Fig 8): स्लैग हटाने हेतु Chipping Hammer (नुकीला + चपटा छेनी सिरा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_chipping_hammer.png', 'NIMI चित्र (Fig 8): स्लैग हटाने हेतु Chipping Hammer (नुकीला + चपटा छेनी सिरा)')"><div class="diagram-caption">NIMI चित्र (Fig 8): स्लैग हटाने हेतु Chipping Hammer (नुकीला + चपटा छेनी सिरा)</div></div>
              <p><strong>चित्र में क्या देखें (Fig 8):</strong> इसका एक सिरा नुकीला/कोणीय और दूसरा सिरा चपटा छेनी जैसा बना है ताकि फ्लैट बीड और कोनों (Fillet welds) दोनों जगह जमी ठंडी <strong>Slag</strong> की पपड़ी आसानी से तोड़ी जा सके (इसके बाद Wire Brush से सफाई करते हैं)।</p>
            
          `
        },
        {
          heading: "Electrode Coating, AWS Coding (E6013), Storage & Baking",
          html: `

              <ul>
                <li><strong>Flux Coating के कार्य:</strong> (1) आर्क स्थिर रखना, (2) जलकर निष्क्रिय गैस ढाल (Shield) बनाना ताकि हवा की O₂/N₂ वेल्ड में न घुलें, (3) ऊपर <strong>Slag</strong> की परत बनाना जो धीरे ठंडा होने व ऑक्सीकरण से बचाती है।</li>
                <li><strong>AWS Electrode Coding समझें (जैसे <code>E6013</code>):</strong>
                  <ul>
                    <li><code>E</code> = Electric Arc Welding Electrode</li>
                    <li>पहले दो अंक <code>60</code> = वेल्ड धातु की Tensile Strength (<code>60 × 1000 = 60,000 psi</code>)</li>
                    <li>तीसरा अंक <code>1</code> = Welding Position (<code>1</code> = सभी पोजिशन; <code>2</code> = Flat &amp; Horizontal; <code>3</code> = केवल Flat)</li>
                    <li>चौथा अंक <code>3</code> = Flux Coating व करंट प्रकार (<code>3</code> = Rutile Potassium — AC/DC दोनों)</li>
                  </ul>
                </li>
                <li><strong>इलेक्ट्रोड स्टोरेज व बेकिंग (NIMI Ex. 1.4.59):</strong> नमी लगने पर कोटिंग पर सफेद परत, जंग लगा सिरा या पोरसिटी आती है। नमी वाले इलेक्ट्रोड को उपयोग से पहले <strong>Electrode Drying Oven में 110°C–150°C पर 1 घंटे</strong> तक सुखाएँ (बेक करें)। <strong>40–50 mm से अधिक लंबा Stub End</strong> बेकार न फेंकें!</li>
              </ul>
            
          `
        },
        {
          heading: "5 मूल Welding Joints, Weld Nomenclature व MIG/CO₂/TIG",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_basic_joints.png" alt="NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_basic_joints.png', 'NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: 5 बुनियादी वेल्डिंग जोड़ (Fig 1)</div>
                <ul>
                  <li><strong>1. BUTT JOINT:</strong> दो प्लेटें एक ही तल में आमने-सामने रखकर जोड़ी जाती हैं।</li>
                  <li><strong>2. CORNER JOINT:</strong> दोनों प्लेटें 90° पर L-आकार के कोने बनाती हैं।</li>
                  <li><strong>3. EDGE JOINT:</strong> दो पतली शीटों के किनारे समानांतर सटाकर ऊपर से वेल्ड किए जाते हैं।</li>
                  <li><strong>4. LAP JOINT:</strong> एक प्लेट दूसरे पर चढ़ाकर किनारों पर Fillet Weld लगता है।</li>
                  <li><strong>5. TEE JOINT:</strong> एक प्लेट दूसरी की सतह पर लंबवत (90° 'T' आकार) में जुड़ती है।</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_butt_weld_parts.png" alt="NIMI चित्र (Fig 3): Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_butt_weld_parts.png', 'NIMI चित्र (Fig 3): Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration')"><div class="diagram-caption">NIMI चित्र (Fig 3): Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: वेल्ड जोड़ की शब्दावली (Fig 3)</div>
                <ul>
                  <li><strong>PARENT METAL व WELD ZONE:</strong> दोनों तरफ की मूल धातु और बीच में पिघलकर भरी हुई <strong>WELD METAL</strong>।</li>
                  <li><strong>REINFORCEMENT:</strong> प्लेट की ऊपरी सतह से थोड़ा ऊपर उठा हुआ अतिरिक्त वेल्ड उभार।</li>
                  <li><strong>HEAT-AFFECTED ZONE (HAZ):</strong> वेल्ड के दोनों ओर की गहरा छायांकित पट्टी — यह भाग पिघलता नहीं, पर तेज़ गर्मी से इसके यांत्रिक गुण बदल जाते हैं।</li>
                  <li><strong>WELD JUNCTION, FUSION PENETRATION व PENETRATION BEAD:</strong> मूल धातु से वेल्ड के मिलन की सीमा, अंदर तक धँसाव और नीचे हल्का निकला सिरा।</li>
                  <li><strong>ROOT GAP (निचला इनसेट):</strong> दोनों प्लेटों के बीच छोड़ी गई न्यूनतम दूरी ताकि वेल्ड नीचे तक पूरी Penetration दे सके! (Fillet weld की प्रभावी मजबूती <em>Actual Throat Thickness</em> से नापते हैं।)</li>
                </ul>
              </div>
              <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_mig_co2.png" alt="NIMI चित्र (Fig 1): CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_mig_co2.png', 'NIMI चित्र (Fig 1): CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas')"><div class="diagram-caption">NIMI चित्र (Fig 1): CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: GMAW (MIG/MAG/CO₂) बनाम TIG वेल्डिंग</div>
                <p>चित्र में टॉर्च की <strong>NOZZLE</strong> के अंदर लगी <strong>CONTACT TIP</strong> से लगातार नंगा <strong>ELECTRODE WIRE</strong> आ रहा है, और चारों ओर बहती <strong>CO₂ GAS</strong> नीचे <strong>SHIELDING GAS</strong> का बादल बनाकर <strong>WELD POOL</strong> व <strong>WELD METAL</strong> को बाहरी हवा से बचाती है (इसमें स्लैग नहीं बनता!)। यदि अक्रिय गैस <em>Argon/Helium</em> हो तो <strong>MIG</strong> और सक्रिय गैस <em>CO₂</em> हो तो <strong>MAG</strong> कहते हैं।</p>
                <p><strong>TIG (GTAW):</strong> इसमें पिघलने वाले तार के बजाय <strong>Non-consumable Tungsten Electrode</strong> व Argon गैस ढाल का उपयोग होता है — Aluminium, Magnesium व Stainless Steel की उच्च गुणवत्ता वेल्डिंग हेतु।</p>
              </div>
            
          `
        }
      ]
    },
    {
      id: "10.4",
      title: "10.4 वेल्डिंग दोष (Weld Defects), Welding Positions व PPE सुरक्षा",
      summary: "Undercut, Porosity, Slag Inclusion, Spatter, Lack of Fusion व Distortion; 1G–4G Positions और Filter Glass Shades (8–14) + Clear Goggles।",
      sections: [
        {
          heading: "प्रमुख वेल्डिंग दोष (Defects): कारण व निवारण",
          html: `

              <div class="table-wrap">
                <table>
                  <thead><tr><th>दोष (Weld Defect)</th><th>मुख्य कारण</th><th>रोकने का उपाय</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Undercut</strong></td><td>अत्यधिक करंट, गलत इलेक्ट्रोड कोण या तेज चाल (जोड़ के किनारे गड्ढा/खाँचा)</td><td>करंट कम करें व किनारों पर रुककर वेल्ड भरें</td></tr>
                    <tr><td><strong>Porosity / Blowholes</strong></td><td>गीला/नमी वाला इलेक्ट्रोड, प्लेट पर तेल/जंग/पेंट या लंबी आर्क</td><td>इलेक्ट्रोड को 110–150°C पर बेक करें व सतह साफ करें</td></tr>
                    <tr><td><strong>Slag Inclusion</strong></td><td>मल्टी-पास वेल्ड में पिछली परत का स्लैग न हटाना, बहुत कम करंट</td><td>हर पास के बाद Chipping Hammer + Wire Brush से सफाई</td></tr>
                    <tr><td><strong>Spatter</strong></td><td>बहुत लंबी आर्क, अधिक करंट या गलत Polarity</td><td>आर्क लंबाई ≈ इलेक्ट्रोड कोर व्यास (2–3 mm) रखें</td></tr>
                    <tr><td><strong>Lack of Fusion / Penetration</strong></td><td>कम करंट, बहुत मोटा इलेक्ट्रोड या कम Root Gap</td><td>सही करंट व पर्याप्त Bevel/Root Gap रखें</td></tr>
                    <tr><td><strong>Distortion (टेढ़ापन)</strong></td><td>असमान तापन व ठंडा होने पर सिकुड़न</td><td>Tack Welding, Jig/Clamp या Back-step/Skip वेल्डिंग करें</td></tr>
                  </tbody>
                </table>
              </div>
            
          `
        },
        {
          heading: "Welding Positions व अनिवार्य PPE (NIMI Table 1 Shade Chart)",
          html: `

              <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q107.png" alt="NCVT PYQ चित्र: Welding Hand Screen / Shield — बाह्य दृश्य (बाएँ) व अंदरूनी हैंडल/खिड़की (दाएँ)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q107.png', 'NCVT PYQ चित्र: Welding Hand Screen / Shield — बाह्य दृश्य (बाएँ) व अंदरूनी हैंडल/खिड़की (दाएँ)')"><div class="diagram-caption">NCVT PYQ चित्र: Welding Hand Screen / Shield — बाह्य दृश्य (बाएँ) व अंदरूनी हैंडल/खिड़की (दाएँ)</div></div>
              <div class="callout info">
                <div class="callout-title">🔍 चित्र में क्या देखें: Welding Hand Screen / Shield</div>
                <p>बाएँ भाग में अग्निरोधी फाइबर बॉडी का बाहरी चेहरा और आयताकार काँच खिड़की दिखती है, जबकि दाएँ भाग में अंदर का ग्रिप हैंडल और फ़िल्टर ग्लास फ्रेम दिखता है। बाहर से अंदर पहले <strong>Clear Cover Glass</strong> (स्पैटर बचाने हेतु) और उसके पीछे करंट के अनुसार <strong>Dark Filter Glass</strong> लगाया जाता है। (<em>Welding Helmet</em> सिर पर पहनने से दोनों हाथ फ्री रहते हैं।)</p>
              </div>
              <ul>
                <li><strong>4 मुख्य वेल्डिंग पोजिशन:</strong> (1) <strong>Flat / Downhand (1G/1F)</strong> — सबसे आसान व तेज; (2) <strong>Horizontal (2G/2F)</strong>; (3) <strong>Vertical (3G/3F)</strong>; (4) <strong>Overhead (4G/4F)</strong> — सबसे कठिन!</li>
                <li><strong>Filter Glass Shade No. (NIMI Ex. 1.4.56):</strong>
                  <ul>
                    <li><code>Up to 100 A</code> ⇒ <strong>Shade No. 8–9</strong></li>
                    <li><code>100 to 300 A</code> ⇒ <strong>Shade No. 10–11</strong> (सबसे आम)</li>
                    <li><code>Above 300 A</code> ⇒ <strong>Shade No. 12–14</strong></li>
                  </ul>
                </li>
                <li><strong>अन्य अनिवार्य PPE:</strong> <em>Leather Apron &amp; Leather Gloves</em>, <em>Shock-resistant Safety Boots</em>, गैस वेल्डिंग हेतु <em>Tinted Goggles</em>, तथा स्लैग चिपिंग/ग्राइंडिंग के समय आँखों हेतु <strong>Clear/Plain Safety Goggles</strong>!</li>
              </ul>
              <div class="callout warn">
                <div class="callout-title">⚠️ Arc Eye (UV/IR Flash Burn) से बचाव</div>
                <p>वेल्डिंग आर्क को नंगी आँखों से एक पल भी न देखें — इससे उत्पन्न <strong>UV (Ultraviolet) व IR (Infrared)</strong> किरणें रेटिना को नुकसान पहुँचाकर तेज़ जलन (Arc Eye) करती हैं। आसपास के कर्मियों के लिए <strong>Portable Fireproof Canvas Screen</strong> लगाएँ।</p>
              </div>
            
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_11_drilling_threads"] = {
  id: "tt_11_drilling_threads",
  subject: "Trade Theory (TT)",
  title: "11. Drilling, Reaming, Tapping & Screw Threads",
  summary: "Drilling Machines (Sensitive/Pillar/Radial), Twist Drill कोण (118°, Helix N/H/S), RPM/Feed, Number & Letter Drills, Countersinking/Counterboring/Spot Facing, Reaming, Hand/Machine Taps, TDS सूत्र, Broken Tap/Stud Removal, Dies (Blank = D−0.1P) व Thread Angles.",
  sections: [
    {
      heading: "11.1 Quick Formula & Exam Cheat Sheet: Twist Drill कोण, Series व RPM",
      html: `

        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/twist_drill.jpg" alt="चित्र: Taper Shank Twist Drill के संपूर्ण भाग (Tang, Shank, Flutes, Margin) व कटिंग कोण (118°, 8°–12°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/twist_drill.jpg', 'चित्र: Taper Shank Twist Drill के संपूर्ण भाग (Tang, Shank, Flutes, Margin) व कटिंग कोण (118°, 8°–12°)')"><div class="diagram-caption">चित्र: Taper Shank Twist Drill के संपूर्ण भाग (Tang, Shank, Flutes, Margin) व कटिंग कोण (118°, 8°–12°)</div></div>
        <p><strong>चित्र में क्या देखें:</strong> इस आरेख में ऊपर पूरे <strong>Taper Shank Twist Drill</strong> की लंबाई (Tang, Morse Taper Shank, Neck, Fluted Body), नीचे बाईं ओर <strong>End View</strong> (Cutting Lip, Chisel Edge/Dead Centre, Web Thickness, Margin) और दाईं ओर <strong>Lip Clearance View</strong> (8°–12° रिलीफ कोण) दिखाया गया है।</p>
        ${window.ITI_DIAGRAMS.twist_drill}
        <div class="callout formula">
          <div class="callout-title">📐 Twist Drill कोण, RPM सूत्र व Drill Series (100% Exam!)</div>
          <ul>
            <li><strong>Point Angle:</strong> Mild Steel (सामान्य) = <strong>118°</strong> | Hard Steel/SS = <strong>135°–140°</strong> | Copper/Brass/Plastic/नरम = <strong>90°–100°</strong>।</li>
            <li><strong>Lip Clearance Angle:</strong> <strong>8° से 12°</strong> (रगड़ व हीटिंग रोकने हेतु)।</li>
            <li><strong>Helix Angle (ISI Types):</strong> <strong>Type H</strong> (कठोर धातु) = <code>10°–13°</code> | <strong>Type N</strong> (सामान्य Mild Steel) = <code>18°–30°</code> | <strong>Type S</strong> (नरम Al/Cu) = <code>35°–40°</code>। (<em>चेतावनी: पीतल/Brass पर Quick Helix कभी न चलाएँ — ड्रिल फँसकर जॉब उछाल देगा!</em>)</li>
            <li><strong>Cutting Speed &amp; RPM:</strong> <code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>N = (V × 1000) / (π × D)</code> (RPM)</li>
            <li><strong>Number &amp; Letter Drills:</strong> Number = <strong>#1 (सबसे बड़ा 5.791 mm) से #80 (सबसे छोटा 0.35 mm)</strong> | Letter = <strong>A (सबसे छोटा 5.944 mm) से Z (सबसे बड़ा 10.490 mm)</strong>।</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "11.2 Allied Operations, Reaming, TDS व Die Blank Size सूत्र",
      html: `

        ${window.ITI_DIAGRAMS.drill_operations_tap_set}
        <p><strong>रिवीज़न चार्ट में क्या देखें:</strong> ऊपरी भाग में ड्रिल के बाद होने वाले 3 मुख्य ऑपरेशन (<em>Countersinking</em> शंक्वाकार सीट, <em>Counterboring</em> बेलनाकार सीट, <em>Spot Facing</em> सपाट पैड) तथा निचले भाग में 3 Hand Taps की शैंक रिंग (1, 2, 3 रिंग) और चम्फर कोण (<code>4°</code>, <code>10°</code>, <code>20°</code>) की तुलना दिखाई गई है।</p>
        <div class="callout formula">
          <div class="callout-title">📐 3 सबसे महत्वपूर्ण Calculation सूत्र (CBT Exam Guaranteed!)</div>
          <ul>
            <li><strong>1. Reaming Drill Size (NIMI):</strong> <code>Drill Size = Reamed Size − (Undersize + Oversize)</code><br/>
            जहाँ <code>Oversize = 0.05 mm</code> (निश्चित) तथा 5–20 mm हेतु <code>Undersize = 0.2–0.3 mm</code> (उदाहरण: 10 mm रीमर के लिए <code>10 − (0.2 + 0.05) = <strong>9.75 mm</strong></code>)।</li>
            <li><strong>2. Tap Drill Size (TDS — Internal Thread):</strong> <code>TDS = Major Diameter (D) − Pitch (P)</code> (अनुमानित: <code>0.8 × D</code>)<br/>
            उदाहरण: <code>M10 × 1.5</code> ⇒ <code>10 − 1.5 = <strong>8.5 mm</strong></code> | <code>M12 × 1.75</code> ⇒ <code><strong>10.25 mm</strong></code>।</li>
            <li><strong>3. Die Blank Size (External Thread — NIMI):</strong> <code>Blank Size = D − (0.1 × P)</code><br/>
            उदाहरण: <code>M12 × 1.75</code> बोल्ट बनाने हेतु छड़ का व्यास = <code>12 − 0.175 = <strong>11.825 mm</strong></code>।</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "11.3 प्रमुख Screw Threads, Angles व उपयोग (1-Second Revision)",
      html: `

        ${window.ITI_DIAGRAMS.thread_forms_angles_chart}
        <p><strong>थ्रेड चार्ट में क्या देखें:</strong> इसमें सभी 6 मुख्य थ्रेड प्रोफ़ाइल (ISO Metric <code>60°</code>, BSW/BSP <code>55°</code>, BA <code>47.5°</code>, Acme <code>29°</code>, Square <code>90°</code>, Buttress <code>45°</code>) के क्रॉस-सेक्शन आकार, उनके क्रेस्ट-रूट (Flat बनाम Round) और थ्रेड कोण एक साथ दिखाए गए हैं।</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Thread प्रकार</th><th>Thread Angle</th><th>विशेष पहचान व उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>ISO Metric (V-Thread)</strong></td><td><strong>60°</strong></td><td>Flat Crest/Root; सामान्य नट-बोल्ट व मशीन पार्ट्स</td></tr>
              <tr><td><strong>BSW / BSF / BSP</strong></td><td><strong>55°</strong></td><td>Rounded Crest/Root; BSW बोल्ट, BSP पाइप फिटिंग (टेपर)</td></tr>
              <tr><td><strong>BA (British Assoc.)</strong></td><td><strong>47.5°</strong></td><td>छोटे घड़ी, रेडियो व इलेक्ट्रिकल इंस्ट्रूमेंट स्क्रू</td></tr>
              <tr><td><strong>Acme Thread</strong></td><td><strong>29°</strong></td><td>लेथ मशीन का <strong>Lead Screw</strong> (Half-Nut आसानी से जुड़ता है)</td></tr>
              <tr><td><strong>Square Thread</strong></td><td><strong>90°</strong></td><td>स्क्रू जैक, बेंच वाइस स्पिंडल (न्यूनतम घर्षण, भारी भार)</td></tr>
              <tr><td><strong>Buttress Thread</strong></td><td><strong>45°</strong> (Saw tooth)</td><td>केवल <strong>एक दिशा</strong> में भारी भार (Quick release vice, रेंच)</td></tr>
              <tr><td><strong>Knuckle Thread</strong></td><td><strong>Round (अर्ध-वृत्त)</strong></td><td>रेलवे कपलिंग, बल्ब होल्डर, बोतल ढक्कन (गंदगी/झटकों से सुरक्षित)</td></tr>
            </tbody>
          </table>
        </div>
        <div data-tool-widget="tap-drill"></div>
      
      `
    },
    {
      heading: "11.4 Workshop Golden Rules & Exam Traps",
      html: `

        <div class="callout warn">
          <div class="callout-title">⚠️ ये 5 गलतियाँ एग्जाम व वर्कशॉप में कभी न करें!</div>
          <ul>
            <li><strong>Reamer Rule:</strong> रीमर को हमेशा केवल <strong>Clockwise</strong> घुमाएँ — निकालते समय भी कभी उल्टा (Anti-clockwise) न घुमाएँ!</li>
            <li><strong>Tapping Rule:</strong> हर <code>1/2</code> चक्कर आगे घुमाने के बाद <code>1/4</code> चक्कर पीछे घुमाकर चिप्स तोड़ें; <strong>Cast Iron की टैपिंग व रीमिंग सूखी (Dry)</strong> करें!</li>
            <li><strong>Drill Drift:</strong> स्पिंडल से टेपर शैंक ड्रिल निकालने हेतु हमेशा <strong>Drill Drift</strong> (नीचे लकड़ी का तख्ता रखकर) उपयोग करें, हथौड़े से न ठोकें।</li>
            <li><strong>Die Nut का काम:</strong> Die Nut नई थ्रेड काटने के लिए नहीं, बल्कि खराब/जंग लगी पुरानी थ्रेड सुधारने (Reconditioning) हेतु होती है।</li>
            <li><strong>Oversized Hole कारण:</strong> यदि ड्रिल की दोनों कटिंग लिप्स की लंबाई या कोण असमान हो, तो छेद अपने साइज से बड़ा (Oversize) बनता है।</li>
          </ul>
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "11.1",
      title: "11.1 Drilling Machines, Twist Drill (भाग, कोण), Holding Devices व RPM (NIMI Ex. 1.2.38 & 1.5.61–65, 72–73)",
      summary: "Sensitive/Pillar/Radial Drilling, Twist Drill के भाग/कोण (118°, 8–12°, Helix H/N/S), Chuck vs Morse Taper Sleeve/Drift, Cutting Speed/RPM, Drill Troubles व Number/Letter Drills.",
      sections: [
        {
          heading: "Drilling Machines के 3 मुख्य प्रकार व Drill Holding Devices",
          html: `

            <p>वर्कशॉप में धातु पर बेलनाकार छेद (Hole) करने के लिए जॉब के आकार और छेद के व्यास के अनुसार मुख्य रूप से तीन प्रकार की ड्रिलिंग मशीनें उपयोग की जाती हैं:</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_sensitive_bench.png" alt="NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine — हल्के कार्य (12.5 mm तक) के मुख्य भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_sensitive_bench.png', 'NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine — हल्के कार्य (12.5 mm तक) के मुख्य भाग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine — हल्के कार्य (12.5 mm तक) के मुख्य भाग</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Sensitive Bench Drilling Machine</div>
              <p>यह मशीन वर्कबेंच पर कसी जाती है और इसमें ऑपरेटर <strong>Feed Handle</strong> के जरिए हाथ से दबाव डालकर कटिंग को महसूस (Sense) कर सकता है (<code>12.5 mm</code> व्यास तक के छोटे छेदों हेतु):</p>
              <ul>
                <li><strong>Belt Guard व Driving Motor:</strong> पीछे लगी मोटर से Stepped Cone Pulley द्वारा बेल्ट चलती है, जिसे ऊपर <em>Belt Guard</em> ढँकता है (बेल्ट बदलकर RPM कम-ज्यादा करते हैं)।</li>
                <li><strong>Feed Handle व Depth Gauge Stop:</strong> तीन-हैंडल वाले लीवर से स्पिंडल नीचे आता है; बाईं ओर लगा <em>Depth Gauge and Stop</em> ब्लाइंड होल की सटीक गहराई तय करता है।</li>
                <li><strong>Chuck व Spindle Axis:</strong> स्पिंडल के सिरे पर 3-जॉ चक लगा है जो सीधी ऊर्ध्वाधर अक्ष पर घूमता है।</li>
                <li><strong>Work Table, Clamping व Tilting Lever:</strong> <em>Column</em> पर सरकने वाली टेबल में T-slots बने हैं; <em>Table Clamping Lever</em> से ऊँचाई लॉक होती है और नीचे लगे <em>Table Tilting Lever</em> से टेबल को कोण पर झुकाया जा सकता है।</li>
                <li><strong>Base:</strong> भारी कास्ट आयरन का आधार जिस पर पूरी मशीन टिकी है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_pillar.png" alt="NIMI चित्र: Pillar Drilling Machine — फर्श पर स्थापित मध्यम व भारी ड्रिलिंग मशीन" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_pillar.png', 'NIMI चित्र: Pillar Drilling Machine — फर्श पर स्थापित मध्यम व भारी ड्रिलिंग मशीन')"><div class="diagram-caption">NIMI चित्र: Pillar Drilling Machine — फर्श पर स्थापित मध्यम व भारी ड्रिलिंग मशीन</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Pillar / Upright Drilling Machine</div>
              <p>यह <strong>Bench Drilling</strong> का बड़ा और शक्तिशाली रूप है जो सीधे फर्श (Floor) पर लगे भारी <strong>Base</strong> पर खड़ी होती है (<code>12.5 mm</code> से बड़े छेदों हेतु):</p>
              <ul>
                <li><strong>Base व Column:</strong> चौड़े बेस में T-slots होते हैं ताकि बहुत ऊँचे जॉब पर टेबल हटाकर सीधे बेस पर भी ड्रिलिंग हो सके; लंबा गोलाकार <em>Column</em> पूरी मशीन को सहारा देता है।</li>
                <li><strong>Motor व Motor Control:</strong> ऊपर की ओर मोटर व सामने <em>Motor Control</em> स्विच बॉक्स लगा है; <em>Belt Guard</em> के अंदर बेल्ट व गियर ड्राइव सुरक्षित रहती है।</li>
                <li><strong>Work Table व Feed Handle:</strong> <em>Work Table</em> कॉलम के चारों ओर घूम सकती है और बड़े मॉडल में Rack &amp; Pinion से ऊपर-नीचे होती है; दाईं ओर <em>Feed Handle</em> से फीड दी जाती है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_radial.png" alt="NIMI चित्र: Radial Drilling Machine — बड़े व भारी जॉब के लिए घूमने वाला Radial Arm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_radial.png', 'NIMI चित्र: Radial Drilling Machine — बड़े व भारी जॉब के लिए घूमने वाला Radial Arm')"><div class="diagram-caption">NIMI चित्र: Radial Drilling Machine — बड़े व भारी जॉब के लिए घूमने वाला Radial Arm</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Radial Drilling Machine</div>
              <p>जब जॉब इतना भारी व बड़ा हो कि उसे बार-बार सरकाना मुश्किल हो, तब जॉब को स्थिर रखकर ड्रिल स्पिंडल को ही उसके ऊपर घुमाया जाता है:</p>
              <ul>
                <li><strong>Pillar व Radial Arm:</strong> मजबूत ऊर्ध्वाधर <em>Pillar</em> पर एक लंबी क्षैतिज भुजा (<em>Radial Arm</em>) लगी होती है जो पिलर के चारों ओर घूम सकती है और ऊपर-नीचे उठ सकती है।</li>
                <li><strong>Spindle Head व Spindle:</strong> मोटर युक्त <em>Spindle Head</em> रेडियल आर्म की गाइडवे पर आगे-पीछे सरक सकता है — इससे एक ही सेटिंग में भारी जॉब पर कहीं भी छेद किया जा सकता है।</li>
                <li><strong>Base (T-Slotted Box Table सहित):</strong> भारी बेस पर कई स्लॉटेड बॉक्स टेबल रखी होती हैं जिन पर बड़े जॉब कसे जाते हैं।</li>
              </ul>
            </div>
            <ul>
              <li><strong>Gang &amp; Multiple Spindle Machines:</strong> मास-प्रोडक्शन में एक ही जॉब पर लगातार अलग-अलग ऑपरेशन (जैसे Drilling → Reaming → Countersinking) या एक साथ कई छेद करने हेतु उपयोग होती हैं।</li>
            </ul>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_chuck_arbor.png" alt="NIMI चित्र (Ex. 1.5.63–65): (B) Morse Taper Arbor और (A) 3-Jaw Drill Chuck व Key" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_chuck_arbor.png', 'NIMI चित्र (Ex. 1.5.63–65): (B) Morse Taper Arbor और (A) 3-Jaw Drill Chuck व Key')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.63–65): (B) Morse Taper Arbor और (A) 3-Jaw Drill Chuck व Key</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>13 mm व्यास तक की Straight Shank Drill</strong> को पकड़ने के लिए <strong>Drill Chuck (A)</strong> का उपयोग होता है। इसके अंदर तीन एकसमान <strong>Jaws</strong> होते हैं जिन्हें <strong>Key</strong> (दाँतेदार बेवल पिनियन वाली चाबी) घुमाकर एक साथ खोला या कसा जाता है। चक के ऊपरी छेद में ऊपर दिखाया गया <strong>Arbor (B)</strong> लगता है — इस आर्बर के निचले छोटे सिरे पर चक बॉडी में बैठने वाला टेपर और ऊपरी लंबे भाग पर मशीन स्पिंडल में बैठने वाला <strong>Morse Taper</strong> (सिरे पर Tang सहित) बना होता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_drift_sleeve.png" alt="NIMI चित्र: Drill Drift की मदद से स्पिंडल से टेपर शैंक ड्रिल/आर्बर निकालना (नीचे लकड़ी का तख्ता अनिवार्य)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_drift_sleeve.png', 'NIMI चित्र: Drill Drift की मदद से स्पिंडल से टेपर शैंक ड्रिल/आर्बर निकालना (नीचे लकड़ी का तख्ता अनिवार्य)')"><div class="diagram-caption">NIMI चित्र: Drill Drift की मदद से स्पिंडल से टेपर शैंक ड्रिल/आर्बर निकालना (नीचे लकड़ी का तख्ता अनिवार्य)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>13 mm से बड़ी Taper Shank Drill</strong> में <strong>Morse Taper (MT1 से MT5 — Self-holding Taper)</strong> होता है जो सीधे स्पिंडल या <em>Sleeve</em> (छोटी ड्रिल हेतु) / <em>Socket</em> (बड़ी ड्रिल हेतु) में कसकर बैठ जाता है। इसे निकालने के लिए दाईं ओर दिखाया गया पच्चड़ जैसा चपटा औज़ार <strong>Drill Drift</strong> स्पिंडल के स्लॉट में डालकर ऊपर से हल्की चोट मारते हैं (तीर का निशान ऊपर की ओर ड्राफ्ट/ड्रिल के निकलने की स्थिति दर्शाता है)। ध्यान दें कि नीचे मशीन टेबल पर <strong>Wooden Plank (लकड़ी का तख्ता)</strong> रखा है ताकि गिरने पर ड्रिल की धार और मशीन की टेबल दोनों सुरक्षित रहें!</p>
          
          `
        },
        {
          heading: "Twist Drill के भाग, कोण (Point/Clearance/Helix), Number/Letter Drills व Defects",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/twist_drill.jpg" alt="चित्र: Taper Shank Twist Drill के संपूर्ण भाग, End View व Lip Clearance View" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/twist_drill.jpg', 'चित्र: Taper Shank Twist Drill के संपूर्ण भाग, End View व Lip Clearance View')"><div class="diagram-caption">चित्र: Taper Shank Twist Drill के संपूर्ण भाग, End View व Lip Clearance View</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपरी मुख्य चित्र में <strong>Tang</strong>, <strong>Morse Taper Shank</strong>, <strong>Neck</strong>, <strong>Fluted Body</strong> (Flutes, Margin, Land, Body Clearance) तथा नोक पर <strong>Point Angle (118°)</strong> दिखाया गया है। नीचे बाईं ओर <strong>End View</strong> में <em>Dead Centre / Chisel Edge</em>, <em>Cutting Lip</em>, <em>Web Thickness</em>, <em>Margin</em> व <em>Body Clearance</em> स्पष्ट दिखते हैं, जबकि दाईं ओर <strong>Lip Clearance View</strong> में कटिंग लिप के पीछे <code>8°–12°</code> का ढलान (Flank Relief) दिखाया गया है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_twist_parts.png" alt="NIMI चित्र (Ex. 1.5.61): Twist Drill के मुख्य भाग व ज़ूम किए हुए सिरे (Tip) के अवयव" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_twist_parts.png', 'NIMI चित्र (Ex. 1.5.61): Twist Drill के मुख्य भाग व ज़ूम किए हुए सिरे (Tip) के अवयव')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.61): Twist Drill के मुख्य भाग व ज़ूम किए हुए सिरे (Tip) के अवयव</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: NIMI Twist Drill के 7 मुख्य भाग</div>
              <ul>
                <li><strong>Tang:</strong> शैंक के सबसे ऊपरी सिरे पर चपटा भाग, जो स्पिंडल स्लॉट में फँसकर ड्राइव लेता है और <em>Drill Drift</em> से निकालने के काम आता है।</li>
                <li><strong>Taper Shank:</strong> Morse Taper वाला भाग जो स्पिंडल या स्लीव में Self-holding फिट बनाता है।</li>
                <li><strong>Flute (नालियाँ):</strong> बॉडी पर बनी सर्पिल नालियाँ — ये <strong>चिप्स बाहर निकालती</strong> हैं, <strong>कूलैंट नीचे पहुँचाती</strong> हैं और आगे <strong>Cutting Edge</strong> बनाती हैं।</li>
                <li><strong>Margin (मार्जिन):</strong> फ्लूट के किनारे चमकीली पतली पट्टी जो छेद का <strong>सही व्यास व गाइड</strong> बनाए रखती है।</li>
                <li><strong>Lip (Cutting Edge):</strong> नीचे ज़ूम किए गोले में दिखने वाली दो तेज धारें जो धातु काटती हैं।</li>
                <li><strong>Dead Centre (Chisel Edge):</strong> बीच का वह छोटा सपाट जोड़ जहाँ दोनों फ्लूट का <em>Web</em> मिलता है — यह काटता नहीं बल्कि धातु को दबाकर रास्ता बनाता है।</li>
                <li><strong>Heel:</strong> कटिंग एज के पीछे फ्लैंक का निचला पिछला किनारा।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_helix_types.png" alt="NIMI चित्र (Ex. 1.5.62): ISI मानक के 3 Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_helix_types.png', 'NIMI चित्र (Ex. 1.5.62): ISI मानक के 3 Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.62): ISI मानक के 3 Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> तीनों चित्र (Fig 2, Fig 3, Fig 4) ड्रिल की अक्ष और फ्लूट की तिरछी रेखा के बीच का <strong>Helix (Rake) Angle</strong> दिखाते हैं। यही तय करता है कि किस धातु पर कौन-सी ड्रिल चलेगी:</p>
            <ul>
              <li><strong>Type H (Fig 2 — <code>10°–13°</code> Slow Helix):</strong> कम घुमाव वाली फ्लूट — <strong>कठोर व भंगुर धातुओं</strong> (जैसे Brass, Bronze, Cast Iron, Bakelite) के लिए ताकि ड्रिल धातु में फँसे (Dig in) नहीं।</li>
              <li><strong>Type N (Fig 3 — <code>18°–30°</code> Normal Helix):</strong> मध्यम घुमाव — सामान्य <strong>Mild Steel व Low Carbon Steel</strong> कार्यों के लिए।</li>
              <li><strong>Type S (Fig 4 — <code>35°–40°</code> Quick Helix):</strong> अधिक घुमाव वाली फ्लूट — <strong>नरम व लचीली धातुओं</strong> (जैसे Aluminium, Copper) से लंबे चिप्स तेज़ी से बाहर फेंकने के लिए।</li>
            </ul>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_clearance_angle.png" alt="NIMI चित्र: Lip Clearance Angle (8°–12°) — कटिंग एज के पीछे दिया जाने वाला रिलीफ" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_clearance_angle.png', 'NIMI चित्र: Lip Clearance Angle (8°–12°) — कटिंग एज के पीछे दिया जाने वाला रिलीफ')"><div class="diagram-caption">NIMI चित्र: Lip Clearance Angle (8°–12°) — कटिंग एज के पीछे दिया जाने वाला रिलीफ</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ड्रिल के शीर्ष बिंदु पर क्षैतिज संदर्भ रेखा (Perpendicular reference line) और कटिंग लिप के पीछे की ढलान (Flank) के बीच बना कोण <strong>Lip Clearance Angle (<code>8°–12°</code>)</strong> दिखाया गया है। यह रिलीफ इसलिए जरूरी है ताकि ड्रिल का पिछला भाग छेद की तली से रगड़ न खाए और कटिंग लिप आसानी से धातु में घुस सके (कम होने पर ड्रिल रगड़ खाकर गर्म होगी; बहुत अधिक होने पर कटिंग एज कमजोर होकर टूट जाएगी)।</p>

            ${window.ITI_DIAGRAMS.twist_drill}
            <ul>
              <li><strong>Point Angle (शंकु कोण):</strong> सामान्य Mild Steel = <strong>118°</strong> | कठोर स्टील/SS = <code>135°–140°</code> | नरम तांबा/प्लास्टिक = <code>90°–100°</code> | लकड़ी/फाइबर = <code>60°</code>।</li>
              <li><strong>Number व Letter Drills (NIMI Ex. 1.5.72–73):</strong> मानक mm के बीच के विशेष/टैपिंग साइज हेतु उपयोग होते हैं। <em>Number (Wire Gauge) Series:</em> <strong>#1 (सबसे बड़ा 5.791 mm) से #80 (सबसे छोटा 0.35 mm)</strong> | <em>Letter Series:</em> <strong>A (सबसे छोटा 5.944 mm) से Z (सबसे बड़ा 10.490 mm)</strong> — दोनों की जाँच <strong>Drill Gauge</strong> से करते हैं।</li>
            </ul>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_troubles.png" alt="NIMI चित्र (Ex. 1.5.72): ड्रिल ग्राइंडिंग दोष — Unequal Lip Length से छेद का बड़ा (Oversized) बनना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_troubles.png', 'NIMI चित्र (Ex. 1.5.72): ड्रिल ग्राइंडिंग दोष — Unequal Lip Length से छेद का बड़ा (Oversized) बनना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.72): ड्रिल ग्राइंडिंग दोष — Unequal Lip Length से छेद का बड़ा (Oversized) बनना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर ठोस रेखा और नीचे डैश रेखा (Dashed outline) से तुलना दिखाई गई है कि जब ग्राइंडिंग करते समय एक कटिंग लिप दूसरी से लंबी (<strong>Unequal Lip Length</strong>) बन जाती है, तो ड्रिल का Chisel Edge बीच से खिसक जाता है। घूमते समय लंबी लिप अधिक त्रिज्या पर काटती है, जिससे छेद अपने निर्धारित व्यास से <strong>बड़ा (Oversized)</strong> व खुरदुरा बनता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q165.png" alt="NCVT PYQ चित्र: ड्रिल पॉइंट केंद्र में न होना (Drill Point Not in Centre) — जिससे Oversized Hole बनता है" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q165.png', 'NCVT PYQ चित्र: ड्रिल पॉइंट केंद्र में न होना (Drill Point Not in Centre) — जिससे Oversized Hole बनता है')"><div class="diagram-caption">NCVT PYQ चित्र: ड्रिल पॉइंट केंद्र में न होना (Drill Point Not in Centre) — जिससे Oversized Hole बनता है</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस परीक्षा चित्र में बीच की केंद्र रेखा (Centre line) के ठीक सामने ड्रिल का नुकीला पॉइंट नहीं है — वह केंद्र से दाईं या बाईं ओर खिसका हुआ दिख रहा है (असमान लिप लंबाई/कोण के कारण)। इससे ड्रिल जॉब की V-नाली में घूमते समय कंपन (Wobble) करती है और <strong>Oversized Hole</strong> बनाती है (NCVT PYQ उत्तर: <em>Drill point not in the centre</em>)।</p>

            <div class="callout formula">
              <div class="callout-title">📐 Cutting Speed, RPM व Solved Numerical</div>
              <p><code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>N = (V × 1000) / (π × D)</code> (RPM) | (HSS में Mild Steel हेतु <code>V ≈ 20–30 m/min</code>, Aluminium हेतु <code>75–100 m/min</code>)।<br/>
              <em>उदाहरण:</em> यदि <code>D = 14 mm</code> और <code>V = 22 m/min</code> हो, तो <code>N = (22 × 1000) / ((22/7) × 14) = 22000 / 44 = <strong>500 RPM</strong></code>।</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "11.2",
      title: "11.2 Allied Operations (Countersinking, Counterboring, Spot Facing) व Reaming (NIMI Ex. 1.5.66–67)",
      summary: "Countersinking (75°/80°/90°/120°), Counterboring (Allen Bolt + Pilot), Spot Facing, Reamer ज्यामिति (Negative Rake), Hand/Machine Reamers व Reaming Drill Size (Reamed − (U+O)).",
      sections: [
        {
          heading: "Countersinking, Counterboring और Spot Facing में अंतर",
          html: `

            <p>छेद ड्रिल करने के बाद स्क्रू/बोल्ट हेड को बैठाने या सतह समतल करने के लिए 3 प्रमुख सहयोगी क्रियाएँ (Allied Operations) की जाती हैं:</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_countersinking.png" alt="NIMI चित्र (Ex. 1.5.66): Countersinking — शंक्वाकार मुँह बनाकर स्क्रू सिर को सतह के बराबर बैठाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_countersinking.png', 'NIMI चित्र (Ex. 1.5.66): Countersinking — शंक्वाकार मुँह बनाकर स्क्रू सिर को सतह के बराबर बैठाना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.66): Countersinking — शंक्वाकार मुँह बनाकर स्क्रू सिर को सतह के बराबर बैठाना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> दाईं ओर कई कटिंग दाँतों वाला <strong>शंक्वाकार (Conical) Countersink कटर</strong> पहले से बने छेद के मुँह को तिरछा (Bevelled) काटता दिख रहा है। बाईं ओर ऊपर <strong>Countersunk Flat-Head Screw</strong> उस शंक्वाकार सीट में बैठता हुआ और नीचे बिल्कुल <strong>सतह के समतल (Flush)</strong> बैठने के बाद की स्थिति दिखाई गई है। उपयोग अनुसार इसके कोण: <strong>75°</strong> (रिवेट), <strong>80°</strong> (Self-tapping screw), <strong>90°</strong> (Countersunk screw व Deburring), <strong>120°</strong> (टैपिंग से पहले मुँह चम्फर करने हेतु)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_counterboring.png" alt="NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान (Counterboring) बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_counterboring.png', 'NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान (Counterboring) बनाना')"><div class="diagram-caption">NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान (Counterboring) बनाना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर सीधा शैंक, बीच में कई दाँतों वाला बेलनाकार कटर और सबसे नीचे एक बिना दाँतों वाला बेलनाकार <strong>Guide Pilot</strong> दिख रहा है। यह पायलट पहले से ड्रिल किए गए छेद में जाकर टूल को सीधा केंद्र में रखता है, जबकि कटर छेद के ऊपरी हिस्से को फ्लैट-बॉटम बेलनाकार रूप में बड़ा कर देता है। दाईं ओर तैयार <strong>COUNTER BORING</strong> सीट में Cheese-head / <strong>Allen Socket Head Bolt</strong> सतह के अंदर छिपा हुआ दिखाया गया है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_spot_facing.png" alt="NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट या वॉशर के लिए उथली सपाट गोल सीट" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_spot_facing.png', 'NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट या वॉशर के लिए उथली सपाट गोल सीट')"><div class="diagram-caption">NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट या वॉशर के लिए उथली सपाट गोल सीट</div></div>
            <p><strong>चित्र में क्या देखें:</strong> कास्टिंग या फोर्जिंग के कोने जैसी खुरदुरी व असमतल सतह पर बने छेद के चारों ओर केवल बहुत ही कम गहराई की एक <strong>समतल गोलाकार सीट (Flat circular pad)</strong> बनी दिख रही है। इसे <em>Spot Facer / Fly Cutter</em> से बनाते हैं ताकि बोल्ट का सिर, नट या वॉशर तिरछा न बैठे और पूरा संपर्क बनाए रखे।</p>

            ${window.ITI_DIAGRAMS.drill_operations_tap_set}
            <div class="table-wrap">
              <table>
                <thead><tr><th>ऑपरेशन</th><th>टूल व आकार</th><th>मुख्य कोण व उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>Countersinking</strong></td><td>Multi-flute Countersink (कोन आकार)</td><td><strong>75°</strong> (रिवेट), <strong>80°</strong> (Self-tapping screw), <strong>90°</strong> (Countersunk screw व Deburring), <strong>120°</strong> (टैपिंग से पहले मुँह चम्फर करने हेतु)।</td></tr>
                  <tr><td><strong>Counterboring</strong></td><td>Counterbore (आगे गाइड हेतु <strong>Pilot</strong> लगा होता है)</td><td>छेद का ऊपरी भाग बेलनाकार (Flat bottom) बड़ा करना ताकि <strong>Allen Bolt / Socket Head Screw</strong> अंदर छिप जाए।</td></tr>
                  <tr><td><strong>Spot Facing</strong></td><td>Spot Facer / Fly Cutter</td><td>कास्टिंग की खुरदुरी सतह पर उथली समतल गोल सीट बनाना ताकि नट व वॉशर तिरछे न बैठें।</td></tr>
                </tbody>
              </table>
            </div>
          
          `
        },
        {
          heading: "Reaming: Reamer के प्रकार, ज्यामिति व Drill Size गणना (NIMI Ex. 1.5.67)",
          html: `

            <p><strong>Reaming</strong> पहले से ड्रिल किए छेद को सटीक साइज (सामान्यतः <code>H7</code> टॉलरेंस) और शीशे जैसी चिकनी फिनिश देने की क्रिया है। टू-पीस रीमर का कटिंग भाग <strong>HSS</strong> व शैंक <strong>Carbon Steel</strong> (बट-वेल्डेड) का होता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_reamer_geometry.png" alt="NIMI चित्र (Ex. 1.5.67): Reamer के दाँते का क्रॉस-सेक्शन — Margin, Flank, Face, Negative Rake Angle व Heel" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_reamer_geometry.png', 'NIMI चित्र (Ex. 1.5.67): Reamer के दाँते का क्रॉस-सेक्शन — Margin, Flank, Face, Negative Rake Angle व Heel')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.67): Reamer के दाँते का क्रॉस-सेक्शन — Margin, Flank, Face, Negative Rake Angle व Heel</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Reamer Tooth के मुख्य भाग</div>
              <ul>
                <li><strong>Face व Negative Rake Angle:</strong> ध्यान से देखें — दाँते का आगे का <em>Face</em> केंद्र से जाने वाली त्रिज्या रेखा (Radial centre line) से <strong>पीछे की ओर झुका</strong> है, जिसे <strong>Negative Rake Angle</strong> कहते हैं! यही रीमर को धातु में धँसने से रोकता है और चमकदार फिनिश देता है।</li>
                <li><strong>Margin:</strong> दाँते के ऊपरी सिरे की पतली पट्टी जो होल के सटीक व्यास को नियंत्रित व गाइड करती है।</li>
                <li><strong>Flank व Heel:</strong> मार्जिन के पीछे ढलान वाली सतह <em>Flank</em> है (रिलीफ देने हेतु) और उसके पीछे का कोना <em>Heel</em> है।</li>
                <li><strong>Flute:</strong> दो दाँतों के बीच की गहरी नाली जिससे बारीक चिप्स बाहर निकलते हैं और कूलैंट अंदर जाता है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_hand_reamer_taper_lead.png" alt="NIMI चित्र: Hand Reamer का Taper Lead व Taper Lead Angle (सीधे प्रवेश हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_hand_reamer_taper_lead.png', 'NIMI चित्र: Hand Reamer का Taper Lead व Taper Lead Angle (सीधे प्रवेश हेतु)')"><div class="diagram-caption">NIMI चित्र: Hand Reamer का Taper Lead व Taper Lead Angle (सीधे प्रवेश हेतु)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> दाईं ओर वर्गाकार सिरा (Square tang — टैप रिंच में पकड़ने हेतु) और बाईं ओर के ज़ूम गोले में रीमर के शुरुआती सिरे पर बनी हल्की तिरछी ढलान <strong>Taper Lead</strong> व <strong>Taper Lead Angle</strong> दिखाई गई है। इस टेपर लीड के कारण हैंड रीमर पहले से बने छेद में बिना तिरछा हुए आसानी से प्रवेश करता है और धीरे-धीरे कटिंग शुरू करता है।</p>

            <ul>
              <li><strong>Reamer की खास विशेषताएँ:</strong> इसके दाँतों में थोड़ा <strong>Negative Rake Angle</strong> व <strong>असमान स्पेसिंग (Uneven spacing)</strong> रखी जाती है ताकि रीमिंग में <strong>Chattering (कंपन)</strong> न हो! <em>Helical fluted reamer</em> में <strong>Left-Hand Helix</strong> होता है जो की-वे (Slot) वाले छेदों पर भी स्मूथ कट देता है।</li>
              <li><strong>Taper Pin Reamer:</strong> <code>1 : 50</code> के मानक टेपर में (Taper pin लगाने हेतु)।</li>
              <li><strong>Reaming Drill Size सूत्र (NIMI Table 1):</strong> <code>Drill Size = Reamed Size − (Undersize + Oversize)</code>, जहाँ ड्रिल का <code>Oversize = 0.05 mm</code> तथा <code>Undersize</code>: &lt;5 mm हेतु <code>0.1–0.2</code>, 5–20 mm हेतु <code>0.2–0.3</code>, 21–50 mm हेतु <code>0.3–0.5</code>।<br/>
              <em>उदाहरण:</em> <code>10 mm</code> रीमर हेतु ड्रिल साइज = <code>10 − (0.2 + 0.05) = <strong>9.75 mm</strong></code>।</li>
              <li><strong>चलाने का नियम:</strong> रीमर की RPM ड्रिल से <strong>आधी</strong> पर Feed अधिक रखें; हमेशा केवल <strong>Clockwise</strong> घुमाएँ (बाहर निकालते समय भी कभी उल्टा न घुमाएँ!)। यदि रीम्ड होल छोटा (Undersize) बने, तो समझें रीमर घिस (Worn out) गया है!</li>
            </ul>
          
          `
        }
      ]
    },
    {
      id: "11.3",
      title: "11.3 Hand & Machine Taps, Tap Drill Size (TDS) व Broken Tap/Stud Removal (NIMI Ex. 1.2.39–41 & 1.5.68–70)",
      summary: "Hand Tap सेट (1st/2nd/3rd रिंग पहचान), Machine Taps (Gun/Helical/Fluteless), Rake Angles (3°/12°/20°), Tap Wrenches, TDS (D−P) न्यूमेरिकल व टूटा टैप/स्टड निकालना.",
      sections: [
        {
          heading: "Hand Taps, Machine Taps व Tap Wrenches (NIMI Ex. 1.2.39 & 1.5.68–70)",
          html: `

            <p>होल के अंदर आंतरिक चूड़ी (Internal Thread) काटने के लिए <strong>Hand Tap</strong> का सेट उपयोग किया जाता है, जिसमें तीन टैप क्रम से चलाए जाते हैं:</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_set.png" alt="NIMI चित्र (Ex. 1.2.39): 3 Hand Taps का सेट — Taper (~4°), Second (~10°) व Bottoming (~20°) व शैंक रिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_set.png', 'NIMI चित्र (Ex. 1.2.39): 3 Hand Taps का सेट — Taper (~4°), Second (~10°) व Bottoming (~20°) व शैंक रिंग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.39): 3 Hand Taps का सेट — Taper (~4°), Second (~10°) व Bottoming (~20°) व शैंक रिंग</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: 3 Hand Taps की पहचान व Chamfer Angle</div>
              <p>नीचे दिए क्रॉस-सेक्शन में प्रत्येक टैप की शुरुआती टेपर/चम्फर ढलान का कोण स्पष्ट दिखता है और शैंक पर पहचान हेतु रिंग बनी हैं:</p>
              <ul>
                <li><strong>बायाँ — Taper / First Tap (1 Ring):</strong> आगे की 6–10 थ्रेड्स <code>≈4°</code> के हल्के कोण पर चम्फर होती हैं — यह छेद में सीधा घुसकर थ्रेड काटने की शुरुआत करता है।</li>
                <li><strong>मध्य — Intermediate / Second Tap (2 Rings):</strong> आगे की 3–4 थ्रेड्स <code>≈10°</code> पर चम्फर होती हैं — यह थ्रेड को आगे बढ़ाकर फिनिश करता है।</li>
                <li><strong>दायाँ — Bottoming / Plug Tap (3 Rings):</strong> केवल 1–2 थ्रेड्स <code>≈20°</code> पर चम्फर होती हैं — इसका उपयोग <strong>Blind Hole</strong> के बिल्कुल निचले तल तक पूरी थ्रेड काटने हेतु होता है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_parts.png" alt="NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग, Cross-Section कोण व Full Relief बनाम No Relief" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_parts.png', 'NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग, Cross-Section कोण व Full Relief बनाम No Relief')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग, Cross-Section कोण व Full Relief बनाम No Relief</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Hand Tap की पूरी ज्यामिति</div>
              <ul>
                <li><strong>लंबाई के भाग (ऊपर बीच में):</strong> बाएँ से दाएँ — <em>Driving Square</em> (Size &amp; Length of Square), <em>Shank Dia</em>, <em>Recess Dia</em>, <em>Flute Length</em>, <em>Thread Length</em>, <em>Chamfer Length</em> व <em>Chamfer Angle</em>, तथा सिरों पर <em>Internal/External Centre</em> व <em>Point Dia</em>।</li>
                <li><strong>दाईं ओर का क्रॉस-सेक्शन:</strong> चार फ्लूट के बीच का केंद्र <em>Web Dia</em>, कटिंग किनारा <em>Face</em>, पिछला कोना <em>Heel</em>, मोटाई <em>Land Width</em>, आगे का कोण <em>Radial Rake Angle</em>, व पीछे रगड़ कम करने वाले <em>Relief Angle</em> व <em>Chamfer Relief</em>।</li>
                <li><strong>नीचे के दो चित्र (No Relief बनाम Full Relief):</strong> <em>No Relief</em> वाले टैप का Land बिना ढलान का (Unrelieved) होता है जिससे घर्षण अधिक होता है; जबकि <em>Full Relief</em> में कटिंग एज के ठीक बाद से पीछे <em>Heel</em> तक सतह नीचे दबी (Relieved) होती है ताकि टैप कम बल में साफ कटे और फँसे नहीं।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_wrenches.png" alt="NIMI चित्र (Ex. 1.5.70): Fig 2 में T-Handle Tap Wrench व Fig 3 में Solid Tap Wrench" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_wrenches.png', 'NIMI चित्र (Ex. 1.5.70): Fig 2 में T-Handle Tap Wrench व Fig 3 में Solid Tap Wrench')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.70): Fig 2 में T-Handle Tap Wrench व Fig 3 में Solid Tap Wrench</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर <strong>Fig 2</strong> में <strong>T-Handle Tap Wrench</strong> दिखाया गया है जिसके निचले हिस्से में नर्ल्ड चक स्लीव (Knurled chuck sleeve) के अंदर 2 जबड़े (Jaws) टैप के वर्गाकार सिरे को पकड़ते हैं (नीचे उसका फ्रंट व्यू वर्गाकार ग्रिप दिखाता है) और ऊपर स्लाइड होने वाला T-हैंडल तंग जगहों पर आसानी से घूमता है। नीचे <strong>Fig 3</strong> में <strong>Solid Tap Wrench</strong> है जिसके बीच के गोलाकार ब्लॉक में अलग-अलग साइज के दो वर्गाकार छेद बने हैं — निश्चित साइज होने के कारण इसमें अत्यधिक बल से छोटा टैप टूटने का खतरा कम रहता है।</p>

            <ul>
              <li><strong>Machine Taps के प्रकार:</strong> <em>Gun Tap / Spiral Pointed Tap</em> (चिप्स को आगे की ओर धकेलता है — Through holes हेतु), <em>Helical/Spiral Fluted Tap</em> (चिप्स को ऊपर बाहर लाता है — Blind/Keyway holes हेतु), <em>Fluteless / Thread Forming Tap</em> (बिना चिप्स बनाए नरम Cu/Al/Brass में थ्रेड दबाकर बनाता है)।</li>
              <li><strong>धातु के अनुसार Tap Rake Angle (NIMI):</strong> Hard/Brittle (Cast Iron) = <strong>3°</strong> | Normal (Mild Steel) = <strong>12°</strong> | Soft (Aluminium/Copper) = <strong>20°</strong>।</li>
              <li><strong>Bar Type Adjustable Tap Wrench:</strong> बड़े टैप व खुली जगहों पर दो हाथों से संतुलित बल लगाने हेतु उपयोग होता है।</li>
            </ul>
          
          `
        },
        {
          heading: "Tap Drill Size (TDS) गणना व Broken Tap/Stud निकालने की विधियाँ",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_ezy_out_extractor.png" alt="NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Extractor) द्वारा टूटा टैप या स्टड निकालना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_ezy_out_extractor.png', 'NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Extractor) द्वारा टूटा टैप या स्टड निकालना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Extractor) द्वारा टूटा टैप या स्टड निकालना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> छेद के भीतर टूटे हुए हिस्से (<strong>BROKEN TAP / STUD</strong>) के केंद्र में पहले एक छोटा पायलट होल ड्रिल किया गया है। उसमें टेपर आकार वाला <strong>EZY-OUT EXTRACTOR</strong> डाला गया है जिस पर <strong>उल्टी (Left-Hand Spiral)</strong> नालियाँ बनी हैं। ऊपर दो मुड़े हुए तीर दिखाते हैं कि हैंडल को <strong>Anti-clockwise (बाएँ)</strong> घुमाने पर इसकी उल्टी सर्पिल धारें टूटे हिस्से में और गहराई से धँसकर पकड़ बनाती हैं और टूटे स्टड/टैप को घुमाकर बाहर निकाल लाती हैं।</p>

            <div class="callout formula">
              <div class="callout-title">📐 Tap Drill Size (TDS) सूत्र — 100% Exam Numerical!</div>
              <ul>
                <li><strong>सैद्धांतिक 100% थ्रेड (Minor Dia):</strong> <code>Minor Dia = D − (2 × 0.6134 × P) = D − 1.2268 × P</code> (व्यावहारिक कार्य में 100% के बजाय <strong>~75% थ्रेड गहराई</strong> पर्याप्त व सुरक्षित होती है!)।</li>
                <li><strong>मानक वर्कशॉप सूत्र (Metric):</strong> <code>TDS = Major Diameter (D) − Pitch (P)</code><br/>
                <em>उदाहरण 1 (M10 × 1.5):</em> <code>10 − 1.5 = <strong>8.5 mm</strong></code> | <em>उदाहरण 2 (M16 × 2.0):</em> <code>16 − 2.0 = <strong>14.0 mm</strong></code>।</li>
                <li><strong>अनुमानित (Thumb Rule):</strong> <code>TDS ≈ 0.8 × D</code> | <strong>BSP Pipe Tap:</strong> आंतरिक पाइप थ्रेड समानांतर (Parallel) व बाहरी टेपर होती है; लीक रोकने हेतु <em>Hemp packing / PTFE tape</em> लगाते हैं।</li>
              </ul>
            </div>
            <ul>
              <li><strong>टैपिंग के नियम:</strong> हर <code>1/2</code> चक्कर आगे (Clockwise) के बाद <code>1/4</code> चक्कर पीछे घुमाकर चिप्स तोड़ें; Cast Iron की टैपिंग <strong>सूखी (Dry)</strong> करें।</li>
              <li><strong>टूटा टैप / स्टड निकालने के 5 तरीके (NIMI Ex. 1.5.70):</strong> (1) <em>Tap Extractor</em> (फ्लूट्स में फिंगर्स डालकर), (2) <em>Prick Punch</em> से फ्लूट पर झुकाकर एंटी-क्लॉकवाइज ठोकना, (3) <em>Annealing + Drilling + Ezy-Out Extractor</em> (स्टड के आधे व्यास का छेद करके Left-hand spiral <strong>Ezy-Out</strong> एंटी-क्लॉकवाइज घुमाना), (4) <em>Square Taper Punch</em> ठोककर स्पैनर से घुमाना, (5) कॉपर/Al में छोटा टैप फँसने पर <em>Dilute Nitric Acid (1 भाग एसिड : 5 भाग पानी — हमेशा पानी में एसिड मिलाएँ!)</em> या <em>Arc Welding / Spark Erosion</em>।</li>
            </ul>
            <div data-tool-widget="tap-drill"></div>
          
          `
        }
      ]
    },
    {
      id: "11.4",
      title: "11.4 Dies & Die Stock (बाहरी थ्रेड) व Screw Thread Elements/Forms (NIMI Ex. 1.5.68–69 & 1.5.71)",
      summary: "Circular Split Die (3-Screw Button Stock), Half Die, Die Nut, Blank Size (D−0.1P), 45° Chamfer, Thread Elements (Pitch/Lead/Flank) व 60°/55°/47.5°/29°/90°/45°/Knuckle Threads.",
      sections: [
        {
          heading: "Dies के प्रकार, Die Stock व Blank Size सूत्र (NIMI Ex. 1.5.71)",
          html: `

            <p><strong>Die (HSS निर्मित):</strong> गोल छड़ या पाइप पर बाहरी (External) थ्रेड काटने का औज़ार है, जिसे हाथ से घुमाने के लिए <strong>Die Stock</strong> में फँसाते हैं:</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_dies_stock.png" alt="NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_dies_stock.png', 'NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस <strong>Button Pattern Stock</strong> के दोनों ओर नर्ल्ड हैंडल और बीच के गोल पॉकेट में स्प्लिट डाई कसी है। ऊपर लगे <strong>3 स्क्रू</strong> का कार्य परीक्षा में खूब पूछा जाता है: बीच वाला <strong>Centre Screw</strong> डाई के स्लॉट में घुसकर उसे थोड़ा <em>फैलाता (Expand)</em> है (पहला हल्का कट लगाने हेतु), और दोनों <strong>Side Screws</strong> डाई को बाहर से दबाकर/लॉक करके थ्रेड की <em>सटीक अंतिम गहराई (Close/Adjust)</em> सेट करते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q95.png" alt="NCVT PYQ चित्र: Circular Split Die — स्लिट (Slot) और 4 चिप-क्लीयरेंस होल वाली डाई" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q95.png', 'NCVT PYQ चित्र: Circular Split Die — स्लिट (Slot) और 4 चिप-क्लीयरेंस होल वाली डाई')"><div class="diagram-caption">NCVT PYQ चित्र: Circular Split Die — स्लिट (Slot) और 4 चिप-क्लीयरेंस होल वाली डाई</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस गोलाकार डाई के ऊपरी हिस्से में एक खुला <strong>Split Slot</strong> दिख रहा है जिसके कारण इसका व्यास थोड़ा कम-ज्यादा किया जा सकता है। बाहरी किनारों पर बने कोन जैसे गड्ढे स्टॉक के स्क्रू बैठने के लिए हैं, और अंदर थ्रेड काटने वाले दाँतों के बीच 4 गोल छेद कटे हुए चिप्स को बाहर निकलने (Chip clearance) का रास्ता देते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q146.png" alt="NCVT PYQ चित्र: Half Die Stock — ऊपरी एडजस्टिंग स्क्रू के साथ Half Die (दो आधे टुकड़ों वाला जोड़ा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q146.png', 'NCVT PYQ चित्र: Half Die Stock — ऊपरी एडजस्टिंग स्क्रू के साथ Half Die (दो आधे टुकड़ों वाला जोड़ा)')"><div class="diagram-caption">NCVT PYQ चित्र: Half Die Stock — ऊपरी एडजस्टिंग स्क्रू के साथ Half Die (दो आधे टुकड़ों वाला जोड़ा)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस आयताकार फ्रेम वाले Die Stock के बीच में दो अलग-अलग आधे टुकड़ों से मिलकर बनी <strong>Half Die</strong> (NCVT PYQ उत्तर: <em>Half die</em>) कसी हुई है। ऊपर लगा लंबा एडजस्टिंग स्क्रू इन दोनों टुकड़ों के बीच की दूरी को नियंत्रित करके कई पास में मजबूत व गहरी थ्रेड काटने की सुविधा देता है (नोट: दोनों आधे भागों पर एक जैसा Serial No. होना जरूरी है)।</p>

            <ul>
              <li><strong>Adjustable Screw Plate Die:</strong> इसमें गाइड प्लेट व कॉलर स्क्रू लगा होता है जिससे बड़ी एडजस्टमेंट रेंज और सीधा अलाइनमेंट मिलता है।</li>
              <li><strong>Die Nut (Solid Hexagonal):</strong> स्पैनर से घुमाई जाती है — <strong>इसका उपयोग नई थ्रेड काटने में नहीं, बल्कि क्षतिग्रस्त/जंग लगी पुरानी थ्रेड सुधारने (Reconditioning) में होता है!</strong></li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 External Thread Blank Size सूत्र (NIMI Ex. 1.5.71)</div>
              <p>डाई चलाते समय धातु थोड़ा ऊपर उठती है, इसलिए छड़ का व्यास थ्रेड साइज से <code>Pitch के 1/10वें भाग</code> कम रखते हैं:<br/>
              <code>Blank Size = D − (0.1 × P)</code> | <em>उदाहरण (M12 × 1.75):</em> <code>12 − (0.1 × 1.75) = <strong>11.825 mm</strong></code>। (शुरू करने से पहले सिरे पर <strong>45° Chamfer</strong> जरूर बनाएँ!)।</p>
            </div>
          
          `
        },
        {
          heading: "Screw Thread के तत्व (Elements) व प्रमुख Thread Forms (कोण व उपयोग)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_thread_elements.png" alt="NIMI चित्र (Ex. 1.5.68): Screw Thread के सभी तत्व — Major/Minor/Pitch Dia, Crest, Root, Flank, Pitch व Helix Angle" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_thread_elements.png', 'NIMI चित्र (Ex. 1.5.68): Screw Thread के सभी तत्व — Major/Minor/Pitch Dia, Crest, Root, Flank, Pitch व Helix Angle')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.68): Screw Thread के सभी तत्व — Major/Minor/Pitch Dia, Crest, Root, Flank, Pitch व Helix Angle</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Screw Thread Elements</div>
              <ul>
                <li><strong>Crest व Root:</strong> थ्रेड की सबसे ऊपरी चोटी <em>Crest</em> और दो थ्रेड के बीच की सबसे निचली घाटी <em>Root</em> कहलाती है (नीचे <em>Enlarged View</em> में इनकी समतल सतह दिखती है)।</li>
                <li><strong>Flank व Thread Angle (60°):</strong> Crest और Root को मिलाने वाली तिरछी दीवार <em>Flank</em> है; दो आसन्न फ्लैंक के बीच बना कोण (यहाँ <code>60°</code>) थ्रेड कोण कहलाता है।</li>
                <li><strong>Major, Minor व Pitch Dia:</strong> बाहरी अधिकतम व्यास <em>Major Dia</em>, सबसे भीतर जड़ का व्यास <em>Minor Dia</em>, और बीच की वह काल्पनिक रेखा जहाँ थ्रेड की मोटाई और खाली जगह बराबर (<code>P/2</code>) हो, <em>Pitch (Effective) Dia</em> कहलाती है (इसे <em>Screw Thread Micrometer</em> या <em>3-Wire Method</em> से मापते हैं)।</li>
                <li><strong>Pitch, Single Depth व Helix Angle:</strong> एक थ्रेड से अगली थ्रेड के संगत बिंदु की अक्षीय दूरी <em>Pitch</em>, Crest से Root की ऊर्ध्वाधर दूरी <em>Single Depth</em> और अक्ष के लंबवत तल से थ्रेड का झुकाव <em>Helix Angle</em> है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_bsw_thread.png" alt="NIMI चित्र: British Standard Whitworth (BSW) Thread — 55° कोण, Round Crest & Root (r = 0.137P)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_bsw_thread.png', 'NIMI चित्र: British Standard Whitworth (BSW) Thread — 55° कोण, Round Crest & Root (r = 0.137P)')"><div class="diagram-caption">NIMI चित्र: British Standard Whitworth (BSW) Thread — 55° कोण, Round Crest & Root (r = 0.137P)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>WHITWORTH THREAD (BSW)</strong> का थ्रेड कोण <strong>55°</strong> होता है और इसके Crest तथा Root नुकीले या चपटे न होकर <strong>गोलाकार (Rounded)</strong> होते हैं जिनकी त्रिज्या <code>r = 0.137P</code> है। मूल त्रिभुज की कुल ऊँचाई <code>H = 0.96P</code> होती है, जिसमें ऊपर से <code>H/6</code> और नीचे से <code>H/6</code> भाग गोलाई में कट जाने से वास्तविक थ्रेड गहराई <code>2/3 H</code> (लगभग <code>0.6403P</code>) बचती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_metric_thread.png" alt="NIMI चित्र: ISO Metric व Unified Inch Thread — 60° कोण, Flat Crest (P/8), Flat Root (P/4) व H = 0.866P" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_metric_thread.png', 'NIMI चित्र: ISO Metric व Unified Inch Thread — 60° कोण, Flat Crest (P/8), Flat Root (P/4) व H = 0.866P')"><div class="diagram-caption">NIMI चित्र: ISO Metric व Unified Inch Thread — 60° कोण, Flat Crest (P/8), Flat Root (P/4) व H = 0.866P</div></div>
            <p><strong>चित्र में क्या देखें:</strong> <strong>ISO METRIC / UNIFIED INCH THREAD</strong> का थ्रेड कोण <strong>60°</strong> होता है। इसके मूल समबाहु त्रिभुज की ऊँचाई <code>H = 0.866P</code> है, जिसमें ऊपर से <code>H/8</code> भाग कटने पर <strong>Flat Crest = P/8</strong> चौड़ाई का बनता है और नीचे से <code>H/4</code> भाग हटने पर <strong>Root चौड़ाई = P/4</strong> (हल्की गोलाई सहित) बनती है — जिससे नट-बोल्ट में कुल जुड़ाव गहराई <code>5/8 H</code> (<code>0.541P</code>; बाहरी बोल्ट गहराई <code>0.6134P</code>) रहती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q129.png" alt="NCVT PYQ चित्र: Buttress Thread — आरी के दाँते (Saw-Tooth) जैसा आकार जो एक दिशा में भारी भार सहता है" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q129.png', 'NCVT PYQ चित्र: Buttress Thread — आरी के दाँते (Saw-Tooth) जैसा आकार जो एक दिशा में भारी भार सहता है')"><div class="diagram-caption">NCVT PYQ चित्र: Buttress Thread — आरी के दाँते (Saw-Tooth) जैसा आकार जो एक दिशा में भारी भार सहता है</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस क्रॉस-सेक्शन में प्रत्येक दाँते की एक दीवार बिल्कुल ऊर्ध्वाधर/लंबवत (<code>90°</code> थ्रस्ट सहने वाला फ्लैंक) और दूसरी दीवार <code>45°</code> तिरछी दिख रही है, जबकि शीर्ष (Crest) व जड़ (Root) चपटे हैं। यह <strong>Buttress Thread</strong> है जो आरी के दाँते (Saw-tooth) जैसा दिखता है और <strong>केवल एक ही दिशा</strong> में अत्यधिक अक्षीय बल (जैसे Quick-release carpenter vice व भारी प्रेस जैक) सहने के लिए बनाया जाता है।</p>

            ${window.ITI_DIAGRAMS.thread_forms_angles_chart}
            <ul>
              <li><strong>Pitch बनाम Lead:</strong> <em>Pitch</em> एक थ्रेड से अगली थ्रेड की दूरी है; <em>Lead</em> स्क्रू के एक पूर्ण चक्कर में नट द्वारा चली गई अक्षीय दूरी है (Single-start में <code>Lead = Pitch</code>, Double-start में <code>Lead = 2 × Pitch</code>)।</li>
              <li><strong>Thread Gauge जाँच:</strong> पिच व प्रोफ़ाइल जाँच हेतु <em>Screw Pitch Gauge</em>; बाहरी थ्रेड जाँच हेतु <em>Thread Ring Gauge</em>; आंतरिक थ्रेड जाँच हेतु <em>Thread Plug Gauge</em>।</li>
            </ul>
          
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_12_fits_grinding"] = {
  id: "tt_12_fits_grinding",
  subject: "Trade Theory (TT)",
  title: "12. Grinding, Scraping, Limits, Fits & Gauges",
  summary: "Grinding Wheel BIS मार्किंग कोड (51 A 46 L 5 V 23), Abrasives (Al₂O₃ vs SiC), Glazing/Loading/Dressing/Truing, Scraping (30° व 25×25 mm स्पॉट), Limits/Fits/Tolerance (Hole Basis H7) व सभी Limit/Workshop Gauges.",
  sections: [
    {
      heading: "12.1 Grinding Wheel — BIS Code, Abrasives, Grade व Defects",
      html: `

        ${window.ITI_DIAGRAMS.grinding_wheel_code}
        <p><strong>कोड चार्ट में क्या देखें:</strong> इस BIS IS: 551 डिकोडर में 7 स्थानों (<code>51 - A - 46 - L - 5 - V - 23</code>) का पूरा अर्थ दिखाया गया है — पहला और अंतिम अंक वैकल्पिक (कंपनी कोड) होते हैं, जबकि बीच के 5 संकेत क्रमशः <em>Abrasive, Grain Size, Grade, Structure</em> और <em>Bond</em> बताते हैं।</p>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: Grinding Wheel Quick Rules</div>
          <ul>
            <li><strong>Abrasives:</strong> <strong>Al₂O₃ (कोड ‘A’)</strong> = उच्च तनन सामर्थ्य धातु (Mild Steel, HSS, Alloy Steel) | <strong>SiC (कोड ‘C’)</strong> = कम तनन सामर्थ्य/भंगुर (Cast Iron, Brass, Copper, Carbide)।</li>
            <li><strong>Grade (A–Z):</strong> A–H (Soft), I–P (Medium), Q–Z (Hard) — <strong>विपरीत नियम:</strong> <em>कठोर धातु के लिए Soft Wheel</em> व <em>नरम धातु के लिए Hard Wheel</em>!</li>
            <li><strong>Bonds:</strong> <code>V</code> = Vitrified (सबसे आम), <code>B</code> = Resinoid (तेज गति/कट-ऑफ), <code>R</code> = Rubber (लचीले/पतले), <code>S</code> = Silicate, <code>E</code> = Shellac।</li>
            <li><strong>4 मुख्य शब्द:</strong> <strong>Glazing</strong> = कण घिसकर चमकदार (कटाई बंद) | <strong>Loading</strong> = नरम धातु छिद्रों में फँसना | <strong>Dressing</strong> = Diamond/Star Dresser से नए तेज कण खोलना | <strong>Truing</strong> = व्हील को Concentric/गोल करना।</li>
            <li><strong>Pedestal Grinder सुरक्षा:</strong> Tool rest व व्हील के बीच गैप <strong>2–3 mm</strong> | लगाने से पहले <strong>Ring Test</strong> (लकड़ी के हैंडल से थपथपाकर खनकती आवाज़ सुनना)।</li>
          </ul>
        </div>
        <div data-tool-widget="grinding-wheel"></div>
      
      `
    },
    {
      heading: "12.2 Scraping व Three-Plate Method (Quick Summary)",
      html: `

        <div class="callout tip">
          <div class="callout-title">📌 Scraping (स्क्रैपिंग) के 5 पक्के Exam Points</div>
          <ul>
            <li><strong>उद्देश्य:</strong> मशीनिंग के बाद उच्च बिंदुओं (High spots) को खुरचकर समतलता लाना व तेल रोकने वाले <strong>Oil Pockets</strong> बनाना।</li>
            <li><strong>प्रकार:</strong> <em>Flat</em> (सपाट सतह), <em>Hook</em> (बड़ी प्लेट का केंद्र), <em>Half-Round</em> (बुश बेयरिंग), <em>Triangular</em> (छोटे होल से Burr हटाना), <em>Bull-Nose</em> (बड़ी बेयरिंग)।</li>
            <li><strong>Spotting Test:</strong> Surface Plate पर <strong>Prussian Blue</strong> (या Red Lead) लगाकर रगड़ें → अच्छे काम में प्रति <code>25 × 25 mm</code> में <strong>20–25 Bearing Spots</strong>।</li>
            <li><strong>कोण व विधि:</strong> माध्यम धातु के लिए <strong>30°</strong> कोण (नरम में 20°); हर पास के बाद दिशा <strong>90°</strong> बदलें; तीन प्लेटों से समतल बनाना = <strong>Whitworth Three-Plate Principle</strong>।</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "12.3 Limits, Fits & Tolerance — Formulas व Hole Basis (H7)",
      html: `

        ${window.ITI_DIAGRAMS.limits_fits}
        <p><strong>फ़िट चार्ट में क्या देखें:</strong> इस आरेख में एक ही बेसिक साइज (Zero Line) पर Hole और Shaft के Tolerance Zone की आपसी स्थिति से तीन फिट्स दिखाई गई हैं: <em>Clearance Fit</em> (हमेशा ढीला), <em>Transition Fit</em> (ज़ोन ओवरलैप), व <em>Interference Fit</em> (शाफ्ट बड़ा — प्रेस फिट)।</p>
        <div class="callout formula">
          <div class="callout-title">📐 Limits &amp; Fits 1-Second Formulas</div>
          <ul>
            <li><strong>Tolerance</strong> = <code>Upper Limit − Lower Limit</code> (हमेशा धनात्मक +ve; न कि चिह्न सहित)।</li>
            <li><strong>Deviation:</strong> <code>Upper Deviation (ES/es) = Max Limit − Basic Size</code> | <code>Lower Deviation (EI/ei) = Min Limit − Basic Size</code>।</li>
            <li><strong>BIS संकेत:</strong> 25 Fundamental Deviations (Hole: <code>A–ZC</code>, Shaft: <code>a–zc</code>; <code>I, L, O, Q, W</code> नहीं होते) | 18 IT Grades (<code>IT01, IT0, IT1–IT16</code>)।</li>
            <li><strong>Hole Basis (H):</strong> Basic Hole में <code>EI = 0</code> स्थिर; शाफ्ट (<code>a–zc</code>) बदलकर <strong>Clearance (g6)</strong>, <strong>Transition (js6/k6)</strong> व <strong>Interference (p6)</strong> Fit बनाते हैं।</li>
          </ul>
        </div>
        <div data-tool-widget="limits-fits"></div>
      
      `
    },
    {
      heading: "12.4 Limit & Workshop Gauges Cheat Sheet",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>Gauge का नाम</th><th>उपयोग व मुख्य Exam पहचान</th></tr></thead>
            <tbody>
              <tr><td><strong>Go / No-Go Plug Gauge</strong></td><td><strong>होल (Hole)</strong> की सटीकता — Go सिरा लंबा (अंदर जाए); No-Go छोटा व <strong>लाल/ग्रूव</strong> वाला (न जाए)।</td></tr>
              <tr><td><strong>Plain Ring &amp; Snap Gauge</strong></td><td><strong>शाफ्ट (External Dia)</strong> की जाँच (No-Go पर बाहर Annular groove होता है)।</td></tr>
              <tr><td><strong>Taylor’s Principle</strong></td><td><strong>GO</strong> एक साथ Size + Form चेक करता है; <strong>NO-GO</strong> एक बार में केवल 1 Size चेक करता है।</td></tr>
              <tr><td><strong>Feeler &amp; Screw Pitch</strong></td><td>Feeler = संकीर्ण गैप (<code>0.03–1 mm</code>, BIS Sets 1–4); Pitch = थ्रेड पिच (<code>0.35–5.00 mm</code> या TPI)।</td></tr>
              <tr><td><strong>Radius / Fillet &amp; Drill Gauge</strong></td><td>Radius = बाहरी/भीतरी गोलाई (<code>1–25 mm</code>); Drill Gauge = Number/Letter ड्रिल साइज।</td></tr>
              <tr><td><strong>Telescopic &amp; Small Hole</strong></td><td>Indirect माप (Telescopic <code>8–150 mm</code>; Small Hole <code>3.2–12.7 mm</code>) → Micrometer से पढ़ते हैं।</td></tr>
              <tr><td><strong>Slip Gauges (Johansson)</strong></td><td><strong>Wringing</strong> से जुड़ते हैं | Grades: <code>00</code> (Ref), <code>0</code> (Calib), <code>I</code> (Tool Room), <code>II</code> (Workshop)।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "12.1",
      title: "12.1 Grinding Wheel — Abrasives, Marking Code, Mounting, Defects & Pedestal Grinder",
      summary: "Natural vs Artificial Abrasives (Al₂O₃ vs SiC), Grit, Grade (Reverse Rule), Structure, Bond (V/B/R/S/E), IS:551 Marking Code, Ring Test, Mounting, Glazing/Loading/Dressing/Truing व Pedestal Grinder (2–3 mm gap).",
      sections: [
        {
          heading: "Abrasives, Grain Size, Grade, Structure व Bonds (NIMI Ex. 1.5.74–76)",
          html: `

            <p><strong>Grinding (ग्राइंडिंग)</strong> एक सटीक अपघर्षक कटिंग प्रक्रिया है जिसमें घूमते हुए Grinding Wheel के हजारों सूक्ष्म तेज दाने (Abrasives) बहुत बारीक चिप्स के रूप में धातु हटाकर उच्च Surface Finish व सटीक माप देते हैं। व्हील मुख्यतः दो भागों से बनता है: <strong>(1) Abrasive (जो काटता है)</strong> और <strong>(2) Bond (जो कणों को बाँधकर रखता है)</strong>।</p>
            <ul>
              <li><strong>Abrasives के प्रकार:</strong>
                <ul>
                  <li><em>Natural Abrasives:</em> Emery और Corundum (अशुद्ध Al₂O₃ — आजकल कम प्रयोग)।</li>
                  <li><em>Artificial Aluminium Oxide (Al₂O₃ — कोड <code>A</code>):</em> <strong>Brown Al₂O₃</strong> सामान्य Tough धातुओं हेतु; <strong>White Al₂O₃</strong> Ferrous व Alloy Steels (Mild Steel, HSS, Carbon Steel) — उच्च तनन सामर्थ्य (High Tensile Strength) धातुओं के लिए!</li>
                  <li><em>Artificial Silicon Carbide (SiC — कोड <code>C</code>):</em> <strong>Green SiC</strong> अत्यधिक कठोर व कम तनन सामर्थ्य / भंगुर धातुओं (Cast Iron, Brass, Copper, Aluminium, Cemented Carbide) के लिए!</li>
                </ul>
              </li>
              <li><strong>Grain / Grit Size (छलनी संख्या):</strong> यह उस छलनी के प्रति इंच सुराखों की संख्या बताता है जिससे कण छने हैं — <strong>नंबर जितना बड़ा, दाना उतना ही बारीक (Fine)</strong>!<br/>• <strong>Coarse (10–24):</strong> तेज़ी से अधिक धातु हटाना (Roughing) | <strong>Medium (30–60):</strong> सामान्य शॉप कार्य | <strong>Fine (80–180):</strong> फिनिश व टूल शार्पनिंग | <strong>Very Fine (220–600):</strong> मिरर फिनिश/हॉनिंग।</li>
              <li><strong>Grade (बाँध की ताकत — A से Z):</strong> <code>A–H</code> (Soft), <code>I–P</code> (Medium), <code>Q–Z</code> (Hard)।<br/>⚠️ <strong>चयन का विपरीत नियम:</strong> <em>कठोर धातु (HSS/Hardened Steel) पर Soft Wheel</em> चुनें ताकि कुंद कण जल्दी टूटकर गिरें और नए तेज कण कटिंग करें; <em>नरम धातु पर Hard Wheel</em> चुनें ताकि कण बेकार न झड़ें!</li>
              <li><strong>Structure (कणों के बीच रिक्त स्थान — 0 से 16):</strong> <code>0–7</code> = <strong>Dense</strong> (कठोर/भंगुर धातु व महीन फिनिश); <code>8–16</code> = <strong>Open</strong> (नरम/लचीली धातु ताकि चिप्स फँसें नहीं और ठंडक रहे)।</li>
              <li><strong>Bonds (बाँधने वाले पदार्थ):</strong> <code>V</code> = <strong>Vitrified</strong> (मिट्टी/ग्लास जैसा, सबसे प्रचलित, पानी/एसिड से अप्रभावित, लेकिन झटके में भंगुर), <code>B</code> = <strong>Resinoid</strong> (Synthetic resin — उच्च गति व पतले कट-ऑफ व्हील), <code>R</code> = <strong>Rubber</strong> (लचीले व पतले स्लॉटिंग व्हील), <code>S</code> = <strong>Silicate</strong> (कम गर्मी — चाकू/बड़े टूल ग्राइंडिंग), <code>E</code> = <strong>Shellac</strong> (उच्च फिनिश रोलर्स), <code>Mg</code> = <strong>Magnesia</strong>।</li>
            </ul>
          
          `
        },
        {
          heading: "BIS IS: 551-1966 Wheel Marking Decoder, Inspection व Mounting",
          html: `

            ${window.ITI_DIAGRAMS.grinding_wheel_code}
            <p><strong>BIS कोड चार्ट में क्या देखें:</strong> ऊपर दिया गया इन्फोग्राफ़िक किसी भी ग्राइंडिंग व्हील के 7-अंकीय कोड को पढ़ने का क्रम सिखाता है — याद रखने की आसान ट्रिक है: <code>A – Grain – Grade – Structure – Bond</code> (दोनों किनारों वाले नंबर निर्माता के वैकल्पिक कोड हैं)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_wheel_marking.png" alt="NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर छपी मार्किंग (51 - AA 46 H5V8) व आवर्धक लेंस से कणों की कटिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_wheel_marking.png', 'NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर छपी मार्किंग (51 - AA 46 H5V8) व आवर्धक लेंस से कणों की कटिंग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर छपी मार्किंग (51 - AA 46 H5V8) व आवर्धक लेंस से कणों की कटिंग</div></div>
            <div class="callout tip">
              <div class="callout-title">🔍 चित्र में क्या देखें व Solved Example: <code>51 - AA 46 H5V8</code> तथा <code>51 A 46 L 5 V 23</code></div>
              <p>NIMI चित्र में व्हील के केंद्र पर पेपर लेबल (Blotter) पर <code>51 - AA 46 H5V8</code> अंकित है और नीचे आवर्धक लेंस (Magnifying glass) से दिखाया गया है कि किस तरह तेज अपघर्षक कण (Grains) व उनके बीच के छिद्र (Pores) जॉब की सतह को काटते हैं:</p>
              <ul>
                <li><code>51</code> (Position 0 — Optional): निर्माता का अपना Abrasive कोड।</li>
                <li><code>A</code> / <code>AA</code> (Position 1): Abrasive प्रकार = <strong>Aluminium Oxide</strong> (<code>AA</code> = विशेष/सफेद Al₂O₃, Steel/HSS हेतु)।</li>
                <li><code>46</code> (Position 2): Grain Size = <strong>Medium</strong> (30–60 श्रेणी)।</li>
                <li><code>H</code> / <code>L</code> (Position 3): Grade — चित्र में <code>H</code> (Soft-medium) और निचले उदाहरण में <code>L</code> (Medium, I–P के बीच)।</li>
                <li><code>5</code> (Position 4 — Optional): Structure = <strong>Dense</strong> (0–7 श्रेणी)।</li>
                <li><code>V</code> (Position 5): Bond = <strong>Vitrified</strong>।</li>
                <li><code>8</code> / <code>23</code> (Position 6 — Optional): निर्माता का संदर्भ कोड।</li>
                <li><em>पूर्ण विनिर्देश (Specification):</em> <code>250 × 20 × 32 — Straight Wheel — 51 A 46 L 5 V 23</code> (बाहरी व्यास × मोटाई × बोर व्यास)।</li>
              </ul>
            </div>
            <div data-tool-widget="grinding-wheel"></div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_ring_test.png" alt="NIMI चित्र: Grinding Wheel दरार परीक्षण (Ring Test) — धागे या उँगली पर लटकाकर लकड़ी के हैंडल से थपथपाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_ring_test.png', 'NIMI चित्र: Grinding Wheel दरार परीक्षण (Ring Test) — धागे या उँगली पर लटकाकर लकड़ी के हैंडल से थपथपाना')"><div class="diagram-caption">NIMI चित्र: Grinding Wheel दरार परीक्षण (Ring Test) — धागे या उँगली पर लटकाकर लकड़ी के हैंडल से थपथपाना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> नए व्हील को फिट करने से पहले ऊपर <strong>धागे (SUSPEND ON STRING)</strong> से या नीचे <strong>उँगली पर (बोर में)</strong> लटकाया गया है। परिधि के पास <code>×</code> चिह्नित 4 बिंदुओं पर 45° के अंतराल से <strong>लकड़ी के मैलेट/स्क्रूड्राइवर हैंडल</strong> से हल्के से थपथपाकर कान लगाकर आवाज़ सुनते हैं (<em>LISTEN FOR CLEAR RING</em>)। यदि <strong>साफ खनकती आवाज़</strong> आए तो व्हील सही है; यदि <strong>भद्दी/दबी आवाज़ (Dull thud)</strong> आए तो व्हील के भीतर अदृश्य दरार (Crack) है — उसे तुरंत रिजेक्ट कर दें!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_wheel_mounting.png" alt="NIMI चित्र: Grinding Wheel की सही Mounting — Inner/Outer Flanges, Paper Washer (Blotter), Bushing व Guard" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_wheel_mounting.png', 'NIMI चित्र: Grinding Wheel की सही Mounting — Inner/Outer Flanges, Paper Washer (Blotter), Bushing व Guard')"><div class="diagram-caption">NIMI चित्र: Grinding Wheel की सही Mounting — Inner/Outer Flanges, Paper Washer (Blotter), Bushing व Guard</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: सही Wheel Mounting के सभी पुर्जे</div>
              <ul>
                <li><strong>Spindle व Bushing:</strong> बीच के <em>Spindle</em> पर <em>Bushing</em> (सीसा/प्लास्टिक की बुश) लगी है ताकि व्हील बोर न ज्यादा कसे और न ढीला रहे।</li>
                <li><strong>Inner &amp; Outer Flanges (1/3 व्यास नियम):</strong> दोनों फ्लैंजों का व्यास बराबर और कम-से-कम व्हील के व्यास का <code>1/3</code> होना चाहिए। ध्यान दें कि फ्लैंज के अंदरूनी हिस्से में <strong>Clearance (Recess)</strong> है ताकि फ्लैंज व्हील को केवल बाहरी रिंग (<em>Flange Bearing</em>) पर ही दबाए।</li>
                <li><strong>Paper Washer (Blotter):</strong> फ्लैंज व व्हील के बीच दोनों तरफ <strong>Paper / Cardboard Blotter Washer</strong> (<code>≤1.5 mm</code> मोटा) लगा है जो असमान दबाव को सोखकर व्हील को चटकने से बचाता है।</li>
                <li><strong>Spindle Nut:</strong> स्पिंडल नट की चूड़ी व्हील के घूमने की दिशा के <strong>विपरीत (Opposite Hand)</strong> होती है ताकि चलते समय नट अपने आप टाइट रहे — इसे कभी जरूरत से ज्यादा न कसें।</li>
                <li><strong>Guard व Dust Exhaust:</strong> चारों ओर मजबूत सुरक्षा <em>Guard</em> और नीचे धूल खींचने हेतु <em>Dust Exhaust</em> लगा है। माउंटिंग के बाद <strong>कम-से-कम 1 मिनट</strong> खाली चलाकर जाँचें।</li>
              </ul>
            </div>
          
          `
        },
        {
          heading: "Glazing vs Loading, Dressing vs Truing व Pedestal Grinder",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_loading_glazing.png" alt="NIMI चित्र: सुरक्षा गार्ड के भीतर Grinding Wheel की छिद्रयुक्त कटिंग सतह (Pores) व Tool Rest" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_loading_glazing.png', 'NIMI चित्र: सुरक्षा गार्ड के भीतर Grinding Wheel की छिद्रयुक्त कटिंग सतह (Pores) व Tool Rest')"><div class="diagram-caption">NIMI चित्र: सुरक्षा गार्ड के भीतर Grinding Wheel की छिद्रयुक्त कटिंग सतह (Pores) व Tool Rest</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस चित्र में व्हील के बाहरी फेस पर छोटे-छोटे बिंदुओं के रूप में <strong>Abrasive कण व उनके बीच के छिद्र (Pores)</strong> तथा सामने स्लॉटेड बोल्ट से कसा <strong>Tool Rest</strong> दिख रहा है। जब इन्हीं छिद्रों में नरम धातु (Al/Cu/Brass) भर जाती है तो <strong>Loading</strong> होती है, और जब कण घिसकर शीशे जैसे चिकने हो जाते हैं तो <strong>Glazing</strong> होती है — दोनों ही स्थितियों में व्हील की कटाई रुक जाती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q135.png" alt="NCVT PYQ चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर व्हील की ड्रेसिंग हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q135.png', 'NCVT PYQ चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर व्हील की ड्रेसिंग हेतु')"><div class="diagram-caption">NCVT PYQ चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर व्हील की ड्रेसिंग हेतु</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसमें एक लंबा हैंडल, धातु का सुरक्षा हुड (Hood) और बीच के धुरा नट पर लगे कई नुकीले <strong>सितारे जैसे कठोर स्टील पहिये (Star wheels)</strong> व वॉशर दिख रहे हैं। इसे <strong>Star Wheel / Huntington Dresser</strong> कहते हैं — पेडेस्टल ग्राइंडर के बड़े व्हील पर लोडेड या ग्लेज़्ड परत को तोड़कर नए तेज कण उजागर करने के लिए इसे टूल रेस्ट पर टिकाकर चलाते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_dressing_method.png" alt="NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा सटीक Dressing व Truing" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_dressing_method.png', 'NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा सटीक Dressing व Truing')"><div class="diagram-caption">NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा सटीक Dressing व Truing</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ <strong>TOOL REST</strong> के ऊपर एक चौकोर <strong>GUIDE BLOCK</strong> टिकाया गया है जिसमें सिंगल-पॉइंट <strong>Diamond Dresser</strong> लगा है। दोहरे तीर (<code>↔</code>) से दिखाया गया है कि ड्रेसर को व्हील के फेस पर एक किनारे से दूसरे किनारे तक स्थिर गति से घुमाया जाता है — इससे ड्रेसिंग के साथ व्हील की परिधि बिल्कुल गोल व <strong>Concentric (Truing)</strong> बनती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_pedestal_grinder.png" alt="NIMI चित्र: Pedestal Grinder — फर्श पर खड़ा दो-व्हील ग्राइंडर (Coarse व Fine व्हील + कूलैंट कप)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_pedestal_grinder.png', 'NIMI चित्र: Pedestal Grinder — फर्श पर खड़ा दो-व्हील ग्राइंडर (Coarse व Fine व्हील + कूलैंट कप)')"><div class="diagram-caption">NIMI चित्र: Pedestal Grinder — फर्श पर खड़ा दो-व्हील ग्राइंडर (Coarse व Fine व्हील + कूलैंट कप)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> भारी आधार पर खड़े इस <strong>PEDESTAL GRINDER</strong> में स्पिंडल के दोनों सिरों पर अलग-अलग व्हील (एक ओर Roughing हेतु <em>Coarse</em> और दूसरी ओर फिनिशिंग हेतु <em>Fine</em> व्हील) सुरक्षा गार्ड के अंदर लगे हैं। दोनों पहियों पर पारदर्शी Eye Shield व Tool Rest लगे हैं, तथा आगे के स्तंभ पर स्टार्ट-स्टॉप स्विच और गर्म टूल को ठंडा करने के लिए <strong>पानी का बर्तन (Coolant/Quenching Cup)</strong> लगा है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_tool_rest_shield.png" alt="NIMI चित्र: Grinder Guard पर Hinged Eye Shield व स्लॉटेड बोल्ट से समायोज्य Tool Rest (गैप ≤ 2–3 mm)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_tool_rest_shield.png', 'NIMI चित्र: Grinder Guard पर Hinged Eye Shield व स्लॉटेड बोल्ट से समायोज्य Tool Rest (गैप ≤ 2–3 mm)')"><div class="diagram-caption">NIMI चित्र: Grinder Guard पर Hinged Eye Shield व स्लॉटेड बोल्ट से समायोज्य Tool Rest (गैप ≤ 2–3 mm)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यह ग्राइंडर हेड का नजदीकी दृश्य है जिसमें दो महत्वपूर्ण सुरक्षा अंग स्पष्ट दिखते हैं: ऊपर कब्जे (Hinge) पर लगा पारदर्शी काँच/प्लास्टिक का <strong>EYE SHIELD</strong> (जो चिंगारियों को ऑपरेटर की आँख में आने से रोकता है) और नीचे स्लॉटेड नट-बोल्ट वाला <strong>TOOL REST</strong>, जिसे पहिया घिसने पर आगे सरकाकर व्हील से गैप हमेशा <strong>2–3 mm के भीतर</strong> रखा जाता है।</p>

            <div class="table-wrap">
              <table>
                <thead><tr><th>दोष / क्रिया</th><th>क्या होता है और कारण</th><th>उपचार / मुख्य नियम</th></tr></thead>
                <tbody>
                  <tr><td><strong>Glazing (ग्लैज़िंग)</strong></td><td>कठोर धातु पर बहुत Hard Wheel चलाने से कण घिसकर चिकने/चमकदार (Blunt) हो जाते हैं; कटिंग बंद व गर्मी बढ़ती है।</td><td><strong>Dressing</strong> करें; अगली बार Soft Grade का व्हील चुनें।</td></tr>
                  <tr><td><strong>Loading (लोडिंग)</strong></td><td>नरम धातु (Aluminium, Copper, Lead) के कण व्हील के छिद्रों (Pores) में चिपक/भर जाते हैं।</td><td><strong>Dressing</strong> करें; नरम धातु हेतु Open Structure (8–16) चुनें।</td></tr>
                  <tr><td><strong>Dressing (ड्रेसिंग)</strong></td><td><strong>Star Wheel (Huntington)</strong> या <strong>Diamond Dresser</strong> से ऊपरी चिकनी/लोडेड परत हटाकर नए तेज कण उजागर करना।</td><td>Roughing में तेज घुमाएँ, Fine finish में धीरे (<em>बहुत धीरे चलाने से Diamond dresser भी glaze कर सकता है!</em>)।</td></tr>
                  <tr><td><strong>Truing (ट्रूइंग)</strong></td><td>व्हील की परिधि को बिल्कुल गोल व स्पिंडल अक्ष के केंद्र (Concentric) में लाना।</td><td>Diamond dresser को स्थिर होल्डर/गाइड ब्लॉक में पकड़कर धीरे-धीरे चलाएँ।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ Pedestal Grinder के 3 सुरक्षा नियम</div>
              <ul>
                <li><strong>Tool Rest और Wheel के बीच का गैप <code>2 mm से 3 mm</code> से अधिक न हो</strong> — वरना छोटा जॉब अंदर खिंचकर हाथ कुचल सकता है या व्हील फट सकता है!</li>
                <li>हमेशा <strong>Eye Shield / Safety Goggles</strong> पहनें और व्हील के सामने सीधे खड़े होने के बजाय थोड़ा बगल (Side) में खड़े होकर चालू करें।</li>
                <li>कभी भी Grinding Wheel के साइड फेस (Side face) पर भारी ग्राइंडिंग न करें (केवल पतले कट या हल्के टच हेतु ही साइड उपयोग होती है)।</li>
              </ul>
            </div>
          
          `
        }
      ]
    },
    {
      id: "12.2",
      title: "12.2 Scraping (स्क्रैपिंग) — Scrapers, Prussian Blue व Three-Plate Method",
      summary: "Scraping क्यों करते हैं (Oil pockets), 5 Scrapers (Flat/Hook/Half-Round/Triangular/Bull-Nose), 30° कोण, Prussian Blue Spotting (25×25 mm = 20–25 spots) व Whitworth Three-Plate Method.",
      sections: [
        {
          heading: "Scraping का उद्देश्य, 5 Scrapers व सही कोण",
          html: `

            <p>फाइलिंग या मशीन प्लानिंग/ग्राइंडिंग के बाद भी सतह पर सूक्ष्म ऊँचे बिंदु (High spots) रह जाते हैं। इन्हें हाथ से <strong>Scraper</strong> (उच्च ग्रेड टूल स्टील / पुरानी घिसी फाइल / कार्बाइड टिप से बना, लंबाई <code>150–500 mm</code>) द्वारा खुरचकर दो मिलने वाली सतहों (जैसे Lathe Bedways व Bearing Bushes) में उच्चतम फिट बनाना <strong>Scraping</strong> कहलाता है। इससे बने सूक्ष्म गड्ढे चिकनाई (<strong>Lubricating Oil Pockets</strong>) को रोके रखते हैं और घिसाव रोकते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_flat_scraper.png" alt="NIMI चित्र (Ex. 1.6.83): Flat Scraper — चपटा व थोड़ा फैला हुआ कटिंग सिरा (समतल सतहों हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_flat_scraper.png', 'NIMI चित्र (Ex. 1.6.83): Flat Scraper — चपटा व थोड़ा फैला हुआ कटिंग सिरा (समतल सतहों हेतु)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.83): Flat Scraper — चपटा व थोड़ा फैला हुआ कटिंग सिरा (समतल सतहों हेतु)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर इसका चौड़ा, चपटा और हल्का फैला हुआ (Flared) कटिंग सिरा है जिसकी धार की मोटाई <code>3 mm</code> से अधिक नहीं रखी जाती, और दाईं ओर लकड़ी का हैंडल लगा है। यह <strong>Flat Scraper</strong> सरफेस प्लेट व मशीन बेडवेज़ की बाहरी समतल सतहों से हाई-स्पॉट्स खुरचने के काम आता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_half_round_scraper.png" alt="NIMI चित्र: Half-Round Scraper — चम्मच जैसा मुड़ा हुआ ब्लेड (बेलनाकार बुश व बेयरिंग हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_half_round_scraper.png', 'NIMI चित्र: Half-Round Scraper — चम्मच जैसा मुड़ा हुआ ब्लेड (बेलनाकार बुश व बेयरिंग हेतु)')"><div class="diagram-caption">NIMI चित्र: Half-Round Scraper — चम्मच जैसा मुड़ा हुआ ब्लेड (बेलनाकार बुश व बेयरिंग हेतु)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर इसका अर्ध-गोलाकार, हल्का ऊपर मुड़ा (Curved spoon-like) ब्लेड दिखता है जिसके दोनों किनारे कटिंग एज का काम करते हैं। यह <strong>Half-Round Scraper</strong> बेलनाकार बुश, स्प्लिट बेयरिंग और अंदरूनी वक्र सतहों पर परिधीय (Circumferential) स्ट्रोक से स्क्रैपिंग करने के लिए बनाया जाता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_triangular_scraper.png" alt="NIMI चित्र: Triangular (Three-Square) Scraper — तीन खोखली-ग्राइंड (Hollow-ground) धारों वाला ब्लेड" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_triangular_scraper.png', 'NIMI चित्र: Triangular (Three-Square) Scraper — तीन खोखली-ग्राइंड (Hollow-ground) धारों वाला ब्लेड')"><div class="diagram-caption">NIMI चित्र: Triangular (Three-Square) Scraper — तीन खोखली-ग्राइंड (Hollow-ground) धारों वाला ब्लेड</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसके ब्लेड में तीन तीखी धारें नोक पर आकर मिलती हैं और तीनों फलक अंदर की ओर हल्के खोखले (Hollow-ground) होते हैं ताकि तेज करना आसान रहे। यह <strong>Triangular Scraper</strong> छोटे व्यास के गोल सुराखों के किनारों से Burr हटाने और तंग अंदरूनी कोनों की स्क्रैपिंग में प्रयोग होता है।</p>

            <ul>
              <li><strong>4. Hook Scraper:</strong> इसका सिरा 90° मुड़ा होता है — बड़ी समतल सतह के बीच वाले हिस्से (जहाँ सीधा फ्लैट स्क्रैपर न पहुँच सके) को खुरचने हेतु।</li>
              <li><strong>5. Bull-Nose Scraper:</strong> आगे से गोल डिस्क जैसा; बड़े बेयरिंगों के लिए (दोनों दिशाओं में चलता है)।</li>
            </ul>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_scraping_angle.png" alt="NIMI चित्र: Scraping Angle — मध्यम कठोर धातु (Metal of Medium Hardness) पर लगभग 30° कोण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_scraping_angle.png', 'NIMI चित्र: Scraping Angle — मध्यम कठोर धातु (Metal of Medium Hardness) पर लगभग 30° कोण')"><div class="diagram-caption">NIMI चित्र: Scraping Angle — मध्यम कठोर धातु (Metal of Medium Hardness) पर लगभग 30° कोण</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस चित्र में स्क्रैपर और <strong>METAL OF MEDIUM HARDNESS</strong> (मध्यम कठोर धातु) की क्षैतिज सतह के बीच <strong>ABOUT 30°</strong> का झुकाव कोण स्पष्ट दिखाया गया है। नरम धातु पर यह कोण कम (<code>≈20°</code>) और कठोर धातु पर <code>&gt;30°</code> रखते हैं। ध्यान दें: एक दिशा में पास पूरा करने के बाद अगले पास की दिशा <strong>90° बदलकर</strong> खुरचें ताकि लकीरें (Chatter marks) न बनें!</p>
          
          `
        },
        {
          heading: "Prussian Blue Spotting Test व Whitworth Three-Plate Method",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_scraping_spots.png" alt="NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm क्षेत्र में 20–25 एकसमान Bearing Spots" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_scraping_spots.png', 'NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm क्षेत्र में 20–25 एकसमान Bearing Spots')"><div class="diagram-caption">NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm क्षेत्र में 20–25 एकसमान Bearing Spots</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस चौकोर सतह पर गहरे रंग के छोटे-छोटे धब्बे (<strong>Bearing Spots</strong>) पूरे क्षेत्र में एकसमान फैले दिखाई दे रहे हैं। जब जॉब को Prussian Blue लगी मास्टर सरफेस प्लेट पर रगड़ते हैं और प्रति <code>25 × 25 mm</code> (1 वर्ग इंच) क्षेत्र में <strong>20 से 25 एकसमान धब्बे</strong> मिल जाएँ, तो सतह पूर्णतः समतल मानी जाती है।</p>
            <ol>
              <li><strong>Step 1 (Marking Compound लगाना):</strong> मास्टर Surface Plate पर बेहद पतली परत में <strong>Prussian Blue</strong> (या Red Lead + तेल) फैलाएँ।</li>
              <li><strong>Step 2 (रगड़ना व High Spots पहचानना):</strong> जॉब को प्लेट पर रखकर हल्के दबाव से आगे-पीछे रगड़ें व सीधा ऊपर उठाएँ — जो बिंदु सबसे ऊँचे होंगे (<em>High Spots</em>), उन पर नीला रंग लगकर चमकने लगेगा।</li>
              <li><strong>Step 3 (Scraping व पुनर्जाँच):</strong> केवल उन्हीं नीले धब्बों को स्क्रैपर से खुरचें और Oilstone से हल्का Burr हटाएँ। यह प्रक्रिया समान स्पॉट्स मिलने तक दोहराएँ।</li>
            </ol>
            <div class="callout info">
              <div class="callout-title">📐 Three-Plate Method (Whitworth Principle — बिना मास्टर प्लेट के समतल बनाना)</div>
              <p>यदि आपके पास कोई सही मास्टर प्लेट नहीं है, तो तीन प्लेटें <code>X, Y, Z</code> लें (क्योंकि 2 प्लेटों में एक उत्तल और एक अवतल होकर आपस में मिल सकती हैं!)। पहले <code>X</code> व <code>Y</code> को रगड़कर मिलाएँ, फिर <code>X</code> को मानक (Reference) मानकर <code>Z</code> को <code>X</code> से मिलाएँ, और अंत में <code>Y</code> व <code>Z</code> को आपस में जाँचें — जब तीनों प्लेटें किसी भी जोड़े में पूरी तरह मिलें, तो तीनों 100% समतल (True Flat) होती हैं!</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "12.3",
      title: "12.3 Interchangeability, Limits, Fits & Tolerance (Solved Numericals)",
      summary: "Interchangeability, Zero Line, Upper/Lower Deviation (ES/EI, es/ei), 25 Fundamental Deviations, 18 IT Grades (IT01–IT16), Hole Basis (H7) vs Shaft Basis (h6), 3 Fits व 3 Solved Numericals.",
      sections: [
        {
          heading: "Interchangeability, BIS Terminology व IT Grades (NIMI Ex. 1.6.79)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_limits_terminology.png" alt="NIMI चित्र (Ex. 1.6.79): Limits & Fits की शब्दावली — Zero Line, Basic Size, Max/Min Limit, Upper/Lower & Fundamental Deviation" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_limits_terminology.png', 'NIMI चित्र (Ex. 1.6.79): Limits & Fits की शब्दावली — Zero Line, Basic Size, Max/Min Limit, Upper/Lower & Fundamental Deviation')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.79): Limits & Fits की शब्दावली — Zero Line, Basic Size, Max/Min Limit, Upper/Lower & Fundamental Deviation</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Limits &amp; Fits शब्दावली का ग्राफ़</div>
              <ul>
                <li><strong>Zero Line व Basic Size:</strong> वह सीधी क्षैतिज संदर्भ रेखा जो <em>Basic Size</em> (शून्य विचलन) को दर्शाती है।</li>
                <li><strong>Min Limit व Max Limit of Size:</strong> ऊपर की हैच की हुई पट्टी की निचली सीमा <em>Min Limit</em> और ऊपरी सीमा <em>Max Limit</em> है।</li>
                <li><strong>Upper &amp; Lower Deviation:</strong> Zero Line से Max Limit की दूरी <em>Upper Deviation</em> (<code>ES/es</code>) और Zero Line से Min Limit की दूरी <em>Lower Deviation</em> (<code>EI/ei</code>) है।</li>
                <li><strong>Tolerance Zone व Tolerance:</strong> हैच की हुई पट्टी की कुल मोटाई (= <code>Max Limit − Min Limit</code>) ही <em>Tolerance</em> है।</li>
                <li><strong>Fundamental Deviation (निचला आरेख):</strong> Zero Line और Tolerance Zone के सबसे नज़दीकी किनारे के बीच की दूरी जो ज़ोन की स्थिति तय करती है।</li>
              </ul>
            </div>

            <ul>
              <li><strong>Interchangeability (परिवर्तनशीलता):</strong> बड़े पैमाने पर उत्पादन (Mass production) में बिना अतिरिक्त फाइलिंग/छँटाई किए किसी भी खराब पुर्जे को सीधे दूसरे समान पुर्जे से बदल सकना (जैसे नट-बोल्ट, बियरिंग)। यदि पुर्जों को साइज के अनुसार छाँटकर मिलाना पड़े तो उसे <em>Selective Assembly</em> कहते हैं।</li>
              <li><strong>Unilateral बनाम Bilateral Tolerance:</strong> जब छूट Zero line के केवल एक ही तरफ हो (जैसे <code>25.00 +0.04 / −0.00</code> या <code>25.00 −0.02 / −0.05</code>) तो <strong>Unilateral</strong>; जब दोनों तरफ (+ व −) हो (जैसे <code>25.00 ± 0.02</code>) तो <strong>Bilateral</strong> कहलाती है।</li>
              <li><strong>25 Fundamental Deviations:</strong> Hole के लिए बड़े अक्षर <code>A–ZC</code> और Shaft के लिए छोटे अक्षर <code>a–zc</code> (कुल 25 — इनमें <strong><code>I, L, O, Q, W</code> को छोड़कर</strong> <code>JS, ZA, ZB, ZC</code> जोड़े जाते हैं ताकि अंकों से भ्रम न हो!)।</li>
            </ul>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_it_grades.png" alt="NIMI चित्र: 18 International Tolerance Grades (IT01, IT0, IT1–IT16) का ग्राफ़ व उपयोग क्षेत्र" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_it_grades.png', 'NIMI चित्र: 18 International Tolerance Grades (IT01, IT0, IT1–IT16) का ग्राफ़ व उपयोग क्षेत्र')"><div class="diagram-caption">NIMI चित्र: 18 International Tolerance Grades (IT01, IT0, IT1–IT16) का ग्राफ़ व उपयोग क्षेत्र</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस स्तंभ चार्ट (Bar chart) में जैसे-जैसे ग्रेड नंबर बढ़ता है, टॉलरेंस की चौड़ाई बढ़ती जाती है। कुल <strong>18 IT Grades</strong> को तीन श्रेणियों में बाँटा गया है: <strong>IT01, IT0, IT1–IT5</strong> = <strong>GAUGES</strong> (अति सूक्ष्म माप गेज निर्माण), <strong>IT6–IT11</strong> = <strong>FITS</strong> (मशीन पार्ट्स व फिटिंग कार्य), तथा <strong>IT12–IT16</strong> = <strong>COARSE TOLERANCE</strong> (कास्टिंग, फोर्जिंग व रोलिंग)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q125.png" alt="NCVT PYQ चित्र: Unilateral Tolerance (25 +0.021 / −0.000) — Lower Limit = 25.00 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q125.png', 'NCVT PYQ चित्र: Unilateral Tolerance (25 +0.021 / −0.000) — Lower Limit = 25.00 mm')"><div class="diagram-caption">NCVT PYQ चित्र: Unilateral Tolerance (25 +0.021 / −0.000) — Lower Limit = 25.00 mm</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ Basic Size = <code>25 mm</code>, Upper Deviation = <code>+0.021 mm</code> और Lower Deviation = <code>−0.000 mm</code> दिया है (एकतरफ़ा/Unilateral टॉलरेंस)। अतः <strong>Lower Limit = <code>25 − 0.000 = 25.00 mm</code></strong> तथा Upper Limit = <code>25.021 mm</code> (NCVT PYQ उत्तर: <code>25.00 mm</code>)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q145.png" alt="NCVT PYQ चित्र: Bilateral Tolerance (20 +0.008 / −0.005) — Upper Limit = 20.008 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q145.png', 'NCVT PYQ चित्र: Bilateral Tolerance (20 +0.008 / −0.005) — Upper Limit = 20.008 mm')"><div class="diagram-caption">NCVT PYQ चित्र: Bilateral Tolerance (20 +0.008 / −0.005) — Upper Limit = 20.008 mm</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ Basic Size = <code>20 mm</code>, Upper Deviation = <code>+0.008 mm</code> और Lower Deviation = <code>−0.005 mm</code> दिया है (द्वि-तरफ़ा/Bilateral टॉलरेंस)। अतः <strong>Upper Limit = <code>20 + 0.008 = 20.008 mm</code></strong>, Lower Limit = <code>19.995 mm</code> व कुल Tolerance = <code>0.013 mm</code> (NCVT PYQ उत्तर: <code>20.008</code>)।</p>
          
          `
        },
        {
          heading: "Hole Basis vs Shaft Basis System और 3 प्रकार के Fits",
          html: `

            ${window.ITI_DIAGRAMS.fits_hole_shaft_basis}
            <p><strong>तुलनात्मक चार्ट में क्या देखें:</strong> ऊपर <strong>Hole Basis System</strong> में Basic Hole (<code>H7</code>) का निचला किनारा <code>EI = 0</code> पर स्थिर रहकर शाफ्ट बदलता है, जबकि नीचे <strong>Shaft Basis System</strong> में Basic Shaft (<code>h6</code>) का ऊपरी किनारा <code>es = 0</code> पर स्थिर रहकर होल का साइज बदलता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_hole_basis.png" alt="NIMI चित्र: Hole Basis System — स्थिर H Hole में a–h Clearance, js–n Transition व p–zc Interference Fit" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_hole_basis.png', 'NIMI चित्र: Hole Basis System — स्थिर H Hole में a–h Clearance, js–n Transition व p–zc Interference Fit')"><div class="diagram-caption">NIMI चित्र: Hole Basis System — स्थिर H Hole में a–h Clearance, js–n Transition व p–zc Interference Fit</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Hole Basis System का 3D कट-सेक्शन</div>
              <p>इस 3D चित्र में बाहरी ब्लॉक की <strong>HOLE TOLERANCE (H)</strong> पूरी लंबाई में एकसमान (<code>ZERO LINE</code> पर) स्थिर दिखाई गई है, जबकि भीतर लगे <strong>SHAFT</strong> का व्यास बाएँ से दाएँ क्रमशः बढ़ता जा रहा है:</p>
              <ul>
                <li><strong>CLEARANCE FIT (<code>a, b, c, d, e, f, g, h</code>):</strong> बाईं ओर शाफ्ट होल से छोटा है, दोनों के बीच स्पष्ट खाली जगह (Clearance) दिख रही है।</li>
                <li><strong>TRANSITION FIT (<code>js, k, m, n</code>):</strong> मध्य भाग में शाफ्ट और होल के टॉलरेंस ज़ोन एक-दूसरे पर ओवरलैप करते हैं।</li>
                <li><strong>INTERFERENCE FIT (<code>p, r, s, t, u, v, x, y, z, za, zb, zc</code>):</strong> दाईं ओर शाफ्ट होल से मोटा हो जाता है, जिससे केवल Press या Shrink फिटिंग से ही जुड़ सकता है।</li>
              </ul>
            </div>

            ${window.ITI_DIAGRAMS.limits_fits}
            <p><strong>आरेख में क्या देखें:</strong> सरल 2D रूप में यह स्पष्ट करता है कि होल और शाफ्ट के टॉलरेंस बॉक्स की ऊँचाई-नीचाई बदलने से फिट का स्वभाव तुरंत Clearance से Transition और Interference में बदल जाता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q102.png" alt="NCVT PYQ चित्र: Clearance Fit — होल का साइज और टॉलरेंस ज़ोन हमेशा शाफ्ट से बड़ा व ऊपर" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q102.png', 'NCVT PYQ चित्र: Clearance Fit — होल का साइज और टॉलरेंस ज़ोन हमेशा शाफ्ट से बड़ा व ऊपर')"><div class="diagram-caption">NCVT PYQ चित्र: Clearance Fit — होल का साइज और टॉलरेंस ज़ोन हमेशा शाफ्ट से बड़ा व ऊपर</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर <strong>HOLE</strong> और <strong>SHAFT</strong> के क्रॉस-सेक्शन में शाफ्ट का ऊपरी किनारा होल के अंदरूनी किनारे से नीचे दिख रहा है; दाईं ओर Zero line (<code>0</code>) के ऊपर Hole का बॉक्स और <code>0</code> रेखा के नीचे Shaft का बॉक्स बना है — यानी दोनों के बीच हमेशा धनात्मक अंतराल (Clearance) रहेगा (NCVT PYQ उत्तर: <em>Clearance fit</em>)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q159.png" alt="NCVT PYQ चित्र: Interference Fit — शाफ्ट का व्यास होल के अंदरूनी व्यास से बड़ा (ऊपर ओवरलैप तीर)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q159.png', 'NCVT PYQ चित्र: Interference Fit — शाफ्ट का व्यास होल के अंदरूनी व्यास से बड़ा (ऊपर ओवरलैप तीर)')"><div class="diagram-caption">NCVT PYQ चित्र: Interference Fit — शाफ्ट का व्यास होल के अंदरूनी व्यास से बड़ा (ऊपर ओवरलैप तीर)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर <strong>HOLE</strong> और दाईं ओर <strong>SHAFT</strong> दिखाया गया है, और दोनों के शीर्ष किनारों के बीच दो विपरीत तीर स्पष्ट दिखाते हैं कि <strong>SHAFT का व्यास HOLE से बड़ा</strong> है। इस ओवरलैप (Negative allowance) के कारण यह <strong>Interference Fit</strong> है (NCVT PYQ उत्तर: <em>Interference fit</em>)।</p>

            <ul>
              <li><strong>Hole Basis System (<code>H</code> — सबसे प्रचलित):</strong> इसमें Hole का Lower Deviation <code>EI = 0</code> (Basic Hole) स्थिर रखकर Shaft के साइज बदलकर विभिन्न Fits बनाए जाते हैं — क्योंकि मानक Drill, Reamer और Broach से होल का साइज बदलना कठिन/महँगा है, जबकि Lathe/Grinder पर शाफ्ट को किसी भी साइज में टर्न करना आसान है!</li>
              <li><strong>Shaft Basis System (<code>h</code>):</strong> इसमें Shaft का Upper Deviation <code>es = 0</code> स्थिर रहता है और Hole का साइज बदलते हैं (उपयोग: Bright drawn steel bars जहाँ एक ही शाफ्ट पर कई पुल्ली/बेयरिंग बैठानी हों)।</li>
              <li><strong>1. Clearance Fit:</strong> हमेशा ढीलापन (Positive Allowance — <code>Min Hole &gt; Max Shaft</code>)। उदाहरण: पिस्टन-सिलेंडर, लूज़ पुल्ली, स्लाइडिंग बुश (जैसे <code>20 H7/g6</code>)।</li>
              <li><strong>2. Transition Fit:</strong> दोनों के Tolerance Zones ओवरलैप करते हैं (कभी हल्का Clearance, कभी हल्का Interference)। उदाहरण: <strong>Locating Dowel Pin</strong>, Coupling, Spigot (जैसे <code>75 H8/j7</code>, <code>H7/k6</code>)।</li>
              <li><strong>3. Interference Fit:</strong> शाफ्ट हमेशा होल से बड़ा (Negative Allowance — Press/Shrink fit से जुड़ते हैं)। उदाहरण: रेल पहिये का धुरा, बुश को हाउसिंग में दबाना (जैसे <code>25 H7/p6</code>)।</li>
            </ul>
          
          `
        },
        {
          heading: "Solved Numericals (Tolerance, Clearance, Interference & Allowance)",
          html: `

            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण 1: Tolerance व Deviation (<code>20 +0.008 / −0.005 mm</code>)</div>
              <p>Upper Limit = <code>20 + 0.008 = 20.008 mm</code> | Lower Limit = <code>20 − 0.005 = 19.995 mm</code><br/>
              ⇒ <strong>Tolerance = 20.008 − 19.995 = <code>0.013 mm</code></strong> (ध्यान दें: या सीधे <code>|+0.008 − (−0.005)| = 0.013 mm</code>)।</p>
            </div>
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण 2 (NIMI टेक्स्टबुक): Fit <code>20 H7/g6</code> (Clearance Fit)</div>
              <p>IS: 919 चार्ट से <code>20 H7</code> (Hole) = <code>+21 / 0 μm</code> ⇒ <code>20.021</code> से <code>20.000 mm</code>।<br/>
              <code>20 g6</code> (Shaft) = <code>−7 / −20 μm</code> ⇒ <code>19.993</code> से <code>19.980 mm</code>।<br/>
              • <strong>Minimum Clearance (Allowance)</strong> = Min Hole − Max Shaft = <code>20.000 − 19.993 = <strong>0.007 mm</strong></code><br/>
              • <strong>Maximum Clearance</strong> = Max Hole − Min Shaft = <code>20.021 − 19.980 = <strong>0.041 mm</strong></code>।</p>
            </div>
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण 3 (NIMI टेक्स्टबुक): Fit <code>25 H7/p6</code> (Interference Fit)</div>
              <p>Hole (<code>25 H7</code>) = <code>25.000</code> से <code>25.021 mm</code> | Shaft (<code>25 p6</code>) = <code>25.022</code> से <code>25.035 mm</code>।<br/>
              • <strong>Minimum Interference</strong> = Min Shaft − Max Hole = <code>25.022 − 25.021 = <strong>0.001 mm</strong></code><br/>
              • <strong>Maximum Interference</strong> = Max Shaft − Min Hole = <code>25.035 − 25.000 = <strong>0.035 mm</strong></code>।</p>
            </div>
            <div data-tool-widget="limits-fits"></div>
          
          `
        }
      ]
    },
    {
      id: "12.4",
      title: "12.4 Inspection & Limit Gauges (Taylor's Principle, Workshop Gauges & Slip Gauges)",
      summary: "Taylor's Principle, Plug/Ring/Snap/Thread Gauges (Go vs No-Go पहचान), Feeler (BIS Sets), Screw Pitch, Radius/Fillet, Drill, Telescopic/Small Hole व Slip Gauges (Wringing व Grades).",
      sections: [
        {
          heading: "Limit Gauges (Go / No-Go) व Taylor's Principle (NIMI Ex. 1.5.77–78)",
          html: `

            <p>मास प्रोडक्शन में हर पुर्जे की सटीक रीडिंग पढ़ने के बजाय कम समय में <em>Accept/Reject</em> करने के लिए <strong>Limit Gauges (Tool Steel से निर्मित, Hardened व Lapped)</strong> का उपयोग होता है:</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_plug_gauge.png" alt="NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge — लंबा GO (24.985) व छोटा NO-GO (25.015)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_plug_gauge.png', 'NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge — लंबा GO (24.985) व छोटा NO-GO (25.015)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge — लंबा GO (24.985) व छोटा NO-GO (25.015)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस <strong>DOUBLE ENDED PLUG GAUGE</strong> के बाएँ सिरे पर <strong>GO 24.985</strong> (लंबा बेलनाकार प्लग — जो होल के Minimum Limit व सीधापन की जाँच करता है और बिना ज़ोर लगाए अंदर जाना चाहिए) तथा दाएँ सिरे पर <strong>NO GO 25.015</strong> (छोटा बेलनाकार प्लग — जो होल के Maximum Limit की जाँच करता है और अंदर बिल्कुल नहीं जाना चाहिए) अंकित है। ध्यान दें कि NO-GO सिरे के पास हैंडल पर एक गोल पट्टी/ग्रूव बनी है ताकि छूकर या देखकर तुरंत पहचान हो सके।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_ring_gauge.png" alt="NIMI चित्र: Plain Ring Gauge — शाफ्ट का बाहरी व्यास जाँचने हेतु (‘GO’ रिंग गेज, ‘0’ चिह्नित)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_ring_gauge.png', 'NIMI चित्र: Plain Ring Gauge — शाफ्ट का बाहरी व्यास जाँचने हेतु (‘GO’ रिंग गेज, ‘0’ चिह्नित)')"><div class="diagram-caption">NIMI चित्र: Plain Ring Gauge — शाफ्ट का बाहरी व्यास जाँचने हेतु (‘GO’ रिंग गेज, ‘0’ चिह्नित)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यह बाहरी नर्लिंग वाला गोलाकार <strong>‘GO’ RING GAUGE</strong> (<code>0</code> अंकित) है, जिसके अंदरूनी चिकने बोर में शाफ्ट को डालकर उसके Maximum Shaft Limit की जाँच की जाती है। (ध्यान रहे: जब NO-GO Ring Gauge बनाया जाता है, तो उसकी बाहरी नर्लिंग के बीचों-बीच एक स्पष्ट <em>Annular Groove</em> बना होता है)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_snap_gauge.png" alt="NIMI चित्र: Adjustable Snap Gauge — एक Fixed Anvil व दो समायोज्य GO / NO-GO Anvils" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_snap_gauge.png', 'NIMI चित्र: Adjustable Snap Gauge — एक Fixed Anvil व दो समायोज्य GO / NO-GO Anvils')"><div class="diagram-caption">NIMI चित्र: Adjustable Snap Gauge — एक Fixed Anvil व दो समायोज्य GO / NO-GO Anvils</div></div>
            <p><strong>चित्र में क्या देखें:</strong> C-आकार के फ्रेम वाले इस <strong>ADJUSTABLE SNAP GAUGE</strong> में नीचे एक लंबा चपटा <strong>FIXED ANVIL</strong> है और ऊपर दो गोल <strong>ADJUSTABLE ANVILS</strong> (बाहरी = GO, अंदरूनी = NO-GO) लगे हैं जिन्हें लॉकिंग स्क्रू से स्लिप गेज की मदद से किसी भी शाफ्ट टॉलरेंस के लिए सेट किया जा सकता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_thread_plug_gauge.png" alt="NIMI चित्र: Thread Plug Gauge (GO M45 × 4 - 4H NO GO) — आंतरिक थ्रेड की जाँच हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_thread_plug_gauge.png', 'NIMI चित्र: Thread Plug Gauge (GO M45 × 4 - 4H NO GO) — आंतरिक थ्रेड की जाँच हेतु')"><div class="diagram-caption">NIMI चित्र: Thread Plug Gauge (GO M45 × 4 - 4H NO GO) — आंतरिक थ्रेड की जाँच हेतु</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस डबल-एंडेड गेज पर <strong>GO M45 × 4 - 4H NO GO</strong> लिखा है। बाईं ओर का लंबा थ्रेडेड सिरा <strong>GO</strong> है जो होल की पूरी थ्रेड लंबाई, पिच व फॉर्म को चेक करता है; जबकि दाईं ओर का बहुत छोटा (केवल 2–3 थ्रेड वाला) सिरा <strong>NO-GO</strong> है जो केवल Effective/Pitch Diameter की ऊपरी सीमा जाँचता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_thread_ring_gauge.png" alt="NIMI चित्र: Thread Ring Gauge (M40-6h) — सादा ‘GO’ रिंग तथा Annular Groove वाला ‘NOGO’ रिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_thread_ring_gauge.png', 'NIMI चित्र: Thread Ring Gauge (M40-6h) — सादा ‘GO’ रिंग तथा Annular Groove वाला ‘NOGO’ रिंग')"><div class="diagram-caption">NIMI चित्र: Thread Ring Gauge (M40-6h) — सादा ‘GO’ रिंग तथा Annular Groove वाला ‘NOGO’ रिंग</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर <strong>‘GO’ THREAD RING GAUGE</strong> (<code>M40-6h</code>, निशान <code>0</code>) की बाहरी नर्लिंग पूरी समतल है, जबकि दाईं ओर <strong>‘NOGO’ THREAD RING GAUGE</strong> (<code>M40-6h</code>, निशान <code>-0.062</code>) की नर्लिंग के बीच में एक गहरा <strong>Annular Groove (गोलाकार खाँचा)</strong> बना है। ये दोनों बाहरी थ्रेड (बोल्ट/शाफ्ट) की GO / NO-GO जाँच करते हैं।</p>

            <ul>
              <li><strong>Progressive Plug Gauge:</strong> एक ही तरफ पहले <code>GO</code> और ठीक उसके पीछे <code>NO-GO</code> व्यास बना होता है (केवल Through holes हेतु तेज़ जाँच)।</li>
              <li><strong>Taylor’s Principle (सबसे महत्वपूर्ण सिद्धांत):</strong>
                <ul>
                  <li><strong>GO Gauge</strong> एक ही बार में सभी अधिकतम सामग्री सीमाएँ (Maximum Material Limit — Size + Straightness/Roundness/Form) पूरे हिस्से में चेक करना चाहिए।</li>
                  <li><strong>NO-GO Gauge</strong> एक बार में केवल <strong>एक ही आयाम (Single Dimension)</strong> के Minimum Material Limit को चेक करना चाहिए।</li>
                </ul>
              </li>
            </ul>
          
          `
        },
        {
          heading: "Workshop Gauges (Feeler, Pitch, Radius, Drill, Telescopic) व Slip Gauges",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_screw_pitch_gauge.png" alt="NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm मीट्रिक पिच की दाँतेदार पत्तियाँ)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_screw_pitch_gauge.png', 'NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm मीट्रिक पिच की दाँतेदार पत्तियाँ)')"><div class="diagram-caption">NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm मीट्रिक पिच की दाँतेदार पत्तियाँ)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस फोल्डिंग <strong>SCREW PITCH GAUGE</strong> के हैंडल पर <code>0.35 to 5.00 mm pitch</code> लिखा है। बाएँ सिरे पर बारीक पिच (<code>0.35, 0.5, 0.75, 0.8, 1.0, 1.25, 1.5 mm</code>) और दाएँ सिरे पर बड़ी पिच (<code>2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0 mm</code>) की दाँतेदार पत्तियाँ जुड़ी हैं। सही माप के लिए पत्ती के दाँतों को थ्रेड की पूरी लंबाई पर सटाकर रोशनी के विरुद्ध जाँचें।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q217.png" alt="NCVT PYQ चित्र: Radius / Fillet Gauge — बाईं पत्तियों से आंतरिक व दाईं पत्तियों से बाहरी त्रिज्या जाँचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q217.png', 'NCVT PYQ चित्र: Radius / Fillet Gauge — बाईं पत्तियों से आंतरिक व दाईं पत्तियों से बाहरी त्रिज्या जाँचना')"><div class="diagram-caption">NCVT PYQ चित्र: Radius / Fillet Gauge — बाईं पत्तियों से आंतरिक व दाईं पत्तियों से बाहरी त्रिज्या जाँचना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> दोनों सिरों पर मुड़ने वाली पत्तियों वाले इस <strong>Radius / Fillet Gauge</strong> (NCVT PYQ उत्तर: <em>Radius gauge</em>) में ध्यान से अंतर देखें: <strong>बाईं ओर</strong> की पत्तियों के बाहर के कोने उत्तल (Convex) गोल हैं जो <em>भीतरी कोनों / Fillet</em> को जाँचती हैं, जबकि <strong>दाईं ओर</strong> की पत्तियों में अवतल (Concave) गोलाई कटी है जो <em>बाहरी गोल किनारों (External Radius)</em> को जाँचती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_feeler_gauge.png" alt="NIMI चित्र: Feeler Gauge — संकीर्ण गैप जाँचने हेतु 0.03 से 2.00 mm तक की पतली स्टील पत्तियाँ" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_feeler_gauge.png', 'NIMI चित्र: Feeler Gauge — संकीर्ण गैप जाँचने हेतु 0.03 से 2.00 mm तक की पतली स्टील पत्तियाँ')"><div class="diagram-caption">NIMI चित्र: Feeler Gauge — संकीर्ण गैप जाँचने हेतु 0.03 से 2.00 mm तक की पतली स्टील पत्तियाँ</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसमें बारीक मोटाई वाली टेपर स्प्रिंग-स्टील पत्तियाँ (<code>0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 1.00, 2.00 mm</code> अंकित) एक होल्डर में धुरी पर कसी हैं। दो मिलान सतहों के बीच के सूक्ष्म गैप (जैसे स्पार्क प्लग, वाल्व टैपेट, बेयरिंग क्लियरेंस) में पत्ती सरकाते समय हल्का खिंचाव (<em>Slight Pull</em>) महसूस हो, तो वही सही गैप है (एक साथ कई पत्तियाँ जोड़कर भी मापा जा सकता है)।</p>

            <ul>
              <li><strong>Feeler Gauge (BIS सेट):</strong> स्प्रिंग स्टील की 100 mm लंबी पत्तियाँ (<code>0.03–1 mm</code>)। BIS के <strong>4 सेट (Set 1, 2, 3, 4 — Set 4 में 13 पत्तियाँ 0.03–0.50 mm)</strong> होते हैं।</li>
              <li><strong>Radius &amp; Fillet Gauge रेंज:</strong> <code>1–7 mm</code>, <code>7.5–15 mm</code> व <code>15.5–25 mm</code> (<code>0.5 mm</code> step) में उपलब्ध।</li>
              <li><strong>Drill Gauge:</strong> आयताकार प्लेट जिसमें Number (<code>1–80</code>) व Letter (<code>A–Z</code>) ड्रिल के व्यास जाँचने के छेद बने होते हैं।</li>
              <li><strong>Telescopic Gauge व Small Hole Gauge:</strong> ये <strong>Indirect (अप्रत्यक्ष)</strong> गेज हैं — Telescopic Gauge (<code>8–150 mm</code>) में दो स्प्रिंग-लोडेड प्लंजर व Small Hole Gauge (<code>3.2–12.7 mm</code>) में स्प्लिट बॉल होती है; होल में लॉक करके बाहर निकालते हैं और माप <strong>Outside Micrometer</strong> से पढ़ते हैं!</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 Slip Gauges (Johansson Gauge Blocks) — Wringing व 4 Grades</div>
              <ul>
                <li><strong>Wringing (रिंगिंग):</strong> दो Slip Gauges की दर्पण-समान लॅप्ड सतहों को साफ करके 90° पर क्रॉस रखकर हल्का दबाते हुए घुमाकर (Slide &amp; Twist) समानांतर करने से वे <strong>आणविक आकर्षण व वायुमंडलीय दाब</strong> से चिपक जाते हैं!</li>
                <li><strong>Protector Slips:</strong> घिसाव बचाने हेतु सेट के दोनों सिरों पर उच्च कठोरता वाले <strong>Tungsten Carbide</strong> या कठोर स्टील के प्रोटेक्टर स्लिप लगाते हैं।</li>
                <li><strong>4 Grades:</strong> <strong>Grade 00</strong> (Reference Lab), <strong>Grade 0</strong> (Inspection/Calibration), <strong>Grade I</strong> (Tool Room), <strong>Grade II</strong> (Workshop कार्य)। (उदा. <code>M112</code> मीट्रिक सेट में 112 टुकड़े होते हैं)।</li>
              </ul>
            </div>
          
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_13_lathe_maint"] = {
  id: "tt_13_lathe_maint",
  subject: "Trade Theory (TT)",
  title: "13. Lathe Machine, Turning & Basic Maintenance",
  summary: "Centre Lathe Specification व 5 मुख्य भाग, 3-Jaw vs 4-Jaw Chuck, Facing/Knurling/Taper (tan α/2)/Threading (DR/DN), Single-Point Tool Angles, Fasteners/Keys/Bearings व TPM/Lubrication/Preventive Maintenance.",
  sections: [
    {
      heading: "13.1 Centre Lathe Specification, Parts व Work-Holding",
      html: `

        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/centre_lathe.jpg" alt="चित्र: Centre Lathe Machine के मुख्य भाग (Headstock, Carriage, Tailstock, Bed) व 3-Jaw बनाम 4-Jaw Chuck" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/centre_lathe.jpg', 'चित्र: Centre Lathe Machine के मुख्य भाग (Headstock, Carriage, Tailstock, Bed) व 3-Jaw बनाम 4-Jaw Chuck')"><div class="diagram-caption">चित्र: Centre Lathe Machine के मुख्य भाग (Headstock, Carriage, Tailstock, Bed) व 3-Jaw बनाम 4-Jaw Chuck</div></div>
        <p><strong>चित्र में क्या देखें:</strong> बाएँ से दाएँ <em>Headstock</em> (Spindle व 3-Jaw Chuck सहित), बीच में <em>Bed</em> पर सरकता <em>Carriage</em> (Saddle, Cross Slide, Compound Rest, Tool Post, Apron), नीचे <em>Lead Screw</em> व <em>Feed Rod</em>, तथा दाएँ सिरे पर <em>Tailstock</em> (Dead Centre व Handwheel सहित) दिखाया गया है; ऊपर दाईं ओर 3-Jaw Self-Centering बनाम 4-Jaw Independent Chuck का फ्रंट व्यू है।</p>
        <div class="callout exam">
          <div class="callout-title">🎯 Centre Lathe Quick Revision (100% Exam Points)</div>
          <ul>
            <li><strong>4 Specifications:</strong> (1) Centre Height (<code>R</code>), (2) Swing over Bed (<code>D = 2R</code>), (3) Admit Between Centres (<code>Lc</code>), (4) Bed Length (<code>Lb</code>)।</li>
            <li><strong>Bed:</strong> <strong>Close-grained / Grey Cast Iron</strong> (उच्च Compressive Strength + कंपन सोखने हेतु) — Flat, Vee, Combination व Gap Bedways।</li>
            <li><strong>Headstock vs Tailstock:</strong> Headstock = All-Geared (Splash oil) या Cone Pulley (Back gear); Tailstock = Morse Taper बोर + <strong>Set-over Taper</strong>।</li>
            <li><strong>Carriage (5 भाग):</strong> H-आकार <strong>Saddle</strong>, Cross Slide, <strong>Compound Rest (360° घुमाव)</strong>, Tool Post, Apron।</li>
            <li><strong>Lead Screw vs Feed Rod:</strong> Lead Screw = <strong>Acme Thread (29°/30°)</strong> केवल Threading हेतु; Feed Shaft = सामान्य Auto-Feed हेतु।</li>
            <li><strong>3-Jaw (Universal) vs 4-Jaw (Independent):</strong> 3-Jaw = Scroll + Crown Wheel + Pinion (गोल/षट्कोणीय); 4-Jaw = अलग-अलग जबड़े (चौकोर/अनियमित/Eccentric, उच्च सटीकता)।</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "13.2 Turning Operations, Taper, Knurling व Threading Formulas",
      html: `

        <div class="callout formula">
          <div class="callout-title">📐 Lathe Turning, Taper &amp; Threading 1-Second Formulas</div>
          <ul>
            <li><strong>Compound Rest Taper:</strong> <code>tan(α/2) = (D − d) / (2 × L)</code> (छोटे व तीखे कोण के टेपर हेतु)।</li>
            <li><strong>Tailstock Set-over:</strong> <code>Offset = [(D − d) / 2] × (Total Job Length / Taper Length)</code> (लंबे व हल्के टेपर हेतु)।</li>
            <li><strong>Thread Change Gear Ratio:</strong> <code>DR / DN = Lead of Work / Lead of Lead Screw</code> (या <code>TPI on Lead Screw / TPI to be cut</code>)।</li>
            <li><strong>Cutting Speed &amp; Machining Time:</strong> <code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>T = L / (f × N)</code> (min)।</li>
            <li><strong>Knurling:</strong> काटने की नहीं बल्कि <strong>Forming/Pressing</strong> क्रिया — सामान्य टर्निंग की <strong>1/3rd गति</strong> व भरपूर कूलैंट!</li>
          </ul>
        </div>
        <div data-tool-widget="turning-taper"></div>
      
      `
    },
    {
      heading: "13.3 Single-Point Tool Angles, Coolants व Lathe Safety",
      html: `

        ${window.ITI_DIAGRAMS.lathe_tool_taper_geometry}
        <p><strong>ज्योमेट्री चार्ट में क्या देखें:</strong> ऊपरी भाग में सिंगल-पॉइंट टूल के तीन मूल कोणों का संबंध <code>α (Clearance) + β (Wedge/Lip) + γ (Rake) = 90°</code> तथा निचले भाग में टेपर टर्निंग के <code>D, d, L, α/2</code> और थ्रेडिंग गियर अनुपात <code>DR/DN</code> के सूत्र दिखाए गए हैं।</p>
        <div class="callout warn">
          <div class="callout-title">⚠️ Tool Angles, Coolant &amp; Safety Exam Traps</div>
          <ul>
            <li><strong>Rake Angle:</strong> Aluminium = <strong>+ve (15°–20°)</strong> | Brass = <strong>0°</strong> (Digging रोकने हेतु) | Carbide = <strong>−ve Rake</strong> | Clearance = <code>6°–8°</code>।</li>
            <li><strong>Coolant:</strong> MS/Steel = <strong>Soluble Oil (1:20)</strong> | Al = <strong>Kerosene</strong> | Cast Iron व Brass = <strong>Dry (Air jet)</strong>।</li>
            <li><strong>Centre Height:</strong> Facing में टूल ठीक केंद्र पर न हो तो बीच में <strong>Pip (उभार)</strong> छूटता है!</li>
            <li><strong>सुरक्षा:</strong> चालू करने से पहले हमेशा <strong>Chuck Key निकालें</strong>, चिप्स हाथ से न खींचें (Chip Hook), ढीले कपड़े/दस्ताने वर्जित!</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "13.4 Fasteners, Pins, Keys, Bearings & Seals",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>श्रेणी</th><th>प्रकार व मुख्य उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Pins</strong></td><td><strong>Dowel Pin</strong> (Alignment/Location), <strong>Taper Pin (1:50)</strong>, <strong>Cotter Pin</strong>, <strong>Spring Pin</strong> (कंपन में लचीला)।</td></tr>
              <tr><td><strong>Keys</strong></td><td><strong>Sunk</strong> (सामान्य टॉर्क), <strong>Feather</strong> (गियर स्लाइड), <strong>Gib-head</strong> (बाहर निकालने में आसान), <strong>Woodruff</strong> (अर्ध-वृत्ताकार, टेपर शाफ्ट)।</td></tr>
              <tr><td><strong>Locking</strong></td><td>Castle Nut + Split Pin, Lock/Check Nut, Spring Washer, Tab Washer (कंपन से नट खुलना रोकना)।</td></tr>
              <tr><td><strong>Bearings</strong></td><td>Bush (Friction); <strong>Ball</strong> (Point contact — तेज गति, हल्का भार); <strong>Roller</strong> (Line contact — भारी); <strong>Tapered Roller</strong> (Radial + Axial Thrust)।</td></tr>
              <tr><td><strong>Seals</strong></td><td>O-ring (उच्च दाब में Back-up ring सहित), Spring-loaded Lip Oil Seal, Wiper Seal (धूल रोकना), Chevron V-Seal।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    },
    {
      heading: "13.5 Maintenance Types, TPM, Lubrication & BIS Symbols",
      html: `

        <div class="callout exam">
          <div class="callout-title">🎯 Maintenance, Availability %, TPM &amp; BIS Oiling Symbols</div>
          <ul>
            <li><strong>Maintenance:</strong> <strong>Preventive (PM)</strong> = खराबी से <em>पहले</em> नियमित जाँच/तेल; <strong>Breakdown</strong> = खराब होने के <em>बाद</em> (ज्यादा Downtime); <strong>Predictive (CBM)</strong> = कंपन/तापमान से पूर्वानुमान।</li>
            <li><strong>TPM &amp; OEE:</strong> Total Productive Maintenance (“मशीनों का चिकित्सा विज्ञान”) — लक्ष्य: <strong>Zero Breakdown, Zero Defect</strong> | <code>Availability % = (Running Hrs / Available Hrs) × 100</code>।</li>
            <li><strong>Lubricants:</strong> Liquid (Oil — गियर बॉक्स), Semi-solid (Grease — बेयरिंग), Solid (Graphite/MoS₂ — अति उच्च ताप/दबाव)।</li>
            <li><strong>BIS Oiling Interval Symbols:</strong> <strong>Daily = वृत्त (○)</strong> &nbsp;|&nbsp; <strong>Weekly = त्रिभुज (△)</strong> &nbsp;|&nbsp; <strong>Monthly = वर्ग (□)</strong>।</li>
          </ul>
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "13.1",
      title: "13.1 Centre Lathe — Specification, Main Parts, Bed, Headstock, Carriage & Tailstock",
      summary: "Mother of Machine Tools, 4 Specifications (R, Swing D, ABC, Lb), Cast Iron Bedways, All-Geared vs Cone Pulley Headstock, Carriage (Saddle/Cross/Compound/Apron), Tool Posts, Tailstock व Tumbler Gear.",
      sections: [
        {
          heading: "Centre Lathe का सिद्धांत, Specification व मुख्य भाग (NIMI Ex. 1.7.90–92)",
          html: `

            <p><strong>Centre Lathe</strong> को <em>“Mother of all Machine Tools”</em> कहा जाता है क्योंकि इसमें जॉब दोनों केंद्रों या चक में घूमता है और सिंगल-पॉइंट कटिंग टूल द्वारा टर्निंग, फेसिंग, टेपर, थ्रेडिंग, ड्रिलिंग व बोरिंग जैसे कार्य किए जाते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/centre_lathe.jpg" alt="चित्र: Centre Lathe Machine के मुख्य भाग व 3-Jaw बनाम 4-Jaw चक तुलना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/centre_lathe.jpg', 'चित्र: Centre Lathe Machine के मुख्य भाग व 3-Jaw बनाम 4-Jaw चक तुलना')"><div class="diagram-caption">चित्र: Centre Lathe Machine के मुख्य भाग व 3-Jaw बनाम 4-Jaw चक तुलना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस लेआउट आरेख में मशीन के तीन प्रमुख स्तंभ — बाएँ सिरे पर <strong>Headstock</strong> (स्पिंडल व 3-Jaw Chuck), मध्य में <strong>Bed</strong> पर चलता <strong>Carriage</strong> (Tool Post, Compound Rest, Cross Slide, Saddle, Apron), और दाएँ सिरे पर <strong>Tailstock</strong> (Dead Centre व Handwheel) — के साथ-साथ नीचे <strong>Lead Screw</strong>, <strong>Feed Rod</strong> व <strong>Legs/Tray</strong> स्पष्ट दिखते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_parts.png" alt="NIMI चित्र (Ex. 1.7.90): Centre Lathe के मानक भाग — Headstock, Quick Change Gearbox, Carriage, Tailstock, Lead Screw व Feed Shaft" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_parts.png', 'NIMI चित्र (Ex. 1.7.90): Centre Lathe के मानक भाग — Headstock, Quick Change Gearbox, Carriage, Tailstock, Lead Screw व Feed Shaft')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.90): Centre Lathe के मानक भाग — Headstock, Quick Change Gearbox, Carriage, Tailstock, Lead Screw व Feed Shaft</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस NIMI रेखाचित्र में ऊपर-बाएँ <strong>HEADSTOCK</strong> (स्पीड बदलने के लीवरों सहित) व उसके ठीक नीचे <strong>QUICK CHANGE GEARBOX</strong> (थ्रेड पिच/फीड लीवर) दिखता है। बीच की केंद्र रेखा (Centre line) हेडस्टॉक स्पिंडल से दाएँ <strong>TAILSTOCK</strong> के डेड सेंटर को ठीक सीध में मिलाती है। मध्य में <strong>CARRIAGE</strong>, <strong>CROSS-SLIDE</strong> व <strong>COMPOUND REST</strong> लगे हैं, जो आगे-पीछे चलने के लिए नीचे <strong>BED</strong> पर टिके हैं और सामने <strong>LEAD SCREW</strong> व <strong>FEED SHAFT</strong> द्वारा संचालित होते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q199.png" alt="NCVT PYQ चित्र: Lathe Specification में X चिह्नित माप = Length Between Centres (केंद्रों के बीच की लंबाई)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q199.png', 'NCVT PYQ चित्र: Lathe Specification में X चिह्नित माप = Length Between Centres (केंद्रों के बीच की लंबाई)')"><div class="diagram-caption">NCVT PYQ चित्र: Lathe Specification में X चिह्नित माप = Length Between Centres (केंद्रों के बीच की लंबाई)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यहाँ हेडस्टॉक के लाइव सेंटर सिरे और टेलस्टॉक के डेड सेंटर की नोक के बीच की अधिकतम क्षैतिज दूरी को <strong>‘X’</strong> से दर्शाया गया है। यही <strong>Length Between Centres (<code>Lc</code> / Admit Between Centres)</strong> है, जो बताता है कि दोनों केंद्रों के बीच अधिकतम कितनी लंबाई का जॉब बाँधा जा सकता है (NCVT PYQ उत्तर: <em>Length between centres</em>)।</p>

            <p><strong>Lathe की Specification (साइज बताने के 4 प्रमुख माप):</strong></p>
            <ol>
              <li><strong>Height of Centres (<code>R</code>):</strong> बेड के ऊपर की सतह से स्पिंडल केंद्र की ऊँचाई।</li>
              <li><strong>Swing Diameter over Bed (<code>D = 2R</code>):</strong> बेड से टकराए बिना घूमने वाले जॉब का अधिकतम व्यास।</li>
              <li><strong>Length Between Centres (<code>Lc</code> / Admit Between Centres):</strong> दोनों केंद्रों के बीच समा सकने वाली अधिकतम जॉब लंबाई।</li>
              <li><strong>Length of Bed (<code>Lb</code>):</strong> लेथ बेड की कुल लंबाई (साथ ही Spindle bore, Spindle speed range व Thread range)।</li>
            </ol>
          
          `
        },
        {
          heading: "Bed, Headstock, Carriage, Tool Posts, Tailstock व Feed Mechanism",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_bed_ways.png" alt="NIMI चित्र (Ex. 1.7.91): Fine-Grain Cast Iron से बना Heavily Ribbed Lathe Bed व Vee/Flat Ways" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_bed_ways.png', 'NIMI चित्र (Ex. 1.7.91): Fine-Grain Cast Iron से बना Heavily Ribbed Lathe Bed व Vee/Flat Ways')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.91): Fine-Grain Cast Iron से बना Heavily Ribbed Lathe Bed व Vee/Flat Ways</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस क्रॉस-सेक्शन में <strong>HEAVY CONSTRUCTION FINE GRAIN CAST IRON</strong> का बना लेथ बेड दिखाया गया है। अंदर की ओर <strong>HEAVILY RIBBED</strong> (मजबूत आड़ी पसलियाँ) संरचना इसे मुड़ने से बचाती है और कंपन सोखती है। ऊपरी सतह पर सटीक <strong>MACHINED WAYS</strong> व <strong>VEE SLIDES</strong> (उल्टे V-आकार की गाइडवेज़) दिखती हैं जिन पर कैरिज और टेलस्टॉक बिना हिले फिसलते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_headstock.png" alt="NIMI चित्र: All-Geared Headstock का आंतरिक गियर बॉक्स — Clutch, Sliding Gears व Main Spindle Gear" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_headstock.png', 'NIMI चित्र: All-Geared Headstock का आंतरिक गियर बॉक्स — Clutch, Sliding Gears व Main Spindle Gear')"><div class="diagram-caption">NIMI चित्र: All-Geared Headstock का आंतरिक गियर बॉक्स — Clutch, Sliding Gears व Main Spindle Gear</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर की ओर मुख्य ड्राइव पुली और <strong>CLUTCH</strong> के साथ कई शाफ्टों पर स्लाइडिंग गियर (तीर के निशान <code>↔</code> गियर खिसकाने की दिशा बताते हैं) लगे हैं। नीचे की मुख्य अक्ष पर भारी <strong>MAIN SPINDLE GEAR</strong> है जो <strong>FEED DRIVER GEAR</strong> को भी गति देता है — पूरा गियर बॉक्स तेल के हौज़ (<em>Splash Lubrication</em>) में डूबा रहता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_carriage_saddle.png" alt="NIMI चित्र: Carriage के प्रमुख भाग — Tool Post, Cross Slide, Top Slide, Compound Rest व Saddle Lock" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_carriage_saddle.png', 'NIMI चित्र: Carriage के प्रमुख भाग — Tool Post, Cross Slide, Top Slide, Compound Rest व Saddle Lock')"><div class="diagram-caption">NIMI चित्र: Carriage के प्रमुख भाग — Tool Post, Cross Slide, Top Slide, Compound Rest व Saddle Lock</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस असेंबली में नीचे की H-आकार की <em>Saddle</em> पर दाईं ओर <strong>SADDLE LOCK</strong> नट लगा है। उसके ऊपर क्रॉस दिशा में सरकने वाली <strong>CROSS SLIDE</strong>, उसके ऊपर <code>360°</code> घूमने वाला गोल <strong>COMPOUND REST</strong> आधार, उसके ऊपर कोणीय फीड देने वाली <strong>TOP SLIDE</strong>, और सबसे ऊपर <strong>TOOL POST</strong> जुड़ा दिखाई देता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q89.png" alt="NCVT PYQ चित्र: Carriage में ‘X’ चिह्नित भाग = Top Slide (कोण पर छोटे टेपर हेतु फीड स्लाइड)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q89.png', 'NCVT PYQ चित्र: Carriage में ‘X’ चिह्नित भाग = Top Slide (कोण पर छोटे टेपर हेतु फीड स्लाइड)')"><div class="diagram-caption">NCVT PYQ चित्र: Carriage में ‘X’ चिह्नित भाग = Top Slide (कोण पर छोटे टेपर हेतु फीड स्लाइड)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इसमें तीर <strong>‘X’</strong> सीधे Compound Rest के ऊपर रखी स्लाइड (जिसके सिरे पर हैंडव्हील और ऊपर टूल पोस्ट कसा है) पर इशारा कर रहा है — इसे <strong>Top Slide</strong> (NCVT PYQ उत्तर: <em>Top slide</em>) कहते हैं। इसे घुमाकर छोटे व तीखे टेपर काटे जाते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_apron.png" alt="NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Lead Screw Lever (थ्रेडिंग Half-Nut)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_apron.png', 'NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Lead Screw Lever (थ्रेडिंग Half-Nut)')"><div class="diagram-caption">NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Lead Screw Lever (थ्रेडिंग Half-Nut)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> सैडल के सामने लटके <strong>Apron</strong> बॉक्स के पीछे बेड के समानांतर तीन हिस्से दिखते हैं: ऊपर दाँतेदार <em>Rack</em> (जिस पर हैंडव्हील का पिनियन चलकर कैरिज को हाथ से सरकाता है), बीच में मोटी चूड़ीदार <strong>LEAD SCREW</strong>, और नीचे चिकनी <strong>FEED SHAFT</strong>। सामने पैनल पर <strong>FEED SHAFT LEVER</strong> (सामान्य ऑटो-फीड हेतु) और <strong>LEAD SCREW LEVER</strong> (केवल थ्रेडिंग के दौरान Half-Nut बंद करने हेतु) अलग-अलग बने हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tumbler_gear.png" alt="NIMI चित्र: Tumbler Gear Mechanism — 2 बीच के गियर जो Lead Screw व Feed Shaft की दिशा पलटते हैं" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tumbler_gear.png', 'NIMI चित्र: Tumbler Gear Mechanism — 2 बीच के गियर जो Lead Screw व Feed Shaft की दिशा पलटते हैं')"><div class="diagram-caption">NIMI चित्र: Tumbler Gear Mechanism — 2 बीच के गियर जो Lead Screw व Feed Shaft की दिशा पलटते हैं</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर <strong>MACHINE SPINDLE</strong> पर <strong>SPINDLE DRIVER</strong> गियर लगा है और नीचे <strong>DRIVEN GEAR</strong> (हेडस्टॉक गियर ट्रेन) है। इन दोनों के बीच एक झूलते <strong>TUMBLER BRACKET</strong> पर दो एक जैसे <strong>TUMBLER GEAR</strong> लगे हैं — हैंडल को ऊपर या नीचे करने पर या तो एक गियर जुड़ता है (Forward/R.H. फीड) या दोनों गियर श्रेणी में जुड़ते हैं (Reverse/L.H. फीड), जिससे कैरिज के चलने की दिशा पलट जाती है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tool_post_4way.png" alt="NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post — 8 क्लैम्पिंग बोल्ट व Turret Lock हैंडल" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tool_post_4way.png', 'NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post — 8 क्लैम्पिंग बोल्ट व Turret Lock हैंडल')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post — 8 क्लैम्पिंग बोल्ट व Turret Lock हैंडल</div></div>
            <p><strong>चित्र में क्या देखें:</strong> यह चौकोर <strong>FOUR WAY TOOL POST</strong> (<strong>INDEXING TYPE TOOL POST</strong>) है जिसके चारों किनारों पर एक साथ 4 अलग-अलग कटिंग टूल (प्रत्येक 2 मजबूत बोल्ट से कसे, कुल 8 बोल्ट) बाँधे जा सकते हैं। ऊपर के <strong>TURRET LOCK</strong> लीवर को ढीला करके इसे घुमाते (Index करते) हैं ताकि हर ऑपरेशन के लिए टूल बार-बार बदलना न पड़े।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tailstock.png" alt="NIMI चित्र: Tailstock का कट-सेक्शन — सभी 10 अक्षर-चिह्नित पुर्जे (a, b, c, d, e, f, g, h, j, l)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tailstock.png', 'NIMI चित्र: Tailstock का कट-सेक्शन — सभी 10 अक्षर-चिह्नित पुर्जे (a, b, c, d, e, f, g, h, j, l)')"><div class="diagram-caption">NIMI चित्र: Tailstock का कट-सेक्शन — सभी 10 अक्षर-चिह्नित पुर्जे (a, b, c, d, e, f, g, h, j, l)</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: Tailstock के सभी अक्षर-चिह्नित भाग (a से l)</div>
              <ul>
                <li><code>a</code> = <strong>Base (बेस प्लेट):</strong> जो लेथ बेडवेज़ पर बैठती व सरकती है।</li>
                <li><code>b</code> = <strong>Body (बॉडी कास्टिंग):</strong> बेस <code>a</code> के ऊपर रखी ऊपरी कास्टिंग।</li>
                <li><code>c</code> = <strong>Barrel / Quill / Spindle:</strong> खोखली बेलनाकार स्लीव जिसमें बाएँ सिरे पर Morse Taper बोर व डेड सेंटर लगता है।</li>
                <li><code>d</code> = <strong>Spindle Clamping Lever:</strong> बैरल <code>c</code> को मनचाही लंबाई पर लॉक करने का लीवर।</li>
                <li><code>e</code> = <strong>Spindle Screw:</strong> बैरल के अंदर चलने वाला थ्रेडेड स्क्रू।</li>
                <li><code>f</code> = <strong>Nut (नट):</strong> बैरल के पिछले सिरे में फिक्स नट, जिससे स्क्रू घूमने पर बैरल आगे-पीछे होता है।</li>
                <li><code>g</code> = <strong>Handwheel:</strong> बैरल को हाथ से आगे-पीछे चलाने का पहिया।</li>
                <li><code>h</code> = <strong>Feather Key / Guide Screw:</strong> नीचे से बैरल के की-वे में बैठकर बैरल को घूमने से रोकती है।</li>
                <li><code>j</code> = <strong>Clamping Bolt &amp; Plate:</strong> बेड के नीचे से पूरे टेलस्टॉक को लेथ बेड पर कसने वाला बोल्ट।</li>
                <li><code>l</code> = <strong>Set-over / Offset Adjusting Screw:</strong> बॉडी <code>b</code> को बेस <code>a</code> पर दाएँ-बाएँ खिसकाकर लंबा टेपर काटने वाला स्क्रू।</li>
              </ul>
            </div>

            <ul>
              <li><strong>Headstock के 2 प्रकार:</strong> (1) <em>All-Geared Headstock</em> (लिवर से तुरंत कई स्पीड, Splash Lubrication व Oil Sight Glass), (2) <em>Cone Pulley Headstock</em> (कम शोर, <strong>Back Gear</strong> लगाने से 3 अतिरिक्त कम स्पीड मिलती हैं)।</li>
              <li><strong>Tool Posts के 3 प्रकार:</strong> <em>Single-way (American — Rocker arm से ऊँचाई सेट)</em>, <em>4-Way Indexing</em> और <em>Quick-Change Tool Post</em>।</li>
            </ul>
          
          `
        }
      ]
    },
    {
      id: "13.2",
      title: "13.2 Work-Holding (Chucks/Face Plate/Mandrel/Steady Rest), Turning, Knurling, Taper & Threading",
      summary: "3-Jaw vs 4-Jaw Chuck, Face Plate, Mandrels & Steady Rests, Facing/Turning/Undercutting/Knurling, Taper की 4 विधियाँ व Morse/7:24 Tapers, Thread Cutting (Simple/Compound Gear Train DR/DN, Chasing Dial व Centre Gauge).",
      sections: [
        {
          heading: "Work-Holding Devices (3-Jaw vs 4-Jaw Chuck, Face Plate, Mandrel व Steady Rest)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_3jaw_chuck.png" alt="NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Jaws" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_3jaw_chuck.png', 'NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Jaws')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Jaws</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: 3-Jaw Chuck कैसे काम करता है?</div>
              <p>इस कटे हुए (Cutaway) आरेख में चक की <strong>BODY</strong> और <strong>BACK PLATE</strong> के भीतर का मैकेनिज्म स्पष्ट दिखता है: जब <strong>CHUCK KEY</strong> को <em>Key Socket</em> में डालकर घुमाया जाता है, तो <strong>Bevel Gear Pinion</strong> पीछे लगे <strong>CROWN WHEEL</strong> को घुमाता है। Crown Wheel की आगे की सतह पर स्पाइरल चूड़ीदार <strong>SCROLL</strong> प्लेट बनी है, जिसके खाँचों में फँसकर तीनों जबड़े एक साथ केंद्र की ओर चलते हैं। ध्यान दें कि इसके जबड़े उलटे नहीं जा सकते — इसलिए <strong>INTERNAL JAW</strong> व <strong>EXTERNAL JAW</strong> के दो अलग-अलग सेट मिलते हैं।</p>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q11.png" alt="NCVT PYQ चित्र: 3-Jaw Chuck में ‘X’ चिह्नित भाग = Crown Wheel (स्क्रॉल के पीछे बेवल दाँतेदार चक्र)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q11.png', 'NCVT PYQ चित्र: 3-Jaw Chuck में ‘X’ चिह्नित भाग = Crown Wheel (स्क्रॉल के पीछे बेवल दाँतेदार चक्र)')"><div class="diagram-caption">NCVT PYQ चित्र: 3-Jaw Chuck में ‘X’ चिह्नित भाग = Crown Wheel (स्क्रॉल के पीछे बेवल दाँतेदार चक्र)</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस परीक्षा चित्र में तीर <strong>‘X’</strong> सीधे पिनियन से जुड़ने वाले बड़े बेवल गियर दाँतों पर इशारा कर रहा है — इसे <strong>Crown Wheel</strong> (NCVT PYQ उत्तर: <em>Crown wheel</em>) कहते हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_4jaw_chuck.png" alt="NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws, Square Thread Screw व Finger Pin" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_4jaw_chuck.png', 'NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws, Square Thread Screw व Finger Pin')"><div class="diagram-caption">NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws, Square Thread Screw व Finger Pin</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: 4-Jaw Independent Chuck के प्रमुख अंग</div>
              <ul>
                <li><strong>REVERSIBLE JAW:</strong> चारों जबड़े स्टेप्ड हैं और उन्हें बाहर निकालकर उल्टा (Reverse) भी लगाया जा सकता है (छोटे या बड़े बाहरी-भीतरी दोनों जॉब हेतु)।</li>
                <li><strong>SQUARE THREAD SCREW व KEY SOCKET:</strong> प्रत्येक जबड़े का अपना स्वतंत्र स्क्वायर-थ्रेडेड स्क्रू है जिसे <strong>KEY</strong> से अलग-अलग घुमाकर अनियमित या एक्सेंट्रिक जॉब को <code>0.02 mm</code> तक सटीक ट्रू (True) किया जा सकता है।</li>
                <li><strong>FINGER PIN:</strong> बॉडी में लगा पिन स्क्रू को बाहर निकलने से रोकता है; पिछले हिस्से में <strong>TAPER TO MATCH SPINDLE NOSE</strong> व <strong>KEY WAY</strong> बना है।</li>
              </ul>
            </div>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_faceplate.png" alt="NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate से जॉब बांधना व संतुलन हेतु Counter Weight" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_faceplate.png', 'NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate से जॉब बांधना व संतुलन हेतु Counter Weight')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate से जॉब बांधना व संतुलन हेतु Counter Weight</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बड़े, अनियमित कास्टिंग वाले <strong>WORK PIECE</strong> को पहले एक <strong>ANGLE PLATE</strong> पर नट-बोल्ट से कसा गया है और फिर उस एंगल प्लेट को स्लॉटेड <strong>FACE PLATE</strong> पर बाँधकर दाईं ओर टेलस्टॉक सेंटर से सहारा दिया गया है (नीचे बेडवेज़ की सुरक्षा हेतु लकड़ी का तख्ता रखा है)। चूँकि भार केंद्र से एक तरफ अधिक है, इसलिए घूमते समय कंपन रोकने के लिए ठीक विपरीत दिशा में एक भारी <strong>COUNTER WEIGHT</strong> कसा गया है!</p>

            <div class="table-wrap">
              <table>
                <thead><tr><th>विशेषता</th><th>3-Jaw (Universal / Self-Centering)</th><th>4-Jaw (Independent Chuck)</th></tr></thead>
                <tbody>
                  <tr><td><strong>संचालन</strong></td><td>तीनों जबड़े (120° पर) Scroll Plate व Crown Wheel से <strong>एक साथ</strong> चलते हैं।</td><td>चारों जबड़े (90° पर) अपने अलग Square-threaded Screw से <strong>स्वतंत्र रूप से</strong> चलते हैं।</td></tr>
                  <tr><td><strong>जॉब व जबड़े</strong></td><td>गोल व षट्कोणीय (Regular) जॉब; जबड़े Reversible नहीं (External/Internal अलग सेट)।</td><td>चौकोर, अनियमित, भारी व <strong>Eccentric</strong> जॉब; जबड़े <strong>Reversible</strong> होते हैं।</td></tr>
                  <tr><td><strong>सटीकता व पकड़</strong></td><td>त्वरित सेटिंग पर कम सटीकता (स्क्रॉल घिसने से run-out); हल्की/मध्यम पकड़।</td><td>उच्चतम सटीकता (<code>0.02 mm</code> तक Surface Gauge/DTI से True); बहुत मजबूत पकड़।</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Chuck Mounting सुरक्षा:</strong> भारी चक उतारते/चढ़ाते समय लेथ बेड के गाइडवे को टूटने से बचाने के लिए हमेशा बेड पर <strong>लकड़ी का तख्ता (Wooden Cradle/Board)</strong> रखें।</li>
              <li><strong>Lathe Mandrel (मैंड्रेल):</strong> खोखले (Hollow) बेलनाकार जॉब को दोनों केंद्रों के बीच पकड़कर बाहरी टर्निंग करने हेतु (प्रकार: <em>Plain, Step, Collar, Screwed, Expanding Mandrel</em>)।</li>
              <li><strong>Steady Rests (स्टेडी रेस्ट):</strong> लंबे पतले शाफ्ट को कटिंग बल से झुकने (Deflection) से बचाने हेतु — <strong>Fixed Steady</strong> (3 जबड़े, बेड पर कसा) तथा <strong>Travelling / Follower Steady</strong> (2 जबड़े, Saddle पर टूल के साथ चलता है)।</li>
            </ul>
          
          `
        },
        {
          heading: "Facing, Turning, Knurling व Taper Turning (Solved Examples)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q106.png" alt="NCVT PYQ चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर की जड़ में नाली बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q106.png', 'NCVT PYQ चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर की जड़ में नाली बनाना')"><div class="diagram-caption">NCVT PYQ चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर की जड़ में नाली बनाना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर दिख रहे स्टेप्ड शाफ्ट के बड़े और छोटे व्यास के मिलन बिंदु (Shoulder) पर चौकोर/नेकिंग टूल द्वारा एक सँकरी <strong>नाली (Groove / Undercut)</strong> काटी जा रही है। इसे <strong>Undercut Shoulder</strong> (NCVT PYQ उत्तर: <em>Undercut shoulder</em>) कहते हैं, ताकि थ्रेड काटते समय टूल सुरक्षित बाहर निकल सके या ग्राइंडिंग में कोना साफ रहे।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_knurling.png" alt="NIMI चित्र (Ex. 1.7.105): Knurling Operation — Grip Sleeve में पकड़े जॉब पर Knurling Tool से पैटर्न उभारना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_knurling.png', 'NIMI चित्र (Ex. 1.7.105): Knurling Operation — Grip Sleeve में पकड़े जॉब पर Knurling Tool से पैटर्न उभारना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.105): Knurling Operation — Grip Sleeve में पकड़े जॉब पर Knurling Tool से पैटर्न उभारना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर <strong>CHUCK JAW</strong> ने जॉब को नुकसान से बचाने के लिए <strong>GRIP SLEEVE</strong> के ऊपर पकड़ा है और दाईं ओर <strong>TAILSTOCK CENTRE</strong> का सहारा है। नीचे से <strong>KNURLING TOOL</strong> के कठोर दाँतेदार रोलर्स घूमते जॉब की सतह पर दबाए जा रहे हैं, जिससे खुरदुरी पकड़दार <strong>KNURLED SURFACE</strong> बनती है। याद रखें: यह कटिंग नहीं बल्कि <strong>Forming / Pressing</strong> क्रिया है — इसे <strong>सामान्य टर्निंग की 1/3rd गति</strong> व भरपूर कूलैंट से करें!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_taper_angles.png" alt="NIMI चित्र (Ex. 1.7.106): Taper कोण — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2) व डिग्री-मिनट-सेकंड" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_taper_angles.png', 'NIMI चित्र (Ex. 1.7.106): Taper कोण — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2) व डिग्री-मिनट-सेकंड')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.106): Taper कोण — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2) व डिग्री-मिनट-सेकंड</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस टेपर आरेख में दोनों तिरछी भुजाओं के बीच का पूरा कोण <strong>INCLUDED ANGLE OF TAPER (<code>θ</code>)</strong> है, जबकि केंद्र अक्ष (Centre line) और एक भुजा के बीच का कोण <strong>HALF ANGLE OF TAPER / SEMI ANGLE (<code>θ/2</code>)</strong> कहलाता है। नीचे कोण की इकाइयाँ दी हैं: <code>60 Seconds (") = 1 Minute (')</code> और <code>60 Minutes (') = 1 Degree (°)</code> — Compound Rest को हमेशा <strong><code>θ/2</code> (Half Angle)</strong> पर सेट किया जाता है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tailstock_offset.png" alt="NIMI चित्र: Tailstock Offset Method — जॉब की अक्ष को लेथ की अक्ष से खिसकाकर लंबा टेपर काटना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tailstock_offset.png', 'NIMI चित्र: Tailstock Offset Method — जॉब की अक्ष को लेथ की अक्ष से खिसकाकर लंबा टेपर काटना')"><div class="diagram-caption">NIMI चित्र: Tailstock Offset Method — जॉब की अक्ष को लेथ की अक्ष से खिसकाकर लंबा टेपर काटना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाएँ हेडस्टॉक के <em>Catch plate व Lathe carrier</em> और दाएँ टेलस्टॉक डेड सेंटर के बीच जॉब बँधा है। टेलस्टॉक को अपनी सामान्य स्थिति से सामने की ओर <strong>TAILSTOCK OFFSET</strong> दूरी खिसका दिया गया है, जिससे <strong>AXIS OF WORK BEING TURNED</strong>, लेथ की <strong>NORMAL AXIS OF LATHE</strong> से तिरछी हो जाती है — अब टूल पोस्ट को सीधे (<code>←</code> तीर दिशा में) ऑटो-फीड पर चलाने से जॉब पर लंबा और सटीक बाहरी टेपर कटता है!</p>

            <ul>
              <li><strong>Facing:</strong> जॉब के सिरे को समतल करना। टूल की नोक ठीक <strong>Centre Height</strong> पर होनी चाहिए — ऊपर या नीचे रहने पर केंद्र पर छोटा उभार (<strong>Pip</strong>) छूटता है या नोक टूटती है।</li>
              <li><strong>Knurling पैटर्न व ग्रेड:</strong> पैटर्न: <em>Diamond, Straight, Cross, Concave, Convex</em> (Grades: Coarse 14 TPI, Medium 21 TPI, Fine 33 TPI)।</li>
              <li><strong>Taper Turning की 4 विधियाँ:</strong> (1) <strong>Compound Rest Swivel</strong> (छोटे व तीखे टेपर, 360° घुमाव, हाथ से फीड), (2) <strong>Tailstock Set-Over</strong> (लंबे व हल्के ≤8° बाहरी टेपर, ऑटो-फीड), (3) <strong>Taper Turning Attachment</strong> (बाहरी व भीतरी दोनों टेपर), (4) <strong>Form Tool</strong> (चैम्फर जैसे बहुत छोटे टेपर)।</li>
              <li><strong>मानक Tapers (Exam Table):</strong> <strong>Morse Taper</strong> = <code>MT 0 से MT 6</code> (लगभग <code>1:20</code> — ड्रिल, लेथ सेंटर में Self-holding) | <strong>7/24 Taper</strong> = Self-releasing मिलिंग आर्बर (No. 30–60) | <strong>Pin Taper</strong> = <code>1:50</code> | <strong>Key/Keyway Taper</strong> = <code>1:100</code>।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 Taper Turning सूत्र व हल उदाहरण</div>
              <ul>
                <li><strong>Compound Rest Half Taper Angle:</strong> <code>tan(α/2) = (D − d) / (2 × L)</code><br/>
                <em>उदाहरण:</em> यदि <code>D = 50 mm</code>, <code>d = 30 mm</code> व <code>L = 100 mm</code> ⇒ <code>tan(α/2) = (50 − 30) / 200 = <strong>0.10</strong></code> (≈ <code>5° 43'</code>)।</li>
                <li><strong>Tailstock Set-Over:</strong> <code>Offset = [(D − d) / 2] × (Total Job Length / Taper Length)</code><br/>
                <em>उदाहरण:</em> <code>300 mm</code> लंबे शाफ्ट के <code>150 mm</code> हिस्से पर <code>D = 42 mm</code> से <code>d = 36 mm</code> टेपर ⇒ <code>Offset = [(42 − 36)/2] × (300 / 150) = 3 × 2 = <strong>6 mm</strong></code>।</li>
              </ul>
            </div>
          
          `
        },
        {
          heading: "Thread Cutting, Simple/Compound Gear Train (DR/DN), Chasing Dial व Centre Gauge",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_gear_train.png" alt="NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver व 2nd Driven" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_gear_train.png', 'NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver व 2nd Driven')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver व 2nd Driven</div></div>
            <p><strong>चित्र में क्या देखें:</strong> जब किसी बड़ी या बारीक पिच के लिए केवल दो गियर से काम न चले, तब <strong>Compound Gear Train</strong> उपयोग होती है। दाएँ ओर के फ्रंट व्यू में सबसे ऊपर <strong>1st DRIVER</strong> (स्पिंडल/स्टड पर) मध्यम शाफ्ट के <strong>1st DRIVEN</strong> को घुमाता है; उसी मध्यम शाफ्ट पर एक साथ जुड़ा <strong>2nd DRIVER</strong> नीचे लेड स्क्रू पर लगे <strong>2nd DRIVEN</strong> गियर को चलाता है (बाईं ओर के साइड व्यू में दोनों गियरों के दो अलग-अलग तल स्पष्ट दिखते हैं)।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_acme_thread.png" alt="NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British तथा 30° Metric IS:7008) — लेथ Lead Screw प्रोफ़ाइल" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_acme_thread.png', 'NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British तथा 30° Metric IS:7008) — लेथ Lead Screw प्रोफ़ाइल')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British तथा 30° Metric IS:7008) — लेथ Lead Screw प्रोफ़ाइल</div></div>
            <p><strong>चित्र में क्या देखें:</strong> ऊपर <strong>British 29° Acme Thread</strong> के सूत्र दिखाए गए हैं: <code>DEPTH = (0.500/N) + 0.010 in.</code>, <code>CREST = 0.3707/N</code>, <code>ROOT = (0.3707/N) − 0.0052 in.</code> (जहाँ <code>N = TPI</code>)। नीचे <strong>Metric Trapezoidal / Acme (30°, IS:7008)</strong> में बाहरी (<code>EXT. THREAD</code>) व आंतरिक (<code>INT. THREAD</code>) चूड़ी के जुड़ाव (<code>36 × 6</code> उदाहरण सहित <code>ac, H1, H3, h3, R1, R2, R3</code>) दिखाए गए हैं। इसी तिरछी दीवार के कारण लेथ की <strong>Half-Nut</strong> बिना अटके आसानी से जुड़ती-छूटती है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_chasing_dial.png" alt="NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear, Shaft, Graduated Dial (0–4) व Index Line" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_chasing_dial.png', 'NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear, Shaft, Graduated Dial (0–4) व Index Line')"><div class="diagram-caption">NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear, Shaft, Graduated Dial (0–4) व Index Line</div></div>
            <p><strong>चित्र में क्या देखें:</strong> लेथ के <strong>SADDLE</strong> के दाईं ओर एक <strong>BRACKET</strong> पर लगी ऊर्ध्वाधर <strong>SHAFT</strong> के निचले सिरे पर पीतल/काँसे का <strong>WORM GEAR</strong> लगा है जो सीधे घूमती हुई <strong>LEAD SCREW</strong> से जुड़ा रहता है। सबसे ऊपर लगी <strong>GRADUATED DIAL</strong> (<code>0, 1, 2, 3, 4</code> अंकों वाली) स्थिर <strong>‘0’ INDEX LINE</strong> के सामने घूमती है — मल्टी-पास थ्रेडिंग में हाफ-नट को हर बार सही निशान पर बंद करने से टूल बिल्कुल पिछली चूड़ी के अंदर ही चलता है!</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q124.png" alt="NCVT PYQ चित्र: सेंटर-टू-सेंटर सेटअप (X चिह्नित भाग) — CBT परीक्षा में Centre Gauge सेटिंग से संबद्ध प्रश्न" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q124.png', 'NCVT PYQ चित्र: सेंटर-टू-सेंटर सेटअप (X चिह्नित भाग) — CBT परीक्षा में Centre Gauge सेटिंग से संबद्ध प्रश्न')"><div class="diagram-caption">NCVT PYQ चित्र: सेंटर-टू-सेंटर सेटअप (X चिह्नित भाग) — CBT परीक्षा में Centre Gauge सेटिंग से संबद्ध प्रश्न</div></div>
            <p><strong>चित्र में क्या देखें (महत्वपूर्ण CBT स्पष्टीकरण):</strong> चित्र में बाएँ ओर खोखले स्पिंडल की प्लेट, बीच में <em>Lathe Carrier / Dog</em> तथा नुकीले सेंटर/जॉब को <strong>‘X’</strong> से चिह्नित किया गया है; परंतु NCVT / BharatSkills CBT परीक्षा बैंक (Q.124) में इस चित्र के साथ <em>“‘X’ से चिह्नित गेज का नाम क्या है?”</em> पूछकर मानक उत्तर <strong>Centre Gauge</strong> (Fishtail Gauge) दिया गया है।<br/>
            <strong>Centre Gauge का वास्तविक कार्य:</strong> यह स्टील की पतली पत्ती वाला गेज है जिसमें <code>60°</code> (Metric/Unified) व <code>55°</code> (BSW) के V-खाँचे बने होते हैं — इसका उपयोग सिंगल-पॉइंट थ्रेडिंग टूल के कोण को ग्राइंड करके जाँचने तथा टूल को जॉब की केंद्र रेखा के ठीक <strong>90° (लंबवत)</strong> सेट करने के लिए किया जाता है!</p>

            <ul>
              <li><strong>प्रमुख Power Threads:</strong> <strong>Square Thread</strong> (पॉवर स्क्रू, वाइस), <strong>Acme Thread (29° / Metric 30°)</strong> (लेथ Lead Screw), <strong>Buttress Thread (45°/7°)</strong> (एक ही दिशा में भारी भार — रैचेट/कारपेंटरी वाइस)।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧮 Solved Example: Change Gear Ratio (<code>DR / DN</code>)</div>
              <p>सूत्र: <code>Driver (DR) / Driven (DN) = Lead (Pitch) of Work / Lead (Pitch) of Lead Screw</code><br/>
              <em>उदाहरण (NIMI Ex. 1.7.107):</em> यदि लेथ की Lead Screw की पिच <code>5 mm</code> है और जॉब पर <code>1.5 mm</code> पिच की थ्रेड काटनी है:<br/>
              ⇒ <code>DR / DN = 1.5 / 5 = 3 / 10 = (3 × 10) / (10 × 10) = <strong>30 (Driver) / 100 (Driven)</strong></code> दाँतों वाले गियर लगाएँ!</p>
            </div>
            <div data-tool-widget="turning-taper"></div>
          
          `
        }
      ]
    },
    {
      id: "13.3",
      title: "13.3 Fasteners, Pins, Keys, Bearings & Dynamic Seals",
      summary: "Clearance/Body-Fit/Anti-Fatigue Bolts, Dowel/Cotter/Taper (1:50)/Spring Pins, 4 Keys, Nut Locking, Friction vs Anti-Friction Bearings व Static/Dynamic Oil Seals.",
      sections: [
        {
          heading: "Bolts, Pins, Keys व Nut Locking Devices (NIMI Ex. 1.8.113–114)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q219.png" alt="NCVT PYQ चित्र: Bolt with Clearance Hole — दो प्लेटों को जोड़ने हेतु छेद व बोल्ट के बीच हल्का गैप" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q219.png', 'NCVT PYQ चित्र: Bolt with Clearance Hole — दो प्लेटों को जोड़ने हेतु छेद व बोल्ट के बीच हल्का गैप')"><div class="diagram-caption">NCVT PYQ चित्र: Bolt with Clearance Hole — दो प्लेटों को जोड़ने हेतु छेद व बोल्ट के बीच हल्का गैप</div></div>
            <p><strong>चित्र में क्या देखें:</strong> दो हैच की हुई प्लेटों के आर-पार एक षट्कोणीय बोल्ट और नीचे नट लगा है। ध्यान से देखें — बोल्ट के शैंक और प्लेट के छेद की दीवार के बीच दोनों तरफ हल्का खाली स्थान (<strong>Clearance</strong>) दिख रहा है! यही <strong>Bolt with Clearance Hole</strong> है (NCVT PYQ उत्तर: <em>Bolt with clearance hole</em>) जो सामान्य असेंबली में हल्के मिसअलाइनमेंट को आसानी से सहन कर लेता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q5.png" alt="NCVT PYQ चित्र: Dowel Pin Holes — दो प्लेटों को बार-बार खोलने-जोड़ने पर सटीक Alignment बनाए रखना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q5.png', 'NCVT PYQ चित्र: Dowel Pin Holes — दो प्लेटों को बार-बार खोलने-जोड़ने पर सटीक Alignment बनाए रखना')"><div class="diagram-caption">NCVT PYQ चित्र: Dowel Pin Holes — दो प्लेटों को बार-बार खोलने-जोड़ने पर सटीक Alignment बनाए रखना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बीच में एक स्लॉटेड चीज़-हेड मशीन स्क्रू दोनों प्लेटों को कस रहा है, और उसके बाएँ व दाएँ दोनों तरफ दोनों प्लेटों से आर-पार गुजरने वाले दो सटीक रीम्ड छेद दिख रहे हैं। इन सटीक छेदों में <strong>Dowel Pin</strong> (NCVT PYQ उत्तर: <em>Dowel</em>) ठोककर दोनों भागों की बिल्कुल सटीक स्थिति (Location/Alignment) पक्की की जाती है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_taper_pin.png" alt="NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 टेपर) — Shaft और Collar को पक्का लॉक करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_taper_pin.png', 'NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 टेपर) — Shaft और Collar को पक्का लॉक करना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 टेपर) — Shaft और Collar को पक्का लॉक करना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> एक मोटे <strong>SHAFT</strong> के ऊपर <strong>COLLAR</strong> चढ़ा है और दोनों के आर-पार <code>1:50</code> मानक टेपर वाला <strong>TAPER PIN</strong> (ऊपरी सिरा थोड़ा चौड़ा, निचला पतला) फिट दिखाया गया है। इसे Taper Pin Reamer से फिनिश किए छेद में ठोकते हैं — यह मजबूत लॉकिंग देता है और मरम्मत के समय आसानी से निकाला भी जा सकता है।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q127.png" alt="NCVT PYQ चित्र: Tapered Cotter Pin (Bolt सहित) — गोल शाफ्ट को कंपन में मजबूती से लॉक करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q127.png', 'NCVT PYQ चित्र: Tapered Cotter Pin (Bolt सहित) — गोल शाफ्ट को कंपन में मजबूती से लॉक करना')"><div class="diagram-caption">NCVT PYQ चित्र: Tapered Cotter Pin (Bolt सहित) — गोल शाफ्ट को कंपन में मजबूती से लॉक करना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बीच में दिख रही गोल शाफ्ट के किनारे बने अर्ध-गोलाकार खाँचे में एक तिरछी सपाट सतह वाला पिन फँसा है जिसके निचले हिस्से में वॉशर और नट कसा है। इस प्रकार के पिन को परीक्षा बैंक में <strong>Cotter Pin</strong> (NCVT PYQ उत्तर: <em>Cotter pin</em> — साइकिल क्रैंक या हल्के लीवर लॉकिंग में प्रयुक्त टेपर्ड कॉटर बोल्ट) कहा गया है।</p>

            <ul>
              <li><strong>विशेष Bolts:</strong> <em>Clearance Hole Bolt</em> (आम क्लैम्पिंग), <em>Body Fit Bolt</em> (रिम्ड होल में बिल्कुल फिट — पार्ट्स की सापेक्ष गति रोकने हेतु), <em>Anti-Fatigue Bolt</em> (बदलते/झटके वाले भार जैसे Connecting Rod big end हेतु)।</li>
              <li><strong>Pins:</strong> <strong>Dowel Pin</strong> (सटीक Alignment), <strong>Parallel Pin</strong> (रीम्ड होल + रिटेनिंग रिंग), <strong>Taper Pin</strong> (<code>1:50</code>), <strong>Spring Pin</strong> (स्लॉटेड स्प्रिंग स्टील — थोड़े मिसअलाइनमेंट को खुद एडजस्ट करता है), <strong>Cotter / Split Pin</strong>।</li>
              <li><strong>Keys (शाफ्ट व पुल्ली/गियर के बीच टॉर्क भेजना):</strong>
                <ul>
                  <li><em>Sunk Key (Rectangular/Square):</em> आधा शाफ्ट में, आधा हब में — सबसे मजबूत सामान्य चाबी।</li>
                  <li><em>Feather Key:</em> शाफ्ट में स्क्रू से स्थिर, हब/गियर अक्ष के समानांतर (Axial) खिसक सकता है (जैसे गियर बॉक्स)।</li>
                  <li><em>Gib-head Key:</em> एक सिरे पर उठा हुआ सिर (Gib head) ताकि बंद जगह से चाबी निकालना आसान हो।</li>
                  <li><em>Woodruff Key:</em> <strong>अर्ध-वृत्ताकार (Half-moon)</strong> — टेपर शाफ्ट (ऑटोमोबाइल/मशीन स्पिंडल) में अपने आप एडजस्ट हो जाती है।</li>
                </ul>
              </li>
              <li><strong>Nut Locking Devices:</strong> <em>Castle Nut + Split Pin</em>, <em>Lock / Check Nut</em>, <em>Spring Washer</em>, <em>Tab Washer</em> और <em>Nyloc Nut</em>।</li>
            </ul>
          
          `
        },
        {
          heading: "Bearings (Friction vs Anti-Friction) व Dynamic Oil Seals",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_oil_seal.png" alt="NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट व Ball Bearing से तेल लीकेज रोकना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_oil_seal.png', 'NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट व Ball Bearing से तेल लीकेज रोकना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट व Ball Bearing से तेल लीकेज रोकना</div></div>
            <p><strong>चित्र में क्या देखें:</strong> बाईं ओर शाफ्ट को सहारा देने वाला <strong>Ball Bearing</strong> (अंदर बॉल और केज सहित) हाउसिंग में लगा है। ठीक उसके दाईं ओर काले रबर/इलास्टोमर से बनी <strong>Radial Lip Oil Seal</strong> दिखाई गई है — इसके U-आकार के लचीले होंठ (Lip) के पीछे एक गोल <strong>Garter Spring</strong> लगी है जो होंठ को घूमते हुए शाफ्ट की सतह पर हल्के दबाव से चिपकाए रखती है ताकि अंदर का तेल बाहर न टपके और बाहरी धूल अंदर न आए।</p>

            <div class="table-wrap">
              <table>
                <thead><tr><th>Bearing प्रकार</th><th>संपर्क प्रकृति व धातु</th><th>किस भार (Load) व गति हेतु?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Bush / Journal Bearing</strong></td><td>Friction/Sliding (Brass, Bronze, Babbitt)</td><td>कम गति, शांत संचालन व सस्ते सादे शाफ्ट हेतु</td></tr>
                  <tr><td><strong>Ball Bearing</strong></td><td>Rolling — <strong>Point Contact</strong> (न्यूनतम घर्षण)</td><td>उच्च गति और हल्के से मध्यम रेडियल भार (मोटर, पंखा)</td></tr>
                  <tr><td><strong>Cylindrical Roller Bearing</strong></td><td>Rolling — <strong>Line Contact</strong> (बड़ा क्षेत्रफल)</td><td>मध्यम गति पर बहुत भारी रेडियल भार हेतु</td></tr>
                  <tr><td><strong>Tapered Roller Bearing</strong></td><td>तिरछे रोलर्स (Clearance समायोज्य)</td><td>एक साथ भारी <strong>Radial + Axial Thrust</strong> भार (ऑटोमोबाइल एक्सल, लेथ स्पिंडल)</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Static Gaskets vs Dynamic Seals:</strong> स्थिर जोड़ों पर <em>Cork, Paper, Graphite, PTFE, Copper-Asbestos</em> गास्केट लगते हैं; जबकि घूमते शाफ्टों पर <strong>O-Ring</strong> (उच्च दाब में Back-up ring सहित), <strong>Spring-loaded Lip Seal</strong> (<code>1000 m/min</code> तक तेल रोकने हेतु), <strong>Wiper Seal</strong> (धूल/मिट्टी साफ रखने हेतु) और <strong>Chevron / ‘V’ Seal</strong> (उच्च दाब हाइड्रोलिक सिलेंडर) उपयोग होते हैं।</li>
            </ul>
          
          `
        }
      ]
    },
    {
      id: "13.4",
      title: "13.4 Maintenance Types, TPM, Lubrication Methods & BIS Oiling Symbols",
      summary: "Routine, Preventive, Breakdown, Predictive & Overhaul Maintenance, TPM & 7 Steps of Autonomous Maintenance, OEE/Availability % Numerical, Lubricants (Viscosity/Flash/Fire Point), Gravity/Splash/Force Lubrication व BIS Symbols (○ △ □).",
      sections: [
        {
          heading: "Maintenance के 5 प्रकार, TPM, OEE व Availability % न्यूमेरिकल (NIMI Ex. 1.8.108–112)",
          html: `

            <div class="table-wrap">
              <table>
                <thead><tr><th>Maintenance प्रकार</th><th>कब किया जाता है?</th><th>मुख्य लाभ / नुकसान</th></tr></thead>
                <tbody>
                  <tr><td><strong>Routine Maintenance</strong></td><td>रोज़ाना/नियमित शिफ्ट में (सफाई, ऑयलिंग, बेल्ट/नट जाँच)</td><td>ऑपरेटर स्वयं करता है; उत्पादन बिना रुके मशीन सुचारु चलती है।</td></tr>
                  <tr><td><strong>Preventive (PM)</strong></td><td>मशीन खराब होने से <strong>पहले</strong> निर्धारित शेड्यूल पर</td><td>अचानक ब्रेकडाउन व उत्पादन हानि रोकता है; मशीन उम्र बढ़ती है।</td></tr>
                  <tr><td><strong>Breakdown / Reactive</strong></td><td>मशीन खराब/बंद होने के <strong>बाद</strong> मरम्मत</td><td>अप्रत्याशित (Unpredictable), अधिक Downtime व सुरक्षा जोखिम।</td></tr>
                  <tr><td><strong>Predictive (CBM)</strong></td><td>कंपन, तापमान व आवाज़ की मॉनिटरिंग से पूर्वानुमान</td><td>केवल जरूरत पड़ने पर पार्ट बदला जाता है (कम खर्च, उच्च विश्वसनीयता)।</td></tr>
                  <tr><td><strong>Overhaul (OM)</strong></td><td>पूरी मशीन खोलकर (Dismantle) रेकंडीशन व री-बिल्ड</td><td>पुरानी मशीन को पुनः नए जैसा सटीक बनाना।</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Total Productive Maintenance (TPM):</strong> इसे <em>“मशीनों का चिकित्सा विज्ञान (Medical Science of Machines)”</em> कहते हैं। इसमें ऑपरेटर से टॉप मैनेजमेंट तक सभी मिलकर <strong>Zero Breakdown, Zero Defect व Zero Accident</strong> के लक्ष्य से <strong>OEE (Overall Equipment Effectiveness = Availability × Performance × Quality)</strong> बढ़ाते हैं।</li>
              <li><strong>Autonomous Maintenance के 7 चरण:</strong> 1. Initial Cleaning &amp; Inspection → 2. Contamination व Hard-to-reach स्रोतों को हल करना → 3. Cleaning/Lubrication मानक बनाना → 4. General Inspection → 5. Autonomous Inspection → 6. Standardize → 7. Autonomous Management।</li>
              <li><strong>Equipment History Sheet &amp; Checklist:</strong> हर मशीन के ब्रेकडाउन, खराब पुर्जे और मरम्मत का लिखित रिकॉर्ड रखने से बार-बार खराब होने वाले कमजोर पुर्जों को सुधारने में मदद मिलती है।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧮 Solved Example: Machine Availability %</div>
              <p><code>Availability % = (Actual Running Hours / Available Hours) × 100</code><br/>
              <em>उदाहरण:</em> यदि 20 घंटे के उपलब्ध समय में मशीन 15 घंटे चली (5 घंटे मेंटेनेंस/खराब रही):<br/>
              ⇒ <code>Availability = (15 / 20) × 100 = <strong>75%</strong></code>।</p>
            </div>
          
          `
        },
        {
          heading: "Lubricants के गुण, Lubrication Methods व BIS Oiling Symbols",
          html: `

            <ul>
              <li><strong>Lubricant (स्नेहक) के मुख्य गुण:</strong>
                <ul>
                  <li><strong>Viscosity (श्यानता/गाढ़ापन):</strong> तेल का वह गुण जिससे वह बिना निचुड़े (Squeeze out हुए) भारी दबाव सहन कर फिल्म बनाए रखता है।</li>
                  <li><strong>Oiliness:</strong> धातु की सतह पर चिपककर पतली चिकनी परत बनाए रखने की क्षमता।</li>
                  <li><strong>Flash Point vs Fire Point:</strong> वह न्यूनतम तापमान जिस पर तेल भाप/वाष्प दे जो चिंगारी से क्षण भर जले = <em>Flash Point</em>; जिस पर लगातार आग जलती रहे = <em>Fire Point</em>।</li>
                  <li><strong>Pour Point:</strong> वह न्यूनतम तापमान जिस पर तेल ठंडे मौसम में भी बह सके।</li>
                </ul>
              </li>
              <li><strong>3 प्रकार के Lubricants:</strong> <em>Liquid</em> (Mineral/Synthetic Oils — स्पिंडल व गियर बॉक्स), <em>Semi-Solid</em> (Grease — बॉल/रोलर बेयरिंग जहाँ तेल बह जाए व धूल रोकनी हो), <em>Solid</em> (Graphite, MoS₂ — अत्यधिक उच्च तापमान/दबाव)।</li>
              <li><strong>Lubrication के 3 मुख्य तरीके:</strong>
                <ol>
                  <li><strong>Gravity Feed:</strong> गुरुत्वाकर्षण से तेल टपकना (जैसे <em>Wick-feed / Drip-feed Sight Oiler</em> — लेथ हेडस्टॉक या सादे बेयरिंग)।</li>
                  <li><strong>Splash Feed:</strong> घूमते गियर तेल के हौज़ (Sump) में डूबकर ऊपर के गियर व बेयरिंग पर तेल छिटकते हैं (जैसे <em>All-geared Lathe Headstock</em>)।</li>
                  <li><strong>Force / Pressure Feed:</strong> ऑयल पंप से दबाव के साथ तेल सभी महत्वपूर्ण बिंदुओं तक भेजना (भारी व हाई-स्पीड मशीनें) + <em>Grease Cup / Grease Gun</em>।</li>
                </ol>
              </li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 BIS स्नेहन अंतराल प्रतीक (100% Exam Question!)</div>
              <p>मशीनों के ऑयलिंग पॉइंट पर छपे प्रतीक बताते हैं कि स्नेहन कब करना है:<br/>
              • <strong>वृत्त (Circle ○):</strong> Daily (रोज़ाना) &nbsp;|&nbsp; • <strong>त्रिभुज (Triangle △):</strong> Weekly (साप्ताहिक) &nbsp;|&nbsp; • <strong>वर्ग (Square □):</strong> Monthly (मासिक)</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "13.5",
      title: "13.5 Single-Point Tool Angles, Cutting Speed/Feed, Coolants & Lathe Safety",
      summary: "4 Tool Construction Types, Rake/Clearance/Lip/Approach Angles (Al +ve, Brass 0°, Carbide −ve), Cutting Speed V=πDN/1000 व Machining Time T=L/(f×N) Numericals, Cutting Fluids (Soluble Oil 1:20 vs CI Dry) व Lathe Safety.",
      sections: [
        {
          heading: "Single-Point Tool प्रकार, Tool Angles व Cutting Speed / Time Numericals (NIMI Ex. 1.7.95–98)",
          html: `

            ${window.ITI_DIAGRAMS.lathe_tool_taper_geometry}
            <p><strong>टूल ज्यामिति चार्ट में क्या देखें:</strong> इस आरेख के ऊपरी हिस्से में टूल और जॉब के संपर्क बिंदु पर तीन मुख्य कोणों का योग <code>α (Clearance) + β (Lip/Wedge) + γ (Rake) = 90°</code> दिखाया गया है और नीचे टेपर व थ्रेडिंग के मुख्य सूत्र संक्षेप में दिए हैं।</p>

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tool_angles.png" alt="NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण (① से ⑥ चिह्नित) व 60° नोज़ कोण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tool_angles.png', 'NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण (① से ⑥ चिह्नित) व 60° नोज़ कोण')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण (① से ⑥ चिह्नित) व 60° नोज़ कोण</div></div>
            <div class="callout info">
              <div class="callout-title">🔍 चित्र में क्या देखें: NIMI चित्र के सभी 6 चिह्नित टूल कोण (① से ⑥)</div>
              <p>इस 3D आरेख में टूल के सिरे पर संदर्भ रेखाओं (<code>0</code>) से मापे गए सभी 6 कोण स्पष्ट चिह्नित हैं:</p>
              <ul>
                <li><strong>① Approach / Side Cutting Edge Angle:</strong> शैंक के बाहरी किनारे और मुख्य साइड कटिंग एज के बीच का कोण (कट की मोटाई व चिप प्रवाह तय करता है)।</li>
                <li><strong>② Trail / End Cutting Edge Angle:</strong> आगे के सिरे (Nose) की कटिंग एज और संदर्भ रेखा के बीच बना कोण (रगड़ रोकने हेतु; सामने की <code>60°</code> प्लेट नोज़/थ्रेडिंग कोण दर्शाती है)।</li>
                <li><strong>③ Top / Back Rake Angle:</strong> ऊपरी सतह (Face) पर शैंक के पीछे की ओर झुकाव — चिप्स के आसानी से फिसलने हेतु।</li>
                <li><strong>④ Side Rake Angle:</strong> ऊपरी सतह का एक तरफ (Sideways) झुकाव — साइड टर्निंग में कटिंग बल कम करता है।</li>
                <li><strong>⑤ Front / End Clearance Angle:</strong> टूल के अगले फेस और ऊर्ध्वाधर <code>0</code> रेखा के बीच का रिलीफ कोण — जॉब से रगड़ रोकता है।</li>
                <li><strong>⑥ Side Clearance Angle:</strong> टूल की साइड फ्लैंक और ऊर्ध्वाधर <code>0</code> रेखा के बीच का रिलीफ कोण — फीड की दिशा में रगड़ रोकता है।</li>
              </ul>
            </div>

            <ul>
              <li><strong>Lathe Tools के 4 प्रकार:</strong> (1) <em>Solid HSS/HCS</em>, (2) <em>Inserted Bits with Holder</em> (कम rigidity), (3) <em>Brazed Carbide Tipped</em>, (4) <em>Throw-away Carbide Inserts</em> (मास प्रोडक्शन — बिना ग्राइंड किए टिप बदलते हैं)।</li>
              <li><strong>मुख्य Tool Angles:</strong>
                <ul>
                  <li><strong>Top / Back Rake Angle (<code>γ</code>):</strong> चिप्स के बहाव को आसान बनाता है व कटिंग बल घटाता है। <strong>Aluminium</strong> जैसे नरम धातु हेतु अधिक <strong>Positive (<code>15°–20°</code>)</strong>; <strong>Brass (पीतल) हेतु <code>0° Rake</code></strong> (ताकि टूल जॉब में खुद न धँसे/Dig in); बहुत कठोर धातु पर <strong>Carbide टूल हेतु Negative Rake</strong> (किनारे की मजबूती हेतु)!</li>
                  <li><strong>Clearance / Relief Angle (<code>α</code> — 6°–8°):</strong> टूल की निचली सतह को जॉब से रगड़ खाने से बचाता है (अधिक करने पर कटिंग एज कमजोर होती है; शून्य करने पर टूल रगड़ खाकर गर्म होता है)।</li>
                  <li><strong>Wedge / Lip Angle (<code>β</code>):</strong> कटिंग एज को ताकत देता है (<code>α + β + γ = 90°</code>; Approach व Trail angle मिलकर 90° wedge बनाते हैं)।</li>
                </ul>
              </li>
              <li><strong>Recommended Cutting Fluids (NIMI चार्ट):</strong> <strong>Mild Steel / Alloy Steel</strong> = <em>Soluble Oil (1:20 पानी में घोल — सफेद दूधिया)</em> | <strong>Aluminium</strong> = <em>Kerosene / Soluble Oil</em> | <strong>Cast Iron व Brass</strong> = <strong>Dry / Air Jet</strong> (ताकि चूर्ण चिप्स का कीचड़ न बने!) | <strong>Heavy Threading</strong> = <em>Sulphurised / Lard Oil</em>।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧮 Solved Examples: RPM (<code>N</code>) व Machining Time (<code>T</code>)</div>
              <p><strong>1. Spindle RPM:</strong> यदि <code>Ø40 mm</code> Mild Steel शाफ्ट को <code>V = 31.4 m/min</code> Cutting Speed पर टर्न करना हो:<br/>
              ⇒ <code>N = (1000 × V) / (π × D) = (1000 × 31.4) / (3.14 × 40) = <strong>250 RPM</strong></code>।<br/>
              <strong>2. Machining Time:</strong> यदि <code>L = 100 mm</code> लंबाई, Feed <code>f = 0.2 mm/rev</code> व <code>N = 500 RPM</code> से 1 कट लगाना हो:<br/>
              ⇒ <code>T = L / (f × N) = 100 / (0.2 × 500) = 100 / 100 = <strong>1.0 मिनट</strong></code>।</p>
            </div>
          
          `
        },
        {
          heading: "लेथ मशीन पर सुरक्षा नियम (Before, During & After Work)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_chuck_safety.png" alt="NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ देने पर घूमते चक से उछलकर लगने वाला जानलेवा खतरा" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_chuck_safety.png', 'NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ देने पर घूमते चक से उछलकर लगने वाला जानलेवा खतरा')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ देने पर घूमते चक से उछलकर लगने वाला जानलेवा खतरा</div></div>
            <p><strong>चित्र में क्या देखें:</strong> इस सुरक्षा चेतावनी चित्र में ऑपरेटर ने 4-जॉ चक को कसने के बाद <strong>Chuck Key</strong> को चक के अंदर ही छोड़ दिया और मशीन चालू कर दी! तेज घूमते हुए चक से वह भारी चक-की गोली की तरह उछलकर सीधे ऑपरेटर के चेहरे/गले पर आ लगी। इसलिए नियम पक्का रखें — <strong>चक की से हाथ हटाते ही उसे चक से बाहर निकाल लें!</strong></p>

            <div class="callout warn">
              <div class="callout-title">⚠️ लेथ सुरक्षा के 5 अनिवार्य नियम (Safety Checklist)</div>
              <ol>
                <li>स्पिंडल चालू करने से पहले हमेशा <strong>Chuck Key चक से बाहर निकाल लें</strong> — वरना घूमने पर गोली की तरह उड़कर जानलेवा चोट मार सकती है!</li>
                <li>मशीन चलते समय कभी भी चक को हाथ से न रोकें और न ही Micrometer/Vernier से माप लें।</li>
                <li>लंबे, तेज व गर्म स्पाइरल चिप्स को कभी नंगे हाथ से न खींचें — हमेशा <strong>Chip Hook या Brush</strong> से साफ करें।</li>
                <li>ढीली आस्तीन, टाई, घड़ी, अंगूठी या कपड़े के दस्ताने पहनकर लेथ न चलाएँ (Safety Goggles पहनें)।</li>
                <li>काम समाप्त होने पर मशीन बंद करके ब्रश से साफ करें, तेल लगाएँ और भारी चक उतारते समय बेड पर <strong>लकड़ी का बोर्ड</strong> रखें।</li>
              </ol>
            </div>
          
          `
        }
      ]
    }
  ]
};
