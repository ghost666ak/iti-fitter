// Trade Theory Part 2: Detailed NIMI/NSQF Year 1 Modules (Chapters 6–13)
// Includes .non-exam-detail layers for thorough understanding and .callout.exam / .callout.formula for Exam Mode.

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
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/marking_tools.jpg", "चित्र: प्रमुख मार्किंग एवं लेआउट टूल्स (Try Square, Scriber, Punches, V-Block, Surface Plate)")}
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
          `
        },
        {
          heading: "Surface Plate व Marking-Off Table (IS:2285)",
          html: `
            <p>पूरी मार्किंग को हवा में रखकर नहीं किया जा सकता — इसके लिए एक पूर्णतः समतल और कठोर आधार सतह चाहिए, जिसे <strong>Surface Plate</strong> (बड़े साइज में स्टैंड सहित <strong>Marking-Off Table</strong>) कहते हैं।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_surface_plate.png", "NIMI चित्र (Ex. 1.2.24): Cast Iron Surface Plate — नीचे की ओर Heavily Ribbed संरचना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_surface_plate_3pt.png", "NIMI चित्र: Three-Point Suspension द्वारा Surface Plate को हिलने से बचाना व Leveling")}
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_angle_plate_plain.png", "NIMI चित्र (Ex. 1.2.25): Plain Solid Angle Plate (90° मशीन्ड तल व Ribs)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_angle_plate_slotted.png", "NIMI चित्र: Slotted Type Angle Plate (क्लैम्पिंग बोल्ट के लिए स्लॉट्स)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_angle_plate_box.png", "NIMI चित्र: Box Angle Plate — सभी तल 90° समकोण, जॉब खोले बिना पलटकर मार्किंग!")}
            <ul>
              <li><strong>Angle Plate के 4 प्रकार:</strong> (1) <strong>Plain Solid</strong> (छोटा व सामान्य लेआउट), (2) <strong>Slotted Type</strong> (नट-बोल्ट से जॉब क्लैम्प कर 90° मोड़ने हेतु), (3) <strong>Swivel Type</strong> (अंशांकन द्वारा किसी भी कोण पर झुकाने हेतु), (4) <strong>Box Angle Plate</strong> (इसके सभी 6 तल समकोण होते हैं, इसलिए जॉब को एक बार क्लैम्प करके बिना खोले चारों तरफ से मार्किंग/मशीनिंग की जा सकती है!)।</li>
              <li><strong>Grades व Size:</strong> <strong>Grade 1</strong> (टूल रूम) व <strong>Grade 2</strong> (मशीन शॉप); कुल 10 मानक साइज (<code>Size No. 1 से 10</code>, जैसे No. 1 = <code>125×75×100 mm</code>; designation: <code>Angle plate 2 Gr 2 I.S 623</code>)।</li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_adjustable_parallels.png", "NIMI चित्र: Adjustable Parallels (Tongue & Groove स्लाइडिंग टेपर ब्लॉक)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_parallels_use.png", "NIMI चित्र: वाइस में जॉब को ऊपर व समानांतर उठाने के लिए Solid Parallels का उपयोग")}
            <ul>
              <li><strong>Parallel Blocks (IS:4241):</strong> मशीनिंग या वाइस में जॉब को समानांतर उठाने के लिए उपयोग होते हैं (हमेशा <strong>Matched Pairs</strong> में ही प्रयोग करें!)। <strong>Solid Parallels</strong> Hardened &amp; Ground स्टील के आयताकार ब्लॉक (Grade A व B, साइज <code>T × W × L</code> जैसे <code>Solid parallel A5 × 10 × 100 IS:4241</code>) होते हैं, जबकि <strong>Adjustable Parallels</strong> में दो टेपर ब्लॉक Tongue &amp; Groove द्वारा खिसककर अलग-अलग ऊँचाई सेट करते हैं।</li>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_scriber.png", "NIMI चित्र (Ex. 1.2.12): Straight & Bent Point Scriber और ग्रिप्ड बॉडी")}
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_punches.png", "NIMI चित्र (Ex. 1.2.14): (a) Centre Punch 90° व (b) Prick Punch 30° / Dot Punch 60°")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_witness_marks.png", "NIMI चित्र: मार्किंग लाइन पर Witness Marks (60°), Divider सीटिंग (30°) व Drill Centre (90°)")}
            <ul>
              <li><strong>1. Prick Punch (30° कोण):</strong> इसकी बहुत पतली और तीखी नोक हल्के बिंदु लगाती है ताकि वृत्त खींचते समय <strong>Divider की नोक फिसले नहीं</strong> और सटीक केंद्र पर बैठे।</li>
              <li><strong>2. Dot Punch (60° कोण):</strong> स्क्राइब्ड कटिंग लाइन के ऊपर थोड़ी-थोड़ी दूरी पर <strong>Witness Marks (गवाह निशान)</strong> लगाने के लिए उपयोग होता है — ताकि फाइलिंग या मशीनिंग करते समय आधी कटी हुई बिंदु दिखती रहे और साइज सटीक रहे। (<em>ध्यान दें: Witness Marks आपस में बहुत पास-पास नहीं होने चाहिए!</em>)</li>
              <li><strong>3. Centre Punch (90° कोण):</strong> इसका निशान चौड़ा और कम गहरा होता है। जहाँ ड्रिलिंग करनी हो, वहाँ 90° का बड़ा गड्ढा बनाते हैं ताकि <strong>118° वाले Twist Drill</strong> की नोक घूमते समय इधर-उधर न भागे।</li>
            </ul>
          `
        },
        {
          heading: "Divider व Trammel (Beam Compass)",
          html: `
            <p>रेखाओं के बाद वृत्त (Circles), चाप (Arcs) खींचने और स्टील रूल से समान दूरियाँ (Step-off) लेने के लिए Divider और Trammel का प्रयोग होता है:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_divider.png", "NIMI चित्र: Spring Joint Divider के भाग (Peg, Spring, Fulcrum, Ball, Knurled Nut, Leg, Size)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_trammel.png", "NIMI चित्र (Ex. 1.3.45): Beam Trammel — Wooden Beam, Tram Heads, Special Bowed Scriber व Fine Adjustment")}
            <ul>
              <li><strong>Divider (50–200 mm):</strong> दो प्रकार — <em>Firm Joint</em> और <em>Spring Joint</em>। इसका साइज <strong>Point से Fulcrum Roller (Pivot) के केंद्र तक की दूरी</strong> से बताया जाता है। दोनों टाँगें (Legs) बिल्कुल बराबर लंबाई की होनी चाहिए।</li>
              <li><strong>नोक तेज करने का NIMI नियम:</strong> Divider की नोक को हमेशा <strong>Oilstone (ऑयलस्टोन)</strong> से तेज करें — कभी Grinding Machine पर न घिसें, वरना गर्मी से नोक नरम (Soft) हो जाएगी!</li>
              <li><strong>Trammel (Beam Compass):</strong> जब Divider से बड़े वृत्त (जैसे 300–1000 mm व्यास के टैंक या शीट मेटल लेआउट) या 90° लंब रेखाएँ बनानी हों, तो लकड़ी/धातु की लंबी बीम पर दो स्लाइडिंग <strong>Trammel Heads (Special Bowed Scribers सहित)</strong> कसकर उपयोग करते हैं। Divider और Trammel से सामान्य मार्किंग सटीकता <strong>0.15 mm</strong> तक मिलती है।</li>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_try_square.png", "NIMI चित्र (Ex. 1.2.17): Try Square के मुख्य भाग (Straight Edge, Blade, Stock, 90°)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q177.png", "असली NIMI CBT प्रश्न चित्र: Try Square द्वारा मशीन्ड/फाइल्ड सतह की Flatness (Light Gap Test) जाँचना")}
            <ul>
              <li><strong>1. Squareness (90° समकोणता) जाँचना:</strong> Stock को Datum Edge से सटाकर Blade को दूसरी भुजा पर टिकाएँ।</li>
              <li><strong>2. Flatness (समतलता) जाँचना (Light Gap Test):</strong> Blade के पतले किनारे को सतह पर रखकर रोशनी की तरफ देखें — जहाँ से प्रकाश दिखे, वहाँ धातु नीची है।</li>
              <li><strong>3. 90° पर रेखा खींचना:</strong> Stock को किनारे से सटाकर Blade के साथ Scriber चलाएँ।</li>
              <li><strong>4. मशीन पर 90° सेटिंग:</strong> वाइस या मशीन टेबल पर जॉब को ठीक समकोण सेट करने हेतु।</li>
            </ul>
          `
        },
        {
          heading: "V-Block & U-Clamp (IS:2949) — 4 प्रकार व Grade A/B",
          html: `
            <p>गोल छड़, शाफ्ट या पाइप Surface Plate पर लुढ़क जाते हैं, इसलिए उन पर मार्किंग या ड्रिलिंग करने के लिए उन्हें <strong>V-Block</strong> में रखकर <strong>U-Clamp</strong> से कसा जाता है। सभी V-Blocks में V का भीतरी कोण हमेशा <strong>90°</strong> होता है और किनारों पर क्लैम्प फँसाने के लिए <em>Side Grooves</em> कटे होते हैं।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_v_blocks.png", "NIMI चित्र (Ex. 1.2.14): Single Level Single Groove व Double Groove V-Block")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_v_block_clamp.png", "NIMI चित्र: U-Clamp की सहायता से गोल शाफ्ट को V-Block में मजबूती से कसना")}
            <ul>
              <li><strong>BIS के 4 प्रकार:</strong> (1) <em>Single level single groove</em>, (2) <em>Single level double groove</em> (दो ऊँचाइयों पर क्लैम्पिंग), (3) <em>Double level single groove</em> (ऊपर और नीचे दो V-ग्रूव), (4) <strong>Matched Pair ('M')</strong> — लंबी शाफ्ट को एक समान ऊँचाई पर सहारा देने के लिए एक जैसी जोड़ी!</li>
              <li><strong>Grade A vs Grade B:</strong> <strong>Grade A</strong> अधिक सटीक और <strong>High Quality Steel</strong> का होता है (केवल <code>100 mm</code> लंबाई तक उपलब्ध)। <strong>Grade B</strong> सामान्य कार्य के लिए <strong>Close-grained Cast Iron</strong> का होता है (<code>300 mm</code> लंबाई तक उपलब्ध)।</li>
              <li><strong>BIS Designation उदाहरण:</strong> <code>'V' Block M 50/5 - 40 A - I.S.2949</code> (यहाँ <code>M</code> = Matched Pair, <code>50</code> = लंबाई mm, <code>5–40</code> = जॉब व्यास रेंज mm, <code>A</code> = Grade A)।</li>
            </ul>
          `
        },
        {
          heading: "Surface Gauge (Scribing Block) — Fixed व Universal Type",
          html: `
            <p>Surface Plate पर रखकर Datum सतह के समानांतर रेखाएँ खींचने, ऊँचाई/समानांतरता जाँचने और मशीन स्पिंडल पर जॉब को केंद्र में (Concentric) करने के लिए <strong>Surface Gauge</strong> उपयोग होता है। इसके 2 प्रकार हैं — <strong>Fixed Type</strong> (स्थिर स्पिंडल) और <strong>Universal Type</strong>।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_surface_gauge_universal.png", "NIMI चित्र (Ex. 1.2.20): Universal Surface Gauge — Snug, Clamping Nut, Scriber, Spindle, Rocker Arm, Fine Adjustment Screw, Guide Pins व Vee Groove")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_surface_gauge_lathe.png", "NIMI चित्र: Lathe Machine के 4-Jaw Chuck में गोल जॉब को True (Concentric) करना")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q172.png", "असली NIMI CBT प्रश्न चित्र: Surface Gauge में Scriber को पकड़ने वाला हिस्सा 'Snug' (X)")}
            <ul>
              <li><strong>Base में 'V' Groove:</strong> गोल शाफ्ट या पाइप के ऊपर टिकाने के लिए बेस के नीचे V-ग्रूव बना होता है।</li>
              <li><strong>2 Guide Pins:</strong> बेस में लगे इन दो पिनों को Surface Plate या जॉब के किनारे से सटाकर स्लाइड करने पर बिल्कुल सीधी समानांतर रेखाएँ खिंचती हैं।</li>
              <li><strong>Rocker Arm व Fine Adjustment Screw:</strong> स्प्रिंग-लोडेड रॉकर आर्म और फाइन एडजस्टिंग स्क्रू की मदद से Scriber की ऊँचाई को बहुत सूक्ष्मता से सेट किया जाता है।</li>
              <li><strong>Snug व Clamping Nut:</strong> <em>Snug</em> वह क्लैम्प है जो Scriber को Spindle पर किसी भी कोण और ऊँचाई पर कसता है (NIMI PYQ <code>pyq_tt_q172</code>!)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_combination_set.png", "NIMI चित्र (Ex. 1.2.19): Combination Set — (1) Protractor Head, (2) Square Head, (3) Centre Head, (4) Rule")}
            <p><strong>Combination Set</strong> एक बहुउपयोगी लेआउट व मापन टूल है जिसमें एक मोटे स्टेनलेस Steel Rule पर 3 अलग-अलग हेड स्लाइड करते हैं:</p>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vernier_height_gauge.png", "NIMI चित्र (Ex. 1.2.35): Vernier Height Gauge के भाग (A-Beam, B-Base, C-Main Slide, D-Jaw, E-Jaw Clamp, F-Vernier Scale, H/I-Finer Adjusting, L-Scriber Blade)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_offset_scriber.png", "NIMI चित्र: Straight Scriber बनाम Offset Scriber (निचली सतह / Base Level से 0 mm मापन हेतु)")}
            <ul>
              <li><strong>Offset Scriber क्यों लगाते हैं?</strong> सीधे (Straight) Scriber को Jaw के ऊपर कसने पर वह Base की 0 सतह तक नीचे नहीं आ पाता (और Jaw की मोटाई जोड़नी/घटानी पड़ती है)। इसलिए मुड़े हुए <strong>Offset Scriber</strong> का प्रयोग करते हैं ताकि Scriber की नोक ठीक Base के तल (<code>0.00 mm</code>) को छू सके!</li>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vernier_bevel_protractor.png", "NIMI चित्र (Ex. 1.2.36): Vernier Bevel Protractor के मुख्य भाग (Stock, Dial, Disc, Vernier Scale, Adjustable Blade, Locking Screws)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_bevel_protractor_lc.png", "NIMI चित्र: 23° Main Scale = 12 Vernier Divisions — Least Count = 5 मिनट की ज्यामिति")}
            <ul>
              <li><strong>मुख्य भाग:</strong> (1) <strong>Stock</strong> (Datum सतह से सटने वाला हिस्सा), (2) <strong>Dial</strong> (Stock से जुड़ा वृत्ताकार भाग, जिस पर Main Scale होता है), (3) <strong>Disc</strong> (घूमने वाला हिस्सा जिस पर Vernier Scale व <em>Magnifying Glass</em> होता है), (4) <strong>Adjustable Blade</strong> (बीच में स्लॉट वाली पट्टी जिसके सिरे 45° व 60° पर होते हैं), (5) <strong>2 Locking Screws</strong> (एक Dial को Disc से, दूसरा Blade को Dial से लॉक करता है), और (6) <strong>Acute Angle Attachment</strong> (अत्यंत छोटे न्यून कोण मापने हेतु)।</li>
              <li><strong>Main Scale व Vernier Scale:</strong> Dial के 360° को 4 क्वाड्रेंट में <code>0°–90°–0°</code> बाँटा जाता है (1 MSD = <code>1°</code>)। Disc पर <strong>Main Scale के 23°</strong> को <strong>12 बराबर भागों</strong> में बाँटा जाता है (<code>0</code> के दोनों तरफ <code>0, 15, 30, 45, 60</code> लिखा होता है)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_bevel_acute_reading.png", "NIMI चित्र: Acute Angle (< 90°) मापने का सेटअप")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q164.png", "असली NIMI CBT प्रश्न चित्र: Vernier Bevel Protractor Reading (41° + 10×5' = 41° 50')")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_bevel_obtuse_reading.png", "NIMI चित्र: Obtuse Angle (> 90°) सेटअप — 180° में से Scale Reading घटाएँ")}
            <div class="callout tip">
              <div class="callout-title">📌 Acute vs Obtuse Reading के 2 Solved Examples</div>
              <ul>
                <li><strong>1. Acute Angle (&lt; 90° — असली PYQ <code>pyq_tt_q164</code>):</strong> चित्र में Vernier का <code>0</code> निशान Main Scale के <code>41°</code> के आगे है, और बाईं/उसी दिशा में Vernier की <code>50'</code> (10वीं रेखा) Main Scale से सीध में मिलती है:<br/>
                ⇒ <code>Total Angle = 41° + (10 × 5') = <strong>41° 50'</strong></code>।</li>
                <li><strong>2. Obtuse Angle (&gt; 90° — NIMI चित्र):</strong> जब Blade और Stock के बीच का कोण 90° से अधिक हो और स्केल पर Acute सप्लीमेंट <code>22° 30'</code> पढ़ा जाए, तो उसे <code>180°</code> में से घटाते हैं:<br/>
                ⇒ <code>Obtuse Angle = 180° − 22° 30' = 179° 60' − 22° 30' = <strong>157° 30'</strong></code>।</li>
              </ul>
            </div>
            <div id="bevelSimMount"></div>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_dti_plunger.png", "NIMI चित्र (Ex. 1.6.89): Plunger Type DTI (1-Pointer, 2-Rotatable Bezel, 3-Bezel Clamp, 4-Back Lug, 6-Stem, 7-Plunger, 8-Anvil, 9-Revolution Counter)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_dti_lever.png", "NIMI चित्र: Lever Type Dial Test Indicator (Lever & Scroll मैकेनिज्म व Stylus)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q195.png", "असली NIMI CBT प्रश्न चित्र: Plunger DTI में 'X' से चिह्नित सुई (Pointer)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q122.png", "असली NIMI CBT प्रश्न चित्र: Lever Type DTI में 'X' से चिह्नित भाग (Stylus)")}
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
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/basic_fitting_tools.jpg", "चित्र: बेसिक फिटिंग हैंड टूल्स (File, Hacksaw, Cold Chisels, Ball Peen Hammer)")}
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_bench_vice_parts.png", "NIMI चित्र (Ex. 1.2.15): Bench Vice के मुख्य भाग (Fixed Jaw, Movable Jaw, Hard Jaws, Spindle, Handle, Width of Jaws)")}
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
            <p>हर जॉब सामान्य बेंच वाइस में नहीं पकड़ा जा सकता — छोटे, गोल, अत्यधिक पतले या गर्म लोहे के कार्यों के लिए अलग-अलग वाइस बनाए जाते हैं:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_quick_release.png", "NIMI चित्र: Quick Releasing Vice (Movable Jaw के आगे Trigger Lever)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_pipe.png", "NIMI चित्र: Pipe Vice — गोल पाइप को 4 बिंदुओं पर पकड़ने वाला Vertical Screw वाइस")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_hand.png", "NIMI चित्र: Hand Vice (पेंच, रिवेट, चाबी व छोटे ड्रिल पकड़ने हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_pin.png", "NIMI चित्र: Pin Vice — हैंडल घुमाकर चलने वाला Collet Chuck")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_toolmaker.png", "NIMI चित्र: Toolmaker's Vice (Mild Steel — Surface Plate पर मार्किंग व ड्रिलिंग हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vice_leg.png", "NIMI चित्र: Leg Vice (Forge Shop में हथौड़ी कार्य हेतु Mild Steel बॉडी)")}
            <ul>
              <li><strong>1. Quick Releasing Vice:</strong> इसमें Movable Jaw के सामने एक <strong>Trigger (Lever)</strong> होता है जिसे दबाने पर Split Nut स्पिंडल की थ्रेड से अलग हो जाता है और जबड़ा तुरंत किसी भी जगह खिसकाया जा सकता है।</li>
              <li><strong>2. Pipe Vice:</strong> गोल पाइप, छड़ व ट्यूब काटने/थ्रेडिंग करने हेतु। इसका स्क्रू ऊर्ध्वाधर (Vertical) चलता है और V-आकार के जबड़े पाइप को सतह पर <strong>4 बिंदुओं (Four Points)</strong> पर मज़बूती से जकड़ते हैं।</li>
              <li><strong>3. Hand Vice:</strong> छोटे पेंच, रिवेट, चाबी आदि पकड़ने हेतु (लंबाई: <code>125–150 mm</code>, जबड़े की चौड़ाई: <code>40–44 mm</code>; Wing Nut से कसता है — PYQ <code>pyq_tt_q40</code>)।</li>
              <li><strong>4. Pin Vice:</strong> अत्यंत पतले व्यास की पिन, तार या छोटे ड्रिल पकड़ने हेतु। इसके सिरे पर एक छोटा <strong>Collet Chuck</strong> होता है जो हैंडल घुमाने से कसता है (PYQ <code>pyq_tt_q216</code>)।</li>
              <li><strong>5. Toolmaker's Vice:</strong> छोटे जॉब की सटीक फ़ाइलिंग, ड्रिलिंग व <strong>Surface Plate पर मार्किंग</strong> हेतु — यह <strong>Mild Steel</strong> का अत्यंत सटीक मशीन्ड वाइस होता है।</li>
              <li><strong>6. Leg Vice:</strong> लोहार शॉप (Forge Shop) में गर्म लोहे पर मोड़ने व हथौड़ी मारने हेतु — यह <strong>Mild Steel</strong> का बनता है ताकि चोट से टूटे नहीं। चूँकि इसका हिंज्ड जबड़ा गोल चाप (Radial Path) में घूमता है, इसलिए यह जॉब पर केवल <strong>Line Contact</strong> बनाता है और सामान्य फ़िटिंग कार्य के लिए उपयुक्त नहीं है।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_parts.png", "NIMI चित्र (Ex. 1.2.17): File के मुख्य भाग — Tip/Point, Side/Face, Edge, Heel, Shoulder, Tang, Ferrule, Handle व File Length")}
            <ul>
              <li><strong>File Length व Ferrule:</strong> फाइल का साइज हमेशा <strong>Tip (Point) से Heel</strong> तक की लंबाई से मापा जाता है (Tang शामिल नहीं!)। लकड़ी के हैंडल को फटने से बचाने के लिए आगे लगा धातु का छल्ला <strong>Ferrule (फेरूल)</strong> कहलाता है।</li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_single_cut.png", "NIMI चित्र: Single Cut File — केंद्र रेखा से 60° पर दाँते (नरम धातुओं की चिकनी फिनिश हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_double_cut.png", "NIMI चित्र: Double Cut File — Overcut 70° व Upcut 51° (तेज़ कटाई हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_rasp_cut.png", "NIMI चित्र: Rasp Cut File — उभरे नुकीले दाँते (लकड़ी व चमड़े हेतु, केवल Half-Round आकार में)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_curved_cut.png", "NIMI चित्र: Curved Cut (Vixen) File — केवल Flat आकार में, सॉफ्ट मेटल की गहरी कटाई")}
            <ul>
              <li><strong>1. Single Cut (60°):</strong> दाँतों की केवल एक पंक्ति केंद्र रेखा से <strong>60°</strong> पर कटी होती है। यह कम धातु हटाती है लेकिन <strong>Brass, Aluminium, Bronze, Copper</strong> पर बहुत चिकनी सतह देती है (आरी तेज करने की फाइलें भी Single Cut होती हैं)।</li>
              <li><strong>2. Double Cut (Overcut 70° + Upcut 51°):</strong> दो तिरछी पंक्तियाँ एक-दूसरे को काटती हैं — पहली पंक्ति (<strong>Overcut = 70°</strong>) और दूसरी विपरीत पंक्ति (<strong>Upcut = 51°</strong>)। यह Single Cut से तेज़ धातु काटती है (स्टील व सामान्य कार्य हेतु)।</li>
              <li><strong>3. Rasp Cut:</strong> अलग-अलग उभरे नुकीले दाँते — लकड़ी, चमड़ा, रबर, सींग व नरम पदार्थ हेतु (केवल <strong>Half-Round</strong> आकार में उपलब्ध)।</li>
              <li><strong>4. Curved Cut (Vixen):</strong> गहरे वक्राकार दाँते — एल्युमिनियम, टिन, ताँबा व प्लास्टिक की तेज़ कटाई हेतु (केवल <strong>Flat</strong> आकार में उपलब्ध)।</li>
            </ul>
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
            <ul>
              <li><strong>फाइलिंग की 3 विधियाँ:</strong> (1) <em>Straight Filing</em> (सीधी चाल), (2) <em>Cross Filing</em> (45° तिरछी चाल — ऊँचे हिस्से जल्दी हटाने व समतलता जांचने हेतु), (3) <em>Draw Filing</em> (दोनों हाथों से फाइल को 90° आड़ा पकड़कर चलाना — दर्पण जैसी फिनिश हेतु)।</li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_card.png", "NIMI चित्र (Ex. 1.2.18): File Card (Wire Brush) द्वारा Pinning साफ करना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_brass_strip.png", "NIMI चित्र: नई फाइल को तेज़ दाँते घिसने से बचाने हेतु Brass/Copper Strip से साफ करना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_convexity.png", "NIMI चित्र: Convexity of File — बीच से हल्का उभार (सीधी समतल फाइलिंग आसान करने हेतु)")}
            <div class="callout exam">
              <div class="callout-title">🎯 Exam Highlights: Pinning &amp; Convexity (NIMI Page 49–50)</div>
              <ul>
                <li><strong>Pinning of File:</strong> नरम धातु फाइल करते समय कण दाँतों में फँस जाना। बचाव के लिए फाइल पर <strong>Chalk</strong> लगाएँ। सफाई के लिए <strong>File Card</strong> उपयोग करें — लेकिन <strong>नई फाइलों पर केवल पीतल या ताँबे की पट्टी (Brass/Copper Strip)</strong> उपयोग करें ताकि स्टील वायर ब्रश से नई धार खराब न हो!</li>
                <li><strong>Convexity of File:</strong> फाइलें लंबाई में बीच से थोड़ी उभरी (Bellied) होती हैं — ताकि: (1) हीट-ट्रीटमेंट में फाइल मुड़कर अवतल (Concave) न हो जाए, (2) हाथ की See-saw चाल के बावजूद जॉब के आगे-पीछे के किनारे गोल न कटें, और (3) एक बार में कम दाँते संपर्क में आने से कम बल लगे।</li>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_hand_safe_edge.png", "NIMI चित्र (Ex. 1.2.18): Hand File (पूरी चौड़ाई समानांतर व एक किनारा Safe Edge)")}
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_needle_files.png", "NIMI चित्र: Needle Files के 12 मानक आकार (Round Edge से Marking तक)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_riffler.png", "NIMI चित्र: Riffler File (Die-sinking, नक्काशी व सिल्वरस्मिथ कार्य)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_mill_saw.png", "NIMI चित्र: Mill Saw File (Single Cut — लकड़ी आरी के दाँते तेज करने हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_file_tinker.png", "NIMI चित्र: Tinker's File (केवल निचली सतह पर दाँते, ऊपर हैंडल — ऑटो बॉडी कार्य)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q79.png", "असली NIMI CBT प्रश्न चित्र: Riffler File (Die-sinking & Engraving)")}
            <ul>
              <li><strong>Riffler File:</strong> मुड़ी हुई दोनों सिरों वाली फाइल — डाई-सिंकिंग, साँचे व नक्काशी (Engraving) में अंदरूनी जगहों हेतु।</li>
              <li><strong>Mill Saw File:</strong> चौकोर या गोल किनारों वाली Single Cut फाइल — लकड़ी काटने वाली आरी (Saw) के दाँते तेज करने हेतु।</li>
              <li><strong>Crossing File ('Fish Back' File):</strong> Half-round के स्थान पर प्रयुक्त — इसके दोनों तरफ <strong>अलग-अलग त्रिज्या के वक्र (Curves)</strong> होते हैं।</li>
              <li><strong>Barrette File:</strong> चपटी त्रिकोणीय फाइल, जिसमें दाँते केवल एक चौड़ी सतह पर होते हैं (दूसरी चिकनी सतह बगल की दीवार बचाती है — तेज कोनों की फिनिशिंग हेतु)।</li>
              <li><strong>Tinker's File:</strong> आयताकार फाइल जिसमें दाँते केवल नीचे की सतह पर व ऊपर हैंडल होता है — <strong>ऑटोमोबाइल बॉडी की टिंकरिंग/फिनिशिंग</strong> हेतु।</li>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hacksaw_frame.png", "NIMI चित्र (Ex. 1.2.15): (a) Solid Frame व (b) Adjustable Tubular Hacksaw Frame के 1–7 भाग")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hacksaw_blade.png", "NIMI चित्र: Hacksaw Blade के भाग (Back Edge, Side, Centre Line, Pin Holes)")}
            <ul>
              <li><strong>3 प्रकार के Frames:</strong> (1) <em>Solid Frame</em> (निश्चित लंबाई का ब्लेड), (2) <em>Adjustable Flat Frame</em>, (3) <em>Adjustable Tubular Frame</em> (सबसे अधिक प्रयुक्त — बेहतर ग्रिप व नियंत्रण)।</li>
              <li><strong>2 प्रकार के Blades (Low Alloy Steel या HSS):</strong>
                <ul>
                  <li><strong>All-Hard Blade:</strong> पिन होल्स के बीच पूरी लंबाई हार्ड होती है — कठोर धातुओं (Tool Steel, Die Steel, HCS) को सीधी रेखा में काटने हेतु।</li>
                  <li><strong>Flexible Blade:</strong> केवल दाँते हार्ड होते हैं, बॉडी लचीली रहती है — मुड़ी हुई (Curved) कटिंग व पाइप/शीट में टूटने से बचाने हेतु।</li>
                </ul>
              </li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hacksaw_staggered_set.png", "NIMI चित्र: Staggered Teeth Set (> 1.0 mm Pitch ब्लेड में चिप्स निकलने हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hacksaw_wave_set.png", "NIMI चित्र: Wave Teeth Set (0.8 mm Fine Pitch ब्लेड में)")}
            <ul>
              <li><strong>Teeth Setting क्यों व कैसे?</strong> ताकि कट (Kerf) ब्लेड की मोटाई से थोड़ा चौड़ा बने और ब्लेड धातु में चिपके/फँसे नहीं। <strong>0.8 mm Pitch</strong> में <strong>Wave Set</strong>; <strong>1.0 mm</strong> में <strong>Wave या Staggered</strong>; तथा <strong>1.0 mm से अधिक</strong> Pitch में <strong>Staggered Set</strong> होता है।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_chisel_parts.png", "NIMI चित्र (Ex. 1.2.21): Cold Chisel के मुख्य भाग (Head, Body, Point)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_chisel_flat_crosscut.png", "NIMI चित्र: (a) Flat Chisel व (b) Cross-Cut / Cape Chisel")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_chisel_halfround.png", "NIMI चित्र: Half-Round Nose Chisel (Oil Grooves काटने हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_chisel_diamond.png", "NIMI चित्र: Diamond Point Chisel (90° कोने व V-ग्रूव साफ करने हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q149.png", "असली NIMI CBT प्रश्न चित्र: Web Chisel (Chain Drilling के बाद धातु अलग करने हेतु)")}
            <ul>
              <li><strong>1. Flat Chisel:</strong> सपाट सतह से धातु हटाने व वेल्ड/कास्टिंग के उभार साफ करने हेतु।</li>
              <li><strong>2. Cross-Cut (Cape) Chisel:</strong> Keyways, संकरे स्लॉट व नालियाँ काटने हेतु।</li>
              <li><strong>3. Half-Round Nose Chisel:</strong> बेयरिंग या बुश में घुमावदार <strong>Oil Grooves</strong> काटने हेतु।</li>
              <li><strong>4. Diamond Point Chisel:</strong> 90° अंदरूनी कोनों व V-ग्रूव को साफ (Squaring) करने हेतु।</li>
              <li><strong>5. Web (Punching) Chisel:</strong> <em>Chain Drilling</em> करने के बाद बीच बची पतली धातु को काटकर अलग करने हेतु।</li>
            </ul>
          `
        },
        {
          heading: "Chisel के कोण (γ, β, α), NIMI Table 1 व Crowning",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_chisel_angles.png", "NIMI चित्र: Cold Chisel Angles — Rake Angle (γ), Point Angle (β), Clearance Angle (α) व Angle of Inclination")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q206.png", "असली NIMI CBT प्रश्न चित्र: Chisel पर γ (Rake), β (Point) व α (Clearance) कोण पहचान")}
            ${window.ITI_DIAGRAMS.basic_fitting_chisel_crowning}
            <ul>
              <li><strong>Point Angle (β):</strong> धातु जितनी नरम होगी, कोण उतना कम (तीखा); धातु जितनी सख्त, कोण उतना अधिक (मजबूत)।</li>
              <li><strong>Clearance Angle (α):</strong> निचले फलक व कार्य सतह के बीच का कोण — यह कम/शून्य होगा तो छेनी धातु पर <strong>फिसल (Slip)</strong> जाएगी; बहुत अधिक होगा तो धार बहुत गहरी <strong>धँस (Dig in)</strong> जाएगी।</li>
              <li><strong>Rake Angle (γ):</strong> ऊपरी फलक व सतह के लंब (90°) के बीच का कोण (झुकाव बढ़ने पर γ घटता है)।</li>
              <li><strong>Crowning (क्राउनिंग):</strong> छेनी की कटिंग धार को बिल्कुल सीधा न रखकर बीच से <strong>हल्की गोलाई (Convex curve)</strong> में ग्राइंड किया जाता है — ताकि कोने धातु में धँसकर टूटें नहीं और छेनी सीधी रेखा में आसानी से चिपिंग करे!</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hammer_parts.png", "NIMI चित्र (Ex. 1.2.14): Hammer के भाग — (1) Face, (2) Pein, (3) Cheek, (4) Eyehole")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hammer_peins.png", "NIMI चित्र: 3 Pein प्रकार — (a) Ball Pein, (b) Cross Pein, (c) Straight Pein")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_hammer_wedge.png", "NIMI चित्र: Eyehole में Wedge द्वारा हैंडल को मज़बूती से लॉक करना")}
            <ul>
              <li><strong>1. Face (फेस):</strong> चोट मारने वाला सिरा (Case-hardened)। किनारों को धातु में धँसने से रोकने के लिए इस पर <strong>हल्की गोलाई (Slight Convexity)</strong> दी जाती है।</li>
              <li><strong>2. Pein (पीन):</strong> विपरीत सिरा (Case-hardened) जो आकार देने (Shaping/Riveting/Bending) के काम आता है।</li>
              <li><strong>3. Cheek (चीक):</strong> हेड का बीच वाला हिस्सा — इसे <strong>नरम (Soft)</strong> रखा जाता है और इसी पर हथौड़े का <strong>वजन (Weight)</strong> छपा होता है!</li>
              <li><strong>4. Eyehole &amp; Wedge:</strong> हैंडल फँसाने का अंडाकार सुराख, जिसमें <strong>Wedges (पच्चर)</strong> ठोककर हैंडल को कसा जाता है ताकि चलते समय हेड बाहर न निकले।</li>
            </ul>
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
  summary: "Physical & 7 Mechanical Properties, Blast/Cupola/Puddling भट्टी, Cast/Wrought Iron, Carbon Steels & HSS (18-4-1), Brass/Bronze/Al/Babbitt Alloys व Heat Treatment.",
  sections: [
    {
      heading: "8.1 Physical व 7 Mechanical Properties (Quick Exam Tricks)",
      html: `
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: Properties 1-Second Memory Tricks</div>
          <ul>
            <li><strong>Structure (आंतरिक बनावट):</strong> <strong>Fibrous</strong> = Wrought Iron व Aluminium | <strong>Granular</strong> = Cast Iron व Bronze।</li>
            <li><strong>Fusibility (गलनांक):</strong> Tin = <strong>232°C</strong> | Lead = 327°C | Zinc = 420°C | Al = 660°C | Cu = <strong>1083°C</strong> | Tungsten = <strong>3370°C</strong>।</li>
            <li><strong>Specific Gravity:</strong> Aluminium = <strong>2.8</strong> (हल्का) | Lead = <strong>9–11.3</strong> (भारी)।</li>
            <li><strong>7 Mechanical Properties:</strong> खींचकर तार = <strong>Ductility</strong> | पीटकर चादर = <strong>Malleability</strong> | झटका सहना = <strong>Toughness</strong> | बिना मुड़े टूटना = <strong>Brittleness</strong> (CI) | खरोंच रोध = <strong>Hardness</strong> | खिंचाव सहना = <strong>Tenacity</strong> | मूल आकार में लौटना = <strong>Elasticity</strong> (<strong>Steel &gt; Rubber!</strong>)।</li>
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
      `
    }
  ],
  subSections: [
    {
      id: "8.1",
      title: "8.1 धातुओं के भौतिक व यांत्रिक गुण (Physical & Mechanical Properties)",
      summary: "6 Physical Properties (Structure Fibrous vs Granular, Fusibility, Magnetic) व 7 Mechanical Properties (Tenacity सहित) NIMI चित्रों के साथ।",
      sections: [
        {
          heading: "6 भौतिक गुण (Physical Properties — NIMI Ex. 1.2.26–30)",
          html: `
            <p>मशीन या टूल बनाने के लिए धातु का चयन उसके भौतिक और यांत्रिक गुणों के आधार पर किया जाता है। NIMI के अनुसार धातु के <strong>6 प्रमुख भौतिक गुण</strong> हैं:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_structure.png", "NIMI चित्र (Ex. 1.2.26): (a) Wrought Iron की Fibrous बनावट व (b) Cast Iron की Granular बनावट")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_fusibility.png", "NIMI चित्र: Fusibility (गर्म करने पर ठोस से द्रव में बदलने का गुण)")}
            <ul>
              <li><strong>1. Colour (रंग):</strong> धातुओं की प्राथमिक पहचान — जैसे Copper का विशिष्ट लालिमा रंग और Mild Steel की नीली-काली चमक (Blue/black sheen)।</li>
              <li><strong>2. Weight / Specific Gravity:</strong> बराबर आयतन के पानी की तुलना में धातु कितनी भारी है। उदाहरण: <strong>Aluminium</strong> बहुत हल्का (Specific Gravity ≈ <code>2.8</code>), जबकि <strong>Lead</strong> बहुत भारी (<code>~9–11.3</code>)।</li>
              <li><strong>3. Structure (आंतरिक बनावट):</strong> तोड़कर देखने पर <strong>Wrought Iron व Aluminium</strong> की संरचना <strong>रेशेदार (Fibrous)</strong> दिखती है, जबकि <strong>Cast Iron व Bronze</strong> की संरचना <strong>दानेदार (Granular)</strong> होती है!</li>
              <li><strong>4. Conductivity (चालकता):</strong> ऊष्मा व बिजली प्रवाहित करने की क्षमता — <strong>Copper और Aluminium</strong> सर्वोत्तम सुचालक हैं।</li>
              <li><strong>5. Magnetic Property (चुंबकीय गुण):</strong> लगभग सभी <em>Ferrous धातुएँ</em> चुंबक से चिपकती हैं (कुछ विशेष <em>Stainless Steel</em> को छोड़कर), जबकि सभी <em>Non-Ferrous धातुएँ</em> अचुंबकीय होती हैं।</li>
              <li><strong>6. Fusibility (गलनीयता):</strong> गर्म करने पर पिघलकर द्रव बनने का गुण — <strong>Tin</strong> बहुत कम तापमान (<code>232°C</code>) पर पिघलता है, जबकि <strong>Tungsten</strong> अति-उच्च तापमान (<code>3370°C</code>) पर!</li>
            </ul>
          `
        },
        {
          heading: "7 यांत्रिक गुण (Mechanical Properties) व आम भ्रम",
          html: `
            <p>जब धातु पर बल (खिंचाव, दबाव, चोट या खरोंच) लगाया जाए, तो उसका व्यवहार उसके यांत्रिक गुणों से तय होता है:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_ductility.png", "NIMI चित्र: Ductility — डाई से खींचकर पतला तार (Wire-Drawing) बनाना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_malleability.png", "NIMI चित्र: Malleability — हथौड़े/रोलिंग से बिना टूटे चादर फैलाना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_hardness.png", "NIMI चित्र: Hardness — Constant Load से बॉल का धँसाव (कम धँसाव = अधिक कठोर)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_brittleness.png", "NIMI चित्र: Brittleness — चोट लगने पर Cast Iron का बिना मुड़े टूट जाना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_tenacity.png", "NIMI चित्र: Tenacity — तन्य भार (Tensile Load) के विरुद्ध बिना टूटे टिके रहने की शक्ति")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_metal_elasticity.png", "NIMI चित्र: Elasticity — बल हटाने पर स्प्रिंग का मूल आकार में लौट आना")}
            <ul>
              <li><strong>1. Ductility (तन्यता):</strong> तन्य बल (Tension) द्वारा बिना टूटे पतला तार खींचा जा सके (जैसे Copper, Aluminium, Gold)।</li>
              <li><strong>2. Malleability (आघातवर्धनीयता):</strong> पीटकर या रोल कर चारों दिशाओं में चादर फैलाई जा सके (जैसे Lead, Gold, Wrought Iron)।</li>
              <li><strong>3. Hardness (कठोरता):</strong> खरोंच, घिसाव (Abrasion) व धँसने (Penetration) का विरोध करना।</li>
              <li><strong>4. Brittleness (भंगुरता):</strong> टूटने से पहले कोई स्थायी मोड़ न देना — हल्के झटके से चूर हो जाना (जैसे Cast Iron)।</li>
              <li><strong>5. Toughness (चिमड़ापन):</strong> यह भंगुरता का ठीक उल्टा गुण है — अचानक झटके व इम्पैक्ट को सहना (जैसे Wrought Iron, Mild Steel)।</li>
              <li><strong>6. Tenacity (टेनैसिटी / दृढ़ता):</strong> बिना टूटे भारी <strong>Tensile Force</strong> (खिंचाव) सहने की क्षमता (जैसे Mild Steel, Wrought Iron, Copper)।</li>
              <li><strong>7. Elasticity (प्रत्यास्थता):</strong> बल हटाने पर तुरंत मूल आकार में लौटना (<em>इंजीनियरिंग में Steel, रबर से अधिक Elastic है!</em>)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_blast_furnace.png", "NIMI चित्र (Ex. 1.6.80): Blast Furnace के भाग — Double Bell, Throat, Stack, Bosh, Tuyeres, Hearth व Slag/Tapping Holes")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_blast_furnace_plant.png", "NIMI चित्र: Blast Furnace प्लांट — Iron Ore, Coke व Limestone की Skip Hoist द्वारा चार्जिंग")}
            ${window.ITI_DIAGRAMS.materials_steel_carbon_chart}
            <ul>
              <li><strong>3 कच्चे माल:</strong> (1) <em>Iron Ore</em>, (2) <em>Coke</em> (ईंधन व कार्बन मोनोऑक्साइड बनाकर ऑक्साइड कम करने हेतु), (3) <em>Flux (Limestone)</em> — जो अयस्क की अशुद्धियों से मिलकर हल्का <strong>Molten Slag</strong> बनाता है और पिघले लोहे के ऊपर तैरकर बाहर निकाल दिया जाता है।</li>
              <li><strong>Blast Furnace के 6 भाग व तापमान:</strong> ऊपर से <strong>Double Bell</strong> द्वारा बारी-बारी चार्ज डालते हैं; <strong>Throat → Stack → Bosh → Hearth</strong>। <strong>Tuyeres</strong> (नोज़ल) से गर्म हवा झोंकी जाती है, जहाँ Melting Zone का तापमान <strong>1000°C से 1700°C</strong> रहता है।</li>
              <li><strong>Pig Iron:</strong> इसमें 3%–4% कार्बन व अशुद्धियाँ होती हैं; यह बहुत भंगुर होने से सीधे काम में नहीं आता बल्कि Cast Iron और Steel बनाने का कच्चा माल है।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_wrought_iron_structure.png", "NIMI चित्र: Wrought Iron की सूक्ष्म संरचना — Pure Iron Crystals + Slag Threads")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_puddling_furnace.png", "NIMI चित्र: Puddling Furnace (Coal-fired Reverberatory Furnace) — आग सीधे चार्ज को नहीं छूती")}
            <p><strong>Wrought Iron (पिटवाँ लोहा — 99.9% शुद्ध Fe, कार्बन 0.02–0.03%):</strong> इसे Pig Iron को <strong>Puddling Furnace (Reverberatory Furnace)</strong> में रिफाइन करके ~50 kg के Blooms (Muck/Puddle bars) बनाकर या <strong>Aston / Byers Process</strong> द्वारा तैयार किया जाता है।</p>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_lead_battery.png", "NIMI चित्र (Ex. 1.6.82): Lead — एसिड प्रतिरोधी होने से कार बैटरी व एसिड टैंक में प्रयुक्त")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_soft_solder.png", "NIMI चित्र: Lead + Tin मिश्रधातु (Soft Solder) से सोल्डरिंग")}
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
            <p>स्टील को उसके <strong>Critical Temperature (~723°C से 850°C)</strong> तक गर्म करके अलग-अलग गति से ठंडा करके उसके आंतरिक क्रिस्टल (Grain Structure) व यांत्रिक गुणों को बदलना <strong>Heat Treatment</strong> कहलाता है:</p>
            <ul>
              <li><strong>1. Annealing (भट्टी में अति धीमी कूलिंग):</strong> स्टील को गर्म करने के बाद भट्टी बंद करके अंदर ही (या सूखी राख/चूने में दबाकर) <em>बहुत धीरे-धीरे</em> ठंडा करते हैं। इससे धातु अधिकतम नरम (Soft), तन्य व मशीनिंग/फाइलिंग योग्य बनती है और आंतरिक तनाव हटते हैं।</li>
              <li><strong>2. Normalizing (शांत हवा में कूलिंग):</strong> स्टील को गर्म कर <em>कमरे के शांत हवा (Still Air)</em> में ठंडा करते हैं। यह फोर्जिंग, रोलिंग या वेल्डिंग से बिगड़े ग्रेन स्ट्रक्चर को समान (Refine) कर आंतरिक तनाव दूर करता है।</li>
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
            <li><strong>SWG (0–36):</strong> नंबर जितना बड़ा, शीट उतनी पतली (<code>22 SWG &lt; 14 SWG</code>) | शीट/तार को <strong>Slot</strong> में नापते हैं (गोल Relief hole में नहीं!)।</li>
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
          heading: "चादरें, SWG व कटिंग टूल्स (Snips & Shears — NIMI Ex. 1.3.44–47)",
          html: `
            <p>शीट मेटल कार्य में Black Iron, <strong>Galvanized Iron (GI — जिंक कोटिंग)</strong>, Tin Plate, Stainless Steel, Copper व Aluminium की चादरें उपयोग होती हैं। किसी भी काम को शुरू करने से पहले <strong>Standard Wire Gauge (SWG — 0 से 36)</strong> से शीट की सही मोटाई जाँचते हैं:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_swg.png", "NIMI चित्र (Ex. 1.3.45): Standard Wire Gauge — बाहरी Slot में मोटाई जाँचें (Relieving Hole में नहीं!)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_tinmans_l_square.png", "NIMI चित्र: Tinman's 'L' Square (Tongue व Body/Blade के बीच 90°)")}
            <ul>
              <li><strong>SWG नियम:</strong> शीट या तार को हमेशा बाहरी <strong>Slot</strong> में डालकर चेक करें (अंदर के गोल <em>Relieving Hole</em> में नहीं!)। <strong>नंबर जितना बड़ा होगा, शीट उतनी ही पतली होगी</strong> (जैसे <code>20 SWG</code>, <code>10 SWG</code> से पतली है)।</li>
              <li><strong>Hand Lever &amp; Guillotine Shear:</strong> Hand Lever Shear <code>3 mm (10 SWG)</code> तक की शीट काटती है। ब्लेड के बीच <strong>Clearance शीट की मोटाई के 10% से अधिक नहीं</strong> होना चाहिए (अधिक Clearance = नीचे Burr; शून्य Clearance = किनारा चपटा/ओवरस्ट्रेन)।</li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_snips_straight.png", "NIMI चित्र: Straight Snip (20 SWG तक सीधी व बाहरी वक्र कटाई — Cutting Angle = 87°)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_snips_bent.png", "NIMI चित्र: Bend Snip (अंदरूनी वक्र व गोल किनारों की ट्रिमिंग हेतु)")}
            <ul>
              <li><strong>Straight Snips vs Bend Snips (150–400 mm):</strong> <em>Straight Snips</em> <code>20 SWG</code> तक सीधी व बाहरी वक्र कटाई हेतु; <em>Bend Snips</em> अंदरूनी गोल छेद व वक्र काटने हेतु। दोनों का <strong>Cutting Angle = 87°</strong> होता है (तेज़ करते समय कभी भी ब्लेड के अंदरूनी समतल फेस को ग्राइंड न करें!)। <em>Tinman's Shears</em> 18 SWG तक काटती हैं; <em>Hawk-billed</em> तीव्र अंदरूनी मोड़ काटती हैं; <em>Double Cutting Shears</em> में 3 ब्लेड होते हैं (पाइप/कैन काटने हेतु)।</li>
            </ul>
          `
        },
        {
          heading: "Mallets, Sheet Metal Hammers व सभी 9 Stakes (NIMI Ex. 1.3.48)",
          html: `
            <p>धातु की पतली चादर को पीटने के लिए स्टील हथौड़े के बजाय लकड़ी/रबर/रॉहाइड के <strong>Mallet</strong> (Face पर हल्की Convexity ताकि किनारा शीट में न धँसे — साइज <code>50, 75, 100 mm</code> dia) का उपयोग होता है। विशेष कार्यों के लिए <strong>Setting, Riveting, Creasing, Stretching, Hollowing, Bullet, Planishing</strong> और <strong>Peening Hammer</strong> होते हैं।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_mallets.png", "NIMI चित्र: 4 प्रमुख Mallets — Ordinary Wooden, Bossing, End-Packed व Rawhide Mallet")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_stake_hatchet.png", "NIMI चित्र (Ex. 1.3.48): Hatchet Stake — तेज 90° मोड़ (Sharp Bend) व किनारे मोड़ने हेतु")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_stake_halfmoon.png", "NIMI चित्र: Half Moon Stake — गोल डिस्क के किनारों पर Flange उठाने हेतु")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_stake_bick_iron.png", "NIMI चित्र: Beak / Bick Iron Stake — टोंटी (Spouts), टेपर व कोने बनाने हेतु")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_stake_creasing.png", "NIMI चित्र: Creasing Iron — छोटे पाइप मोड़ने व बीडिंग के लिए खाँचे")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_stake_horse.png", "NIMI चित्र: Tinman's Horse — दोनों सिरों पर भुजाएँ व अलग-अलग Stake Heads लगाने का चौकोर सुराख")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q16.png", "असली NIMI CBT प्रश्न चित्र: Round Bottom Stake (गोल तले की सीमिंग व होलोइंग हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q224.png", "असली NIMI CBT प्रश्न चित्र: Funnel Stake (शंक्वाकार कीप व टेपर पाइप हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q126.png", "असली NIMI CBT प्रश्न चित्र: Sheet Metal Trammel (बड़े वृत्त व 90° लेआउट हेतु)")}
            <ul>
              <li><strong>प्रमुख Stakes व उपयोग:</strong> (1) <strong>Round Bottom</strong> (गोल तले मोड़ना), (2) <strong>Hatchet</strong> (तेज 90° मोड़), (3) <strong>Half-Moon</strong> (गोल डिस्क पर Flanging), (4) <strong>Funnel</strong> (कीप/टेपर), (5) <strong>Bick Iron</strong> (टोंटी व कोने), (6) <strong>Creasing Iron</strong> (पतले ट्यूब व तार बीडिंग), (7) <strong>Tinman's Anvil / Coppersmith Stake</strong> (Planishing/चपटा करना), (8) <strong>Pipe / Square Edge Stake</strong>, (9) <strong>Tinman's Horse</strong> (विभिन्न हेड्स हेतु होल्डर)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_single_hem.png", "NIMI चित्र (Ex. 1.3.49): Single Hem (180° मोड़ — 3T से 4T, न्यूनतम 4 mm Allowance)")}
            ${window.ITI_DIAGRAMS.sheet_metal_notches_seams}
            <ul>
              <li><strong>Hemming Allowance:</strong> शीट की मोटाई का <strong>3 से 4 गुना (न्यूनतम 4 mm)</strong>। <em>Double Hem</em> अधिक मजबूती (ट्रे आदि) हेतु दो बार मुड़ता है।</li>
              <li><strong>Solid Wiring vs False Wiring:</strong> किनारों में स्टील/GI तार डालकर मोड़ना Wiring कहलाता है (<strong>Wiring Allowance = <code>2.5 × d + t</code></strong>)। यदि मोड़ने के बाद तार बाहर निकाल लिया जाए ताकि किनारा हल्का, सस्ता और खोखला रहे, तो उसे <strong>False Wiring</strong> कहते हैं (<em>NIMI नियम: False wiring वक्राकार/Curved किनारों पर नहीं की जा सकती!</em>)।</li>
              <li><strong>Notches (नॉच):</strong> मोड़ते समय कोनों पर अतिरिक्त शीट को टकराने (Overlapping) से बचाने हेतु 5 प्रकार के कट — <em>Straight, Square, Slant (45°), V-Notch</em> व <em>Wire Notch</em>।</li>
            </ul>
          `
        },
        {
          heading: "7 प्रकार के Sheet Metal Seams व Hand Groover (Allowances सहित)",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_groover_tool.png", "NIMI चित्र: Hand Grooving Tool द्वारा Grooved Seam को लॉक करना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_seam_locked_grooved.png", "NIMI चित्र: External बनाम Internal Locked Grooved Joint")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_seam_grooved.png", "NIMI चित्र: Grooved Seam बनाने के चरण")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_seam_pittsburgh.png", "NIMI चित्र: Pittsburgh Seam (Hammer/Hobo Lock — AC डक्ट कॉर्नर हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_seam_dovetail.png", "NIMI चित्र: Flange, Plain व Beaded Dovetail Seams (कॉलर को पाइप से जोड़ना)")}
            <ul>
              <li><strong>1. Grooved &amp; Locked Grooved Seam:</strong> दो सिरों पर हुक बनाकर आपस में फँसाते हैं और <strong>Hand Groover</strong> (साइज: <code>3, 4, 5 mm...</code>; ग्रूवर चौड़ाई फोल्ड से <code>1.5 mm</code> या मोटी शीट में <code>3 mm</code> अधिक) से लॉक करते हैं। <strong>Fold width = <code>Groover width − 3T</code></strong> (जैसे 6 mm ग्रूवर और 0.5 mm शीट में <code>6 − 1.5 = 4.5 mm</code>); कुल सीम चौड़ाई = <strong><code>W + 3T</code></strong>; <em>Double Grooved Seam</em> = <strong><code>4W + 4T</code></strong>।</li>
              <li><strong>2. Pittsburgh Seam (Hammer Lock / Hobo Lock):</strong> AC डक्ट के कोनों व वक्र पाइपों का मजबूत लॉक जोड़।</li>
              <li><strong>3. Dovetail Seam (Plain, Beaded, Flange):</strong> गोल पाइप या कॉलर को बिना सोल्डर/रिवेट के फ्लैंज से जोड़ना।</li>
              <li><strong>4. Double Seam / Knocked-Up Seam:</strong> बाल्टी/टंकी के गोल तले जोड़ने हेतु (<strong>Paned-down = <code>2W + 2T</code></strong>; <strong>Knocked-up = <code>2W + 3T</code></strong>)।</li>
              <li><strong>5. Butt, Lap व Slip Joint Seam:</strong> दो लॉक (Single में Double खिसकाकर) द्वारा लंबे आयताकार डक्ट जोड़ना।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_parts.png", "NIMI चित्र (Ex. 1.3.52): Rivet के 3 भाग — Head, Body/Shank व Tapered Tail (1/4 D)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_snap_head.png", "NIMI चित्र: Snap / Cup Head Rivet (1.6D × 0.7D — पुलों व मजबूत जोड़ हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_countersunk.png", "NIMI चित्र: Countersunk Head Rivet (90° — सपाट सतह हेतु)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_bifurcated.png", "NIMI चित्र: Bifurcated Rivet (दो हिस्सों में बँटी टेल — चेन व नरम सामग्री हेतु)")}
            <ul>
              <li><strong>9 प्रमुख Rivets:</strong> (1) <em>Snap/Cup Head</em> (सबसे आम व मजबूत), (2) <em>Pan Head</em> (भारी कार्य), (3) <em>Conical Head</em> (हल्का कार्य), (4) <em>Countersunk</em> (सपाट सतह), (5) <em>Flat Head</em> (पतली शीट), (6) <em>Bifurcated</em> (फटी हुई टेल — चेन/चमड़ा), (7) <em>Hollow Rivet</em> (चलने वाले पार्ट्स), (8) <strong>Tinman's Rivet</strong> (शीट मेटल — इसका साइज <strong>प्रति 1000 रिवेट के वजन</strong> से तय होता है!), (9) <em>Flush Rivet</em> (हवाई जहाज में एयर-ड्रैग घटाने हेतु)।</li>
              <li><strong>Joints व Arrangement:</strong> Single/Double Lap Joint व Single/Double Strap Butt Joint (इसमें कवर प्लेट को <strong>Strap</strong> कहते हैं)। <strong>Chain Riveting</strong> में रिवेटें वर्गाकार (Square) पंक्ति में और <strong>Zig-zag Riveting</strong> में त्रिभुजाकार (Triangular) पैटर्न में लगती हैं।</li>
            </ul>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_zigzag.png", "NIMI चित्र: Zigzag Riveting (त्रिभुजाकार पैटर्न) व चेन लेआउट")}
          `
        },
        {
          heading: "Spacing सूत्र, Riveting दोष (Gaping/Buckling) व Hand Tools",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_spacing.png", "NIMI चित्र: Edge Distance (2D) व Pitch (3D) का मानक लेआउट")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_gaping.png", "NIMI चित्र: दोष — Edge Distance बहुत अधिक होने पर प्लेट किनारों का खुलना (Gaping)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_buckling.png", "NIMI चित्र: दोष — Pitch बहुत अधिक होने पर प्लेट का उभरना/मुड़ना (Buckling)")}
            <div class="callout formula">
              <div class="callout-title">📐 Riveting सूत्र व NIMI दोष नियम (100% Exam!)</div>
              <ul>
                <li><strong>Edge Distance:</strong> न्यूनतम <code>1.5d</code> (शीट मेटल) या <code>2d</code> (प्लेट); अधिकतम <code>10T</code>। कम होने पर प्लेट फटेगी (Splitting), अधिक होने पर किनारे खुलेंगे (<strong>Gaping</strong>)।</li>
                <li><strong>Pitch (दो रिवेट की दूरी):</strong> न्यूनतम <code>3d</code>; अधिकतम <code>24T</code>। बहुत पास होने पर सेंटर लाइन से <strong>Tearing</strong>, बहुत दूर होने पर <strong>Buckling</strong> होता है।</li>
                <li><strong>Rivet Diameter &amp; Length:</strong> <code>d = (2.5 से 3) × T</code> (या Unwin's <code>d = 6√t</code>) | <code>Snap Length L = T + 1.5d</code>।</li>
              </ul>
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_set_dolly.png", "NIMI चित्र (Ex. 1.3.55): Rivet Set (शीट सटाने) व Dolly (नीचे से हेड सहारा)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_snap_tool.png", "NIMI चित्र: Rivet Snap द्वारा ऊपरी हेड को गोल आकार देना")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_caulking.png", "NIMI चित्र: Caulking Tool (प्लेट किनारा व रिवेट हेड दबाना)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_rivet_fullering.png", "NIMI चित्र: Fullering Tool (प्लेट की पूरी मोटाई दबाकर Fluid-Tight बनाना)")}
            <ul>
              <li><strong>प्रमुख Tools:</strong> <em>Drift</em> (छेद सीध में लाना), <em>Rivet Set</em> (शीटों को दबाना), <em>Dolly</em> (निचला हेड बचाना), <em>Rivet Snap</em> (अंतिम गोल हेड), <em>Pop Riveter</em> (ब्लाइंड होल में मैंड्रल तोड़कर रिवेटिंग), <strong>Caulking Tool</strong> (कोने दबाना) व <strong>Fullering Tool</strong> (बॉयलर/टैंक को <strong>Fluid-tight / Leak-proof</strong> बनाना)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_solder_eutectic.png", "NIMI चित्र (Ex. 1.3.50): Tin-Lead Melting Graph — 63% Tin + 37% Lead (Eutectic Alloy = 183°C सबसे कम गलनांक)")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_soft_soldering_process.png", "NIMI चित्र: Soft Soldering में Tinned Copper Bit, Flux व Liquid Solder का बहाव")}
            <ul>
              <li><strong>Soft Solders (NIMI Table 1):</strong> <strong>Eutectic (63% Sn / 37% Pb)</strong> = सीधे <code>183°C</code> पर पिघलता है; <em>Common (50:50)</em> = जनरल शीट मेटल; <em>Fine (60:40 / 70:30)</em> = इलेक्ट्रिकल व पानी टैंक; <em>Coarse (40:60)</em> = GI शीट। (<em>चेतावनी: खाने-पीने के बर्तन में Lead वाला सोल्डर जहरीला है — केवल Pure Tin उपयोग करें!</em>)</li>
              <li><strong>Soldering Bit (ताँबे की क्यों?):</strong> क्योंकि Copper ऊष्मा का उत्तम सुचालक है और Tin-Lead के साथ तुरंत चिपकता (Tinning) है। बिट साफ करने हेतु <em>Dipping Solution</em> (1 भाग Sal-ammoniac/ZnCl₂ + 4 भाग पानी) उपयोग होता है। <em>Sweating</em> = दोनों सतहों को पहले Tin कर आपस में दबाकर गर्म करना (लीकेज पैच रिपेयर हेतु)।</li>
            </ul>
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
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_silver_brazing.png", "NIMI चित्र: Silver Brazing (600°C–850°C — Carbide टिप, कॉपर पाइप व स्टील जोड़ने हेतु)")}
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
            <p>किसी भी 3D खोखली वस्तु (जैसे बेलनाकार टंकी, शंक्वाकार कीप, वर्गाकार हॉपर) को मोड़ने से पहले चपटी शीट पर खोलकर उसका सही 2D खाका बनाना <strong>Pattern Development</strong> कहलाता है:</p>
            <ul>
              <li><strong>1. Parallel Line Method:</strong> जहाँ वस्तु के सिरे से सिरे तक की लाइनें समानांतर हों — जैसे <em>Cylinder (बेलन), Square/Hexagonal Prism, Pipe Elbow और T-Joint</em>।</li>
              <li><strong>2. Radial Line Method:</strong> जहाँ सारी तिरछी लाइनें एक शीर्ष बिंदु (Apex) से निकलती हों — जैसे <em>Cone, Funnel (कीप), बाल्टी (Frustum of Cone) और Pyramid</em>।</li>
              <li><strong>3. Triangulation Method:</strong> जब आकार एक सिरे से दूसरे सिरे पर बदल रहा हो — जैसे <em>Square-to-Round Transition Piece / Duct Hopper</em> (सतह को छोटे त्रिभुजों में बाँटकर)।</li>
            </ul>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/welding_flames_arc.jpg" alt="चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व इलेक्ट्रिक आर्क वेल्डिंग सेटअप" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/welding_flames_arc.jpg', 'चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व इलेक्ट्रिक आर्क वेल्डिंग सेटअप')"><div class="diagram-caption">चित्र: ऑक्सी-एसिटिलीन 3 ज्वालाएँ व इलेक्ट्रिक आर्क वेल्डिंग सेटअप</div></div>
                <div class="callout exam">
                  <div class="callout-title">🎯 Exam Guarantee: सिलेंडर रंग, दाब व थ्रेड (NIMI Table 1)</div>
                  <ul>
                    <li><strong>Oxygen (O₂):</strong> रंग = <strong>Black</strong> | क्षमता = <code>7 m³</code> (दाब <code>120–150 kg/cm²</code>, टेस्ट <code>225 kg/cm²</code>) | थ्रेड = <strong>Right-Hand (RH)</strong> | तेल/ग्रीस <strong>सख्त वर्जित</strong>!</li>
                    <li><strong>Dissolved Acetylene (C₂H₂):</strong> रंग = <strong>Maroon</strong> | क्षमता = <code>6 m³</code> (दाब <code>15–16 kg/cm²</code>, टेस्ट <code>100 kg/cm²</code>) | थ्रेड = <strong>Left-Hand (LH)</strong> + नट कोनों पर <strong>Notch/Groove</strong> | अंदर <strong>Acetone + Porous Mass</strong> | Safety <strong>Fuse Plug (~100°C)</strong>।</li>
                    <li><strong>अन्य गैसें:</strong> Argon = <em>Blue (RH)</em> | CO₂ = <em>Black + White Neck (RH)</em> | Hydrogen/LPG = <em>Red (LH)</em>।</li>
                  </ul>
                </div>
                ${window.ITI_DIAGRAMS.weld_cylinders_polarity_guide}
                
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
      summary: "Gas Plant सेटअप, Oxygen (Black/RH) vs Acetylene (Maroon/LH Notch), Acetone + Porous Mass, Fuse Plug (100°C), Regulators, Hose Protector व Backfire vs Flashback.",
      sections: [
        {
          heading: "गैस वेल्डिंग प्लांट, रासायनिक अभिक्रिया व सिलेंडर की बनावट",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_gas_plant.png" alt="NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_gas_plant.png', 'NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.56): पूरा Oxy-Acetylene Gas Welding Plant व Cylinder Trolley</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_cylinders_color.png" alt="NIMI चित्र: Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_cylinders_color.png', 'NIMI चित्र: Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)')"><div class="diagram-caption">NIMI चित्र: Oxygen सिलेंडर (Black Colour) बनाम Acetylene सिलेंडर (Maroon Colour)</div></div>
                        <p><strong>Oxy-Acetylene Gas Welding</strong> में <em>ऑक्सीजन</em> (जलने में सहायक गैस) और <em>एसिटिलीन</em> (ईंधन गैस) को ब्लोपाइप (Torch) में मिलाकर लगभग <strong>3100°C–3300°C</strong> की तेज ज्वाला पैदा की जाती है, जिससे धातुओं के किनारे पिघलकर स्थायी जोड़ बनाते हैं।</p>
                        <ul>
                          <li><strong>एसिटिलीन गैस का निर्माण:</strong> <code>CaC₂ (Calcium Carbide) + 2H₂O (Water) → C₂H₂ (Acetylene) + Ca(OH)₂</code>।</li>
                          <li><strong>Oxygen Cylinder की विशेषताएँ (NIMI):</strong> सीमलेस ड्रॉन स्टील से बना <strong>Black रंग</strong> का सिलेंडर (क्षमता सामान्यतः <code>7 m³</code>, रेंज <code>3.5–8.5 m³</code>)। इसमें <strong>120–150 kg/cm²</strong> दाब पर गैस भरी जाती है (हाइड्रोलिक टेस्टिंग <code>225 kg/cm²</code>)। इसके वाल्व में दबाव अधिक होने पर फटने वाली <strong>Safety Disc</strong> लगी होती है और आउटलेट पर <strong>Right-Hand Thread</strong> होता है।</li>
                          <li><strong>Dissolved Acetylene (DA) Cylinder में Acetone क्यों?</strong> शुद्ध एसिटिलीन को यदि <code>1 kg/cm²</code> (या <code>1.5 kg/cm²</code>) से ऊपर संपीड़ित किया जाए तो यह अस्थिर होकर विस्फोट कर देती है! इसलिए <strong>Maroon रंग</strong> के DA सिलेंडर के 1/3 भाग में <strong>झरझरा पदार्थ (Porous Mass — एस्बेस्टस/चारकोल/फुलर अर्थ)</strong> और <strong>Acetone द्रव</strong> भरकर <strong>15–16 kg/cm²</strong> दाब पर गैस घोली जाती है (1 भाग Acetone सामान्य ताप व दाब पर <code>25×15 = 375</code> गुना एसिटिलीन सोखता है!)।</li>
                          <li><strong>Safety Fuse Plug:</strong> DA सिलेंडर के ऊपर व नीचे फ्यूज प्लग लगे होते हैं जो आग/गर्मी होने पर लगभग <strong>100°C</strong> पर पिघलकर गैस सुरक्षित बाहर निकाल देते हैं।</li>
                        </ul>
                        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_da_cylinder.png" alt="NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene सिलेंडर — Porous Mass, Acetone व Safety Fuse Plug" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_da_cylinder.png', 'NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene सिलेंडर — Porous Mass, Acetone व Safety Fuse Plug')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.58): Dissolved Acetylene सिलेंडर — Porous Mass, Acetone व Safety Fuse Plug</div></div>
          `
        },
        {
          heading: "Pressure Regulators, Hose Protectors (NRV) व सिलेंडर सुरक्षा नियम",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_acetylene_regulator.png" alt="NIMI चित्र: Acetylene Pressure Regulator — LH Thread (कोने पर कट) व Double Gauge" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_acetylene_regulator.png', 'NIMI चित्र: Acetylene Pressure Regulator — LH Thread (कोने पर कट) व Double Gauge')"><div class="diagram-caption">NIMI चित्र: Acetylene Pressure Regulator — LH Thread (कोने पर कट) व Double Gauge</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_hose_protector.png" alt="NIMI चित्र: Hose Protector (Non-Return Valve) — Reverse Flow रोकने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_hose_protector.png', 'NIMI चित्र: Hose Protector (Non-Return Valve) — Reverse Flow रोकने हेतु')"><div class="diagram-caption">NIMI चित्र: Hose Protector (Non-Return Valve) — Reverse Flow रोकने हेतु</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_no_oil_valve.png" alt="NIMI चित्र: चेतावनी — Oxygen सिलेंडर वाल्व पर कभी भी तेल या ग्रीस न लगाएँ!" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_no_oil_valve.png', 'NIMI चित्र: चेतावनी — Oxygen सिलेंडर वाल्व पर कभी भी तेल या ग्रीस न लगाएँ!')"><div class="diagram-caption">NIMI चित्र: चेतावनी — Oxygen सिलेंडर वाल्व पर कभी भी तेल या ग्रीस न लगाएँ!</div></div>
                        <ul>
                          <li><strong>Two-Gauge Pressure Regulator:</strong> सिलेंडर के उच्च दाब को काम करने लायक कम दाब में बदलता है। एक गेज <em>Cylinder Pressure</em> व दूसरा <em>Working Pressure</em> दिखाता है। Oxygen Regulator में <strong>RH Thread</strong> (Black होज़) और Acetylene Regulator में <strong>LH Thread</strong> (Maroon होज़ — पहचान हेतु नट के कोनों पर <strong>Notch/Groove</strong> कटा होता है)।</li>
                          <li><strong>तेल व ग्रीस सख्त वर्जित:</strong> ऑक्सीजन वाल्व या रेगुलेटर पर कभी तेल, ग्रीस या चिकने हाथ न लगाएँ — शुद्ध उच्च दाब की ऑक्सीजन तेल के संपर्क में आते ही बिना चिंगारी के भी <strong>विस्फोट</strong> कर देती है!</li>
                          <li><strong>Hose Protector &amp; Flashback Arrestor:</strong> ब्लोपाइप के सिरे पर लगे <em>Hose Protector</em> में स्प्रिंग-युक्त <strong>Non-Return Disc Valve</strong> होता है जो गैस उल्टी बहते ही तुरंत बंद हो जाता है।</li>
                          <li><strong>Backfire बनाम Flashback:</strong> गलत दाब या नोजल बहुत गर्म होने पर टिप पर पट-पट आवाज़ के साथ लौ बुझना = <em>Backfire</em>; जबकि लौ का होज़ पाइप के अंदर से पीछे रेगुलेटर/सिलेंडर की ओर भागना = <em>Flashback</em> (यह अत्यंत खतरनाक है — तुरंत सिलेंडर वाल्व बंद करें!)।</li>
                          <li><strong>लीकेज व जलाने के नियम:</strong> सिलेंडर हमेशा <strong>सीधे (Upright)</strong> खड़ा रखें; लीक जाँच में एसिटिलीन पर <strong>साबुन पानी</strong> व ऑक्सीजन पर सादा/साबुन पानी लगाएँ; गैस जलाने हेतु केवल <strong>Spark Lighter</strong> उपयोग करें (माचिस कभी नहीं!)।</li>
                        </ul>
                        ${window.ITI_DIAGRAMS.weld_cylinders_polarity_guide}
                        
          `
        }
      ]
    },
    {
      id: "10.2",
      title: "10.2 Blowpipes (HP vs LP), 3 ज्वालाएँ व Gas Cutting (NIMI Ex. 1.4.58 & 1.4.60)",
      summary: "Equal/High Pressure vs Low Pressure Injector Blowpipe, Neutral/Carburizing/Oxidizing Flames, Oxy-Hydrogen/LPG तापमान व 900°C Gas Cutting (Kerf).",
      sections: [
        {
          heading: "Welding Blowpipe के प्रकार (HP बनाम LP Injector Torch)",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_blowpipe_parts.png" alt="NIMI चित्र: Gas Welding Blowpipe के मुख्य भाग (Mixing Chamber, Valves, Neck)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_blowpipe_parts.png', 'NIMI चित्र: Gas Welding Blowpipe के मुख्य भाग (Mixing Chamber, Valves, Neck)')"><div class="diagram-caption">NIMI चित्र: Gas Welding Blowpipe के मुख्य भाग (Mixing Chamber, Valves, Neck)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_lp_injector_torch.png" alt="NIMI चित्र: Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_lp_injector_torch.png', 'NIMI चित्र: Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना')"><div class="diagram-caption">NIMI चित्र: Low Pressure (Injector Type) Blowpipe — Venturi द्वारा कम दाब गैस खींचना</div></div>
                        <ul>
                          <li><strong>1. High Pressure (Equal Pressure) Blowpipe:</strong> जब दोनों गैसें उच्च दाब सिलेंडरों से बराबर दाब (लगभग <code>0.15 kg/cm²</code>) पर आती हैं। इसमें Mixing Chamber में गैसें आपस में मिलकर नोजल से निकलती हैं। (<em>सावधानी: HP ब्लोपाइप को कभी Low Pressure जनरेटर प्लांट पर न चलाएँ!</em>)</li>
                          <li><strong>2. Low Pressure (Injector Type) Blowpipe:</strong> जब एसिटिलीन कम दाब वाले जनरेटर से आती है। इसमें उच्च दाब की ऑक्सीजन एक संकरे <strong>Injector</strong> से निकलकर वैक्यूम बनाती है और कम दाब वाली एसिटिलीन को अंदर खींचती है (यह Backfire भी रोकता है और दोनों सिस्टम पर चल सकता है)।</li>
                          <li><strong>Nozzle की सफाई व कूलिंग:</strong> कॉपर नोजल के छिद्र को केवल विशेष <strong>Tip Cleaner</strong> से साफ करें (तार या ड्रिल से नहीं, वरना छेद बड़ा हो जाएगा!)। काम के बाद टिप को ठंडे पानी में डुबोएँ।</li>
                        </ul>
                        
          `
        },
        {
          heading: "तीन ऑक्सी-एसिटिलीन ज्वालाएँ व अन्य ईंधन गैसें",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/welding_flames_arc.jpg" alt="चित्र: Neutral, Carburizing व Oxidizing Flames की तुलना व Arc सेटअप" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/welding_flames_arc.jpg', 'चित्र: Neutral, Carburizing व Oxidizing Flames की तुलना व Arc सेटअप')"><div class="diagram-caption">चित्र: Neutral, Carburizing व Oxidizing Flames की तुलना व Arc सेटअप</div></div>
                        ${window.ITI_DIAGRAMS.oxy_flames}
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
                        <p><strong>अन्य गैस ज्वालाएँ (NIMI):</strong> Oxy-Hydrogen = <code>2400°C–2700°C</code> (ब्रेज़िंग व पानी के नीचे कटिंग) | Oxy-LPG = <code>2700°C–2800°C</code> (स्टील कटिंग व हीटिंग) | Oxy-Coal Gas = <code>1800°C–2200°C</code> (सिल्वर सोल्डरिंग व ब्रेज़िंग)।</p>
                        
          `
        },
        {
          heading: "Oxy-Acetylene Gas Cutting सिद्धांत व Kerf (NIMI Ex. 1.4.60)",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_cutting_torch.png" alt="NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड व Oxygen Cutting Lever)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_cutting_torch.png', 'NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड व Oxygen Cutting Lever)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.60): Cutting Torch (90° हेड व Oxygen Cutting Lever)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_kerf_cutting.png" alt="NIMI चित्र: Gas Cutting प्रक्रिया — 900°C Preheating, Oxygen Jet व 'Kerf' निर्माण" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_kerf_cutting.png', 'NIMI चित्र: Gas Cutting प्रक्रिया — 900°C Preheating, Oxygen Jet व ')"><div class="diagram-caption">NIMI चित्र: Gas Cutting प्रक्रिया — 900°C Preheating, Oxygen Jet व 'Kerf' निर्माण</div></div>
                        <p>गैस कटिंग धातु को पिघलाने की नहीं, बल्कि <strong>तेज़ ऑक्सीकरण (Rapid Oxidation / Burning)</strong> की प्रक्रिया है:</p>
                        <ol>
                          <li><strong>Cutting Torch बनाम Welding Blowpipe:</strong> वेल्डिंग टॉर्च में केवल 2 कंट्रोल वाल्व व 120° नोजल होती है; जबकि कटिंग टॉर्च में 2 प्री-हीट वाल्व के साथ ऊपर एक <strong>Cutting Oxygen Lever</strong> होता है और हेड <strong>90°</strong> कोण पर मुड़ा होता है। इसकी टिप के बीच में एक बड़ा <strong>Cutting Oxygen Hole</strong> तथा चारों तरफ 4–6 छोटे <strong>Preheat Holes</strong> होते हैं।</li>
                          <li><strong>कटिंग प्रक्रिया:</strong> Neutral प्री-हीट ज्वाला को प्लेट से ~<code>3 mm</code> ऊपर रखकर लोहे को लगभग <strong>875°C–900°C (चमकदार लाल / Ignition Point)</strong> तक गर्म करते हैं। फिर Oxygen Lever दबाते ही शुद्ध ऑक्सीजन का तेज जेट लोहे को तरल Iron Oxide (Slag) बनाकर नीचे उड़ा देता है और <strong>Kerf</strong> नामक साफ खाँचा बन जाता है।</li>
                          <li><strong>विशेष नियम:</strong> <code>1 kg</code> लोहे को पूरी तरह ऑक्सीकृत करने में लगभग <strong>300 लीटर शुद्ध ऑक्सीजन</strong> लगती है। Non-ferrous धातुएँ व Cast Iron सामान्य गैस कटिंग से नहीं कटतीं क्योंकि उनके ऑक्साइड का गलनांक मूल धातु से अधिक होता है।</li>
                        </ol>
                        
          `
        }
      ]
    },
    {
      id: "10.3",
      title: "10.3 Electric Arc Welding, Polarity, Electrodes, Joints व MIG/TIG (NIMI Ex. 1.4.56–59)",
      summary: "AC Transformer vs DC Rectifier (Arc Blow), DCEN vs DCEP, Electrode Coding (E6013), Moisture Baking (110–150°C), 5 Basic Joints, Weld Nomenclature व CO₂/MIG-TIG.",
      sections: [
        {
          heading: "AC बनाम DC आर्क वेल्डिंग मशीन और DC Polarity (DCEN/DCEP)",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_ac_transformer.png" alt="NIMI चित्र: AC Arc Welding Transformer सर्किट (Step-down, No Polarity)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_ac_transformer.png', 'NIMI चित्र: AC Arc Welding Transformer सर्किट (Step-down, No Polarity)')"><div class="diagram-caption">NIMI चित्र: AC Arc Welding Transformer सर्किट (Step-down, No Polarity)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_arc_polarity.png" alt="NIMI चित्र: Reverse Polarity (DCEP — बाएँ) बनाम Straight Polarity (DCEN — दाएँ)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_arc_polarity.png', 'NIMI चित्र: Reverse Polarity (DCEP — बाएँ) बनाम Straight Polarity (DCEN — दाएँ)')"><div class="diagram-caption">NIMI चित्र: Reverse Polarity (DCEP — बाएँ) बनाम Straight Polarity (DCEN — दाएँ)</div></div>
                        <p><strong>Electric Arc Welding</strong> में इलेक्ट्रोड व जॉब के बीच <code>2–3 mm</code> के छोटे एयर-गैप से उच्च करंट (<code>50–450 A</code>) और कम आर्क वोल्टेज (<code>20–30 V</code>; Open Circuit <code>60–100 V</code>) गुजारकर लगभग <strong>3600°C–4000°C</strong> तापमान पैदा किया जाता है।</p>
                        <ul>
                          <li><strong>AC Transformer बनाम DC Rectifier/Generator:</strong> AC ट्रांसफॉर्मर हाई वोल्टेज को लो वोल्टेज-हाई करंट में बदलता है; यह सस्ता है और इसमें <strong>Arc Blow (चुंबकीय बल से आर्क का भटकना)</strong> नहीं होता। DC में स्थिर आर्क, सभी Non-ferrous धातुओं की वेल्डिंग और Polarity बदलने की सुविधा मिलती है।</li>
                          <li><strong>DC Polarity (100% Exam Question):</strong> DC आर्क में कुल ऊष्मा का <strong>2/3 (67%) भाग Positive (+) सिरे</strong> पर और <strong>1/3 (33%) भाग Negative (−) सिरे</strong> पर बनता है:
                            <ul>
                              <li><strong>Straight Polarity (DCEN):</strong> Electrode (−), Workpiece (+) ⇒ 2/3 गर्मी जॉब पर ⇒ <em>मोटी प्लेटों व गहरी Penetration</em> हेतु।</li>
                              <li><strong>Reverse Polarity (DCEP):</strong> Electrode (+), Workpiece (−) ⇒ 2/3 गर्मी इलेक्ट्रोड पर ⇒ <em>पतली शीट, Cast Iron व Non-ferrous</em> हेतु।</li>
                            </ul>
                          </li>
                        </ul>
                        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_electrode_holder.png" alt="NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_electrode_holder.png', 'NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.57): इंसुलेटेड Electrode Holder</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_chipping_hammer.png" alt="NIMI चित्र: स्लैग हटाने हेतु Chipping Hammer" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_chipping_hammer.png', 'NIMI चित्र: स्लैग हटाने हेतु Chipping Hammer')"><div class="diagram-caption">NIMI चित्र: स्लैग हटाने हेतु Chipping Hammer</div></div>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_basic_joints.png" alt="NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_basic_joints.png', 'NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.58): 5 मूल वेल्डिंग जोड़ — Butt, Corner, Edge, Lap व Tee Joint</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_butt_weld_parts.png" alt="NIMI चित्र: Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_butt_weld_parts.png', 'NIMI चित्र: Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration')"><div class="diagram-caption">NIMI चित्र: Butt Weld Nomenclature — Weld Zone, HAZ, Reinforcement, Root Gap व Penetration</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_weld_mig_co2.png" alt="NIMI चित्र: CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_weld_mig_co2.png', 'NIMI चित्र: CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas')"><div class="diagram-caption">NIMI चित्र: CO₂ (GMAW / MIG-MAG) वेल्डिंग सिद्धांत — Continuous Wire & Shielding Gas</div></div>
                        <ul>
                          <li><strong>5 बुनियादी जोड़:</strong> (1) <em>Butt Joint</em> (आमने-सामने), (2) <em>Lap Joint</em> (एक के ऊपर एक — Fillet Weld), (3) <em>Tee Joint</em> (90° टी आकार), (4) <em>Corner Joint</em> (कोने पर), (5) <em>Edge Joint</em> (पतली शीट के किनारे साथ मिलाकर)।</li>
                          <li><strong>मुख्य शब्द:</strong> <em>Root Gap</em> (किनारों के बीच न्यूनतम दूरी ताकि पूरी पेनिट्रेशन मिले), <em>Reinforcement</em> (दो Toes के ऊपर अतिरिक्त उभार), <em>Heat-Affected Zone (HAZ)</em> (आसपास की धातु जिसके गुण गर्मी से बदल जाते हैं), <em>Actual Throat Thickness</em> (Fillet weld की प्रभावी मजबूती की मोटाई)।</li>
                          <li><strong>GMAW (MIG / MAG / CO₂ Welding):</strong> इसमें कंज्यूमेबल नंगे तार (Wire) का स्पूल लगातार टॉर्च से आता है। यदि अक्रिय गैस <em>Argon/Helium</em> हो तो <strong>MIG</strong> और सक्रिय गैस <em>CO₂</em> हो तो <strong>MAG</strong> कहते हैं।</li>
                          <li><strong>TIG (GTAW):</strong> इसमें <strong>Non-consumable Tungsten Electrode</strong> व Argon गैस ढाल का उपयोग होता है — Aluminium, Magnesium व Stainless Steel की उच्च गुणवत्ता वेल्डिंग हेतु।</li>
                        </ul>
                        
          `
        }
      ]
    },
    {
      id: "10.4",
      title: "10.4 वेल्डिंग दोष (Weld Defects), Welding Positions व PPE सुरक्षा",
      summary: "Undercut, Porosity, Slag Inclusion, Spatter, Lack of Fusion व Distortion; 1G–4G Positions और Filter Glass Shades (8–14) + Clear Goggles.",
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
<div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q107.png" alt="NCVT PYQ चित्र: Welding Hand Screen / Shield (Arc किरणों से चेहरे व आँखों की सुरक्षा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q107.png', 'NCVT PYQ चित्र: Welding Hand Screen / Shield (Arc किरणों से चेहरे व आँखों की सुरक्षा)')"><div class="diagram-caption">NCVT PYQ चित्र: Welding Hand Screen / Shield (Arc किरणों से चेहरे व आँखों की सुरक्षा)</div></div>
                        <ul>
                          <li><strong>4 मुख्य वेल्डिंग पोजिशन:</strong> (1) <strong>Flat / Downhand (1G/1F)</strong> — सबसे आसान व तेज; (2) <strong>Horizontal (2G/2F)</strong>; (3) <strong>Vertical (3G/3F)</strong>; (4) <strong>Overhead (4G/4F)</strong> — सबसे कठिन!</li>
                          <li><strong>Filter Glass Shade No. (NIMI Ex. 1.4.56):</strong>
                            <ul>
                              <li><code>Up to 100 A</code> ⇒ <strong>Shade No. 8–9</strong></li>
                              <li><code>100 to 300 A</code> ⇒ <strong>Shade No. 10–11</strong> (सबसे आम)</li>
                              <li><code>Above 300 A</code> ⇒ <strong>Shade No. 12–14</strong></li>
                            </ul>
                          </li>
                          <li><strong>अन्य अनिवार्य PPE:</strong> <em>Welding Helmet</em> (दोनों हाथ फ्री रहते हैं), <em>Leather Apron &amp; Leather Gloves</em>, <em>Shock-resistant Safety Boots</em>, टॉर्च हेतु <em>Tinted Gas Welding Goggles</em>, तथा स्लैग चिपिंग/ग्राइंडिंग के समय आँखों हेतु <strong>Clear/Plain Safety Goggles</strong> (बाहर से अंदर <em>Clear cover glass</em> फिल्टर ग्लास को स्पैटर से बचाता है!)।</li>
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
  summary: "Drilling Machines (Sensitive/Pillar/Radial), Twist Drill कोण (118°, Helix N/H/S), RPM/Feed, Number & Letter Drills, Countersinking/Counterboring/Spot Facing, Reaming, Hand/Machine Taps, TDS सूत्र, Broken Tap Removal, Dies (Blank = D−0.1P) व Thread Angles.",
  sections: [
    {
      heading: "11.1 Quick Formula & Exam Cheat Sheet: Twist Drill कोण, Series व RPM",
      html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/twist_drill.jpg" alt="चित्र: Taper Shank Twist Drill के मुख्य भाग व कोण (Point Angle 118°, Lip Clearance 8°–12°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/twist_drill.jpg', 'चित्र: Taper Shank Twist Drill के मुख्य भाग व कोण (Point Angle 118°, Lip Clearance 8°–12°)')"><div class="diagram-caption">चित्र: Taper Shank Twist Drill के मुख्य भाग व कोण (Point Angle 118°, Lip Clearance 8°–12°)</div></div>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_sensitive_bench.png" alt="NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine (12.5 mm तक हल्के कार्य हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_sensitive_bench.png', 'NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine (12.5 mm तक हल्के कार्य हेतु)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.38): Sensitive Bench Drilling Machine (12.5 mm तक हल्के कार्य हेतु)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_pillar.png" alt="NIMI चित्र: Pillar Drilling Machine (फर्श पर स्थापित मध्यम कार्य हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_pillar.png', 'NIMI चित्र: Pillar Drilling Machine (फर्श पर स्थापित मध्यम कार्य हेतु)')"><div class="diagram-caption">NIMI चित्र: Pillar Drilling Machine (फर्श पर स्थापित मध्यम कार्य हेतु)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_radial.png" alt="NIMI चित्र: Radial Drilling Machine (भारी जॉब हेतु घूमने वाला Radial Arm)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_radial.png', 'NIMI चित्र: Radial Drilling Machine (भारी जॉब हेतु घूमने वाला Radial Arm)')"><div class="diagram-caption">NIMI चित्र: Radial Drilling Machine (भारी जॉब हेतु घूमने वाला Radial Arm)</div></div>
                        <ul>
                          <li><strong>1. Sensitive Bench Drilling Machine:</strong> छोटे व हल्के कार्य हेतु (<strong>12.5 mm व्यास तक</strong> के छेद); हाथ के दबाव से फीड दी जाती है जिससे ड्रिल का दबाव महसूस (Sense) होता है। Stepped Pulley से बेल्ट बदलकर RPM बदलते हैं।</li>
                          <li><strong>2. Pillar / Upright Drilling Machine:</strong> फर्श पर खड़ी शक्तिशाली मशीन (बड़े मॉडल में टेबल ऊपर-नीचे करने हेतु Rack &amp; Pinion होता है)।</li>
                          <li><strong>3. Radial Drilling Machine:</strong> बहुत बड़े व भारी जॉब (जिनको बार-बार खिसकाना कठिन हो) में एक ही सेटिंग में कई छेद करने हेतु — इसका <strong>Radial Arm</strong> पिलर के चारों ओर घूम सकता है और Spindle Head आर्म पर सरक सकता है।</li>
                          <li><strong>4. Gang &amp; Multiple Spindle Machines:</strong> मास-प्रोडक्शन में लगातार अलग-अलग व्यास (जैसे ड्रिलिंग → रीमिंग → काउंटरसिंकिंग) या एक साथ कई छेद करने हेतु।</li>
                        </ul>
                        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_chuck_arbor.png" alt="NIMI चित्र (Ex. 1.5.63–65): 3-Jaw Drill Chuck, Key व Morse Taper Arbor" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_chuck_arbor.png', 'NIMI चित्र (Ex. 1.5.63–65): 3-Jaw Drill Chuck, Key व Morse Taper Arbor')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.63–65): 3-Jaw Drill Chuck, Key व Morse Taper Arbor</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_drift_sleeve.png" alt="NIMI चित्र: Drill Drift द्वारा स्पिंडल से ड्रिल निकालना (नीचे लकड़ी का तख्ता अनिवार्य)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_drift_sleeve.png', 'NIMI चित्र: Drill Drift द्वारा स्पिंडल से ड्रिल निकालना (नीचे लकड़ी का तख्ता अनिवार्य)')"><div class="diagram-caption">NIMI चित्र: Drill Drift द्वारा स्पिंडल से ड्रिल निकालना (नीचे लकड़ी का तख्ता अनिवार्य)</div></div>
                        <ul>
                          <li><strong>Drill Holding Devices:</strong> <strong>13 mm तक की Straight Shank Drill</strong> को <em>Drill Chuck</em> (Special Alloy Steel से निर्मित, Arbor पर फिट) में कसते हैं; जबकि <strong>13 mm से बड़ी Taper Shank Drill</strong> में <strong>Morse Taper (MT1 से MT5 — Self-holding Taper)</strong> होता है जो सीधे स्पिंडल या <em>Sleeve</em> (जब ड्रिल छोटी हो) / <em>Socket</em> (जब ड्रिल बड़ी हो) में लगती है। निकालने के लिए हमेशा <strong>Drill Drift</strong> का प्रयोग करें!</li>
                        </ul>
                        
          `
        },
        {
          heading: "Twist Drill के भाग, कोण (Point/Clearance/Helix), Number/Letter Drills व Defects",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/twist_drill.jpg" alt="चित्र: Taper Shank Twist Drill के संपूर्ण भाग व ज्यामिति" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/twist_drill.jpg', 'चित्र: Taper Shank Twist Drill के संपूर्ण भाग व ज्यामिति')"><div class="diagram-caption">चित्र: Taper Shank Twist Drill के संपूर्ण भाग व ज्यामिति</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_twist_parts.png" alt="NIMI चित्र (Ex. 1.5.61): Twist Drill के भाग — Tang, Shank, Flute, Margin, Heel, Lip, Dead Centre" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_twist_parts.png', 'NIMI चित्र (Ex. 1.5.61): Twist Drill के भाग — Tang, Shank, Flute, Margin, Heel, Lip, Dead Centre')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.61): Twist Drill के भाग — Tang, Shank, Flute, Margin, Heel, Lip, Dead Centre</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_helix_types.png" alt="NIMI चित्र (Ex. 1.5.62): ISI Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_helix_types.png', 'NIMI चित्र (Ex. 1.5.62): ISI Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.62): ISI Helix Angles — Type H (10°–13°), Type N (18°–30°), Type S (35°–40°)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_clearance_angle.png" alt="NIMI चित्र: Lip Clearance Angle (8°–12° — रगड़ रोकने हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_clearance_angle.png', 'NIMI चित्र: Lip Clearance Angle (8°–12° — रगड़ रोकने हेतु)')"><div class="diagram-caption">NIMI चित्र: Lip Clearance Angle (8°–12° — रगड़ रोकने हेतु)</div></div>
                        ${window.ITI_DIAGRAMS.twist_drill}
                        <ul>
                          <li><strong>Twist Drill के मुख्य भाग:</strong> (1) <em>Tang</em> (स्लॉट में फँसकर ड्राइव देने व ड्रिफ्ट से निकालने हेतु), (2) <em>Shank</em> (Straight/Morse Taper), (3) <em>Body</em> (HSS की बनी), (4) <em>Flutes</em> (चिप्स बाहर निकालना, कूलैंट पहुँचाना व कटिंग एज बनाना), (5) <em>Land / Margin</em> (छेद का सटीक साइज व गाइड बनाए रखना), (6) <em>Body Clearance</em> (छेद की दीवार से रगड़ घटाना), (7) <em>Web</em> (बीच की धुरी जो आगे <em>Chisel Edge / Dead Centre</em> बनाती है)।</li>
                          <li><strong>Point Angle:</strong> सामान्य Mild Steel = <strong>118°</strong> | कठोर स्टील/SS = <code>135°–140°</code> | नरम तांबा/प्लास्टिक = <code>90°–100°</code> | लकड़ी/फाइबर = <code>60°</code>।</li>
                          <li><strong>Helix (Rake) Angle के 3 ISI प्रकार:</strong> <strong>Type H</strong> (<code>10°–13°</code> — कठोर/भंगुर धातु जैसे Brass/Cast Iron), <strong>Type N</strong> (<code>18°–30°</code> — सामान्य Low Carbon Steel), <strong>Type S</strong> (<code>35°–40°</code> — नरम व लचीली धातु Aluminium/Copper)।</li>
                          <li><strong>Number व Letter Drills (NIMI Ex. 1.5.72–73):</strong> विशेष/टैपिंग साइज हेतु उपयोग होते हैं। <em>Number (Wire Gauge) Series:</em> <strong>#1 (सबसे बड़ा 5.791 mm) से #80 (सबसे छोटा 0.35 mm)</strong> | <em>Letter Series:</em> <strong>A (सबसे छोटा 5.944 mm) से Z (सबसे बड़ा 10.490 mm)</strong> — दोनों की जाँच <strong>Drill Gauge</strong> से करते हैं।</li>
                        </ul>
                        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_troubles.png" alt="NIMI चित्र (Ex. 1.5.72): ड्रिल दोष — Unequal Lip Length से छेद का Oversized बनना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_troubles.png', 'NIMI चित्र (Ex. 1.5.72): ड्रिल दोष — Unequal Lip Length से छेद का Oversized बनना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.72): ड्रिल दोष — Unequal Lip Length से छेद का Oversized बनना</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q165.png" alt="NCVT PYQ चित्र: ड्रिलिंग दोष — असमान कटिंग लिप लंबाई के कारण बड़ा छेद (Oversized Hole)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q165.png', 'NCVT PYQ चित्र: ड्रिलिंग दोष — असमान कटिंग लिप लंबाई के कारण बड़ा छेद (Oversized Hole)')"><div class="diagram-caption">NCVT PYQ चित्र: ड्रिलिंग दोष — असमान कटिंग लिप लंबाई के कारण बड़ा छेद (Oversized Hole)</div></div>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_countersinking.png" alt="NIMI चित्र (Ex. 1.5.66): Countersinking द्वारा स्क्रू सिर को सतह के बराबर बैठाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_countersinking.png', 'NIMI चित्र (Ex. 1.5.66): Countersinking द्वारा स्क्रू सिर को सतह के बराबर बैठाना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.66): Countersinking द्वारा स्क्रू सिर को सतह के बराबर बैठाना</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_counterboring.png" alt="NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_counterboring.png', 'NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान बनाना')"><div class="diagram-caption">NIMI चित्र: Pilot युक्त Counterbore टूल से बेलनाकार गहरा स्थान बनाना</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_spot_facing.png" alt="NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट/वॉशर के लिए सपाट सीट" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_spot_facing.png', 'NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट/वॉशर के लिए सपाट सीट')"><div class="diagram-caption">NIMI चित्र: Spot Facing — खुरदुरी कास्टिंग पर नट/वॉशर के लिए सपाट सीट</div></div>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_reamer_geometry.png" alt="NIMI चित्र (Ex. 1.5.67): Reamer के दाँते — Margin, Flank, Face, Negative Rake Angle व Heel" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_reamer_geometry.png', 'NIMI चित्र (Ex. 1.5.67): Reamer के दाँते — Margin, Flank, Face, Negative Rake Angle व Heel')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.67): Reamer के दाँते — Margin, Flank, Face, Negative Rake Angle व Heel</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_hand_reamer_taper_lead.png" alt="NIMI चित्र: Hand Reamer का Taper Lead (सही गाइड व प्रवेश हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_hand_reamer_taper_lead.png', 'NIMI चित्र: Hand Reamer का Taper Lead (सही गाइड व प्रवेश हेतु)')"><div class="diagram-caption">NIMI चित्र: Hand Reamer का Taper Lead (सही गाइड व प्रवेश हेतु)</div></div>
                        <p><strong>Reaming</strong> पहले से ड्रिल किए छेद को सटीक साइज (सामान्यतः <code>H7</code> टॉलरेंस) और शीशे जैसी चिकनी फिनिश देने की क्रिया है। टू-पीस रीमर का कटिंग भाग <strong>HSS</strong> व शैंक <strong>Carbon Steel</strong> (बट-वेल्डेड) का होता है।</p>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_set.png" alt="NIMI चित्र (Ex. 1.2.39): 3 Hand Taps — Taper (~4°, 1 Ring), Second (~10°, 2 Rings) व Bottoming (~20°, 3 Rings)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_set.png', 'NIMI चित्र (Ex. 1.2.39): 3 Hand Taps — Taper (~4°, 1 Ring), Second (~10°, 2 Rings) व Bottoming (~20°, 3 Rings)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.39): 3 Hand Taps — Taper (~4°, 1 Ring), Second (~10°, 2 Rings) व Bottoming (~20°, 3 Rings)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_parts.png" alt="NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग व Full Relief बनाम No Relief" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_parts.png', 'NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग व Full Relief बनाम No Relief')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.68): Hand Tap के संपूर्ण भाग व Full Relief बनाम No Relief</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_tap_wrenches.png" alt="NIMI चित्र (Ex. 1.5.70): T-Handle Tap Wrench (छोटे/तंग स्थानों हेतु) व Solid Tap Wrench" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_tap_wrenches.png', 'NIMI चित्र (Ex. 1.5.70): T-Handle Tap Wrench (छोटे/तंग स्थानों हेतु) व Solid Tap Wrench')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.70): T-Handle Tap Wrench (छोटे/तंग स्थानों हेतु) व Solid Tap Wrench</div></div>
                        <ul>
                          <li><strong>Hand Tap Set (3 पीस):</strong> (1) <strong>Taper / First Tap</strong> (1 रिंग, 6–10 थ्रेड चम्फर्ड ~<code>4°</code>), (2) <strong>Intermediate / Second Tap</strong> (2 रिंग, 3–4 थ्रेड चम्फर्ड ~<code>10°</code>), (3) <strong>Bottoming / Plug Tap</strong> (3 रिंग, 1–2 थ्रेड चम्फर्ड ~<code>20°</code> — <strong>Blind Hole</strong> के अंतिम तल तक थ्रेड काटने हेतु)।</li>
                          <li><strong>Machine Taps के प्रकार:</strong> <em>Gun Tap / Spiral Pointed Tap</em> (चिप्स को आगे की ओर धकेलता है — Through holes हेतु), <em>Helical/Spiral Fluted Tap</em> (चिप्स को ऊपर बाहर लाता है — Blind/Keyway holes हेतु), <em>Fluteless / Thread Forming Tap</em> (बिना चिप्स बनाए नरम Cu/Al/Brass में थ्रेड दबाकर बनाता है)।</li>
                          <li><strong>धातु के अनुसार Tap Rake Angle (NIMI):</strong> Hard/Brittle (Cast Iron) = <strong>3°</strong> | Normal (Mild Steel) = <strong>12°</strong> | Soft (Aluminium/Copper) = <strong>20°</strong>।</li>
                          <li><strong>Tap Wrenches:</strong> <em>Double-ended Adjustable (Bar Type)</em> — बड़े टैप व खुली जगह; <em>T-Handle Tap Wrench</em> — तंग जगह व छोटे टैप (एक हाथ से); <em>Solid Tap Wrench</em> — निश्चित साइज ताकि अधिक बल से टैप न टूटे।</li>
                        </ul>
                        
          `
        },
        {
          heading: "Tap Drill Size (TDS) गणना व Broken Tap/Stud निकालने की विधियाँ",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_ezy_out_extractor.png" alt="NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Screw Extractor) से टूटा टैप/स्टड निकालना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_ezy_out_extractor.png', 'NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Screw Extractor) से टूटा टैप/स्टड निकालना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.70): Ezy-Out (Left-Hand Spiral Screw Extractor) से टूटा टैप/स्टड निकालना</div></div>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_dies_stock.png" alt="NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_dies_stock.png', 'NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.71): Button Pattern Die Stock — 1 Centre Screw (खोलने) व 2 Side Screws (कसने)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q95.png" alt="NCVT PYQ चित्र: Circular Split Die (बाहरी थ्रेड काटने व गहराई एडजस्ट करने हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q95.png', 'NCVT PYQ चित्र: Circular Split Die (बाहरी थ्रेड काटने व गहराई एडजस्ट करने हेतु)')"><div class="diagram-caption">NCVT PYQ चित्र: Circular Split Die (बाहरी थ्रेड काटने व गहराई एडजस्ट करने हेतु)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q146.png" alt="NCVT PYQ चित्र: Die Stock में लगी Split Die" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q146.png', 'NCVT PYQ चित्र: Die Stock में लगी Split Die')"><div class="diagram-caption">NCVT PYQ चित्र: Die Stock में लगी Split Die</div></div>
                        <p><strong>Die (HSS निर्मित):</strong> गोल छड़ या पाइप पर बाहरी (External) थ्रेड काटने का औज़ार, जिसे <strong>Die Stock</strong> में फँसाते हैं:</p>
                        <ul>
                          <li><strong>1. Circular Split Die (Button Die):</strong> इसमें एक स्लिट (Slot) होती है। <em>Button Pattern Die Stock</em> के <strong>3 स्क्रू</strong>: बीच वाला <strong>Centre Screw</strong> स्लिट खोलकर डाई का साइज बड़ा करता है (पहला हल्का कट लगाने हेतु), और दो <strong>Side Screws</strong> डाई को दबाकर अंतिम सटीक साइज देते हैं।</li>
                          <li><strong>2. Half Die:</strong> दो अलग आधे टुकड़ों के मैचिंग जोड़े (Serial No. मिलाना जरूरी) — मजबूत व गहरे कट हेतु।</li>
                          <li><strong>3. Adjustable Screw Plate Die:</strong> गाइड प्लेट व कॉलर स्क्रू सहित — अधिक एडजस्टमेंट रेंज।</li>
                          <li><strong>4. Die Nut (Solid Hexagonal):</strong> स्पैनर से घुमाई जाती है — <strong>इसका उपयोग नई थ्रेड काटने में नहीं, बल्कि क्षतिग्रस्त/जंग लगी पुरानी थ्रेड सुधारने (Reconditioning) में होता है!</strong></li>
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
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_thread_elements.png" alt="NIMI चित्र (Ex. 1.5.68): Screw Thread Elements — Crest, Root, Flank, Pitch, Major/Minor/Pitch Dia" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_thread_elements.png', 'NIMI चित्र (Ex. 1.5.68): Screw Thread Elements — Crest, Root, Flank, Pitch, Major/Minor/Pitch Dia')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.68): Screw Thread Elements — Crest, Root, Flank, Pitch, Major/Minor/Pitch Dia</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_bsw_thread.png" alt="NIMI चित्र: BSW Thread (55° कोण, Round Crest & Root, H = 0.96P)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_bsw_thread.png', 'NIMI चित्र: BSW Thread (55° कोण, Round Crest & Root, H = 0.96P)')"><div class="diagram-caption">NIMI चित्र: BSW Thread (55° कोण, Round Crest & Root, H = 0.96P)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_drill_metric_thread.png" alt="NIMI चित्र: ISO Metric Thread (60° कोण, Flat Crest & Root, H = 0.866P)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_drill_metric_thread.png', 'NIMI चित्र: ISO Metric Thread (60° कोण, Flat Crest & Root, H = 0.866P)')"><div class="diagram-caption">NIMI चित्र: ISO Metric Thread (60° कोण, Flat Crest & Root, H = 0.866P)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q129.png" alt="NCVT PYQ चित्र: Buttress Thread (45° Saw-Tooth आकार — एक दिशा में भारी भार हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q129.png', 'NCVT PYQ चित्र: Buttress Thread (45° Saw-Tooth आकार — एक दिशा में भारी भार हेतु)')"><div class="diagram-caption">NCVT PYQ चित्र: Buttress Thread (45° Saw-Tooth आकार — एक दिशा में भारी भार हेतु)</div></div>
                        ${window.ITI_DIAGRAMS.thread_forms_angles_chart}
                        <ul>
                          <li><strong>प्रमुख तत्व:</strong> <em>Crest</em> (सबसे ऊपरी सिरा), <em>Root</em> (निचली घाटी), <em>Flank</em> (Crest व Root को जोड़ने वाली तिरछी सतह), <em>Pitch</em> (एक थ्रेड से अगले थ्रेड के संगत बिंदु की दूरी), <em>Lead</em> (1 चक्कर में आगे बढ़ी दूरी — Single-start में <code>Lead = Pitch</code>, Double-start में <code>Lead = 2 × Pitch</code>), <em>Pitch Diameter</em> (Effective Dia जहाँ थ्रेड की मोटाई = <code>P/2</code>; इसे <strong>Screw Thread Micrometer</strong> या <strong>3-Wire Method</strong> से मापते हैं)।</li>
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
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: Grinding Wheel Quick Rules</div>
          <ul>
            <li><strong>Abrasives:</strong> <strong>Al₂O₃ (कोड 'A')</strong> = उच्च तनन सामर्थ्य धातु (Mild Steel, HSS, Alloy Steel) | <strong>SiC (कोड 'C')</strong> = कम तनन सामर्थ्य/भंगुर (Cast Iron, Brass, Copper, Carbide)।</li>
            <li><strong>Grade (A–Z):</strong> A–H (Soft), I–P (Medium), Q–Z (Hard) — <strong>विपरीत नियम:</strong> <em>कठोर धातु के लिए Soft Wheel</em> व <em>नरम धातु के लिए Hard Wheel</em>!</li>
            <li><strong>Bonds:</strong> <code>V</code> = Vitrified (सबसे आम), <code>B</code> = Resinoid (तेज गति/कट-ऑफ), <code>R</code> = Rubber (लचीले/पतले), <code>S</code> = Silicate, <code>E</code> = Shellac।</li>
            <li><strong>4 मुख्य शब्द:</strong> <strong>Glazing</strong> = कण घिसकर चमकदार (कटाई बंद) | <strong>Loading</strong> = नरम धातु छिद्रों में फँसना | <strong>Dressing</strong> = Diamond/Star Dresser से नए तेज कण खोलना | <strong>Truing</strong> = व्हील को Concentric/गोल करना।</li>
            <li><strong>Pedestal Grinder सुरक्षा:</strong> Tool rest व व्हील के बीच गैप <strong>2–3 mm</strong> | लगाने से पहले <strong>Ring Test</strong> (लकड़ी के हैंडल से थपथपाकर खनकती आवाज़ सुनना)।</li>
          </ul>
        </div>
      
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
        <div class="callout formula">
          <div class="callout-title">📐 Limits &amp; Fits 1-Second Formulas</div>
          <ul>
            <li><strong>Tolerance</strong> = <code>Upper Limit − Lower Limit</code> (हमेशा धनात्मक +ve; न कि चिह्न सहित)।</li>
            <li><strong>Deviation:</strong> <code>Upper Deviation (ES/es) = Max Limit − Basic Size</code> | <code>Lower Deviation (EI/ei) = Min Limit − Basic Size</code>।</li>
            <li><strong>BIS संकेत:</strong> 25 Fundamental Deviations (Hole: <code>A–ZC</code>, Shaft: <code>a–zc</code>; <code>I, L, O, Q, W</code> नहीं होते) | 18 IT Grades (<code>IT01, IT0, IT1–IT16</code>)।</li>
            <li><strong>Hole Basis (H):</strong> Basic Hole में <code>EI = 0</code> स्थिर; शाफ्ट (<code>a–zc</code>) बदलकर <strong>Clearance (g6)</strong>, <strong>Transition (js6/k6)</strong> व <strong>Interference (p6)</strong> Fit बनाते हैं।</li>
          </ul>
        </div>
      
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
              <tr><td><strong>Taylor's Principle</strong></td><td><strong>GO</strong> एक साथ Size + Form चेक करता है; <strong>NO-GO</strong> एक बार में केवल 1 Size चेक करता है।</td></tr>
              <tr><td><strong>Feeler &amp; Screw Pitch</strong></td><td>Feeler = संकीर्ण गैप (<code>0.03–1 mm</code>, BIS Sets 1–4); Pitch = थ्रेड पिच (mm/TPI)।</td></tr>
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
              <li><strong>Grain / Grit Size (छलनी संख्या):</strong> यह उस छलनी के प्रति इंच सुराखों की संख्या बताता है जिससे कण छने हैं — <strong>नंबर जितना बड़ा, दाना उतना ही बारीक (Fine)</strong>!
                <br/>• <strong>Coarse (10–24):</strong> तेज़ी से अधिक धातु हटाना (Roughing) | <strong>Medium (30–60):</strong> सामान्य शॉप कार्य | <strong>Fine (80–180):</strong> फिनिश व टूल शार्पनिंग | <strong>Very Fine (220–600):</strong> मिरर फिनिश/हॉनिंग।</li>
              <li><strong>Grade (बाँध की ताकत — A से Z):</strong> <code>A–H</code> (Soft), <code>I–P</code> (Medium), <code>Q–Z</code> (Hard)।
                <br/>⚠️ <strong>चयन का विपरीत नियम:</strong> <em>कठोर धातु (HSS/Hardened Steel) पर Soft Wheel</em> चुनें ताकि कुंद कण जल्दी टूटकर गिरें और नए तेज कण कटिंग करें; <em>नरम धातु पर Hard Wheel</em> चुनें ताकि कण बेकार न झड़ें!</li>
              <li><strong>Structure (कणों के बीच रिक्त स्थान — 0 से 16):</strong> <code>0–7</code> = <strong>Dense</strong> (कठोर/भंगुर धातु व महीन फिनिश); <code>8–16</code> = <strong>Open</strong> (नरम/लचीली धातु ताकि चिप्स फँसें नहीं और ठंडक रहे)।</li>
              <li><strong>Bonds (बाँधने वाले पदार्थ):</strong> <code>V</code> = <strong>Vitrified</strong> (मिट्टी/ग्लास जैसा, सबसे प्रचलित, पानी/एसिड से अप्रभावित, लेकिन झटके में भंगुर), <code>B</code> = <strong>Resinoid</strong> (Synthetic resin — उच्च गति व पतले कट-ऑफ व्हील), <code>R</code> = <strong>Rubber</strong> (लचीले व पतले स्लॉटिंग व्हील), <code>S</code> = <strong>Silicate</strong> (कम गर्मी — चाकू/बड़े टूल ग्राइंडिंग), <code>E</code> = <strong>Shellac</strong> (उच्च फिनिश रोलर्स), <code>Mg</code> = <strong>Magnesia</strong>।</li>
            </ul>
          
          `
        },
        {
          heading: "BIS IS: 551-1966 Wheel Marking Decoder, Inspection व Mounting",
          html: `

            ${window.ITI_DIAGRAMS.grinding_wheel_code}
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_wheel_marking.png" alt="NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर Standard 7-Symbol मार्किंग (51 - AA 46 H5V8)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_wheel_marking.png', 'NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर Standard 7-Symbol मार्किंग (51 - AA 46 H5V8)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.74): Grinding Wheel पर Standard 7-Symbol मार्किंग (51 - AA 46 H5V8)</div></div>
            <div class="callout tip">
              <div class="callout-title">🔍 Solved Example: <code>51 A 46 L 5 V 23</code> को कैसे पढ़ें?</div>
              <ul>
                <li><code>51</code> (Position 0 — Optional): निर्माता का अपना Abrasive कोड।</li>
                <li><code>A</code> (Position 1): Abrasive प्रकार = <strong>Aluminium Oxide</strong> (Steel/HSS हेतु)।</li>
                <li><code>46</code> (Position 2): Grain Size = <strong>Medium</strong> (30–60 श्रेणी)।</li>
                <li><code>L</code> (Position 3): Grade = <strong>Medium</strong> (I से P के बीच)।</li>
                <li><code>5</code> (Position 4 — Optional): Structure = <strong>Dense</strong> (0–7 श्रेणी)।</li>
                <li><code>V</code> (Position 5): Bond = <strong>Vitrified</strong>।</li>
                <li><code>23</code> (Position 6 — Optional): निर्माता का संदर्भ कोड।</li>
                <li><em>पूर्ण विनिर्देश (Specification):</em> <code>250 × 20 × 32 — Straight Wheel — 51 A 46 L 5 V 23</code> (बाहरी व्यास × मोटाई × बोर व्यास)।</li>
              </ul>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_ring_test.png" alt="NIMI चित्र: Grinding Wheel दरार जाँच — Ring Test (धागे से लटकाकर लकड़ी के हैंडल से थपथपाएँ)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_ring_test.png', 'NIMI चित्र: Grinding Wheel दरार जाँच — Ring Test (धागे से लटकाकर लकड़ी के हैंडल से थपथपाएँ)')"><div class="diagram-caption">NIMI चित्र: Grinding Wheel दरार जाँच — Ring Test (धागे से लटकाकर लकड़ी के हैंडल से थपथपाएँ)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_wheel_mounting.png" alt="NIMI चित्र: Grinding Wheel का सही Mounting — Flanges, Paper Washer (Blotter), Guard व Dust Exhaust" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_wheel_mounting.png', 'NIMI चित्र: Grinding Wheel का सही Mounting — Flanges, Paper Washer (Blotter), Guard व Dust Exhaust')"><div class="diagram-caption">NIMI चित्र: Grinding Wheel का सही Mounting — Flanges, Paper Washer (Blotter), Guard व Dust Exhaust</div></div>
            <ul>
              <li><strong>Ring Test (दरार परीक्षण):</strong> नए व्हील को फिट करने से पहले धागे/उँगली पर लटकाकर <strong>लकड़ी के मैलेट/हैंडल</strong> से हल्के से थपथपाएँ — <strong>साफ खनकती आवाज़ (Clear Ring)</strong> = व्हील सही है; <strong>भद्दी/दबी आवाज़ (Dull Sound)</strong> = अंदरूनी दरार (Crack) है, तुरंत रिजेक्ट करें!</li>
              <li><strong>Mounting के 5 अनिवार्य नियम:</strong> (1) दोनों Flanges (Inner व Outer) का व्यास कम-से-कम <strong>व्हील के व्यास का 1/3 (एक-तिहाई)</strong> और आपस में बराबर हो तथा बीच में Recess (Undercut) हो। (2) फ्लैंज व व्हील के बीच <strong>Paper / Cardboard Blotter Washer (≤1.5 mm मोटा)</strong> लगाएँ। (3) बोर स्पिंडल पर न ज्यादा टाइट हो न ढीला। (4) स्पिंडल नट की चूड़ी व्हील के घूमने की दिशा के <strong>विपरीत (Opposite Hand)</strong> होती है ताकि चलते समय अपने आप टाइट रहे — नट को जरूरत से ज्यादा कसने पर व्हील टूट सकता है! (5) लगाने के बाद <strong>कम-से-कम 1 मिनट</strong> खाली चलाकर जाँचें।</li>
            </ul>
          
          `
        },
        {
          heading: "Glazing vs Loading, Dressing vs Truing व Pedestal Grinder",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_loading_glazing.png" alt="NIMI चित्र: Grinding Wheel पर Loading / Glazing व Tool Rest सेटिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_loading_glazing.png', 'NIMI चित्र: Grinding Wheel पर Loading / Glazing व Tool Rest सेटिंग')"><div class="diagram-caption">NIMI चित्र: Grinding Wheel पर Loading / Glazing व Tool Rest सेटिंग</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q135.png" alt="असली NIMI CBT प्रश्न चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर के बड़े व्हील की ड्रेसिंग हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q135.png', 'असली NIMI CBT प्रश्न चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर के बड़े व्हील की ड्रेसिंग हेतु')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Star Wheel (Huntington) Dresser — पेडेस्टल ग्राइंडर के बड़े व्हील की ड्रेसिंग हेतु</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_dressing_method.png" alt="NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा Dressing" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_dressing_method.png', 'NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा Dressing')"><div class="diagram-caption">NIMI चित्र: Tool Rest पर Guide Block की मदद से Diamond Dresser द्वारा Dressing</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_pedestal_grinder.png" alt="NIMI चित्र: Pedestal Grinder (एक ओर Coarse और दूसरी ओर Fine व्हील + Coolant Container)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_pedestal_grinder.png', 'NIMI चित्र: Pedestal Grinder (एक ओर Coarse और दूसरी ओर Fine व्हील + Coolant Container)')"><div class="diagram-caption">NIMI चित्र: Pedestal Grinder (एक ओर Coarse और दूसरी ओर Fine व्हील + Coolant Container)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_tool_rest_shield.png" alt="NIMI चित्र: Grinder Guard पर Eye Shield और Tool Rest (अधिकतम गैप 2–3 mm)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_tool_rest_shield.png', 'NIMI चित्र: Grinder Guard पर Eye Shield और Tool Rest (अधिकतम गैप 2–3 mm)')"><div class="diagram-caption">NIMI चित्र: Grinder Guard पर Eye Shield और Tool Rest (अधिकतम गैप 2–3 mm)</div></div>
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
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_flat_scraper.png" alt="NIMI चित्र (Ex. 1.6.83): Flat Scraper — समतल सतहों की स्क्रैपिंग हेतु (आगे की धार 3 mm से मोटी न हो)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_flat_scraper.png', 'NIMI चित्र (Ex. 1.6.83): Flat Scraper — समतल सतहों की स्क्रैपिंग हेतु (आगे की धार 3 mm से मोटी न हो)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.83): Flat Scraper — समतल सतहों की स्क्रैपिंग हेतु (आगे की धार 3 mm से मोटी न हो)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_half_round_scraper.png" alt="NIMI चित्र: Half-Round Scraper — बेलनाकार बुश व स्प्लिट बेयरिंग के अंदरूनी भाग हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_half_round_scraper.png', 'NIMI चित्र: Half-Round Scraper — बेलनाकार बुश व स्प्लिट बेयरिंग के अंदरूनी भाग हेतु')"><div class="diagram-caption">NIMI चित्र: Half-Round Scraper — बेलनाकार बुश व स्प्लिट बेयरिंग के अंदरूनी भाग हेतु</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_triangular_scraper.png" alt="NIMI चित्र: Triangular (Three-Square) Scraper — तीनों सतहें Hollow ground; छोटे सुराखों से Burr हटाने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_triangular_scraper.png', 'NIMI चित्र: Triangular (Three-Square) Scraper — तीनों सतहें Hollow ground; छोटे सुराखों से Burr हटाने हेतु')"><div class="diagram-caption">NIMI चित्र: Triangular (Three-Square) Scraper — तीनों सतहें Hollow ground; छोटे सुराखों से Burr हटाने हेतु</div></div>
            <ul>
              <li><strong>1. Flat Scraper:</strong> समतल सरफेस प्लेट व मशीन बेड की बाहरी सपाट सतह खुरचने हेतु।</li>
              <li><strong>2. Hook Scraper:</strong> बड़ी समतल सतह के बीच वाले हिस्से (जहाँ सीधा फ्लैट स्क्रैपर न पहुँच सके) को खुरचने हेतु।</li>
              <li><strong>3. Half-Round Scraper:</strong> बेयरिंग बुश और ब्रॉन्ज़ शेल के अंदर गोलाई (Circumferential strokes) में स्क्रैपिंग हेतु।</li>
              <li><strong>4. Triangular Scraper:</strong> तीनों फलक Hollow-ground होते हैं; छोटे व्यास के गोल सुराखों के किनारों से Burr हटाने व छोटे बुश स्क्रैप करने हेतु।</li>
              <li><strong>5. Bull-Nose Scraper:</strong> आगे से गोल डिस्क जैसा; बड़े बेयरिंगों के लिए (दोनों दिशाओं में चलता है)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_scraping_angle.png" alt="NIMI चित्र: Scraping Angle — मध्यम कठोर धातु पर लगभग 30° कोण (नरम में 20°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_scraping_angle.png', 'NIMI चित्र: Scraping Angle — मध्यम कठोर धातु पर लगभग 30° कोण (नरम में 20°)')"><div class="diagram-caption">NIMI चित्र: Scraping Angle — मध्यम कठोर धातु पर लगभग 30° कोण (नरम में 20°)</div></div>
            <p><strong>पकड़ने व चलाने की तकनीक:</strong> मध्यम कठोर धातु के लिए स्क्रैपर ब्लेड को सतह से <strong>लगभग 30° कोण</strong> पर पकड़ें (नरम धातु पर <code>20°</code>, कठोर पर <code>&gt;30°</code>)। एक दिशा में पास पूरा करने के बाद अगले पास की दिशा <strong>90° बदलकर</strong> खुरचें ताकि लकीरें (Chatter marks) न बनें।</p>
          
          `
        },
        {
          heading: "Prussian Blue Spotting Test व Whitworth Three-Plate Method",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_scraping_spots.png" alt="NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm (1 वर्ग इंच) क्षेत्र में 20–25 एकसमान Bearing Spots" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_scraping_spots.png', 'NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm (1 वर्ग इंच) क्षेत्र में 20–25 एकसमान Bearing Spots')"><div class="diagram-caption">NIMI चित्र: अच्छी स्क्रैपिंग के बाद 25 × 25 mm (1 वर्ग इंच) क्षेत्र में 20–25 एकसमान Bearing Spots</div></div>
            <ol>
              <li><strong>Step 1 (Marking Compound लगाना):</strong> मास्टर Surface Plate पर बेहद पतली परत में <strong>Prussian Blue</strong> (या Red Lead + तेल) फैलाएँ।</li>
              <li><strong>Step 2 (रगड़ना व High Spots पहचानना):</strong> जॉब को प्लेट पर रखकर हल्के दबाव से आगे-पीछे रगड़ें व सीधा ऊपर उठाएँ — जो बिंदु सबसे ऊँचे होंगे (<em>High Spots</em>), उन पर नीला रंग लगकर चमकने लगेगा।</li>
              <li><strong>Step 3 (Scraping व पुनर्जाँच):</strong> केवल उन्हीं नीले धब्बों को स्क्रैपर से खुरचें और Oilstone से हल्का Burr हटाएँ। तब तक दोहराएँ जब तक पूरे क्षेत्र में <strong>प्रति <code>25 × 25 mm</code> में 20 से 25 एकसमान Bearing Spots</strong> न मिल जाएँ!</li>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_limits_terminology.png" alt="NIMI चित्र (Ex. 1.6.79): Limits & Fits शब्दावली — Zero Line, Upper/Lower Deviation, Fundamental Deviation व Tolerance Zone" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_limits_terminology.png', 'NIMI चित्र (Ex. 1.6.79): Limits & Fits शब्दावली — Zero Line, Upper/Lower Deviation, Fundamental Deviation व Tolerance Zone')"><div class="diagram-caption">NIMI चित्र (Ex. 1.6.79): Limits & Fits शब्दावली — Zero Line, Upper/Lower Deviation, Fundamental Deviation व Tolerance Zone</div></div>
            <ul>
              <li><strong>Interchangeability (परिवर्तनशीलता):</strong> बड़े पैमाने पर उत्पादन (Mass production) में बिना अतिरिक्त फाइलिंग/छँटाई किए किसी भी खराब पुर्जे को सीधे दूसरे समान पुर्जे से बदल सकना (जैसे नट-बोल्ट, बियरिंग)। यदि पुर्जों को साइज के अनुसार छाँटकर मिलाना पड़े तो उसे <em>Selective Assembly</em> कहते हैं।</li>
              <li><strong>Basic Size (Nominal Size):</strong> ड्राइंग में दिया गया मूल आधार साइज, जिस पर Deviations दिए जाते हैं (इसे ग्राफ में <strong>Zero Line</strong> से दर्शाते हैं)।</li>
              <li><strong>Limits of Size:</strong> स्वीकृत अधिकतम सीमा (<strong>Upper / Max Limit</strong>) और न्यूनतम सीमा (<strong>Lower / Min Limit</strong>)। <em>Actual Size</em> इन्हीं दोनों के बीच होना चाहिए।</li>
              <li><strong>Tolerance (टॉलरेंस):</strong> <code>Tolerance = Upper Limit − Lower Limit</code>। यह <strong>हमेशा धनात्मक (+ve)</strong> व बिना चिह्न के लिखी जाती है।
                <br/>• <strong>Unilateral Tolerance:</strong> छूट Zero line के केवल एक ओर हो (जैसे <code>25.00 +0.04 / −0.00</code> या <code>25.00 −0.02 / −0.05</code>)।
                <br/>• <strong>Bilateral Tolerance:</strong> छूट Zero line के दोनों ओर (+ व −) हो (जैसे <code>25.00 ± 0.02</code>)।</li>
              <li><strong>Deviation (विचलन):</strong> किसी Limit और Basic Size का बीजगणितीय अंतर (+, − या 0 हो सकता है)। BIS (IS: 919) में Hole के लिए <strong><code>ES</code> (Ecart Superieur / Upper) व <code>EI</code> (Ecart Inferieur / Lower)</strong> तथा Shaft के लिए <strong><code>es</code> व <code>ei</code></strong> लिखते हैं।</li>
              <li><strong>25 Fundamental Deviations:</strong> Hole के लिए बड़े अक्षर <code>A–ZC</code> और Shaft के लिए छोटे अक्षर <code>a–zc</code> (कुल 25 — इनमें <strong><code>I, L, O, Q, W</code> को छोड़कर</strong> <code>JS, ZA, ZB, ZC</code> जोड़े जाते हैं ताकि अंकों से भ्रम न हो!)।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_it_grades.png" alt="NIMI चित्र: 18 Fundamental Tolerance Grades (IT01, IT0, IT1–IT16) — IT01–IT5 Gauges, IT6–IT11 Fits, IT12–IT16 Coarse" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_it_grades.png', 'NIMI चित्र: 18 Fundamental Tolerance Grades (IT01, IT0, IT1–IT16) — IT01–IT5 Gauges, IT6–IT11 Fits, IT12–IT16 Coarse')"><div class="diagram-caption">NIMI चित्र: 18 Fundamental Tolerance Grades (IT01, IT0, IT1–IT16) — IT01–IT5 Gauges, IT6–IT11 Fits, IT12–IT16 Coarse</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q125.png" alt="असली NIMI CBT प्रश्न चित्र: 25 +0.021 / −0.000 में Lower Limit = 25.00 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q125.png', 'असली NIMI CBT प्रश्न चित्र: 25 +0.021 / −0.000 में Lower Limit = 25.00 mm')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: 25 +0.021 / −0.000 में Lower Limit = 25.00 mm</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q145.png" alt="असली NIMI CBT प्रश्न चित्र: 20 +0.008 / −0.005 में Upper Limit = 20.008 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q145.png', 'असली NIMI CBT प्रश्न चित्र: 20 +0.008 / −0.005 में Upper Limit = 20.008 mm')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: 20 +0.008 / −0.005 में Upper Limit = 20.008 mm</div></div>
          
          `
        },
        {
          heading: "Hole Basis vs Shaft Basis System और 3 प्रकार के Fits",
          html: `

            ${window.ITI_DIAGRAMS.fits_hole_shaft_basis}
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_hole_basis.png" alt="NIMI चित्र: Hole Basis System (H स्थिर — a से g Clearance, j–n Transition, p–zc Interference)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_hole_basis.png', 'NIMI चित्र: Hole Basis System (H स्थिर — a से g Clearance, j–n Transition, p–zc Interference)')"><div class="diagram-caption">NIMI चित्र: Hole Basis System (H स्थिर — a से g Clearance, j–n Transition, p–zc Interference)</div></div>
            ${window.ITI_DIAGRAMS.limits_fits}
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q102.png" alt="असली NIMI CBT प्रश्न चित्र: Clearance Fit (Hole का Tolerance Zone Shaft से हमेशा ऊपर)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q102.png', 'असली NIMI CBT प्रश्न चित्र: Clearance Fit (Hole का Tolerance Zone Shaft से हमेशा ऊपर)')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Clearance Fit (Hole का Tolerance Zone Shaft से हमेशा ऊपर)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q159.png" alt="असली NIMI CBT प्रश्न चित्र: Interference Fit (Shaft का Tolerance Zone Hole से ऊपर)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q159.png', 'असली NIMI CBT प्रश्न चित्र: Interference Fit (Shaft का Tolerance Zone Hole से ऊपर)')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Interference Fit (Shaft का Tolerance Zone Hole से ऊपर)</div></div>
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
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_plug_gauge.png" alt="NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge (GO 24.985 लंबा; NO-GO 25.015 छोटा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_plug_gauge.png', 'NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge (GO 24.985 लंबा; NO-GO 25.015 छोटा)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.77): Double-Ended Plain Plug Gauge (GO 24.985 लंबा; NO-GO 25.015 छोटा)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_ring_gauge.png" alt="NIMI चित्र: Plain Ring Gauge (शाफ्ट के बाहरी व्यास हेतु; No-Go पर नर्लिंग के बीच Annular Groove)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_ring_gauge.png', 'NIMI चित्र: Plain Ring Gauge (शाफ्ट के बाहरी व्यास हेतु; No-Go पर नर्लिंग के बीच Annular Groove)')"><div class="diagram-caption">NIMI चित्र: Plain Ring Gauge (शाफ्ट के बाहरी व्यास हेतु; No-Go पर नर्लिंग के बीच Annular Groove)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_snap_gauge.png" alt="NIMI चित्र: Adjustable Snap Gauge (Fixed Anvil + 2 Adjustable Go/No-Go Anvils)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_snap_gauge.png', 'NIMI चित्र: Adjustable Snap Gauge (Fixed Anvil + 2 Adjustable Go/No-Go Anvils)')"><div class="diagram-caption">NIMI चित्र: Adjustable Snap Gauge (Fixed Anvil + 2 Adjustable Go/No-Go Anvils)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_thread_plug_gauge.png" alt="NIMI चित्र: Thread Plug Gauge — आंतरिक चूड़ी (Internal Thread) की GO / NO-GO जाँच" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_thread_plug_gauge.png', 'NIMI चित्र: Thread Plug Gauge — आंतरिक चूड़ी (Internal Thread) की GO / NO-GO जाँच')"><div class="diagram-caption">NIMI चित्र: Thread Plug Gauge — आंतरिक चूड़ी (Internal Thread) की GO / NO-GO जाँच</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_thread_ring_gauge.png" alt="NIMI चित्र: Thread Ring Gauge — बाहरी चूड़ी (External Thread) की GO / NO-GO जाँच" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_thread_ring_gauge.png', 'NIMI चित्र: Thread Ring Gauge — बाहरी चूड़ी (External Thread) की GO / NO-GO जाँच')"><div class="diagram-caption">NIMI चित्र: Thread Ring Gauge — बाहरी चूड़ी (External Thread) की GO / NO-GO जाँच</div></div>
            <ul>
              <li><strong>Go बनाम No-Go पहचान:</strong> <strong>GO सिरा लंबा</strong> होता है (बिना ज़ोर लगाए अंदर/बाहर जाना चाहिए — यह Lower Limit of Hole या Upper Limit of Shaft चेक करता है); <strong>NO-GO सिरा छोटा</strong> व पहचान हेतु <strong>लाल रंग (Red Band) / Annular Groove</strong> से चिह्नित होता है (बिल्कुल नहीं जाना चाहिए!)।</li>
              <li><strong>Progressive Plug Gauge:</strong> एक ही तरफ पहले <code>GO</code> और ठीक उसके पीछे <code>NO-GO</code> व्यास बना होता है (केवल Through holes हेतु तेज़ जाँच)।</li>
              <li><strong>Taylor's Principle (सबसे महत्वपूर्ण सिद्धांत):</strong>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_screw_pitch_gauge.png" alt="NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm पिच व एक छोर पर BSW TPI)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_screw_pitch_gauge.png', 'NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm पिच व एक छोर पर BSW TPI)')"><div class="diagram-caption">NIMI चित्र: Screw Pitch Gauge (0.35 से 5.00 mm पिच व एक छोर पर BSW TPI)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q217.png" alt="असली NIMI CBT प्रश्न चित्र: Radius / Fillet Gauge — बाहरी गोलाई व अंदरूनी कॉर्नर फिलेट जाँचने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q217.png', 'असली NIMI CBT प्रश्न चित्र: Radius / Fillet Gauge — बाहरी गोलाई व अंदरूनी कॉर्नर फिलेट जाँचने हेतु')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Radius / Fillet Gauge — बाहरी गोलाई व अंदरूनी कॉर्नर फिलेट जाँचने हेतु</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_fit_feeler_gauge.png" alt="NIMI चित्र: Feeler Gauge — संकीर्ण क्लियरेंस गैप (0.03–1 mm) जाँचने वाली स्प्रिंग स्टील पत्तियाँ" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_fit_feeler_gauge.png', 'NIMI चित्र: Feeler Gauge — संकीर्ण क्लियरेंस गैप (0.03–1 mm) जाँचने वाली स्प्रिंग स्टील पत्तियाँ')"><div class="diagram-caption">NIMI चित्र: Feeler Gauge — संकीर्ण क्लियरेंस गैप (0.03–1 mm) जाँचने वाली स्प्रिंग स्टील पत्तियाँ</div></div>
            <ul>
              <li><strong>Feeler Gauge (फीलर गेज):</strong> स्प्रिंग स्टील की 100 mm लंबी पत्तियाँ (न्यूनतम मोटाई <code>0.03 mm</code> से <code>1 mm</code> तक)। BIS के <strong>4 सेट (Set 1, 2, 3, 4 — Set 4 में 13 पत्तियाँ 0.03–0.50 mm)</strong> होते हैं। उपयोग: स्पार्क प्लग गैप, वाल्व टैपेट क्लियरेंस, बेयरिंग क्लियरेंस, मिलिंग कटर व फिक्सचर गैप (सही माप तब मानें जब पत्ती निकालने पर हल्का खिंचाव <em>Slight Pull</em> महसूस हो!)।</li>
              <li><strong>Screw Pitch Gauge:</strong> बाहरी/भीतरी थ्रेड की पिच (mm या TPI) व प्रोफाइल तुलना हेतु (सही जाँच के लिए पत्ती की पूरी लंबाई थ्रेड पर टिकाएँ)।</li>
              <li><strong>Radius &amp; Fillet Gauge:</strong> सेट में <code>1–7 mm</code>, <code>7.5–15 mm</code> व <code>15.5–25 mm</code> (<code>0.5 mm</code> step) में उपलब्ध — बाहरी त्रिज्या (Convex) व अंदरूनी कॉर्नर (Concave Fillet) जाँचने हेतु।</li>
              <li><strong>Drill Gauge:</strong> आयताकार प्लेट जिसमें Number (<code>1–80</code>) व Letter (<code>A–Z</code>) ड्रिल के व्यास जांचने के छेद बने होते हैं।</li>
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

        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/centre_lathe.jpg" alt="चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/centre_lathe.jpg', 'चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक')"><div class="diagram-caption">चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक</div></div>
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
      
      `
    },
    {
      heading: "13.3 Single-Point Tool Angles, Coolants व Lathe Safety",
      html: `

        ${window.ITI_DIAGRAMS.lathe_tool_taper_geometry}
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
            <li><strong>TPM &amp; OEE:</strong> Total Productive Maintenance ("मशीनों का चिकित्सा विज्ञान") — लक्ष्य: <strong>Zero Breakdown, Zero Defect</strong> | <code>Availability % = (Running Hrs / Available Hrs) × 100</code>।</li>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/centre_lathe.jpg" alt="चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/centre_lathe.jpg', 'चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक')"><div class="diagram-caption">चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_parts.png" alt="NIMI चित्र (Ex. 1.7.90): Centre Lathe के मुख्य भाग (Headstock, Carriage, Cross-Slide, Compound Rest, Tailstock, Lead Screw, Feed Shaft)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_parts.png', 'NIMI चित्र (Ex. 1.7.90): Centre Lathe के मुख्य भाग (Headstock, Carriage, Cross-Slide, Compound Rest, Tailstock, Lead Screw, Feed Shaft)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.90): Centre Lathe के मुख्य भाग (Headstock, Carriage, Cross-Slide, Compound Rest, Tailstock, Lead Screw, Feed Shaft)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q199.png" alt="असली NIMI CBT प्रश्न चित्र: Lathe Specification — X = Length Between Centres (Lc), D = Swing, R = Centre Height, Lb = Bed Length" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q199.png', 'असली NIMI CBT प्रश्न चित्र: Lathe Specification — X = Length Between Centres (Lc), D = Swing, R = Centre Height, Lb = Bed Length')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Lathe Specification — X = Length Between Centres (Lc), D = Swing, R = Centre Height, Lb = Bed Length</div></div>
            <p><strong>Centre Lathe</strong> को <em>"Mother of all Machine Tools"</em> कहा जाता है क्योंकि इसमें जॉब दोनों केंद्रों या चक में घूमता है और सिंगल-पॉइंट कटिंग टूल द्वारा टर्निंग, फेसिंग, टेपर, थ्रेडिंग, ड्रिलिंग व बोरिंग जैसे कार्य किए जाते हैं।</p>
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
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_headstock.png" alt="NIMI चित्र: All-Geared Headstock (Clutch, Main Spindle Gear व Splash Lubrication)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_headstock.png', 'NIMI चित्र: All-Geared Headstock (Clutch, Main Spindle Gear व Splash Lubrication)')"><div class="diagram-caption">NIMI चित्र: All-Geared Headstock (Clutch, Main Spindle Gear व Splash Lubrication)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_carriage_saddle.png" alt="NIMI चित्र: Carriage के भाग — Saddle (H-आकार), Cross Slide, Compound Rest, Top Slide व Tool Post" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_carriage_saddle.png', 'NIMI चित्र: Carriage के भाग — Saddle (H-आकार), Cross Slide, Compound Rest, Top Slide व Tool Post')"><div class="diagram-caption">NIMI चित्र: Carriage के भाग — Saddle (H-आकार), Cross Slide, Compound Rest, Top Slide व Tool Post</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q89.png" alt="असली NIMI CBT प्रश्न चित्र: Top Slide (Compound Rest के ऊपर 360° घूमकर कोण पर फीड देता है)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q89.png', 'असली NIMI CBT प्रश्न चित्र: Top Slide (Compound Rest के ऊपर 360° घूमकर कोण पर फीड देता है)')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Top Slide (Compound Rest के ऊपर 360° घूमकर कोण पर फीड देता है)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_apron.png" alt="NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Half-Nut / Lead Screw Lever (केवल थ्रेडिंग हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_apron.png', 'NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Half-Nut / Lead Screw Lever (केवल थ्रेडिंग हेतु)')"><div class="diagram-caption">NIMI चित्र: Apron Mechanism — Feed Shaft Lever (ऑटो-फीड) व Half-Nut / Lead Screw Lever (केवल थ्रेडिंग हेतु)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tumbler_gear.png" alt="NIMI चित्र: Tumbler Gear Unit — 3 गियरों का सेट जो Lead Screw व Feed Shaft की दिशा पलटता (Reverse) है" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tumbler_gear.png', 'NIMI चित्र: Tumbler Gear Unit — 3 गियरों का सेट जो Lead Screw व Feed Shaft की दिशा पलटता (Reverse) है')"><div class="diagram-caption">NIMI चित्र: Tumbler Gear Unit — 3 गियरों का सेट जो Lead Screw व Feed Shaft की दिशा पलटता (Reverse) है</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tool_post_4way.png" alt="NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post (एक साथ 4 टूल बाँधकर आसानी से इंडेक्स करें)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tool_post_4way.png', 'NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post (एक साथ 4 टूल बाँधकर आसानी से इंडेक्स करें)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.104): 4-Way Indexing Tool Post (एक साथ 4 टूल बाँधकर आसानी से इंडेक्स करें)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tailstock.png" alt="NIMI चित्र: Tailstock के भाग (a-Base, b-Body, c-Barrel Morse Taper बोर, d-Locking Lever, g-Handwheel, i-Set-over Screw)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tailstock.png', 'NIMI चित्र: Tailstock के भाग (a-Base, b-Body, c-Barrel Morse Taper बोर, d-Locking Lever, g-Handwheel, i-Set-over Screw)')"><div class="diagram-caption">NIMI चित्र: Tailstock के भाग (a-Base, b-Body, c-Barrel Morse Taper बोर, d-Locking Lever, g-Handwheel, i-Set-over Screw)</div></div>
            <ul>
              <li><strong>Bed &amp; Bed-ways:</strong> <strong>Close-grained Grey Cast Iron</strong> से बनता है क्योंकि यह कंपन सोखता है और इसकी Compressive Strength बहुत अधिक होती है। <em>Flat, Vee, Combination</em> और बड़े व्यास के जॉब पकड़ने हेतु <em>Gap Bedway</em> होती है।</li>
              <li><strong>Headstock (2 प्रकार):</strong> (1) <em>All-Geared Headstock</em> (लिवर से तुरंत कई स्पीड, गियर बॉक्स में <strong>Splash Lubrication</strong> व Oil Sight Glass), (2) <em>Cone Pulley Headstock</em> (कम शोर, <strong>Back Gear</strong> लगाने से 3 अतिरिक्त कम स्पीड मिलती हैं)।</li>
              <li><strong>Carriage &amp; Tool Posts:</strong> <em>H-आकार Saddle</em> बेड पर फिसलती है; <em>Cross Slide</em> व्यास व फेसिंग हेतु; <em>Compound Rest</em> <code>360°</code> घूमकर छोटे व तीखे टेपर काटता है; <em>Apron</em> में Half-Nut होती है। Tool Posts 3 प्रकार के होते हैं — <em>Single-way (American — Rocker arm से ऊँचाई सेट)</em>, <em>4-Way Indexing</em> और <em>Quick-Change Tool Post</em>।</li>
              <li><strong>Tailstock:</strong> लंबे जॉब को <strong>Dead/Revolving Centre</strong> से सहारा देता है, <strong>Morse Taper</strong> बोर में ड्रिल/रीमर पकड़ता है (Drill Chuck, Sleeve या Socket द्वारा) और <strong>Set-over Screws</strong> से खिसकाकर लंबा टेपर काटता है।</li>
              <li><strong>Lead Screw vs Feed Shaft:</strong> Lead Screw (<strong>Acme Thread — 29°/30°</strong>) केवल थ्रेड कटिंग के लिए उपयोग होती है ताकि इसकी सटीकता बनी रहे; सामान्य टर्निंग फीड के लिए <strong>Feed Shaft</strong> व दिशा बदलने हेतु <strong>Tumbler Gear Unit</strong> उपयोग होता है।</li>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_3jaw_chuck.png" alt="NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Internal/External Jaws" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_3jaw_chuck.png', 'NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Internal/External Jaws')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.99): 3-Jaw Self-Centering Chuck — Scroll Plate, Crown Wheel, Bevel Pinion व Internal/External Jaws</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q11.png" alt="असली NIMI CBT प्रश्न चित्र: 3-Jaw Chuck में जबड़ों को चलाने वाला Crown Wheel" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q11.png', 'असली NIMI CBT प्रश्न चित्र: 3-Jaw Chuck में जबड़ों को चलाने वाला Crown Wheel')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: 3-Jaw Chuck में जबड़ों को चलाने वाला Crown Wheel</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_4jaw_chuck.png" alt="NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws व अलग-अलग Square Thread Screw" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_4jaw_chuck.png', 'NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws व अलग-अलग Square Thread Screw')"><div class="diagram-caption">NIMI चित्र: 4-Jaw Independent Chuck — Reversible Jaws व अलग-अलग Square Thread Screw</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_faceplate.png" alt="NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate और असंतुलन रोकने हेतु Counter Weight" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_faceplate.png', 'NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate और असंतुलन रोकने हेतु Counter Weight')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.100): Face Plate पर Angle Plate और असंतुलन रोकने हेतु Counter Weight</div></div>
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
              <li><strong>Face Plate:</strong> बड़े, चपटे व अनियमित कास्टिंग जॉब हेतु — असंतुलित जॉब के विपरीत दिशा में <strong>Counterweight</strong> लगाना ज़रूरी है।</li>
              <li><strong>Lathe Mandrel (मैंड्रेल):</strong> खोखले (Hollow) बेलनाकार जॉब को दोनों केंद्रों के बीच पकड़कर बाहरी टर्निंग करने हेतु (प्रकार: <em>Plain, Step, Collar, Screwed, Expanding Mandrel</em>)।</li>
              <li><strong>Steady Rests (स्टेडी रेस्ट):</strong> लंबे पतले शाफ्ट को कटिंग बल से झुकने (Deflection) से बचाने हेतु — <strong>Fixed Steady</strong> (3 जबड़े, बेड पर कसा) तथा <strong>Travelling / Follower Steady</strong> (2 जबड़े, Saddle पर टूल के साथ चलता है)।</li>
            </ul>
          
          `
        },
        {
          heading: "Facing, Turning, Knurling व Taper Turning (Solved Examples)",
          html: `

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q106.png" alt="असली NIMI CBT प्रश्न चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर पर नाली बनाना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q106.png', 'असली NIMI CBT प्रश्न चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर पर नाली बनाना')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Undercutting Shoulder — थ्रेडिंग या ग्राइंडिंग से पहले शोल्डर पर नाली बनाना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_knurling.png" alt="NIMI चित्र (Ex. 1.7.105): Knurling Operation — टर्निंग की 1/3rd गति पर रोलर्स से दबाव देकर पैटर्न उभारना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_knurling.png', 'NIMI चित्र (Ex. 1.7.105): Knurling Operation — टर्निंग की 1/3rd गति पर रोलर्स से दबाव देकर पैटर्न उभारना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.105): Knurling Operation — टर्निंग की 1/3rd गति पर रोलर्स से दबाव देकर पैटर्न उभारना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_taper_angles.png" alt="NIMI चित्र (Ex. 1.7.106): Taper — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_taper_angles.png', 'NIMI चित्र (Ex. 1.7.106): Taper — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.106): Taper — Included Angle (θ) बनाम Half/Semi Taper Angle (θ/2)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tailstock_offset.png" alt="NIMI चित्र: Tailstock Set-Over Method द्वारा लंबा बाहरी Taper काटना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tailstock_offset.png', 'NIMI चित्र: Tailstock Set-Over Method द्वारा लंबा बाहरी Taper काटना')"><div class="diagram-caption">NIMI चित्र: Tailstock Set-Over Method द्वारा लंबा बाहरी Taper काटना</div></div>
            <ul>
              <li><strong>Facing:</strong> जॉब के सिरे को समतल करना। टूल की नोक ठीक <strong>Centre Height</strong> पर होनी चाहिए — ऊपर या नीचे रहने पर केंद्र पर छोटा उभार (<strong>Pip</strong>) छूटता है या नोक टूटती है।</li>
              <li><strong>Knurling (नर्लिंग):</strong> अच्छी पकड़ (Grip) या हल्का Press-fit व्यास बढ़ाने हेतु सतह पर पैटर्न उभारना। यह कटिंग नहीं बल्कि <strong>Forming / Pressing</strong> क्रिया है — <strong>सामान्य टर्निंग की 1/3 गति (Slow RPM)</strong> व भरपूर कूलैंट से करें। पैटर्न: <em>Diamond, Straight, Cross, Concave, Convex</em> (Grades: Coarse 14 TPI, Medium 21 TPI, Fine 33 TPI)।</li>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_gear_train.png" alt="NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver, 2nd Driven" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_gear_train.png', 'NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver, 2nd Driven')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.92): Compound Change Gear Train — 1st Driver, 1st Driven, 2nd Driver, 2nd Driven</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_acme_thread.png" alt="NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British / 30° Metric) — लेथ की Lead Screw हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_acme_thread.png', 'NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British / 30° Metric) — लेथ की Lead Screw हेतु')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.107): Acme Thread (29° British / 30° Metric) — लेथ की Lead Screw हेतु</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_chasing_dial.png" alt="NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear Lead Screw से जुड़कर सही कट पकड़ने में मदद करता है" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_chasing_dial.png', 'NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear Lead Screw से जुड़कर सही कट पकड़ने में मदद करता है')"><div class="diagram-caption">NIMI चित्र: Thread Chasing Dial Mechanism — Worm Gear Lead Screw से जुड़कर सही कट पकड़ने में मदद करता है</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q124.png" alt="असली NIMI CBT प्रश्न चित्र: Centre Gauge (Fishtail Gauge) — 60° Metric व 55° BSW टूल कोण और जॉब के 90° सेट करने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q124.png', 'असली NIMI CBT प्रश्न चित्र: Centre Gauge (Fishtail Gauge) — 60° Metric व 55° BSW टूल कोण और जॉब के 90° सेट करने हेतु')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Centre Gauge (Fishtail Gauge) — 60° Metric व 55° BSW टूल कोण और जॉब के 90° सेट करने हेतु</div></div>
            <ul>
              <li><strong>प्रमुख Power Threads:</strong> <strong>Square Thread</strong> (पॉवर स्क्रू, वाइस), <strong>Acme Thread (29° / Metric 30°)</strong> (लेथ Lead Screw — Half-nut से आसानी से जुड़ता/छूटता है), <strong>Buttress Thread (45°/7°)</strong> (एक ही दिशा में भारी भार — रैचेट/कारपेंटरी वाइस)।</li>
              <li><strong>Thread Chasing Dial:</strong> सैडल पर लगा इंडिकेटर जिसमें पीतल/काँसे का Worm wheel होता है; यह कई पास (Passes) में मल्टी-कट थ्रेडिंग करते समय Half-nut को बिल्कुल सही स्थान पर एंगेज करने में मदद करता है।</li>
              <li><strong>Centre Gauge (Fishtail Gauge):</strong> सिंगल-पॉइंट थ्रेडिंग टूल के पॉइंट एंगल (<code>60°</code> Metric/UNS या <code>55°</code> BSW) की ग्राइंडिंग जाँचने और टूल को जॉब की अक्ष के ठीक <strong>90° (Perpendicular)</strong> सेट करने हेतु उपयोग होता है।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧮 Solved Example: Change Gear Ratio (<code>DR / DN</code>)</div>
              <p>सूत्र: <code>Driver (DR) / Driven (DN) = Lead (Pitch) of Work / Lead (Pitch) of Lead Screw</code><br/>
              <em>उदाहरण (NIMI Ex. 1.7.107):</em> यदि लेथ की Lead Screw की पिच <code>5 mm</code> है और जॉब पर <code>1.5 mm</code> पिच की थ्रेड काटनी है:<br/>
              ⇒ <code>DR / DN = 1.5 / 5 = 3 / 10 = (3 × 10) / (10 × 10) = <strong>30 (Driver) / 100 (Driven)</strong></code> दाँतों वाले गियर लगाएँ!</p>
            </div>
          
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

            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q219.png" alt="असली NIMI CBT प्रश्न चित्र: Bolt with Clearance Hole — सामान्य असेंबली में हल्का Misalignment सहन करता है" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q219.png', 'असली NIMI CBT प्रश्न चित्र: Bolt with Clearance Hole — सामान्य असेंबली में हल्का Misalignment सहन करता है')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Bolt with Clearance Hole — सामान्य असेंबली में हल्का Misalignment सहन करता है</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q5.png" alt="असली NIMI CBT प्रश्न चित्र: Dowel Pin — दो भागों को बार-बार खोलने-जोड़ने पर सटीक Location/Alignment बनाए रखना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q5.png', 'असली NIMI CBT प्रश्न चित्र: Dowel Pin — दो भागों को बार-बार खोलने-जोड़ने पर सटीक Location/Alignment बनाए रखना')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Dowel Pin — दो भागों को बार-बार खोलने-जोड़ने पर सटीक Location/Alignment बनाए रखना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_taper_pin.png" alt="NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 Taper) — शाफ्ट और कॉलर की पक्की लोकेशन व आसान डिसमैंटलिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_taper_pin.png', 'NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 Taper) — शाफ्ट और कॉलर की पक्की लोकेशन व आसान डिसमैंटलिंग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.8.113): Taper Pin (1:50 Taper) — शाफ्ट और कॉलर की पक्की लोकेशन व आसान डिसमैंटलिंग</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q127.png" alt="असली NIMI CBT प्रश्न चित्र: Cotter Pin / Split Pin — शॉफ्ट-नट को कंपन से खुलने से रोकना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q127.png', 'असली NIMI CBT प्रश्न चित्र: Cotter Pin / Split Pin — शॉफ्ट-नट को कंपन से खुलने से रोकना')"><div class="diagram-caption">असली NIMI CBT प्रश्न चित्र: Cotter Pin / Split Pin — शॉफ्ट-नट को कंपन से खुलने से रोकना</div></div>
            <ul>
              <li><strong>विशेष Bolts:</strong> <em>Clearance Hole Bolt</em> (आम क्लैम्पिंग), <em>Body Fit Bolt</em> (रिम्ड होल में बिल्कुल फिट — पार्ट्स की सापेक्ष गति रोकने हेतु), <em>Anti-Fatigue Bolt</em> (बदलते/झटके वाले भार जैसे Connecting Rod big end हेतु)।</li>
              <li><strong>Pins:</strong> <strong>Dowel Pin</strong> (पार्ट्स की सटीक स्थिति/Alignment), <strong>Parallel Pin</strong> (रीम्ड होल + रिटेनिंग रिंग), <strong>Taper Pin</strong> (मानक टेपर <code>1:50</code>; Taper pin reamer से फिनिश), <strong>Spring Pin</strong> (स्लॉटेड स्प्रिंग स्टील — थोड़े मिसअलाइनमेंट को खुद एडजस्ट कर लेता है), <strong>Cotter / Split Pin</strong>।</li>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_oil_seal.png" alt="NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट से तेल लीकेज रोकना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_oil_seal.png', 'NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट से तेल लीकेज रोकना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.8.114): Spring-Loaded Radial Lip Oil Seal — घूमते शाफ्ट से तेल लीकेज रोकना</div></div>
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
              <li><strong>Static Gaskets vs Dynamic Seals:</strong> स्थिर जोड़ों पर <em>Cork, Paper, Graphite, PTFE, Copper-Asbestos</em> गास्केट लगते हैं; जबकि घूमते शाफ्टों पर <strong>O-Ring</strong> (उच्च दाब में Back-up ring सहित), <strong>Spring-loaded Lip Seal</strong> (<code>1000 m/min</code> तक तेल रोकने हेतु), <strong>Wiper Seal</strong> (धूल/मिट्टी साफ रखने हेतु) और <strong>Chevron / 'V' Seal</strong> (उच्च दाब हाइड्रोलिक सिलेंडर) उपयोग होते हैं।</li>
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
              <li><strong>Total Productive Maintenance (TPM):</strong> इसे <em>"मशीनों का चिकित्सा विज्ञान (Medical Science of Machines)"</em> कहते हैं। इसमें ऑपरेटर से टॉप मैनेजमेंट तक सभी मिलकर <strong>Zero Breakdown, Zero Defect व Zero Accident</strong> के लक्ष्य से <strong>OEE (Overall Equipment Effectiveness = Availability × Performance × Quality)</strong> बढ़ाते हैं।</li>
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
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_tool_angles.png" alt="NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण — 1.Approach, 2.Trail, 3.Top Rake, 4.Side Rake, 5.Front Clearance, 6.Side Clearance" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_tool_angles.png', 'NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण — 1.Approach, 2.Trail, 3.Top Rake, 4.Side Rake, 5.Front Clearance, 6.Side Clearance')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.95): Single-Point Lathe Tool के 6 कोण — 1.Approach, 2.Trail, 3.Top Rake, 4.Side Rake, 5.Front Clearance, 6.Side Clearance</div></div>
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

            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_lathe_chuck_safety.png" alt="NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ने से होने वाला गंभीर दुर्घटना खतरा!" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_lathe_chuck_safety.png', 'NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ने से होने वाला गंभीर दुर्घटना खतरा!')"><div class="diagram-caption">NIMI चित्र (Ex. 1.7.90): चक में Chuck Key छोड़ने से होने वाला गंभीर दुर्घटना खतरा!</div></div>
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
