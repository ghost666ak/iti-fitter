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
  summary: "Oxy-Acetylene सिलेंडर रंग व थ्रेड, 3 ज्वालाएँ (Neutral/Carburizing/Oxidizing), Gas Cutting, Arc Polarity (DCEN/DCEP), Electrodes व वेल्डिंग दोष।",
  sections: [
    {
      heading: "10.1 Oxy-Acetylene Gas Welding व सिलेंडर सुरक्षा",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/welding_flames_arc.jpg", "चित्र: ऑक्सी-एसिटिलीन ज्वालाएँ व आर्क वेल्डिंग सेटअप")}
        <div class="non-exam-detail">
          <p><strong>Gas Welding:</strong> ऑक्सीजन (जलने में सहायक) और एसिटिलीन (ईंधन गैस) को ब्लोपाइप (Welding Torch) में मिलाकर लगभग <strong>3100°C–3300°C</strong> की ज्वाला पैदा की जाती है, जिससे धातु पिघलकर स्थायी जोड़ बनाती है।</p>
          <ul>
            <li><strong>एसिटिलीन गैस का निर्माण:</strong> <code>CaC₂ (Calcium Carbide) + 2H₂O (Water) → C₂H₂ (Acetylene) + Ca(OH)₂</code>।</li>
            <li><strong>सिलेंडर सुरक्षा नियम:</strong> एसिटिलीन सिलेंडर में <strong>एसीटोन (Acetone)</strong> व पोरस पदार्थ भरा होता है क्योंकि शुद्ध गैस उच्च दाब (&gt;1.5 kg/cm²) पर विस्फोटक होती है। सिलेंडर को हमेशा सीधा (Upright) रखें; तेल या ग्रीस कभी न लगाएँ (विस्फोट का खतरा!); वाल्व खोलने हेतु <strong>Cylinder Key / Spindle Key</strong> उपयोग करें।</li>
            <li><strong>Backfire vs Flashback:</strong> नोजल के मुँह पर पट-पट आवाज़ से लौ बुझना = <em>Backfire</em>; लौ का होज़ पाइप से पीछे सिलेंडर की ओर भागना = <em>Flashback</em> (इसे रोकने हेतु <strong>Flashback Arrestor</strong> लगाते हैं)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 सिलेंडर व होज़ पहचान (100% Exam Question!)</div>
          <ul>
            <li><strong>Oxygen:</strong> सिलेंडर व होज़ का रंग = <strong>काला / नीला (Black)</strong>, वाल्व व रेगुलेटर थ्रेड = <strong>Right-Hand Thread</strong>।</li>
            <li><strong>Acetylene:</strong> सिलेंडर व होज़ का रंग = <strong>मैरून / लाल (Maroon)</strong>, वाल्व थ्रेड = <strong>Left-Hand Thread</strong> (नट के कोनों पर पहचान के लिए <em>कट/खाँचा</em> बना होता है!)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "10.2 तीन प्रकार की ऑक्सी-एसिटिलीन ज्वालाएँ (Flames) व गैस कटिंग",
      html: `
        ${window.ITI_DIAGRAMS.oxy_flames}
        <div class="table-wrap">
          <table>
            <thead><tr><th>ज्वाला (Flame)</th><th>गैस अनुपात (O₂ : C₂H₂)</th><th>तापमान</th><th>उपयोग (Applications)</th></tr></thead>
            <tbody>
              <tr><td><strong>Neutral Flame</strong></td><td><strong>1 : 1</strong> (बराबर)</td><td>~3200°C</td><td>Mild Steel, Cast Iron, Stainless Steel, Copper, Aluminium (सबसे अधिक उपयोग)</td></tr>
              <tr><td><strong>Carburizing (Reducing)</strong></td><td>एसिटिलीन अधिक</td><td>~3100°C</td><td>High Carbon Steel, Alloy Steel, Stellite Hard Facing (3 कोन दिखते हैं)</td></tr>
              <tr><td><strong>Oxidizing Flame</strong></td><td>ऑक्सीजन अधिक</td><td>~3300°C</td><td>Brass (पीतल — जिंक वाष्पन रोकने हेतु), Bronze, Copper-zinc मिश्रण</td></tr>
            </tbody>
          </table>
        </div>
        <div class="non-exam-detail">
          <p><strong>Oxy-Acetylene Gas Cutting:</strong> कटिंग टॉर्च में किनारों पर प्री-हीट छेद और बीच में एक बड़ा <strong>Oxygen Jet</strong> छेद होता है। पहले लोहे को ~900°C (लाल गर्म) करके शुद्ध ऑक्सीजन का तेज जेट छोड़ा जाता है, जो लोहे को ऑक्साइड (Slag) बनाकर काटता है।</p>
        </div>
      `
    },
    {
      heading: "10.3 Arc Welding, AC/DC Polarity & Electrodes",
      html: `
        <div class="non-exam-detail">
          <p><strong>Electric Arc Welding:</strong> इलेक्ट्रोड और वर्कपीस के बीच छोटे एयर-गैप से उच्च करंट (लगभग 50–300 A, 20–30 V आर्क वोल्टेज) गुजारकर लगभग <strong>3600°C से 4000°C</strong> तापमान उत्पन्न किया जाता है।</p>
          <ul>
            <li><strong>AC Transformer vs DC Generator/Rectifier:</strong> AC मशीन सस्ती, रखरखाव कम और इसमें <strong>Arc Blow (चुंबकीय विचलन)</strong> नहीं होता। DC में स्थिर आर्क, सभी धातुओं (Non-ferrous सहित) की वेल्डिंग और Polarity बदलने की सुविधा मिलती है।</li>
            <li><strong>Electrode Coating (Flux) के कार्य:</strong> आर्क को स्थिर रखना, पिघली धातु को हवा की ऑक्सीजन/नाइट्रोजन से बचाने के लिए गैस शील्ड बनाना और ऊपर <strong>Slag</strong> की परत बनाना (जिसे ठंडा होने पर <strong>Chipping Hammer</strong> से हटाते हैं)।</li>
            <li><strong>वेल्डिंग हैंड टूल्स:</strong> <em>Electrode Holder</em> (इलेक्ट्रोड पकड़ने हेतु), <em>Earth Clamp</em> (वर्कपीस से रिटर्न सर्किट जोड़ने हेतु), <em>Chipping Hammer + Wire Brush</em> (स्लैग साफ करने हेतु)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 DC Polarity (DCEN vs DCEP)</div>
          <ul>
            <li><strong>Straight Polarity (DCEN):</strong> Electrode (−), Workpiece (+) → <strong>2/3 गर्मी वर्कपीस</strong> पर (मोटी प्लेट व अधिक Penetration हेतु)।</li>
            <li><strong>Reverse Polarity (DCEP):</strong> Electrode (+), Workpiece (−) → <strong>2/3 गर्मी इलेक्ट्रोड</strong> पर (पतली शीट, Cast Iron व Non-ferrous हेतु)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "10.4 प्रमुख वेल्डिंग दोष (Weld Defects) व सुरक्षा",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>दोष (Defect)</th><th>मुख्य कारण</th></tr></thead>
            <tbody>
              <tr><td><strong>Undercut</strong></td><td>बहुत अधिक करंट, गलत इलेक्ट्रोड कोण या तेज ट्रैवल स्पीड (वेल्ड किनारे पर खाँचा बनना)</td></tr>
              <tr><td><strong>Porosity / Blowholes</strong></td><td>नमी युक्त इलेक्ट्रोड, तेल/जंग लगा जॉब या गलत आर्क लंबाई (गैस के बुलबुले फँसना)</td></tr>
              <tr><td><strong>Slag Inclusion</strong></td><td>मल्टी-पास वेल्ड में पिछला स्लैग ठीक से साफ न करना या बहुत कम करंट</td></tr>
              <tr><td><strong>Spatter</strong></td><td>बहुत अधिक करंट, बहुत लंबी आर्क या नमी वाला इलेक्ट्रोड (चारों तरफ धातु के छींटे)</td></tr>
              <tr><td><strong>Lack of Fusion / Penetration</strong></td><td>कम करंट, बहुत तेज गति या गलत रूट गैप</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ वेल्डिंग PPE (अनिवार्य)</div>
          आँखों को अल्ट्रावायलेट (UV) व इन्फ्रारेड (IR) किरणों से बचाने हेतु <strong>Dark Filter Glass</strong> वाला Welding Helmet/Screen, <strong>Leather Apron</strong>, <strong>Leather Gloves</strong> और चिपिंग के समय <strong>Clear Safety Goggles</strong> पहनें।
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "10.1",
      title: "10.1 Oxy-Acetylene Gas Welding व सिलेंडर सुरक्षा",
      summary: "एसिटिलीन निर्माण, Oxygen (Black/RH) vs Acetylene (Maroon/LH Notch), Acetone क्यों, Backfire vs Flashback & Arrestor।",
      sections: [
        {
          heading: "गैस वेल्डिंग सेटअप, रसायन व सिलेंडर पहचान",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/welding_flames_arc.jpg", "चित्र: ऑक्सी-एसिटिलीन ज्वालाएँ व आर्क वेल्डिंग सेटअप")}
            <p><strong>Oxy-Acetylene Gas Welding</strong> में ऑक्सीजन (जलने में सहायक) और एसिटिलीन (ईंधन गैस) को टॉर्च में मिलाकर लगभग <strong>3100°C–3300°C</strong> तापमान पैदा किया जाता है, जिससे दो धातुओं के किनारे पिघलकर स्थायी (Permanent) रूप से जुड़ जाते हैं।</p>
            <ul>
              <li><strong>एसिटिलीन गैस कैसे बनती है?</strong> <code>CaC₂ (Calcium Carbide) + 2H₂O (Water) → C₂H₂ (Acetylene) + Ca(OH)₂</code>।</li>
              <li><strong>सिलेंडर में Acetone क्यों भरा जाता है?</strong> शुद्ध एसिटिलीन गैस को यदि <code>1.5 kg/cm²</code> से अधिक दबाव पर दबाया जाए तो वह खुद-ब-खुद विस्फोट कर सकती है! इसलिए लाल/मैरून सिलेंडर के अंदर झरझरा पदार्थ (Porous mass) और <strong>Acetone द्रव</strong> भरकर उसमें एसिटिलीन को सुरक्षित रूप से घोला जाता है।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 सिलेंडर व थ्रेड पहचान (100% Exam Question)</div>
              <ul>
                <li><strong>Oxygen:</strong> रंग = <strong>काला (Black)</strong>, वाल्व/नट थ्रेड = <strong>Right-Hand Thread</strong> (सामान्य कसना)</li>
                <li><strong>Acetylene:</strong> रंग = <strong>मैरून/लाल (Maroon)</strong>, वाल्व/नट थ्रेड = <strong>Left-Hand Thread</strong> (पहचान के लिए नट के कोनों पर छोटा <strong>कट/खाँचा (Notch)</strong> कटा होता है — ताकि कोई गलती से ऑक्सीजन रेगुलेटर इसमें न कस दे!)</li>
              </ul>
            </div>
          `
        },
        {
          heading: "सिलेंडर सुरक्षा, Backfire vs Flashback व टॉर्च उपकरण",
          html: `
            <ul>
              <li><strong>सिलेंडर हमेशा सीधा (Upright) रखें:</strong> यदि एसिटिलीन सिलेंडर को लिटाकर चलाएंगे तो अंदर भरा <em>Acetone</em> होज़ पाइप से निकलकर ज्वाला खराब कर देगा।</li>
              <li><strong>ऑक्सीजन वाल्व पर तेल/ग्रीस कभी न लगाएँ:</strong> उच्च दाब पर शुद्ध ऑक्सीजन और तेल मिलते ही बिना माचिस के भी भीषण विस्फोट हो सकता है!</li>
              <li><strong>Backfire vs Flashback:</strong>
                <ul>
                  <li><em>Backfire:</em> गलत गैस दाब या नोजल गर्म होने से नोजल के मुँह पर पट-पट आवाज़ के साथ लौ का बुझ जाना।</li>
                  <li><em>Flashback:</em> लौ का होज़ पाइप के अंदर से पीछे सिलेंडर की ओर भागना (अत्यंत खतरनाक!) — इससे बचने के लिए रेगुलेटर व टॉर्च के बीच <strong>Flashback Arrestor</strong> लगाया जाता है।</li>
                </ul>
              </li>
              <li><strong>चिंगारी के लिए Spark Lighter:</strong> गैस जलाते समय कभी माचिस या सिगरेट लाइटर न जलाएँ — केवल <strong>Flint Spark Lighter</strong> का उपयोग करें और लीक जाँच के लिए <strong>साबुन का पानी (Soap Water)</strong> लगाएँ।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "10.2",
      title: "10.2 तीन ऑक्सी-एसिटिलीन ज्वालाएँ (Flames) व गैस कटिंग",
      summary: "ज्वाला के 3 क्षेत्र, Neutral (1:1) vs Carburizing (3 कोन) vs Oxidizing (Brass) और 900°C Oxy-Acetylene Cutting सिद्धांत।",
      sections: [
        {
          heading: "3 प्रकार की ज्वालाएँ पहचानना और सही धातु चुनना",
          html: `
            ${window.ITI_DIAGRAMS.oxy_flames}
            <p>वेल्डिंग करते समय सबसे पहले Soot (कालिख) वाली एसिटिलीन खोली जाती है, फिर धीरे-धीरे ऑक्सीजन बढ़ाकर काम के अनुसार सही ज्वाला सेट की जाती है (बंद करते समय <strong>पहले एसिटिलीन</strong>, फिर ऑक्सीजन बंद करें):</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>ज्वाला (Flame)</th><th>अनुपात (O₂ : C₂H₂)</th><th>पहचान व तापमान</th><th>किस धातु पर उपयोग?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Neutral Flame</strong></td><td><strong>1 : 1</strong> (बराबर)</td><td>2 साफ क्षेत्र (गोल चमकदार इनर कोन + बाहरी नीला लिफाफा), ~3200°C</td><td>Mild Steel, Cast Iron, Stainless Steel, Copper, Al (सबसे आम)</td></tr>
                  <tr><td><strong>Carburizing (Reducing)</strong></td><td>एसिटिलीन अधिक</td><td><strong>3 क्षेत्र (कोन)</strong> — इनर कोन के बाहर सफेद पंख (Acetylene Feather), ~3100°C</td><td>High Carbon Steel, Alloy Steel, <strong>Stellite Hard Facing</strong></td></tr>
                  <tr><td><strong>Oxidizing Flame</strong></td><td>ऑक्सीजन अधिक</td><td>छोटा, नुकीला चमकदार कोन व तेज़ सरसराहट, ~3300°C</td><td><strong>Brass (पीतल — जिंक को उड़ने से बचाने हेतु)</strong> व Bronze</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "Oxy-Acetylene Gas Cutting कैसे काम करती है?",
          html: `
            <p>गैस कटिंग से धातु को पिघलाकर नहीं, बल्कि <strong>तेजी से जलाकर (Oxidation)</strong> काटा जाता है!</p>
            <ol>
              <li>कटिंग टॉर्च की नोजल में चारों तरफ प्री-हीटिंग के छोटे छेद और बीच में एक बड़ा <strong>Oxygen Cutting Jet</strong> छेद होता है।</li>
              <li>पहले किनारों की ज्वाला से लोहे को लगभग <strong>~900°C (चमकदार लाल गर्म / Ignition Temperature)</strong> तक गर्म किया जाता है।</li>
              <li>फिर कटिंग लीवर दबाकर शुद्ध ऑक्सीजन का तेज जेट छोड़ा जाता है — यह गर्म लोहे के साथ अभिक्रिया करके तरल आयरन ऑक्साइड (Slag) बनाता है और दबाव से नीचे उड़ जाता है।</li>
            </ol>
            <div class="callout tip">
              <div class="callout-title">🎓 इंटरव्यू प्रश्न: Cast Iron या Brass को साधारण Gas Cutting से क्यों नहीं काटते?</div>
              <p>स्टील के ऑक्साइड का गलनांक स्टील से <em>कम</em> होता है इसलिए वह बह जाता है; जबकि Cast Iron, Stainless Steel व Brass के ऑक्साइड का गलनांक मूल धातु से अधिक होने से कट साफ नहीं बनता।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "10.3",
      title: "10.3 Electric Arc Welding, Polarity (DCEN/DCEP) & AWS Coding",
      summary: "AC vs DC (Arc Blow), Electrode Flux के 3 कार्य, E6013 कोडिंग पढ़ना व Straight/Reverse Polarity (2/3 गर्मी नियम)।",
      sections: [
        {
          heading: "आर्क वेल्डिंग कैसे काम करती है? (AC vs DC व E6013 कोड)",
          html: `
            <p><strong>Electric Arc Welding</strong> में इलेक्ट्रोड व जॉब के बीच <strong>2–3 mm</strong> का एयर-गैप रखकर कम वोल्टेज (20–30 V आर्क वोल्टेज) पर उच्च करंट (50–300 A) गुजारा जाता है, जिससे <strong>3600°C–4000°C</strong> की आर्क चमक पैदा होती है।</p>
            <ul>
              <li><strong>AC Transformer vs DC Rectifier:</strong> AC मशीन सस्ती व सरल है और इसमें <strong>Arc Blow (चुंबकीय बल से आर्क का भटकना)</strong> नहीं होता। DC में आर्क बहुत स्थिर होता है, सभी Non-ferrous धातुएँ वेल्ड हो सकती हैं और Polarity बदली जा सकती है।</li>
              <li><strong>Electrode Flux Coating के 3 मुख्य कार्य:</strong> (1) आर्क को स्थिर व आसान बनाना, (2) जलकर अक्रिय गैस की ढाल (Shield) बनाना ताकि हवा की ऑक्सीजन/नाइट्रोजन वेल्ड में छेद न करें, (3) ऊपर <strong>Slag</strong> की परत बनाना ताकि वेल्ड धीरे-धीरे ठंडा होकर मजबूत बने (ठंडा होने पर <strong>Chipping Hammer + Wire Brush</strong> से हटाते हैं)।</li>
              <li><strong>AWS इलेक्ट्रोड कोड समझें (जैसे <code>E6013</code>):</strong> <code>E</code> = Arc Electrode | पहले दो अंक <code>60</code> = 60,000 psi तनन सामर्थ्य | तीसरा अंक <code>1</code> = सभी पोजिशन (Flat/Vertical/Overhead) | चौथा अंक <code>3</code> = Rutile Potassium कोटिंग (AC व DC दोनों के लिए उपयोगी)।</li>
            </ul>
          `
        },
        {
          heading: "DC Polarity (DCEN vs DCEP) व आवश्यक टूल्स",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 DC Polarity: किस तरफ 2/3 गर्मी जाती है?</div>
              <ul>
                <li><strong>Straight Polarity (DCEN — Electrode Negative):</strong> Electrode (−), Workpiece (+) ⇒ <strong>2/3 (लगभग 67%) गर्मी वर्कपीस</strong> पर जाती है। उपयोग: <strong>मोटी प्लेटों व गहरी Penetration</strong> हेतु (Bare/Light-coated electrodes)।</li>
                <li><strong>Reverse Polarity (DCEP — Electrode Positive):</strong> Electrode (+), Workpiece (−) ⇒ <strong>2/3 गर्मी इलेक्ट्रोड</strong> पर जाती है। उपयोग: <strong>पतली शीट (जल्दी न जले!), Cast Iron व Non-ferrous</strong> धातुओं हेतु।</li>
              </ul>
            </div>
            <p><strong>मुख्य सहायक उपकरण:</strong> <em>Electrode Holder</em> (इंसुलेटेड पकड़), <em>Earth Clamp</em> (वर्कपीस से रिटर्न केबल मजबूती से जोड़ने हेतु — ढीला रहने पर स्पार्किंग होती है!), <em>Chipping Hammer</em> व <em>Wire Brush</em>।</p>
          `
        }
      ]
    },
    {
      id: "10.4",
      title: "10.4 प्रमुख वेल्डिंग दोष (Weld Defects) व PPE सुरक्षा",
      summary: "Undercut, Porosity, Slag Inclusion, Spatter, Lack of Fusion के कारण व इलाज और UV/IR सुरक्षा (Arc Eye से बचाव)।",
      sections: [
        {
          heading: "प्रमुख वेल्डिंग दोष: पहचान, कारण व सुधार",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>दोष (Defect)</th><th>कैसा दिखता है / कारण</th><th>कैसे रोकें (Remedy)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Undercut</strong></td><td>वेल्ड के किनारे मूल धातु में नाली/खाँचा कट जाना — बहुत अधिक करंट या तेज गति</td><td>करंट थोड़ा कम करें व किनारों पर हल्का रुककर भरें</td></tr>
                  <tr><td><strong>Porosity / Blowholes</strong></td><td>वेल्ड के अंदर छोटे-छोटे गैस के छिद्र — गीला/नमी वाला इलेक्ट्रोड या तेल/जंग लगा जॉब</td><td>इलेक्ट्रोड को ओवन में सुखाएँ व वेल्ड से पहले जॉब ब्रश से साफ करें</td></tr>
                  <tr><td><strong>Slag Inclusion</strong></td><td>वेल्ड के अंदर काला स्लैग फँसना — मल्टी-पास में पिछला स्लैग ठीक से न हटाना</td><td>हर पास के बाद Chipping Hammer से स्लैग पूरी तरह निकालें</td></tr>
                  <tr><td><strong>Spatter</strong></td><td>वेल्ड के आसपास धातु की छोटी गोल बूँदें चिपकना — अधिक करंट या बहुत लंबी आर्क</td><td>आर्क की लंबाई (~इलेक्ट्रोड के कोर व्यास बराबर) कम रखें</td></tr>
                  <tr><td><strong>Lack of Fusion</strong></td><td>वेल्ड धातु मूल प्लेट से ठीक से नहीं पिघलती — कम करंट या बहुत तेज चाल</td><td>करंट बढ़ाएँ व सही ट्रैवल स्पीड रखें</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "अनिवार्य Welding PPE व अध्याय 10 Exam Recap",
          html: `
            <div class="callout warn">
              <div class="callout-title">⚠️ Arc Eye (फ्लैश बर्न) से आँखों की सुरक्षा</div>
              <p>वेल्डिंग आर्क से निकलने वाली तेज <strong>अल्ट्रावायलेट (UV) व इन्फ्रारेड (IR)</strong> किरणें कुछ सेकंड में ही आँखों में तेज जलन व दर्द (Arc Eye) पैदा कर सकती हैं। हमेशा <strong>Dark Filter Glass (Shade No. 10–12)</strong> वाला Welding Helmet/Hand Screen, <strong>Leather Apron</strong>, <strong>Leather Gloves</strong> और स्लैग छीलते समय <strong>Clear Safety Goggles</strong> पहनें (आँखों पर उड़ता गर्म स्लैग बहुत खतरनाक होता है!)।</p>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 अध्याय 10 Quick Revision</div>
              <p>O₂ सिलेंडर = <strong>Black (RH)</strong> | C₂H₂ = <strong>Maroon (LH Notch) + Acetone</strong> | सबसे आम ज्वाला = <strong>Neutral (1:1)</strong> | Brass वेल्डिंग = <strong>Oxidizing</strong> | गैस कटिंग तापमान = <strong>~900°C</strong> | मोटी प्लेट DC = <strong>DCEN (Straight)</strong>।</p>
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
  summary: "Drilling Machine प्रकार, Twist Drill कोण (118°), Cutting Speed सूत्र, Countersinking/Counterboring, Reamer, Hand Tap Set, TDS सूत्र व Thread Angles.",
  sections: [
    {
      heading: "11.1 Drilling Machines & Twist Drill के भाग व कोण",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/twist_drill.jpg", "चित्र: टेपर शैंक ट्विस्ट ड्रिल के भाग व कोण (118° Point Angle)")}
        ${window.ITI_DIAGRAMS.twist_drill}
        <div class="non-exam-detail">
          <ul>
            <li><strong>Drilling Machines:</strong> <em>Sensitive Bench Drilling Machine</em> (12.5 mm तक छोटे छेद — हाथ से फीड), <em>Pillar Drilling Machine</em> (मध्यम कार्य — फर्श पर खड़ा), <em>Radial Drilling Machine</em> (बड़े और भारी जॉब — आर्म घूम सकता है ताकि जॉब न हिलाना पड़े)।</li>
            <li><strong>Drill Holding Devices:</strong> Straight Shank Drills (13 mm तक) के लिए <strong>Drill Chuck</strong> (Chuck Key से कसते हैं); Taper Shank Drills (13 mm से ऊपर — <strong>Morse Taper</strong>) के लिए सीधे स्पिंडल या <strong>Sleeve / Socket</strong>। टेपर ड्रिल को स्पिंडल से बाहर निकालने के लिए <strong>Drill Drift</strong> का प्रयोग करते हैं।</li>
            <li><strong>Letter &amp; Number Drills:</strong> Number Drills = <strong>#1 (सबसे बड़ा 5.79 mm) से #80 (सबसे छोटा 0.34 mm)</strong>; Letter Drills = <strong>A (सबसे छोटा 5.94 mm) से Z (सबसे बड़ा 10.49 mm)</strong>।</li>
            <li><strong>Twist Drill के भाग:</strong> Tang, Shank, Neck, Body (Flutes — चिप्स निकालने व कूलैंट पहुँचाने हेतु; Land/Margin — छेद का सही साइज बनाए रखती है), Web (बीच की मोटाई), Chisel Edge / Dead Centre।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Twist Drill कोण व Cutting Speed सूत्र</div>
          <ul>
            <li><strong>Point Angle:</strong> सामान्य Mild Steel = <strong>118°</strong> | कठोर स्टील/SS = 135°–140° | नरम धातु/ताँबा/प्लास्टिक = 90°–100°।</li>
            <li><strong>Lip Clearance Angle:</strong> <strong>8° से 12°</strong> (रगड़ व हीटिंग रोकने हेतु)।</li>
            <li><strong>Cutting Speed:</strong> <code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>N = (V × 1000) / (π × D)</code> (RPM)</li>
          </ul>
        </div>
      `
    },
    {
      heading: "11.2 Allied Drilling Operations & Reaming",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Countersinking:</strong> पहले से ड्रिल किए छेद के सिरे को शंक्वाकार (Conical — 75°, 80°, 90°, 120°) बनाना ताकि Countersunk head screw / rivet सतह के बराबर बैठ सके।</li>
            <li><strong>Counterboring:</strong> छेद के ऊपरी हिस्से को बेलनाकार (Cylindrical, Flat bottom) बड़ा करना ताकि <strong>Socket Head Screw / Allen Bolt</strong> का सिर अंदर छिप सके।</li>
            <li><strong>Spot Facing:</strong> कास्टिंग/फोर्जिंग की खुरदुरी सतह पर छेद के चारों ओर छोटा-सा समतल व चिकना स्थान बनाना ताकि नट या वॉशर ठीक से बैठ सके।</li>
            <li><strong>Reaming (रीमिंग):</strong> पहले से ड्रिल किए छेद को सटीक साइज (±0.01 mm) व शीशे जैसी चिकनी फिनिश देने की प्रक्रिया। Reaming Allowance बहुत कम (<strong>0.1 से 0.3 mm</strong>) रखते हैं। <strong>मुख्य नियम:</strong> Reamer को हमेशा केवल <strong>Clockwise (घड़ी की सुई की दिशा)</strong> में घुमाएँ — बाहर निकालते समय भी कभी उल्टा न घुमाएँ वरना दाँते टूट जाएँगे!</li>
          </ul>
        </div>
      `
    },
    {
      heading: "11.3 Tapping, Tap Drill Size & Broken Tap/Stud निकालना",
      html: `
        <div class="non-exam-detail">
          <p><strong>Tap (टैप):</strong> छेद के अंदरूनी (Internal) थ्रेड काटने का मल्टी-फ्लूट कटिंग टूल (HSS/HCS)। हैंड टैप 3 के सेट में आते हैं:</p>
          <ol>
            <li><strong>Taper Tap (First Tap):</strong> आगे से 6 से 10 थ्रेड चम्फर्ड (~4° टेपर) — थ्रेड शुरू करने व गाइड करने हेतु।</li>
            <li><strong>Intermediate / Second Tap:</strong> 3 से 4 थ्रेड चम्फर्ड (~10° टेपर) — थ्रेड को गहरा करने हेतु।</li>
            <li><strong>Bottoming / Plug Tap (Third Tap):</strong> मात्र 1 से 2 थ्रेड चम्फर्ड (~20° टेपर) — <strong>Blind Hole</strong> के तल तक पूरी थ्रेड काटने हेतु।</li>
          </ol>
          <p><strong>टैप चलाते समय नियम:</strong> हर आधे चक्कर आगे घुमाने के बाद लगभग 1/4 चक्कर <strong>पीछे (Reverse)</strong> घुमाएँ ताकि चिप्स टूट जाएँ; कूलैंट/लुब्रिकेंट लगाएँ (Cast Iron की टैपिंग सूखी / Dry की जाती है!)।</p>
          <p><strong>टूटा हुआ Stud / Tap निकालना:</strong> <em>Ezy-Out (Screw Extractor)</em>, Prick punch से घुमाकर, Square taper punch, या टैप Extractor का उपयोग होता है।</p>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Tap Drill Size (TDS) सूत्र — 100% Exam Numerical!</div>
          <ul>
            <li><strong>सटीक मैट्रिक सूत्र:</strong> <code>TDS = Major Diameter (D) − Pitch (P)</code><br/>
            उदाहरण: <strong>M10 × 1.5</strong> थ्रेड के लिए <code>TDS = 10 − 1.5 = <strong>8.5 mm</strong></code> | <strong>M12 × 1.75</strong> ⇒ <code>12 − 1.75 = 10.25 mm</code>।</li>
            <li><strong>अनुमानित सूत्र:</strong> <code>TDS = 0.8 × D</code></li>
          </ul>
        </div>
      `
    },
    {
      heading: "11.4 Die (बाहरी थ्रेड) व Screw Thread के प्रकार/कोण",
      html: `
        <div class="non-exam-detail">
          <p><strong>Die (डाई):</strong> गोल छड़ या पाइप पर बाहरी (External) थ्रेड काटने हेतु (Die Stock में पकड़ी जाती है) — <em>Circular Split Die</em> (साइज थोड़ा कम-ज्यादा करने हेतु एडजस्टिंग स्क्रू), <em>Half Die</em>, <em>Die Nut</em> (खराब थ्रेड सुधारने हेतु)।</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Thread प्रकार</th><th>Thread Angle</th><th>मुख्य उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Metric (ISO V-Thread)</strong></td><td><strong>60°</strong></td><td>सामान्य नट-बोल्ट व फास्टनर्स (भारत में मानक)</td></tr>
              <tr><td><strong>BSW (British Standard Whitworth)</strong></td><td><strong>55°</strong></td><td>ब्रिटिश सामान्य नट-बोल्ट; <strong>BSP (55°)</strong> पाइप फिटिंग में</td></tr>
              <tr><td><strong>BA (British Association)</strong></td><td><strong>47.5°</strong></td><td>बहुत छोटे इंस्ट्रूमेंट स्क्रू (घड़ी, रेडियो, मीटर)</td></tr>
              <tr><td><strong>Acme Thread</strong></td><td><strong>29°</strong></td><td>लेथ मशीन का Lead Screw (मजबूत व Half-nut आसानी से जुड़ता है)</td></tr>
              <tr><td><strong>Square Thread</strong></td><td><strong>90°</strong></td><td>स्क्रू जैक, प्रेस स्पिंडल, बेंच वाइस (न्यूनतम घर्षण, भारी भार)</td></tr>
              <tr><td><strong>Buttress Thread</strong></td><td><strong>45°</strong></td><td>केवल एक दिशा में भारी भार सहने हेतु (Quick release vice, रेंच)</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "11.1",
      title: "11.1 Drilling Machines & Twist Drill (भाग, कोण व RPM)",
      summary: "Sensitive/Pillar/Radial Drilling, Chuck vs Morse Taper Sleeve/Drift, Letter/Number Drills, 118° Point Angle व Cutting Speed न्यूमेरिकल।",
      sections: [
        {
          heading: "Drilling Machine प्रकार व Drill Holding Devices",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/twist_drill.jpg", "चित्र: टेपर शैंक ट्विस्ट ड्रिल के भाग व कोण (118° Point Angle)")}
            ${window.ITI_DIAGRAMS.twist_drill}
            <ul>
              <li><strong>Drilling Machines:</strong> <em>Sensitive Bench Drill</em> (12.5 mm तक हल्के छेद — हाथ से फीड), <em>Pillar Drill</em> (फर्श पर खड़ा — मध्यम कार्य), <em>Radial Drilling Machine</em> (भारी जॉब पर घूमने वाली भुजा — जॉब हिलाना नहीं पड़ता)।</li>
              <li><strong>Drill कैसे पकड़ें?</strong> <strong>Straight Shank Drill (13 mm तक)</strong> को 3-Jaw <em>Drill Chuck</em> में; <strong>Taper Shank Drill (&gt;13 mm — Morse Taper)</strong> को सीधे स्पिंडल या <em>Sleeve / Socket</em> में। टेपर ड्रिल निकालने के लिए हमेशा <strong>Drill Drift</strong> का प्रयोग करें (हथौड़े से कभी न ठोकें!)।</li>
              <li><strong>Number &amp; Letter Drills:</strong> Number = <strong>#1 (सबसे बड़ा 5.79 mm) से #80 (सबसे छोटा 0.34 mm)</strong>; Letter = <strong>A (सबसे छोटा 5.94 mm) से Z (सबसे बड़ा 10.49 mm)</strong>।</li>
            </ul>
          `
        },
        {
          heading: "Twist Drill के कोण व Cutting Speed / RPM गणना",
          html: `
            <div class="callout formula">
              <div class="callout-title">📐 कोण व RPM सूत्र</div>
              <ul>
                <li><strong>Point Angle:</strong> Mild Steel = <strong>118°</strong> | Hard Steel/SS = 135°–140° | नरम धातु/ताँबा/प्लास्टिक = 90°–100°</li>
                <li><strong>Lip Clearance Angle:</strong> <strong>8°–12°</strong> (रगड़ रोकने हेतु — दोनों लिप्स की लंबाई व कोण बराबर न हों तो छेद बड़ा/ओवरसाइज़ बनता है!)</li>
                <li><strong>Cutting Speed:</strong> <code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>N = (V × 1000) / (π × D)</code> (RPM)</li>
              </ul>
            </div>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Example (RPM गणना)</div>
              यदि <code>D = 14 mm</code> के ड्रिल से Mild Steel में <code>V = 22 m/min</code> की कटिंग स्पीड से ड्रिल करना हो, तो Spindle RPM (N) कितना होगा? (<code>π = 22/7</code>)<br/>
              ⇒ <code>N = (22 × 1000) / ((22/7) × 14) = 22000 / 44 = <strong>500 RPM</strong></code>।
            </div>
          `
        }
      ]
    },
    {
      id: "11.2",
      title: "11.2 Allied Operations (Countersinking, Counterboring, Reaming)",
      summary: "साधारण ड्रिल के बाद फिनिशिंग: Countersinking vs Counterboring vs Spot Facing और Reaming का Clockwise नियम।",
      sections: [
        {
          heading: "ड्रिलिंग के बाद किए जाने वाले 4 प्रमुख ऑपरेशन",
          html: `
            <p>एक साधारण Twist Drill कभी भी बिल्कुल गोल और शीशे जैसा चिकना छेद नहीं बनाती (साइज थोड़ा कम-ज्यादा या खुरदुरा रहता है) — और न ही उसमें स्क्रू का सिर छिप पाता है। इसलिए ड्रिलिंग के बाद ये 4 महत्वपूर्ण क्रियाएँ की जाती हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रक्रिया (Operation)</th><th>छेद का आकार</th><th>मुख्य उद्देश्य व कोण</th></tr></thead>
                <tbody>
                  <tr><td><strong>Countersinking</strong></td><td>ऊपरी मुँह <strong>शंक्वाकार (Conical)</strong></td><td>Countersunk Screw / Rivet के सिर को सतह के बराबर बैठाने व बबर (Burr) हटाने हेतु (मानक कोण: <code>75°, 80°, 90°, 120°</code>)।</td></tr>
                  <tr><td><strong>Counterboring</strong></td><td>ऊपरी भाग <strong>बेलनाकार (Flat bottom)</strong></td><td><strong>Allen Bolt / Socket Head Screw</strong> का सिर सतह के अंदर छिपाने हेतु (गाइड के लिए Pilot लगा होता है)।</td></tr>
                  <tr><td><strong>Spot Facing</strong></td><td>सतह पर पतला गोल समतल पैड</td><td>खुरदुरी कास्टिंग/फोर्जिंग पर छेद के चारों ओर छोटा समतल स्थान बनाना ताकि नट/वॉशर सीधा बैठे।</td></tr>
                  <tr><td><strong>Reaming</strong></td><td>संपूर्ण छेद को सटीक बेलनाकार फिनिश</td><td>साइज को सटीक (<code>±0.01 mm</code>) व अंदर से चिकना बनाना (Reaming Allowance बहुत कम <strong>0.1–0.3 mm</strong> रखते हैं)।</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "Reamer चलाने के नियम (Clockwise Rule व Speed)",
          html: `
            <ul>
              <li><strong>गति व फीड:</strong> Reaming करते समय Spindle RPM ड्रिलिंग की गति से लगभग <strong>आधा (Half Speed)</strong> रखें, लेकिन फीड (Feed) थोड़ी अधिक रखें ताकि Reamer रगड़ने के बजाय साफ काटे।</li>
              <li><strong>कूलैंट/लुब्रिकेंट:</strong> स्टील के लिए Soluble Oil / Lard Oil; <strong>Cast Iron की Reaming सूखी (Dry)</strong> या हल्के केरोसिन के साथ होती है।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ Reamer का गोल्डन नियम (100% Exam Question)</div>
              <p>Hand Reamer या Machine Reamer को हमेशा केवल <strong>Clockwise (घड़ी की सुई की दिशा)</strong> में ही घुमाएँ — छेद से बाहर निकालते समय भी कभी Anti-clockwise (उल्टा) न घुमाएँ! उल्टा घुमाने पर चिप्स दाँतों के पीछे फँसकर कटिंग एज को तुरंत तोड़ देते हैं।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "11.3",
      title: "11.3 Tapping, Tap Drill Size (TDS) & Broken Tap",
      summary: "Taper/Second/Bottoming Tap सेट, चिप्स तोड़ने का नियम, Cast Iron Dry Tapping, TDS (D−P) न्यूमेरिकल व टूटा टैप निकालना।",
      sections: [
        {
          heading: "Hand Tap के 3 चरण और सही Tapping तरीका",
          html: `
            <p><strong>Tap</strong> किसी ड्रिल किए छेद के अंदरूनी भाग में चूड़ी (Internal Thread) काटने का टूल है (HSS/HCS)। एक सेट में हमेशा <strong>3 टैप</strong> क्रम से चलाए जाते हैं:</p>
            <ol>
              <li><strong>Taper (First) Tap:</strong> आगे के 6–10 थ्रेड घिसे/टेपर (~4° टेपर) — थ्रेड शुरू करने व टैप को 90° सीधा रखने हेतु।</li>
              <li><strong>Intermediate (Second) Tap:</strong> आगे के 3–4 थ्रेड टेपर (~10°) — थ्रेड को पूरी गहराई तक काटने हेतु।</li>
              <li><strong>Bottoming / Plug (Third) Tap:</strong> मात्र 1–2 थ्रेड टेपर (~20°) — <strong>Blind Hole</strong> (बंद छेद) के अंतिम तल तक पूरी थ्रेड काटने हेतु।</li>
            </ol>
            <ul>
              <li><strong>चिप्स तोड़ने का नियम:</strong> हर <strong>1/2 चक्कर आगे (Clockwise)</strong> घुमाने के बाद लगभग <strong>1/4 चक्कर पीछे (Reverse)</strong> घुमाएँ — इससे कटे चिप्स टूटकर गिर जाते हैं और टैप जाम होकर नहीं टूटता!</li>
              <li><strong>लुब्रिकेंट व टूटा टैप:</strong> Mild Steel में Lard Oil व Aluminium में Kerosene लगाएँ, पर <strong>Cast Iron की टैपिंग सूखी (Dry)</strong> करें। यदि टैप अंदर टूट जाए तो <em>Tap Extractor</em>, <em>Prick Punch</em> (धीरे चोट से घुमाना) या स्टड के लिए <em>Ezy-Out (Screw Extractor)</em> इस्तेमाल करें।</li>
            </ul>
          `
        },
        {
          heading: "Tap Drill Size (TDS) की गणना — क्यों और कैसे?",
          html: `
            <p><em>सवाल: अगर M10 (10 mm) की चूड़ी काटनी है, तो क्या 10 mm का छेद ड्रिल करेंगे?</em> → <strong>नहीं!</strong> अगर छेद पहले ही 10 mm का होगा, तो टैप धातु कहाँ काटेगा? थ्रेड के उभार बनने के लिए छेद हमेशा Major Diameter से थोड़ा छोटा होना चाहिए!</p>
            <div class="callout formula">
              <div class="callout-title">📐 Tap Drill Size (TDS) सूत्र व Solved Examples</div>
              <ul>
                <li><strong>सटीक मीट्रिक सूत्र (75% Thread depth):</strong> <code>TDS = Major Diameter (D) − Pitch (P)</code></li>
                <li><strong>त्वरित अनुमानित सूत्र:</strong> <code>TDS ≈ 0.8 × D</code></li>
                <li><strong>उदाहरण 1 (M10 × 1.5):</strong> <code>TDS = 10 − 1.5 = <strong>8.5 mm</strong></code></li>
                <li><strong>उदाहरण 2 (M16 × 2.0):</strong> <code>TDS = 16 − 2.0 = <strong>14.0 mm</strong></code></li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "11.4",
      title: "11.4 Die (बाहरी थ्रेड) व Screw Thread कोण",
      summary: "Circular Split Die (3-Screw Diestock), Die Nut का असली उपयोग और Metric/BSW/BA/Acme/Square/Buttress Thread कोण।",
      sections: [
        {
          heading: "Die (डाई) के प्रकार व बाहरी थ्रेड काटने का तरीका",
          html: `
            <p><strong>Die</strong> किसी गोल छड़ या पाइप पर बाहरी (External) थ्रेड काटने का औज़ार है जिसे <strong>Die Stock</strong> में फँसाते हैं:</p>
            <ul>
              <li><strong>Circular Split Die:</strong> इसमें एक तरफ कटाव (Split) होता है और Die Stock पर <strong>3 स्क्रू</strong> होते हैं — बीच वाला स्क्रू स्लिट को चौड़ा करता है (पहला कट हल्का लगाने हेतु) और साइड वाले दो स्क्रू डाई को दबाकर अंतिम गहराई सेट करते हैं।</li>
              <li><strong>Half Die &amp; Pipe Die:</strong> दो अलग आधे टुकड़ों में आने वाली एडजस्टेबल डाई (मोटे बोल्ट व पाइप हेतु)।</li>
              <li><strong>Die Nut (Solid Hexagonal):</strong> देखने में नट जैसी लेकिन कटिंग फ्लूट्स वाली — <strong>इसका उपयोग नई थ्रेड काटने में नहीं, बल्कि चोट खाई/जंग लगी पुरानी थ्रेड सुधारने (Reconditioning) में होता है!</strong></li>
              <li><strong>जरूरी टिप:</strong> थ्रेड शुरू करने से पहले छड़ के सिरे पर <strong>45° Chamfer</strong> फाइल कर लें ताकि डाई बिना फिसले आसानी से चढ़ सके।</li>
            </ul>
          `
        },
        {
          heading: "प्रमुख Screw Threads व उनके मानक कोण (Exam Table)",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Thread प्रकार</th><th>कोण</th><th>मुख्य उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>Metric (ISO V-Thread)</strong></td><td><strong>60°</strong></td><td>भारत में मानक नट-बोल्ट व फास्टनर्स</td></tr>
                  <tr><td><strong>BSW / BSP</strong></td><td><strong>55°</strong></td><td>ब्रिटिश बोल्ट (BSW) व पाइप फिटिंग (BSP)</td></tr>
                  <tr><td><strong>BA (British Association)</strong></td><td><strong>47.5°</strong></td><td>घड़ी, इलेक्ट्रॉनिक्स, छोटे इंस्ट्रूमेंट स्क्रू</td></tr>
                  <tr><td><strong>Acme Thread</strong></td><td><strong>29°</strong></td><td>लेथ मशीन का <strong>Lead Screw</strong> (मजबूत व Half-nut आसानी से जुड़ता है)</td></tr>
                  <tr><td><strong>Square Thread</strong></td><td><strong>90°</strong></td><td>स्क्रू जैक, बेंच वाइस स्पिंडल (न्यूनतम घर्षण, भारी भार)</td></tr>
                  <tr><td><strong>Buttress Thread</strong></td><td><strong>45°</strong></td><td>केवल एक दिशा में भारी भार (Quick release vice, तोप/प्रेस)</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout tip">
              <div class="callout-title">📐 Pitch बनाम Lead (Multi-start Threads)</div>
              <p>Single-start थ्रेड में <code>Lead = Pitch</code> होता है; जबकि Double-start में <code>Lead = 2 × Pitch</code> (तेज़ी से कसने-खोलने हेतु, जैसे बोतल का ढक्कन या प्रेस स्क्रू)।</p>
            </div>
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
  summary: "Grinding Wheel मार्किंग कोड, Abrasives (Al₂O₃ vs SiC), Glazing/Loading/Dressing, Scraping, Limits/Tolerance/Fits (Hole Basis) व सभी Gauges.",
  sections: [
    {
      heading: "12.1 Grinding Wheel — Abrasives, Bond, Grade व Defects",
      html: `
        <div class="non-exam-detail">
          <p><strong>Grinding:</strong> अपघर्षक कणों (Abrasives) से बने घूमते व्हील द्वारा बहुत सूक्ष्म चिप्स के रूप में धातु हटाकर उच्च फिनिश (Surface finish) व सटीक साइज प्राप्त करने की क्रिया।</p>
          <ul>
            <li><strong>Abrasives (अपघर्षक):</strong> <strong>Aluminium Oxide (Al₂O₃ — कोड 'A')</strong> का उपयोग उच्च तनन सामर्थ्य वाली धातुओं (Mild Steel, HSS, Alloy Steel) के लिए; <strong>Silicon Carbide (SiC — कोड 'C')</strong> का उपयोग भंगुर व कम तनन सामर्थ्य धातुओं (Cast Iron, Brass, Copper, Carbide) के लिए।</li>
            <li><strong>Bond (बाँधने वाला पदार्थ):</strong> <em>Vitrified (V)</em> (सबसे आम, पानी/एसिड से प्रभावित नहीं), <em>Resinoid (B)</em> (तेज गति व कट-ऑफ व्हील), <em>Rubber (R)</em> (पतले व लचीले व्हील)।</li>
            <li><strong>Grade (बाँध की ताकत):</strong> A से Z — A–H (Soft), I–P (Medium), Q–Z (Hard)। <strong>नियम:</strong> <em>कठोर धातु के लिए Soft Wheel और नरम धातु के लिए Hard Wheel</em> चुनते हैं!</li>
            <li><strong>Pedestal Grinder सुरक्षा:</strong> Tool rest और व्हील के बीच का गैप <strong>2 mm से 3 mm</strong> से अधिक नहीं होना चाहिए।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: Glazing, Loading, Dressing &amp; Truing</div>
          <ul>
            <li><strong>Glazing:</strong> व्हील के कण घिसकर चिकने व शीशे जैसे चमकदार हो जाना (कटाई बंद)।</li>
            <li><strong>Loading:</strong> नरम धातु (Aluminium/Lead) के कण व्हील के छिद्रों में फँस जाना।</li>
            <li><strong>Dressing:</strong> <em>Diamond Dresser</em> या Star Dresser से ग्लैज़्ड/लोडेड परत हटाकर नए तेज कण उजागर करना।</li>
            <li><strong>Truing:</strong> व्हील के आकार को बिल्कुल गोल व अक्ष के समानांतर (Concentric) करना।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "12.2 Scraping (स्क्रैपिंग) — समतलता फिनिशिंग",
      html: `
        <div class="non-exam-detail">
          <p>मशीनिंग के बाद उच्च बिंदुओं (High spots) को हाथ से <strong>Scraper</strong> (पुरानी घिसी फाइल या टूल स्टील से बना) द्वारा खुरचकर बेयरिंग सतह या मशीन गाइडवे को बिल्कुल समतल बनाना <strong>Scraping</strong> कहलाता है।</p>
          <ul>
            <li><strong>प्रकार:</strong> <em>Flat Scraper</em> (सपाट सतह), <em>Half-Round Scraper</em> (बेलनाकार बुश बेयरिंग के अंदर), <em>Triangular Scraper</em> (छोटे गोल छिद्रों के किनारों से Burr हटाने हेतु)।</li>
            <li><strong>जाँच विधि:</strong> Surface Plate पर हल्का <strong>Prussian Blue</strong> लगाकर जॉब को रगड़ते हैं — जो नीले धब्बे (High spots) दिखते हैं उन्हें स्क्रैपर से खुरचा जाता है।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "12.3 Limits, Fits, Tolerance & Interchangeability",
      html: `
        ${window.ITI_DIAGRAMS.limits_fits}
        <div class="non-exam-detail">
          <ul>
            <li><strong>Interchangeability (परिवर्तनशीलता):</strong> बड़े पैमाने पर उत्पादन (Mass production) में बिना अतिरिक्त फाइलिंग किए किसी भी पुर्जे को दूसरे समान पुर्जे से बदल सकना।</li>
            <li><strong>Basic Size, Limits &amp; Tolerance:</strong> ड्राइंग का मानक साइज = Basic Size। स्वीकृत अधिकतम व न्यूनतम साइज = Upper Limit व Lower Limit। इन दोनों का अंतर = <strong>Tolerance (हमेशा धनात्मक)</strong>।</li>
            <li><strong>Deviation:</strong> Limit और Basic Size का बीजगणितीय अंतर (Fundamental Deviation अक्षरों से दर्शाते हैं: Hole के लिए Capital <strong>A–ZC</strong>, Shaft के लिए Small <strong>a–zc</strong>)।</li>
            <li><strong>Hole Basis System (H):</strong> होल का साइज (Lower deviation = 0) स्थिर रखकर शाफ्ट के साइज बदलकर विभिन्न Fits प्राप्त किए जाते हैं (सबसे अधिक प्रचलित)।</li>
            <li><strong>3 प्रकार के Fits:</strong> (1) <em>Clearance Fit</em> (हमेशा ढीलापन — होल शाफ्ट से बड़ा), (2) <em>Interference Fit</em> (शाफ्ट होल से बड़ा — प्रेस/श्रिंक फिट), (3) <em>Transition Fit</em> (बीच की स्थिति — हल्का क्लियरेंस या हल्का इंटरफेरेंस, जैसे Locating dowel pin)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "12.4 Inspection & Limit Gauges (गेज)",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Gauge का नाम</th><th>मुख्य उपयोग व पहचान</th></tr></thead>
            <tbody>
              <tr><td><strong>Feeler Gauge</strong></td><td>दो मिलने वाले पुर्जों के बीच संकीर्ण गैप (Clearance, जैसे स्पार्क प्लग, वाल्व) मापने हेतु (Spring steel पत्तियाँ)।</td></tr>
              <tr><td><strong>Screw Pitch Gauge</strong></td><td>थ्रेड की पिच (mm या TPI) जाँचने हेतु।</td></tr>
              <tr><td><strong>Radius / Fillet Gauge</strong></td><td>आंतरिक व बाहरी गोलाई (Convex/Concave radius) जाँचने हेतु।</td></tr>
              <tr><td><strong>Go / No-Go Plug Gauge</strong></td><td><strong>होल (Hole)</strong> की सटीकता जांचने हेतु (Go सिरा लंबा व अंदर जाए; No-Go छोटा व लाल रंग का, अंदर न जाए)।</td></tr>
              <tr><td><strong>Snap / Ring Gauge</strong></td><td><strong>शाफ्ट (External Diameter)</strong> की Limit जाँचने हेतु (No-Go सिरे पर लाल निशान/ग्रूव)।</td></tr>
              <tr><td><strong>Telescopic &amp; Small Hole Gauge</strong></td><td>Indirect माप (8–150 mm छिद्र हेतु Telescopic; &lt;12.7 mm हेतु Small Hole) — माप Micrometer पर पढ़ी जाती है।</td></tr>
              <tr><td><strong>Slip Gauges (Johansson)</strong></td><td>सबसे सटीक मानक गेज (Calibration/Sine Bar हेतु) — इन्हें <strong>Wringing</strong> विधि से आपस में जोड़ा जाता है।</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "12.1",
      title: "12.1 Grinding Wheel — Abrasives, Bond, Grade व Defects",
      summary: "Al₂O₃ vs SiC, Vitrified/Resinoid Bond, Hard vs Soft Wheel नियम, Tool Rest गैप (2–3 mm) और Glazing/Loading/Dressing/Truing।",
      sections: [
        {
          heading: "Grinding Wheel का चयन व सुरक्षा",
          html: `
            <ul>
              <li><strong>Abrasives (अपघर्षक कण):</strong> <strong>Aluminium Oxide (Al₂O₃ — कोड 'A')</strong> उच्च तनन सामर्थ्य धातुओं (Mild Steel, HSS, Alloy Steel) के लिए; <strong>Silicon Carbide (SiC — कोड 'C')</strong> कम तनन सामर्थ्य व भंगुर धातुओं (Cast Iron, Brass, Copper, Carbide) के लिए।</li>
              <li><strong>Bond (कणों को बाँधने वाला):</strong> <em>Vitrified (V)</em> (सबसे आम), <em>Resinoid (B)</em> (तेज गति व कट-ऑफ व्हील), <em>Rubber (R)</em> (पतले व्हील)।</li>
              <li><strong>Grade (A से Z):</strong> A–H (Soft), I–P (Medium), Q–Z (Hard)। <strong>विपरीत नियम:</strong> <em>कठोर धातु की ग्राइंडिंग के लिए Soft Wheel और नरम धातु के लिए Hard Wheel</em> चुनें (ताकि कठोर धातु पर घिसे हुए कण जल्दी गिरकर नए तेज कण निकलें)!</li>
              <li><strong>Pedestal Grinder सुरक्षा:</strong> Tool rest और व्हील के बीच का गैप <strong>2 mm से 3 mm</strong> रखें (वरना छोटा जॉब अंदर खिंचकर व्हील तोड़ सकता है!)।</li>
              <li><strong>BIS Grinding Wheel Marking Code (उदा. <code>51 A 46 L 5 V 23</code>):</strong>
                <ul>
                  <li><code>51</code> = Manufacturer Prefix | <code>A</code> = Abrasive (Al₂O₃) | <code>46</code> = Grain Size (Coarse 10–24, Medium 30–60, Fine 80–180)</li>
                  <li><code>L</code> = Grade (Medium) | <code>5</code> = Structure (Dense 1–8, Open 9–16) | <code>V</code> = Bond (Vitrified) | <code>23</code> = Manufacturer Suffix।</li>
                </ul>
              </li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 4 मुख्य शब्द (Exam Guarantee!)</div>
              <ul>
                <li><strong>Glazing:</strong> कण घिसकर चिकने/चमकदार हो जाना (कटाई बंद)।</li>
                <li><strong>Loading:</strong> नरम धातु (Aluminium/Lead) के कण व्हील के छिद्रों में भर जाना।</li>
                <li><strong>Dressing:</strong> Diamond / Star Dresser से ऊपरी चिकनी/लोडेड परत हटाकर नए तेज कण निकालना।</li>
                <li><strong>Truing:</strong> व्हील को बिल्कुल गोल और स्पिंडल के केंद्र (Concentric) में लाना।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "12.2",
      title: "12.2 Scraping (स्क्रैपिंग) — समतलता व बेयरिंग फिनिश",
      summary: "Scraping क्यों करते हैं (Oil pockets), Flat/Half-Round/Triangular Scraper और Prussian Blue हाई-स्पॉट टेस्ट।",
      sections: [
        {
          heading: "Scraping क्यों और कौन-से Scrapers से करते हैं?",
          html: `
            <p>फाइलिंग, प्लानिंग या मशीनिंग के बाद भी सतह पर सूक्ष्म ऊँचे बिंदु (High spots) रह जाते हैं। इन्हें हाथ से <strong>Scraper</strong> (पुरानी घिसी फाइल या टूल स्टील से बना) द्वारा खुरचकर बेयरिंग पॉकेट व बिल्कुल समतल मशीन गाइडवे बनाने की क्रिया <strong>Scraping</strong> कहलाती है। इससे बनने वाले सूक्ष्म गड्ढे चिकनाई (Lubricating Oil) को रोककर घिसाव कम करते हैं!</p>
            <ul>
              <li><strong>Flat Scraper:</strong> सपाट मशीन बेड व सरफेस प्लेट को समतल करने हेतु (आगे का हिस्सा हल्का मुड़ा व ग्राइंड किया हुआ)।</li>
              <li><strong>Half-Round Scraper:</strong> बेलनाकार बुश या स्प्लिट बेयरिंग के अंदरूनी गोल हिस्से को फिट करने हेतु।</li>
              <li><strong>Triangular Scraper:</strong> छोटे गोल छिद्रों के तेज किनारों से Burr हटाने व छोटे बुश स्क्रैप करने हेतु।</li>
            </ul>
          `
        },
        {
          heading: "Prussian Blue से High Spots जाँचने की विधि (Spotting Test)",
          html: `
            <ol>
              <li>मास्टर Surface Plate पर बेहद पतली <strong>Prussian Blue</strong> की परत फैलाएँ।</li>
              <li>अब जॉब को प्लेट पर रखकर हल्के से आगे-पीछे रगड़ें — केवल जो हिस्से सबसे ऊँचे (High spots) होंगे, उन्हीं पर नीला रंग लगेगा।</li>
              <li>जॉब को वाइस में बाँधकर <strong>केवल उन्हीं नीले धब्बों</strong> को स्क्रैपर से खुरचें और यह प्रक्रिया तब तक दोहराएँ जब तक पूरे क्षेत्र (1 वर्ग इंच = 25×25 mm) में एकसमान बारीक बिंदु (Bearing Spots) न दिखने लगें!</li>
            </ol>
            <div class="callout tip">
              <div class="callout-title">🎓 स्क्रैपिंग की गुणवत्ता पहचान</div>
              <p>वर्कशॉप में अच्छी स्क्रैप की गई सतह पर प्रति <code>25 × 25 mm</code> क्षेत्र में लगभग <strong>20 से 25 समान वितरित बिंदु</strong> मिलते हैं।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "12.3",
      title: "12.3 Limits, Fits, Tolerance & Interchangeability (Solved Examples)",
      summary: "Basic Size, Unilateral vs Bilateral Tolerance, Hole Basis System (H), 3 Fits (Clearance/Interference/Transition) व 2 हल सवाल।",
      sections: [
        {
          heading: "Limits, Tolerance, Hole Basis System व 3 Fits",
          html: `
            ${window.ITI_DIAGRAMS.limits_fits}
            <ul>
              <li><strong>Interchangeability (परिवर्तनशीलता):</strong> मास प्रोडक्शन में किसी भी खराब पुर्जे को बिना अतिरिक्त फाइलिंग के दूसरे नए पुर्जे से सीधे बदल सकना (नट-बोल्ट, बियरिंग इसके बेहतरीन उदाहरण हैं)।</li>
              <li><strong>Tolerance:</strong> स्वीकृत अधिकतम साइज (Upper Limit) और न्यूनतम साइज (Lower Limit) का अंतर — यह <strong>हमेशा धनात्मक (Positive)</strong> होता है। जब छूट केवल एक तरफ दी जाए (<code>25.00 +0.04 / −0.00</code>) तो <em>Unilateral Tolerance</em>; जब दोनों तरफ हो (<code>25.00 ± 0.02</code>) तो <em>Bilateral Tolerance</em>।</li>
              <li><strong>Hole Basis System (H):</strong> होल का Lower Deviation <code>0</code> स्थिर रखकर शाफ्ट का साइज बदलकर अलग-अलग Fit बनाए जाते हैं (सबसे ज्यादा प्रचलित क्योंकि होल बनाने वाले Drill/Reamer मानक साइज के होते हैं!)।</li>
              <li><strong>3 प्रमुख Fits:</strong> <strong>Clearance Fit</strong> (होल हमेशा बड़ा — पिस्टन व सिलेंडर, स्लाइडिंग बुश), <strong>Interference Fit</strong> (शाफ्ट हमेशा बड़ा — रेल पहिये का धुरा, प्रेस/श्रिंक फिट), <strong>Transition Fit</strong> (हल्का क्लियरेंस या हल्का इंटरफेरेंस — लोकेटिंग <em>Dowel Pin</em>)।</li>
            </ul>
          `
        },
        {
          heading: "Solved Numericals (Tolerance व Maximum Clearance)",
          html: `
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण 1: Tolerance निकालें (साइज = <code>25.00 ± 0.04 mm</code>)</div>
              <p>Upper Limit = <code>25.04 mm</code> | Lower Limit = <code>24.96 mm</code><br/>
              ⇒ <strong>Tolerance = 25.04 − 24.96 = <code>0.08 mm</code></strong>।</p>
            </div>
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण 2: Minimum व Maximum Clearance निकालें</div>
              <p>मान लें Hole = <code>30.00 +0.05 / −0.00 mm</code> (30.00 से 30.05) और Shaft = <code>30.00 −0.02 / −0.06 mm</code> (29.94 से 29.98):<br/>
              • <strong>Maximum Clearance</strong> = Max Hole − Min Shaft = <code>30.05 − 29.94 = <strong>0.11 mm</strong></code><br/>
              • <strong>Minimum Clearance</strong> = Min Hole − Max Shaft = <code>30.00 − 29.98 = <strong>0.02 mm</strong></code> (दोनों मान धनात्मक हैं ⇒ यह <strong>Clearance Fit</strong> है!)।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "12.4",
      title: "12.4 Inspection & Limit Gauges (Taylor's Principle व Wringing)",
      summary: "Feeler, Pitch, Radius, Go/No-Go Plug vs Snap/Ring Gauge (पहचान), Telescopic व Slip Gauges (Wringing व Grades)।",
      sections: [
        {
          heading: "प्रमुख Gauges व Go / No-Go की पहचान",
          html: `
            <p>बड़े कारखानों में हर पुर्जे को Micrometer से मापने में समय लगता है — इसलिए कम समय में केवल <em>Pass/Fail</em> जाँच करने के लिए <strong>Limit Gauges (Go / No-Go)</strong> उपयोग होते हैं। पहचान के लिए <strong>Go सिरा लंबा</strong> होता है (होल/शाफ्ट में जाना चाहिए), जबकि <strong>No-Go सिरा छोटा व लाल रंग (Red Band)</strong> से चिह्नित होता है (नहीं जाना चाहिए!)।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Gauge</th><th>किसकी जाँच करता है?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Feeler Gauge</strong></td><td>दो मिलने वाले पुर्जों के बीच संकीर्ण गैप (Clearance — जैसे वाल्व टैपेट, स्पार्क प्लग)।</td></tr>
                  <tr><td><strong>Screw Pitch Gauge</strong></td><td>थ्रेड की पिच (mm या TPI) की पहचान।</td></tr>
                  <tr><td><strong>Radius / Fillet Gauge</strong></td><td>अंदरूनी (Concave) व बाहरी (Convex) गोलाई।</td></tr>
                  <tr><td><strong>Go / No-Go Plug Gauge</strong></td><td><strong>होल (Internal Hole)</strong> की सीमा (Go अंदर जाए; No-Go न जाए)।</td></tr>
                  <tr><td><strong>Snap / Ring Gauge</strong></td><td><strong>शाफ्ट (External Dia)</strong> की Limit जाँचने हेतु।</td></tr>
                  <tr><td><strong>Telescopic &amp; Small Hole Gauge</strong></td><td>अंदरूनी छिद्र की Indirect माप (रीडिंग बाहर निकालकर Micrometer से पढ़ते हैं)।</td></tr>
                  <tr><td><strong>Slip Gauges (Johansson)</strong></td><td>अति-सटीक कैलिब्रेशन ब्लॉक (इन्हें जोड़ने की विधि नीचे देखें)।</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "Taylor's Principle, Wringing व Slip Gauge Grades",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा के 3 अचूक प्रश्न (Chapter 12)</div>
              <ul>
                <li><strong>Taylor's Principle (Limit Gauges):</strong> <em>GO Gauge</em> एक ही बार में सभी अधिकतम सामग्री सीमाएँ (Size + Form + Alignment) पूरे हिस्से में चेक करता है; जबकि <em>NO-GO Gauge</em> केवल एक बार में एक ही डायमेंशन (Size) को चेक करता है।</li>
                <li><strong>Wringing (रिंगिंग):</strong> दो Slip Gauges की दर्पण-समान सतहों को आपस में हल्का दबाकर व घुमाकर (Slide &amp; Twist) जोड़ने से वे वायुमंडलीय दाब व आणविक आकर्षण से आपस में चिपक जाते हैं — इसी को <em>Wringing</em> कहते हैं।</li>
                <li><strong>Slip Gauge Grades:</strong> <strong>Grade 00</strong> (Reference लैब), <strong>Grade 0</strong> (Inspection/Calibration), <strong>Grade I</strong> (Tool Room), <strong>Grade II</strong> (Workshop उपयोग)।</li>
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
  summary: "Centre Lathe के भाग व Specification, 3-Jaw vs 4-Jaw Chuck, Turning Operations, Taper सूत्र (tan α/2), Bearings, Fasteners व Preventive Maintenance.",
  sections: [
    {
      heading: "13.1 Centre Lathe के मुख्य भाग व Specification",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/centre_lathe.jpg", "चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक")}
        <div class="non-exam-detail">
          <p><strong>Lathe (खराद मशीन):</strong> इसे <em>"Mother of all Machine Tools"</em> कहा जाता है। इसमें जॉब (Workpiece) घूमता है और सिंगल-पॉइंट कटिंग टूल (HSS/Carbide) को फीड देकर बेलनाकार, शंक्वाकार या थ्रेडेड सतहें बनाई जाती हैं।</p>
          <ul>
            <li><strong>Lathe की Specification (साइज):</strong> (1) Height of Centres (बेड से केंद्र की ऊँचाई), (2) दो केंद्रों के बीच की अधिकतम दूरी (Length of job), (3) Swing Diameter over Bed (बेड पर घूमने वाला अधिकतम व्यास), (4) Bed की कुल लंबाई।</li>
            <li><strong>मुख्य भाग:</strong>
              <ul>
                <li><em>Bed:</em> Close-grained Cast Iron (कंपन सोखने व उच्च Compressive strength हेतु); ऊपर Inverted V व Flat Ways।</li>
                <li><em>Headstock:</em> बाएँ सिरे पर स्थित; इसमें Hollow Spindle, All-Geared या Belt Pulley स्पीड ड्राइव होती है।</li>
                <li><em>Tailstock:</em> दाएँ सिरे पर स्थित; लंबे जॉब को Dead/Revolving Centre से सहारा देना, ड्रिलिंग/रीमिंग करना व <strong>Tailstock Set-over विधि से Taper Turning</strong> करना (Morse Taper बोर)।</li>
                <li><em>Carriage:</em> इसमें <strong>Saddle (H-आकार), Cross Slide, Compound Rest (कोणीय स्लाइड — तेज टेपर काटने हेतु), Tool Post और Apron</strong> शामिल होते हैं।</li>
                <li><em>Lead Screw &amp; Feed Rod:</em> थ्रेड काटने हेतु <strong>Lead Screw (Acme Thread — 29°)</strong> और सामान्य ऑटोमैटिक फीड हेतु Feed Rod।</li>
              </ul>
            </li>
          </ul>
        </div>
      `
    },
    {
      heading: "13.2 Work Holding (3-Jaw vs 4-Jaw Chuck) व Turning Operations",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>विशेषता</th><th>3-Jaw Chuck (Universal / Self-Centering)</th><th>4-Jaw Chuck (Independent Chuck)</th></tr></thead>
            <tbody>
              <tr><td><strong>जबड़ों की चाल</strong></td><td>Scroll plate व Crown wheel से तीनों जबड़े <strong>एक साथ</strong> चलते हैं</td><td>प्रत्येक जबड़ा अपने स्क्रू से <strong>अलग-अलग</strong> चलता है</td></tr>
              <tr><td><strong>जॉब प्रकार</strong></td><td>गोल व षट्कोणीय (Regular) जॉब तेज़ी से पकड़ना</td><td>अनियमित, वर्गाकार (Square), Eccentric व भारी जॉब</td></tr>
              <tr><td><strong>सटीकता (Accuracy)</strong></td><td>कम (घिसने पर रन-आउट बढ़ता है)</td><td>उच्चतम (Surface gauge / DTI से True किया जाता है)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="non-exam-detail">
          <ul>
            <li><strong>Facing:</strong> जॉब के सिरे को केंद्र तक समतल करना (Tool की ऊँचाई बिल्कुल Centre height पर होनी चाहिए वरना बीच में पिप/उभार रह जाता है!)।</li>
            <li><strong>Plain / Step Turning:</strong> जॉब के बाहरी व्यास को कम करना या विभिन्न व्यास के स्टेप्स बनाना।</li>
            <li><strong>Knurling:</strong> अच्छी पकड़ (Grip) के लिए सतह पर हीरे (Diamond) या सीधी रेखा का पैटर्न उभारना (बिना कटिंग के <strong>Pressing</strong> क्रिया — धीमी गति व अधिक कूलैंट)।</li>
            <li><strong>Chamfering &amp; Grooving:</strong> तीखे किनारों को 45° बेवेल करना (Chamfering); Parting tool से खाँचा या जॉब को काटकर अलग करना।</li>
            <li><strong>Taper Turning की 4 विधियाँ:</strong> Compound Rest Swivel (छोटे व तीखे टेपर), Tailstock Set-over (लंबे व हल्के टेपर), Taper Turning Attachment, Form Tool।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Taper Turning का प्रमुख सूत्र</div>
          <code>tan(α/2) = (D − d) / (2 × L)</code> &nbsp;|&nbsp; जहाँ D = बड़ा व्यास, d = छोटा व्यास, L = टेपर लंबाई, α/2 = Half Taper Angle (Compound rest सेटिंग कोण)।
        </div>
      `
    },
    {
      heading: "13.3 Fasteners, Keys, Dowels व Bearings",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Dowel Pin:</strong> असेंबली में दो भागों के छेदों की सटीक स्थिति (Location/Alignment) बनाए रखने हेतु।</li>
            <li><strong>Keys (चाबियाँ):</strong> शाफ्ट और पुल्ली/गियर के बीच टॉर्क ट्रांसमिट करने हेतु (<em>Sunk Key, Feather Key, Gib-head Key, Woodruff Key</em> — टेपर शाफ्ट में अर्ध-वृत्ताकार)।</li>
            <li><strong>Washers &amp; Locking Devices:</strong> Lock Nut, Castle Nut + Split Pin, Spring Washer, Tab Washer — कंपन से नट को ढीला होने से रोकते हैं।</li>
            <li><strong>Bearings:</strong> Friction/Sliding (Bush bearing) तथा Anti-Friction (Ball bearing — हल्का/मध्यम रेडियल भार; Roller/Tapered Roller — भारी रेडियल व थ्रस्ट भार)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "13.4 मशीन रखरखाव (Maintenance) व स्नेहन (Lubrication)",
      html: `
        <div class="callout exam">
          <div class="callout-title">🎯 Maintenance प्रकार व Availability सूत्र (Exam Points!)</div>
          <ul>
            <li><strong>Preventive Maintenance:</strong> मशीन खराब होने से <em>पहले</em> नियमित निरीक्षण, सफाई, ऑयलिंग व समय पर पार्ट बदलना (ब्रेकडाउन रोकना)।</li>
            <li><strong>Breakdown (Corrective) Maintenance:</strong> मशीन खराब होने के <em>बाद</em> मरम्मत करना (उत्पादन रुकता है)।</li>
            <li><strong>Predictive Maintenance:</strong> कंपन, तापमान व आवाज़ की निगरानी से खराबी का पूर्वानुमान लगाना।</li>
            <li><strong>Availability %:</strong> <code>(Actual Running Hours / Available Hours) × 100</code> (उदा. 20 घंटे में से 15 घंटे चली ⇒ <strong>75%</strong>)।</li>
          </ul>
        </div>
        <div class="non-exam-detail">
          <ul>
            <li><strong>Lubrication (स्नेहन) का उद्देश्य:</strong> घर्षण (Friction), घिसाव (Wear) और गर्मी कम करना तथा जंग से बचाना।</li>
            <li><strong>Lubricants के 3 प्रकार:</strong> Liquid (Mineral/Synthetic Oils — स्पिंडल व गियर बॉक्स), Semi-solid (Grease — बेयरिंग व धीमी गति), Solid (Graphite, MoS₂ — अत्यधिक उच्च तापमान/दबाव)।</li>
            <li><strong>ओइलिंग प्रतीक (BIS):</strong> Daily (रोज़ाना) = वृत्त (Circle); Weekly = त्रिभुज; Monthly = वर्ग।</li>
          </ul>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "13.1",
      title: "13.1 Centre Lathe के भाग व Specification",
      summary: "Mother of Machine Tools, Swing vs Centre Height (4 Specification बिंदु), Cast Iron Bed, Headstock, Tailstock, Carriage व Acme Lead Screw।",
      sections: [
        {
          heading: "Lathe क्या है और इसका Size (Specification) कैसे नापते हैं?",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/centre_lathe.jpg", "चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक")}
            <p><strong>Lathe (खराद मशीन)</strong> को <em>"Mother of all Machine Tools"</em> (सभी मशीनों की जननी) कहते हैं — क्योंकि इसमें जॉब घूमता है और कटिंग टूल को आगे बढ़ाकर बेलनाकार टर्निंग, फेसिंग, टेपर, थ्रेडिंग, ड्रिलिंग व बोरिंग लगभग हर ऑपरेशन किया जा सकता है।</p>
            <p><strong>Lathe की Specification (मशीन का साइज बताने के 4 मुख्य बिंदु):</strong></p>
            <ol>
              <li><strong>Height of Centres (C):</strong> लेथ बेड से स्पिंडल के केंद्र तक की ऊँचाई।</li>
              <li><strong>Swing Diameter over Bed:</strong> बेड के ऊपर बिना टकराए घूम सकने वाले जॉब का अधिकतम व्यास (<code>Swing = 2 × Height of Centres</code>)।</li>
              <li><strong>Admit Between Centres (ABC):</strong> Headstock और Tailstock के दोनों केंद्रों के बीच समा सकने वाली अधिकतम जॉब लंबाई।</li>
              <li><strong>Length of Bed:</strong> लेथ बेड की कुल लंबाई।</li>
            </ol>
          `
        },
        {
          heading: "Centre Lathe के 5 मुख्य भाग व उनके कार्य",
          html: `
            <ul>
              <li><strong>1. Bed (बेड):</strong> पूरी मशीन की नींव — <strong>Close-grained Cast Iron</strong> से बनता है क्योंकि यह कंपन (Vibration) सोखता है और इसकी Compressive Strength बहुत अधिक होती है। ऊपर सटीक Inverted-V व Flat गाइडवे बने होते हैं।</li>
              <li><strong>2. Headstock (हेडस्टॉक):</strong> बेड के बाएँ सिरे पर स्थिर बॉक्स — इसमें खोखला स्पिंडल (लंबी छड़ पास करने हेतु) और स्पीड बदलने का गियर/पुल्ली सिस्टम होता है।</li>
              <li><strong>3. Tailstock (टेलस्टॉक):</strong> बेड के दाएँ सिरे पर खिसकने वाला भाग — लंबे जॉब को Dead/Revolving Centre से सहारा देना, ड्रिलिंग/रीमिंग के लिए ड्रिल पकड़ना (<strong>Morse Taper</strong> बोर) और <strong>Set-over विधि से हल्का Taper Turning</strong> करना।</li>
              <li><strong>4. Carriage (कैरिज):</strong> यह कटिंग टूल को पकड़कर चलाता है। इसमें 5 उप-भाग होते हैं — <em>Saddle (H-आकार)</em>, <em>Cross Slide</em> (व्यास व फेसिंग चाल), <em>Compound Rest</em> (कोण पर सेट होकर तेज टेपर काटने हेतु), <em>Tool Post</em> और <em>Apron</em>।</li>
              <li><strong>5. Lead Screw vs Feed Rod:</strong> केवल <strong>थ्रेड (चूड़ी) काटने के लिए Lead Screw (Acme Thread — 29°)</strong> का उपयोग होता है; सामान्य ऑटोमैटिक टर्निंग फीड देने के लिए Feed Rod उपयोग होती है (ताकि Lead Screw की सटीक थ्रेड घिसे नहीं!)।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "13.2",
      title: "13.2 3-Jaw vs 4-Jaw Chuck, Turning Ops & Taper सूत्र",
      summary: "Self-Centering vs Independent Chuck, Facing Centre Height नियम, Knurling (Pressing), Taper की 4 विधियाँ व solved numericals।",
      sections: [
        {
          heading: "3-Jaw बनाम 4-Jaw Chuck व प्रमुख Turning Operations",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>विशेषता</th><th>3-Jaw (Universal / Self-Centering)</th><th>4-Jaw (Independent Chuck)</th></tr></thead>
                <tbody>
                  <tr><td>जबड़ों की चाल</td><td>अंदर की Scroll Plate व Crown Wheel से तीनों <strong>एक साथ</strong> चलते हैं</td><td>प्रत्येक जबड़ा अपने अलग स्क्रू से <strong>स्वतंत्र रूप से</strong> चलता है</td></tr>
                  <tr><td>जॉब प्रकार</td><td>गोल व षट्कोणीय (Regular) जॉब तेज़ी से पकड़ने हेतु</td><td>चौकोर, अनियमित, Eccentric (उत्केंद्र) व भारी जॉब हेतु</td></tr>
                  <tr><td>सटीकता</td><td>कम (स्क्रॉल घिसने पर हल्का run-out आता है)</td><td>उच्चतम (Surface Gauge / DTI से बिल्कुल True किया जाता है)</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Facing (फेसिंग):</strong> जॉब के सिरे को बिल्कुल समतल व लंबाई में सही करना। टूल की नोक ठीक <strong>Centre Height</strong> पर होनी चाहिए — ऊपर या नीचे होने पर केंद्र पर छोटा उभार (<strong>Pip</strong>) छूट जाता है या टूल की नोक टूट सकती है!</li>
              <li><strong>Plain / Step Turning:</strong> जॉब का बाहरी व्यास कम करना या अलग-अलग व्यास के स्टेप बनाना।</li>
              <li><strong>Knurling (नर्लिंग):</strong> हाथ की अच्छी पकड़ (Grip) के लिए सतह पर हीरे (Diamond) या सीधी लाइनों का उभरा पैटर्न बनाना — ध्यान दें: यह धातु काटने की नहीं बल्कि <strong>दबाव से उभारने (Pressing)</strong> की क्रिया है (धीमी स्पिंडल गति व भरपूर कूलैंट के साथ)।</li>
              <li><strong>Chamfering &amp; Parting Off:</strong> तेज किनारों को 45° पर काटना (Chamfering); Parting tool से ग्रूव काटकर जॉब को छड़ से अलग करना।</li>
            </ul>
          `
        },
        {
          heading: "Taper Turning की 4 विधियाँ व Solved Numericals",
          html: `
            <p>बेलनाकार जॉब के व्यास को लंबाई के साथ एकसमान दर से कम-ज्यादा करना (शंक्वाकार बनाना) <strong>Taper Turning</strong> है। लेथ पर इसकी <strong>4 विधियाँ</strong> हैं:</p>
            <ol>
              <li><strong>Compound Rest Swivel Method:</strong> छोटे और अधिक कोण वाले (Steep) टेपर — हाथ से फीड देकर।</li>
              <li><strong>Tailstock Set-over Method:</strong> बहुत लंबे व हल्के कोण (≤8°) वाले बाहरी टेपर — ऑटोमैटिक फीड से।</li>
              <li><strong>Taper Turning Attachment Method:</strong> आंतरिक व बाहरी दोनों टेपर तेज़ी से डुप्लिकेट करने हेतु।</li>
              <li><strong>Form Tool Method:</strong> बहुत छोटे टेपर (जैसे Chamfer) एक ही प्लंज में काटने हेतु।</li>
            </ol>
            <div class="callout formula">
              <div class="callout-title">📐 Taper सूत्र व हल उदाहरण</div>
              <ul>
                <li><strong>Compound Rest कोण सूत्र:</strong> <code>tan(α/2) = (D − d) / (2 × L)</code><br/>
                <em>उदाहरण:</em> यदि <code>D = 40 mm</code>, <code>d = 20 mm</code>, और टेपर लंबाई <code>L = 100 mm</code> हो ⇒ <code>tan(α/2) = (40 − 20) / (2 × 100) = 20 / 200 = <strong>0.10</strong></code> (लगभग <code>5.7°</code> पर सेट करें)।</li>
                <li><strong>Tailstock Set-over सूत्र:</strong> <code>Set-over = [(D − d) / 2] × (Total Job Length / Taper Length)</code>।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "13.3",
      title: "13.3 Fasteners, Keys, Dowel Pins व Bearings",
      summary: "Dowel Pin (Alignment), 4 Keys (Sunk/Feather/Gib/Woodruff), Nut Locking Devices व Ball/Roller Bearings तुलना।",
      sections: [
        {
          heading: "Fasteners, Dowel Pins, Keys और Locking Devices",
          html: `
            <ul>
              <li><strong>Dowel Pin:</strong> दो पार्ट्स को खोलने के बाद दोबारा जोड़ते समय छेदों को बिल्कुल सटीक <strong>Alignment / Location</strong> में रखने हेतु (यह लोड नहीं उठाता, बल्कि पोजिशन लॉक करता है)।</li>
              <li><strong>Keys (चाबियाँ — Shaft से Pulley/Gear में Torque भेजना):</strong>
                <ul>
                  <li><em>Sunk Key (Rectangular/Square):</em> आधा भाग शाफ्ट में, आधा हब में — सबसे मजबूत सामान्य चाबी।</li>
                  <li><em>Feather Key:</em> शाफ्ट में स्क्रू से फिक्स रहती है ताकि गियर आगे-पीछे (Axial slide) खिसक सके (जैसे गियर बॉक्स में)।</li>
                  <li><em>Gib-head Key:</em> एक सिरे पर ऊँचा सिर बना होता है ताकि बंद जगह से चाबी को आसानी से बाहर निकाला जा सके।</li>
                  <li><em>Woodruff Key:</em> <strong>अर्ध-वृत्ताकार (Half-moon)</strong> — अपने आप टेपर खाँचे में बैठ जाती है (ऑटोमोबाइल व मशीन टूल टेपर शाफ्ट में)।</li>
                </ul>
              </li>
              <li><strong>Nut Locking Devices:</strong> कंपन से नट को खुलने से रोकने हेतु — <em>Castle Nut + Split Pin</em>, <em>Lock / Check Nut</em>, <em>Spring Washer</em> और <em>Tab Washer</em>।</li>
            </ul>
          `
        },
        {
          heading: "Bearings — Friction vs Anti-Friction (पहचान व भार)",
          html: `
            <p>घूमते हुए शाफ्ट को सहारा देने और घर्षण (Friction) कम करने के लिए <strong>Bearing</strong> लगाए जाते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Bearing प्रकार</th><th>संपर्क प्रकृति व मुख्य विशेषता</th><th>किस भार (Load) के लिए?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Bush / Journal Bearing</strong></td><td>Friction/Sliding संपर्क (Brass/Bronze/Babbitt)</td><td>कम गति व सस्ते हल्के/मध्यम सादे शाफ्ट हेतु</td></tr>
                  <tr><td><strong>Ball Bearing</strong></td><td>Rolling संपर्क (Point Contact — बहुत कम घर्षण)</td><td>तेज गति और हल्के से मध्यम रेडियल भार हेतु (मोटर, पंखा)</td></tr>
                  <tr><td><strong>Roller Bearing</strong></td><td>Rolling संपर्क (Line Contact — ज्यादा क्षेत्रफल)</td><td>धीमी/मध्यम गति पर भारी रेडियल भार हेतु</td></tr>
                  <tr><td><strong>Tapered Roller Bearing</strong></td><td>तिरछे रोलर्स (Adjustable clearance)</td><td>एक साथ भारी Radial और Axial Thrust दोनों भार (ऑटोमोबाइल पहिए)</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "13.4",
      title: "13.4 Maintenance (रखरखाव), Availability % व Lubrication",
      summary: "Preventive vs Breakdown vs Predictive Maintenance, Availability न्यूमेरिकल, 3 Lubricants व BIS Oiling Symbols।",
      sections: [
        {
          heading: "मशीन Maintenance के 3 प्रकार व स्नेहन (Lubrication)",
          html: `
            <ul>
              <li><strong>Preventive Maintenance (निवारक रखरखाव):</strong> मशीन खराब होने से <em>पहले</em> शेड्यूल के अनुसार सफाई, जाँच, ऑयलिंग व समय पर घिसे पार्ट बदलना — इससे अचानक ब्रेकडाउन रुकता है।</li>
              <li><strong>Breakdown (Corrective) Maintenance:</strong> मशीन रुकने या टूटने के <em>बाद</em> मरम्मत करना — इसमें उत्पादन रुकता है और खर्च ज़्यादा आता है।</li>
              <li><strong>Predictive Maintenance:</strong> आधुनिक सेंसर से कंपन (Vibration), आवाज़ व तापमान देखकर पहले ही खराबी का अनुमान लगाना।</li>
              <li><strong>Lubricants के 3 प्रकार:</strong>
                <ul>
                  <li><em>Liquid (Mineral/Synthetic Oil):</em> लेथ हेडस्टॉक गियर बॉक्स व तेज़ घूमने वाले स्पिंडल हेतु।</li>
                  <li><em>Semi-Solid (Grease):</em> बॉल/रोलर बेयरिंग जहाँ तेल बहकर न टिके व धूल रोकनी हो।</li>
                  <li><em>Solid (Graphite, MoS₂):</em> अत्यधिक तापमान व भारी दबाव वाली जगहों पर जहाँ तेल जल जाए।</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          heading: "BIS Oiling Symbols व Availability % न्यूमेरिकल",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 BIS स्नेहन अंतराल प्रतीक (100% Exam Question!)</div>
              <p>मशीन की बॉडी पर बने छोटे ज्यामितीय चिह्न बताते हैं कि तेल कब डालना है:<br/>
              • <strong>वृत्त (Circle ○):</strong> रोज़ाना (Daily) &nbsp;|&nbsp; • <strong>त्रिभुज (Triangle △):</strong> साप्ताहिक (Weekly) &nbsp;|&nbsp; • <strong>वर्ग (Square □):</strong> मासिक (Monthly)</p>
            </div>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Example (Machine Availability %)</div>
              <code>Availability % = (Actual Running Hours / Available Hours) × 100</code><br/>
              <em>उदाहरण:</em> यदि एक शिफ्ट के 20 उपलब्ध घंटों में से मशीन 15 घंटे चली (5 घंटे मेंटेनेंस/खराब रही):<br/>
              ⇒ <code>Availability = (15 / 20) × 100 = <strong>75%</strong></code>।
            </div>
          `
        }
      ]
    },
    {
      id: "13.5",
      title: "13.5 Single-Point Tool Angles, Coolant & Lathe Safety",
      summary: "Rake (Al +ve vs Brass 0°), Clearance/Lip Angle, Soluble Oil (1:20) vs Cast Iron Dry, Machining Time न्यूमेरिकल व Chuck Key सुरक्षा।",
      sections: [
        {
          heading: "लेथ कटिंग टूल के कोण और कूलैंट चयन",
          html: `
            <ul>
              <li><strong>Rake Angle (रेक कोण):</strong> ऊपरी सतह की ढलान — यह चिप्स को आसानी से फिसलाती है और कटिंग फोर्स कम करती है। <strong>नरम धातु (Aluminium) के लिए अधिक Positive (15°–20°)</strong> रखते हैं; जबकि <strong>Brass (पीतल) के लिए 0°</strong> रखते हैं ताकि टूल धातु में खुद अंदर न घुस (Digging in) जाए!</li>
              <li><strong>Clearance (Relief) Angle (6°–8°):</strong> टूल के अगले/साइड भाग को जॉब से रगड़ खाने व गर्म होने से बचाता है।</li>
              <li><strong>Wedge / Lip Angle:</strong> कटिंग एज को मजबूती देता है (कठोर धातु के लिए बड़ा कोण)।</li>
              <li><strong>Coolant (Cutting Fluid) चयन:</strong> Mild Steel व Alloy Steel में <strong>Soluble Oil (1 भाग तेल + 20 भाग पानी = सफेद दूध जैसा)</strong>; Aluminium में Kerosene; <strong>Cast Iron व Brass की मशीनिंग सूखी (Dry)</strong> की जाती है (ताकि चिप्स का कीचड़ न बने!)।</li>
            </ul>
          `
        },
        {
          heading: "Machining Time सूत्र व लेथ सुरक्षा के 4 पक्के नियम",
          html: `
            <div class="callout formula">
              <div class="callout-title">📐 Machining Time सूत्र व हल उदाहरण</div>
              <code>T = L / (f × N)</code> &nbsp;(जहाँ <code>L</code> = टर्निंग लंबाई mm, <code>f</code> = feed mm/rev, <code>N</code> = RPM)<br/>
              <em>उदाहरण:</em> यदि <code>L = 100 mm</code> शाफ्ट पर <code>f = 0.2 mm/rev</code> व <code>N = 500 RPM</code> से 1 कट लगाना हो:<br/>
              ⇒ <code>T = 100 / (0.2 × 500) = 100 / 100 = <strong>1.0 मिनट</strong></code>।
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ लेथ मशीन पर 4 प्राणरक्षक सुरक्षा नियम</div>
              <ol>
                <li>स्पिंडल चालू करने से पहले हमेशा <strong>Chuck Key चक से बाहर निकाल लें</strong> — वरना बंदूक की गोली की तरह उड़कर चोट मार सकती है!</li>
                <li>घूमते हुए चक या जॉब को कभी हाथ से न रोकें और न ही चलती मशीन पर Micrometer/Vernier से माप लें।</li>
                <li>लंबे मुड़े हुए गर्म चिप्स को कभी नंगे हाथ से न खींचें — हमेशा <strong>Chip Hook</strong> का उपयोग करें।</li>
                <li>ढीली आस्तीन, टाई, अंगूठी, घड़ी या कपड़े के दस्ताने पहनकर लेथ न चलाएँ (घूमते जॉब में फँसने का खतरा!)।</li>
              </ol>
            </div>
          `
        }
      ]
    }
  ]
};
