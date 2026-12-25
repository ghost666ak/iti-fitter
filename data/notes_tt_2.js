// Trade Theory Part 2: Detailed NIMI/NSQF Year 1 Modules (Chapters 6–13)
// Includes .non-exam-detail layers for thorough understanding and .callout.exam / .callout.formula for Exam Mode.

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_6_marking"] = {
  id: "tt_6_marking",
  subject: "Trade Theory (TT)",
  title: "6. Marking & Angular Measuring Tools (मार्किंग व कोणीय यंत्र)",
  summary: "Surface Plate, Angle Plate, Marking Media, Scriber, Punches (30°/60°/90°), Divider, Trammel, Try Square, V-Block, Vernier Height Gauge, Bevel Protractor व Sine Bar.",
  sections: [
    {
      heading: "6.1 मार्किंग का उद्देश्य, Datum & Marking Media",
      html: `
        <div class="non-exam-detail">
          <p><strong>Marking Out (लेआउट):</strong> किसी कच्चे या तैयार धातु के टुकड़े पर मशीनिंग/फाइलिंग शुरू करने से पहले ड्राइंग के अनुसार रेखाएँ, केंद्र बिंदु और चाप (Arcs) खींचना मार्किंग कहलाता है। इसके लिए हमेशा एक समतल और लंबवत <strong>Datum Line / Reference Edge</strong> चुनी जाती है।</p>
          <ul>
            <li><strong>Surface Plate (सरफेस प्लेट):</strong> पूरे लेआउट का मुख्य आधार (Datum Surface)। Grades: 1, 2, 3 (Grade 1 सबसे सटीक — टूल रूम/इंस्पेक्शन हेतु; Grade 2 — वर्कशॉप हेतु)। इस पर कभी हथौड़े से चोट न मारें।</li>
            <li><strong>Angle Plate (एंगल प्लेट):</strong> 90° पर समकोण Cast Iron ब्लॉक — स्लॉटेड टाइप में जॉब को नट-बोल्ट से क्लैम्प किया जाता है ताकि वर्नियर हाइट गेज से समानांतर रेखाएँ खींची जा सकें।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 रटने वाले मार्किंग मीडिया (Marking Media — Exam Top Question!)</div>
          <ul>
            <li><strong>Whitewash (Chalk powder + Water/Spirit):</strong> रफ फोर्जिंग व कास्टिंग की खुरदुरी सतह पर।</li>
            <li><strong>Prussian Blue:</strong> फाइल या मशीन की हुई चमकदार सतह पर (बहुत स्पष्ट रेखाएँ देता है, सूखने में थोड़ा समय लेता है)।</li>
            <li><strong>Copper Sulphate (CuSO₄ + पानी/नाइट्रिक एसिड की कुछ बूँदें):</strong> फाइल/मशीन की हुई स्टील सतह पर तांबे जैसा रंग छोड़ता है (जहरीला — सावधानी जरूरी)।</li>
            <li><strong>Cellulose Lacquer:</strong> बहुत जल्दी सूखने वाला व्यावसायिक मीडिया (विभिन्न रंगों में उपलब्ध)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "6.2 प्रमुख मार्किंग टूल्स (Scriber, Punches, Divider, Trammel, Try Square, V-Block)",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/marking_tools.jpg", "चित्र: प्रमुख मार्किंग एवं लेआउट टूल्स (Try Square, Scriber, Punches, V-Block, Surface Plate)")}
        <div class="table-wrap">
          <table>
            <thead><tr><th>टूल का नाम</th><th>धातु (Material)</th><th>मुख्य कोण / विशेष तथ्य</th></tr></thead>
            <tbody>
              <tr><td><strong>Surface Plate</strong></td><td>Close-grained Cast Iron या Granite</td><td>Flatness व मार्किंग का आधार। ग्रेनाइट पर जंग नहीं लगता और खरोंच से बबर (Burr) नहीं उठता।</td></tr>
              <tr><td><strong>Scriber (स्क्राइबर)</strong></td><td>High Carbon Steel (HCS)</td><td>धातु पर रेखा खींचने की स्टील पेंसिल। नोक <strong>12° से 15°</strong> कोण पर ग्राइंड होती है।</td></tr>
              <tr><td><strong>Prick Punch (प्रिक पंच)</strong></td><td>HCS (Hardened &amp; Tempered)</td><td><strong>30° या 60° कोण</strong> — हल्के निशान लगाने व Divider की नोक बैठाने (30°) हेतु।</td></tr>
              <tr><td><strong>Dot Punch (डॉट पंच)</strong></td><td>HCS</td><td><strong>60° कोण</strong> — मार्किंग लाइन पर स्थायी गवाह निशान (Witness marks) लगाने हेतु।</td></tr>
              <tr><td><strong>Centre Punch (सेंटर पंच)</strong></td><td>HCS</td><td><strong>90° कोण</strong> — ड्रिलिंग से पहले ड्रिल पॉइंट को केंद्रित करने के लिए चौड़ा गहरा निशान।</td></tr>
              <tr><td><strong>Try Square (ट्राई स्क्वायर)</strong></td><td>Stock: CI/MS, Blade: Hardened Steel</td><td><strong>90° समकोणता (Squareness)</strong> व <strong>समतलता (Flatness)</strong> जाँचने हेतु। साइज Blade की लंबाई से।</td></tr>
              <tr><td><strong>V-Block &amp; U-Clamp</strong></td><td>Cast Iron / Hardened Steel</td><td>गोल छड़/पाइप को मार्किंग या ड्रिलिंग के लिए सहारा देने हेतु (V-ग्रूव कोण = <strong>90°</strong>; Grade A और B)।</td></tr>
            </tbody>
          </table>
        </div>
        <div class="non-exam-detail">
          <ul>
            <li><strong>Divider (डिवाइडर):</strong> वृत्त (Circles), चाप (Arcs) खींचने और समान दूरी स्थानांतरित करने हेतु।</li>
            <li><strong>Trammel (Beam Compass):</strong> जब Divider के साइज से बहुत बड़े वृत्त या चाप खींचने हों (Beam पर दो स्लाइडिंग हेड्स)।</li>
            <li><strong>Universal Surface Gauge (Scribing Block):</strong> Rocker arm, Fine adjusting screw और <strong>2 Guide Pins</strong> — लेथ के 4-Jaw Chuck में जॉब को <em>True (Center)</em> करने में भी उपयोग होता है!</li>
          </ul>
        </div>
      `
    },
    {
      heading: "6.3 ऊँचाई व कोणीय मापन यंत्र (Height Gauge, Bevel Protractor, Sine Bar)",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Vernier Height Gauge:</strong> हमेशा Surface Plate पर रखकर सटीक ऊँचाई मापने व मार्किंग हेतु। इसमें <strong>Offset Scriber</strong> लगा होता है ताकि Base के तल (0 mm) से ही रीडिंग शुरू हो सके।</li>
            <li><strong>Vernier Bevel Protractor:</strong> सटीक कोणीय मापन यंत्र। इसमें Main Scale (0–90° चार क्वाड्रेंट में) और Vernier Scale पर 23° के 12 भाग (यानी 1 VSD = 1°55') होते हैं, जिससे <code>LC = 2° − 1°55' = 5'</code> (5 मिनट) मिलता है।</li>
            <li><strong>Sine Bar:</strong> अत्यंत सटीक कोण मापन व टेपर सेटिंग (1 मिनट तक) हेतु। यह <strong>Trigonometry</strong> के <code>sin θ = Height (H) / Length (L)</code> सिद्धांत पर Slip Gauges और Dial Test Indicator के साथ कार्य करता है। मानक लंबाई (दोनों रोलरों के केंद्र के बीच की दूरी): <strong>100 mm, 200 mm, 250 mm</strong>।</li>
            <li><strong>Dial Test Indicator (DTI):</strong> Plunger type या Lever type — सतह की समानांतरता (Parallelism), Run-out और Eccentricity जाँचने हेतु।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 कोणीय व ऊँचाई यंत्र — Exam Numbers</div>
          <ul>
            <li><strong>Vernier Height Gauge LC:</strong> <code>0.02 mm</code></li>
            <li><strong>Vernier Bevel Protractor LC:</strong> <code>5 मिनट (5')</code> — (<code>1° = 60'</code>)</li>
            <li><strong>Sine Bar सूत्र:</strong> <code>sin θ = H / L</code> (45° से अधिक कोण पर सटीकता कम होने लगती है)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "6.4 मार्किंग करते समय सावधानियाँ व त्रुटियों से बचाव",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li>Scriber को लाइन खींचते समय स्ट्रेट एज की ओर <strong>30°–45°</strong> झुकाकर एक ही स्ट्रोक में खींचें (दोबारा ऊपर न चलाएँ, वरना दोहरी लाइन बनेगी)।</li>
            <li>Surface Plate पर काम से पहले और बाद में साफ़ कपड़े से पोंछें; उपयोग न होने पर लकड़ी के कवर से ढक दें।</li>
            <li>Bevel Protractor के Acute Angle Attachment का उपयोग 90° से कम के न्यून कोण मापने में करें।</li>
          </ul>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "6.1",
      title: "6.1 मार्किंग का उद्देश्य, Datum, Surface Plate & Marking Media",
      summary: "Datum Line क्यों चुनते हैं, Surface Plate Grades (1, 2, 3), Angle Plate व 4 Marking Media के उपयोग।",
      sections: [
        {
          heading: "Marking Out क्या है और Datum क्यों जरूरी है?",
          html: `
            <p>कच्चे लोहे/स्टील के टुकड़े को काटने या ड्रिल करने से पहले उस पर ड्राइंग के अनुसार लाइनें, केंद्र और गोलाई बनाना <strong>Marking Out</strong> कहलाता है। इसके लिए हमेशा पहले दो समकोण (90°) किनारों को फाइल करके <strong>Datum Edges (आधार किनारे)</strong> बनाया जाता है ताकि सारी माप एक ही रेफरेंस से सही आए।</p>
            <ul>
              <li><strong>Surface Plate:</strong> पूरी मार्किंग का समतल आधार (Granite या Close-grained Cast Iron)। <strong>Grade 1</strong> सबसे सटीक (टूल रूम/इंस्पेक्शन), <strong>Grade 2</strong> वर्कशॉप उपयोग, <strong>Grade 3</strong> सामान्य रफ कार्य हेतु।</li>
              <li><strong>Angle Plate:</strong> 90° पर बने दो सटीक तल; स्लॉटेड टाइप में जॉब को बोल्ट से कसकर <strong>Vernier Height Gauge</strong> से समानांतर लाइनें खींची जाती हैं।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 4 Marking Media — किस सतह पर कौन-सा?</div>
              <ul>
                <li><strong>Whitewash (Chalk + Water):</strong> खुरदुरी कास्टिंग और फोर्जिंग सतह पर।</li>
                <li><strong>Prussian Blue:</strong> फाइल या मशीन की हुई चिकनी सतह पर (सबसे साफ और गहरी लाइनें देता है)।</li>
                <li><strong>Copper Sulphate (CuSO₄ + पानी + हल्का नाइट्रिक एसिड):</strong> मशीन की हुई स्टील पर तांबे जैसा रंग छोड़ता है (जहरीला — हाथ से न छुएँ)।</li>
                <li><strong>Cellulose Lacquer:</strong> तुरंत सूखने वाला व्यावसायिक मीडिया (विभिन्न रंगों में)।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "6.2",
      title: "6.2 Scriber, Punches (30°/60°/90°), Divider, Try Square & V-Block",
      summary: "सभी प्रमुख मार्किंग टूल्स की धातु, कोण, प्रयोग करने का सही तरीका और Witness Marks।",
      sections: [
        {
          heading: "मार्किंग टूल्स का व्यावहारिक प्रयोग",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/marking_tools.jpg", "चित्र: प्रमुख मार्किंग एवं लेआउट टूल्स (Try Square, Scriber, Punches, V-Block, Surface Plate)")}
            <div class="table-wrap">
              <table>
                <thead><tr><th>टूल</th><th>कोण / धातु</th><th>कैसे और कब उपयोग करें?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Scriber</strong></td><td>HCS; नोक <strong>12°–15°</strong></td><td>धातु की 'पेंसिल' — Straight edge/Try square से सटाकर 30°–45° झुकाकर एक ही बार में लाइन खींचें।</td></tr>
                  <tr><td><strong>Prick Punch</strong></td><td>HCS; <strong>30° (या 60°)</strong></td><td><strong>30°</strong> नोक से लाइन पर हल्का बिंदु बनाना ताकि <strong>Divider</strong> की नोक फिसले नहीं।</td></tr>
                  <tr><td><strong>Dot Punch</strong></td><td>HCS; <strong>60°</strong></td><td>स्क्राइब्ड लाइन पर <strong>Witness Marks</strong> (गवाह बिंदु) लगाना ताकि फाइलिंग में लाइन न मिटे।</td></tr>
                  <tr><td><strong>Centre Punch</strong></td><td>HCS; <strong>90°</strong></td><td>जहाँ ड्रिल करना हो वहाँ चौड़ा गहरा गड्ढा बनाना ताकि Drill Bit केंद्र से न भटके।</td></tr>
                  <tr><td><strong>Try Square</strong></td><td>Stock: CI/MS; Blade: Hardened Steel</td><td><strong>90° समकोणता</strong> व <strong>समतलता (Flatness — Light gap test)</strong> जाँचने हेतु। साइज Blade लंबाई से।</td></tr>
                  <tr><td><strong>V-Block &amp; U-Clamp</strong></td><td>V-कोण = <strong>90°</strong>; Grade A/B</td><td>गोल छड़/पाइप को मार्किंग या ड्रिलिंग के लिए पकड़ना (Grade A = टूल रूम, Grade B = वर्कशॉप)।</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Divider vs Trammel:</strong> छोटे वृत्त/चाप के लिए <em>Divider</em>; बहुत बड़े वृत्त (जैसे शीट मेटल टैंक) के लिए <em>Trammel (Beam Compass)</em>।</li>
              <li><strong>Universal Surface Gauge (Scribing Block):</strong> Rocker arm व 2 Guide pins की मदद से किनारे के समानांतर लाइन खींचता है और लेथ के 4-Jaw Chuck में जॉब सेंटर भी करता है।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "6.3",
      title: "6.3 Vernier Height Gauge, Bevel Protractor व Sine Bar",
      summary: "Offset Scriber का काम, Bevel Protractor का 5' LC गणित व Sine Bar का sin θ = H/L न्यूमेरिकल।",
      sections: [
        {
          heading: "सटीक ऊँचाई व कोणीय मापन यंत्र",
          html: `
            <ul>
              <li><strong>Vernier Height Gauge (LC = 0.02 mm):</strong> हमेशा Surface Plate पर रखकर उपयोग होता है। इसके जबड़े में <strong>Offset Scriber</strong> लगा होता है ताकि Base की 0 सतह से ही माप शुरू हो सके।</li>
              <li><strong>Vernier Bevel Protractor (LC = 5 मिनट / 5'):</strong> कोण मापने का सटीक यंत्र। Main Scale पर 1° के निशान होते हैं; Vernier Scale पर Main Scale के <code>23°</code> को <code>12</code> बराबर भागों में बाँटा जाता है ⇒ <code>1 VSD = 23°/12 = 1°55'</code> ⇒ <strong>LC = 2° − 1°55' = 5'</strong>।</li>
              <li><strong>Sine Bar:</strong> दो सटीक रोलरों के केंद्रों के बीच मानक लंबाई <code>L = 100, 200, या 250 mm</code> होती है। इसे Surface Plate पर <strong>Slip Gauges (ऊँचाई H)</strong> के ऊपर रखकर <code>sin θ = H / L</code> से अत्यंत सटीक कोण (1 मिनट तक) सेट किया जाता है।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Example (Sine Bar)</div>
              यदि <code>200 mm</code> के Sine Bar को <code>30°</code> कोण पर सेट करना हो, तो Slip Gauge की ऊँचाई H कितनी होगी?<br/>
              ⇒ <code>H = L × sin 30° = 200 × 0.5 = <strong>100 mm</strong></code>।
            </div>
          `
        }
      ]
    },
    {
      id: "6.4",
      title: "6.4 मार्किंग सावधानियाँ व आम गलतियाँ",
      summary: "डबल लाइन से बचाव, Surface Plate देखभाल और Acute Angle Attachment का प्रयोग।",
      sections: [
        {
          heading: "मार्किंग की आम त्रुटियाँ व बचाव",
          html: `
            <ol>
              <li>एक ही रेखा पर Scriber को बार-बार आगे-पीछे न चलाएँ (दोहरी लाइन से गलत माप बनती है)।</li>
              <li>Surface Plate पर कभी भी पंचिंग या हथौड़े से चोट न मारें — पंचिंग हमेशा <strong>Anvil या मार्किंग ब्लॉक</strong> पर करें।</li>
              <li>90° से छोटे (न्यून कोण) मापने के लिए Bevel Protractor में <strong>Acute Angle Attachment</strong> लगाएँ।</li>
              <li>Try Square का ब्लेड कभी गिराएँ नहीं — 90° कोण बिगड़ने पर पूरी जॉब तिरछी हो जाएगी।</li>
            </ol>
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
  summary: "फिटर की रीढ़: Bench Vice ऊँचाई व भाग, File के Cut/Grade/Shape, Pinning व Filing Methods, Hacksaw Blade TPI/Pitch, Chisel कोण व Hammers.",
  sections: [
    {
      heading: "7.1 Bench Vice (बेंच वाइस — Job Holding)",
      html: `
        <div class="non-exam-detail">
          <p>फाइलिंग, चिपिंग, हैकसॉइंग और टैपिंग करते समय जॉब को मजबूती से पकड़ने के लिए बेंच के किनारे पर लगाया जाने वाला मुख्य होल्डिंग डिवाइस <strong>Bench Vice (Engineer's Parallel Jaw Vice)</strong> है।</p>
          <ul>
            <li><strong>मुख्य भाग व धातु:</strong> Fixed &amp; Movable Jaw Body = <strong>Cast Iron</strong>; Serrated Jaw Plates = Tool Steel (Hardened); Spindle = Mild Steel (<strong>Square या Buttress thread</strong>); Box Nut = <strong>Phosphor Bronze / Cast Iron</strong>।</li>
            <li><strong>साइज (Specification):</strong> जबड़ों की चौड़ाई (Width of Jaws — जैसे 100 mm, 125 mm, 150 mm)।</li>
            <li><strong>Soft Jaws / Jaw Clamps (Aluminium/Copper/Lead):</strong> तैयार या पॉलिश किए गए जॉब की सतह को दांतों के निशान से बचाने हेतु।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Point: Bench Vice Height &amp; Thread</div>
          <ul>
            <li><strong>ऊँचाई:</strong> कारीगर की <strong>कोहनी की ऊँचाई (Elbow height — ~106 cm)</strong> या मुट्ठी को ठुड्डी से लगाकर कोहनी बेंच वाइस के टॉप को छूती हो।</li>
            <li><strong>ओवर-टाइट न करें:</strong> वाइस के हैंडल को कभी भी हथौड़े से मारकर न कसें — Box nut टूट सकता है।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "7.2 File (रेती) — Cuts, Grades, Shapes, Pinning & Filing Methods",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/basic_fitting_tools.jpg", "चित्र: बेसिक फिटिंग हैंड टूल्स (File, Hacksaw, Cold Chisels, Ball Peen Hammer)")}
        <div class="non-exam-detail">
          <p><strong>धातु व बनावट:</strong> <strong>High Carbon Steel (HCS)</strong> या Cast Steel। Tang को नरम (Soft) रखा जाता है ताकि झटके से टूटे नहीं, जबकि Body को Hardened व Tempered किया जाता है। <strong>साइज:</strong> Tip (Point) से Heel तक की लंबाई (100–450 mm)।</p>
          <p><strong>फाइलिंग की 3 विधियाँ:</strong> (1) <em>Straight Filing</em> (सीधी फाइलिंग — सामान्य सतह), (2) <em>Cross Filing</em> (तिरछी — उच्च स्थान तेजी से हटाने व समतलता जांचने हेतु), (3) <em>Draw Filing</em> (दोनों हाथों से फाइल को 90° पकड़कर चलाना — शीशे जैसी चिकनी फिनिश के लिए)।</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>आधार</th><th>प्रकार</th><th>मुख्य उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Cut (दाँते)</strong></td><td>Single Cut (60°), Double Cut (Overcut 70° &amp; Upcut 51°), Rasp Cut, Curved Cut</td><td>Single = एल्युमिनियम/पीतल/ताँबा फिनिशिंग; Double = स्टील की तेज कटाई; <strong>Rasp = लकड़ी, चमड़ा, रबर</strong>; Curved = सॉफ्ट मेटल।</td></tr>
              <tr><td><strong>Grade (खुरदरापन)</strong></td><td>Rough, Bastard, Second Cut, Smooth, Dead Smooth</td><td>Bastard = तेजी से अधिक धातु हटाना; Second Cut = फिनिश के करीब लाना; Smooth/Dead Smooth = उच्च फिनिशिंग।</td></tr>
              <tr><td><strong>Shape (आकार)</strong></td><td>Flat, Hand (Safe Edge), Square, Round (Rat-tail), Half-Round, Triangular (60°), Knife-Edge</td><td><strong>Hand File (Safe Edge):</strong> एक किनारे पर दाँते नहीं होते — 90° शोल्डर के पास दूसरी भुजा को बचाते हुए फाइलिंग हेतु।</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">🎯 Exam Notes: Pinning, Convexity &amp; Special Files</div>
          <ul>
            <li><strong>Pinning of File:</strong> फाइलिंग के समय नरम धातु (Aluminium/Copper) के कण रेती के दाँतों में फँस जाना (सतह पर गहरी खरोंच आती है)। इसे <strong>File Card (वायर ब्रश)</strong> या पीतल/ताँबे की पट्टी से साफ करते हैं (और बचाव के लिए फाइल पर <strong>Chalk</strong> लगाते हैं)।</li>
            <li><strong>Convexity of File:</strong> रेती का बीच से हल्का उभरा होना (ताकि किनारों को गोल होने से बचाया जा सके व बल कम लगे)।</li>
            <li><strong>Special Files:</strong> <em>Riffler File</em> (डाई-सिंकिंग/नक्काशी), <em>Needle File</em> (सूक्ष्म घड़ी/ज्वेलरी कार्य), <em>Mill Saw File</em> (आरी के दांत तेज करना), <em>Warding File</em> (चाबी के खाँचे बनाना)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "7.3 Hacksaw (आरी) — Frame, Blade Pitch & Cutting Rules",
      html: `
        <div class="non-exam-detail">
          <p><strong>Hacksaw Frame:</strong> Solid (निश्चित लंबाई) या Adjustable (250–300 mm ब्लेड के अनुसार)। ब्लेड को Wing Nut से इस प्रकार कसते हैं कि <strong>दाँते हमेशा आगे (Forward direction / Wing nut की ओर)</strong> रहें।</p>
          <p><strong>Hacksaw Blade धातु:</strong> High Carbon Steel (Flexible/All-hard) या <strong>High Speed Steel (HSS)</strong>। लंबाई दोनों पिन होल्स के केंद्र के बीच मापी जाती है (250 mm व 300 mm)। ब्लेड के दाँतों को रगड़ से बचाने के लिए दाएँ-बाएँ मोड़ा जाता है जिसे <strong>Setting of Teeth</strong> (Staggered / Wave set) कहते हैं।</p>
          <ul>
            <li><strong>काटने के नियम:</strong> गति = <strong>40–50 strokes/min</strong>; दबाव केवल <strong>Forward stroke</strong> में (Return stroke में हल्का उठाएँ); पुराने कट में नया ब्लेड न चलाएँ (नया ब्लेड मोटा होने से फँसकर टूट जाएगा); कम से कम <strong>2–3 दाँते</strong> हमेशा जॉब पर टिकने चाहिए।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Hacksaw Blade Pitch / TPI (100% Exam Question!)</div>
          <ul>
            <li><strong>Coarse (1.8 mm / 14 TPI):</strong> नरम धातु (पीतल, ताँबा, एल्युमिनियम, Mild Steel) व मोटे सेक्शन।</li>
            <li><strong>Medium (1.4 mm / 18 TPI):</strong> टूल स्टील, हाई कार्बन स्टील, सामान्य कार्यशाला कार्य।</li>
            <li><strong>Fine (1.0 mm / 24 TPI):</strong> पतले पाइप, एंगल आयरन, ट्यूब, कंड्यूट।</li>
            <li><strong>Very Fine (0.8 mm / 32 TPI):</strong> बहुत पतली चादर (Thin Sheet Metal) व पतली ट्यूबिंग।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "7.4 Cold Chisel (छेनी) व Hammer (हथौड़ा)",
      html: `
        <div class="non-exam-detail">
          <p><strong>Cold Chisel (ठंडी छेनी):</strong> <strong>High Carbon Steel</strong> (Octagonal/Hexagonal क्रॉस-सेक्शन) से बनती है; केवल कटिंग एज को Hardened व Tempered करते हैं जबकि हेड को थोड़ा नरम रखा जाता है।</p>
          <ul>
            <li><strong>Chisel के मुख्य प्रकार:</strong> <em>Flat Chisel</em> (सामान्य चिपिंग व सपाट सतह), <em>Cross-Cut / Cape Chisel</em> (की-वे व संकरे खाँचे काटने हेतु), <em>Half-Round Nose Chisel</em> (तेल की नालियाँ / Oil grooves काटने हेतु), <em>Diamond Point Chisel</em> (V-ग्रूव व कोनों को 90° साफ करने हेतु), <em>Web Chisel</em> (चेन ड्रिलिंग के बाद धातु अलग करने हेतु)।</li>
            <li><strong>Chipping Angle:</strong> चिपिंग करते समय जॉब की सतह और छेनी के अक्ष के बीच <strong>Angle of Inclination ≈ 35°–40°</strong> रखा जाता है (ताकि Clearance angle सही रहे व छेनी ऊपर न फिसले और न ही अंदर धँसे)।</li>
            <li><strong>Hammer (हथौड़ा):</strong> Drop-forged Carbon Steel; साइज वजन (125g से 1.5 kg) व Peen के आकार से: <strong>Ball Peen</strong> (सामान्य व रिवेटिंग), <strong>Cross Peen</strong> (हैंडल के 90° — एक दिशा में धातु फैलाने हेतु), <strong>Straight Peen</strong> (हैंडल के समानांतर — कोनों/चैनल में), <strong>Sledge Hammer</strong> (2–10 kg भारी लोहार कार्य), <strong>Mallet</strong> (लकड़ी/रबर/नायलॉन — शीट मेटल हेतु)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Chisel Point Angles (धातु के अनुसार)</div>
          Aluminium = <strong>30°</strong> | Copper = <strong>45°</strong> | Brass = <strong>50°</strong> | Mild Steel = <strong>55°</strong> | Cast Iron = <strong>60°</strong> | High Carbon Steel = <strong>65°</strong>।
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "7.1",
      title: "7.1 Bench Vice — भाग, ऊँचाई व Job Clamping",
      summary: "Bench Vice के सभी भाग व धातु, सही ऊँचाई (कोहनी स्तर ~106 cm), Soft Jaws व देखभाल।",
      sections: [
        {
          heading: "Bench Vice की बनावट व सही उपयोग",
          html: `
            <p><strong>Bench Vice</strong> फिटर का सबसे बुनियादी होल्डिंग टूल है, जिसे वर्कबेंच के किनारे पर बोल्ट किया जाता है। इसका साइज <strong>जबड़ों की चौड़ाई (100, 125, 150 mm)</strong> से बताया जाता है।</p>
            <ul>
              <li><strong>भाग व धातु:</strong> Fixed &amp; Movable Jaw = <strong>Cast Iron</strong>; दाँतेदार Jaw Plates = Tool Steel; Spindle = Mild Steel (Square या Buttress thread); Box Nut = <strong>Phosphor Bronze / Cast Iron</strong>।</li>
              <li><strong>सही ऊँचाई का नियम:</strong> वाइस के ऊपर के जबड़े कारीगर की <strong>कोहनी की ऊँचाई (~106 cm)</strong> पर होने चाहिए (मुट्ठी ठुड्डी के नीचे रखने पर कोहनी वाइस के टॉप को छूती हो) — इससे फाइलिंग करते समय पीठ व बाजू पर सही दबाव पड़ता है।</li>
              <li><strong>Soft Jaws (Aluminium/Copper/Lead caps):</strong> तैयार या फिनिश किए हुए जॉब को वाइस के सख्त दाँतों के निशान से बचाने के लिए जबड़ों पर नरम धातु के कवर लगाते हैं।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ ध्यान दें</div>
              वाइस के हैंडल को कभी भी हथौड़े से मारकर या पाइप लगाकर अतिरिक्त कसने की कोशिश न करें — अंदर का Box Nut टूट सकता है।
            </div>
          `
        }
      ]
    },
    {
      id: "7.2",
      title: "7.2 File (रेती) — Cuts, Grades, Shapes, Pinning & Methods",
      summary: "Single/Double/Rasp/Curved Cut, Bastard से Dead Smooth, Hand (Safe Edge) File, Pinning, Convexity व 3 फाइलिंग विधियाँ।",
      sections: [
        {
          heading: "रेती के भाग, Cut, Grade और Shape",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/basic_fitting_tools.jpg", "चित्र: बेसिक फिटिंग हैंड टूल्स (File, Hacksaw, Cold Chisels, Ball Peen Hammer)")}
            <p><strong>धातु:</strong> High Carbon Steel (HCS)। लंबाई <strong>Tip से Heel</strong> तक मापी जाती है (Tang को छोड़कर)। Tang को नरम रखा जाता है ताकि हैंडल ठोकते समय न टूटे।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>आधार</th><th>प्रकार</th><th>कहाँ उपयोग करें?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Cut (दाँतों का पैटर्न)</strong></td><td>Single (60°), Double (Overcut 70° + Upcut 51°), Rasp, Curved</td><td>Single = एल्युमिनियम/ताँबा फिनिश; Double = स्टील की तेज कटिंग; <strong>Rasp = लकड़ी/चमड़ा/रबर</strong>; Curved = नरम धातु।</td></tr>
                  <tr><td><strong>Grade (खुरदरापन)</strong></td><td>Rough, Bastard, Second Cut, Smooth, Dead Smooth</td><td>Bastard = अधिक धातु हटाने; Second Cut = साइज के करीब लाने; Smooth/Dead Smooth = उच्च फिनिश।</td></tr>
                  <tr><td><strong>Shape (आकार)</strong></td><td>Flat, <strong>Hand (Safe Edge)</strong>, Square, Round, Half-Round, Triangular (60°), Knife-Edge</td><td><strong>Hand File</strong> के एक किनारे पर दाँते नहीं होते (Safe Edge) ताकि 90° कोने पर दूसरी दीवार खराब न हो!</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "फाइलिंग की 3 विधियाँ, Pinning व Convexity",
          html: `
            <ul>
              <li><strong>1. Straight Filing:</strong> सीधी आगे की दिशा में फाइलिंग (सामान्य समतल सतह हेतु)।</li>
              <li><strong>2. Cross Filing:</strong> 45° तिरछी दिशा में फाइल चलाना — उच्च स्थान (High spots) तेजी से हटाने व सतह की समतलता जाँचने के लिए श्रेष्ठ।</li>
              <li><strong>3. Draw Filing:</strong> दोनों हाथों से फाइल को 90° आड़ा पकड़कर आगे-पीछे खींचना — शीशे जैसी चिकनी फिनिशिंग हेतु।</li>
              <li><strong>Pinning of File:</strong> एल्युमिनियम/ताँबा फाइल करते समय कण दाँतों में फँस जाना — इससे जॉब पर गहरी खरोंच आती है। इसे <strong>File Card (वायर ब्रश)</strong> से साफ करते हैं और बचाव के लिए रेती पर <strong>Chalk</strong> रगड़ते हैं।</li>
              <li><strong>Convexity of File:</strong> फाइल बीच से थोड़ी उभरी (Convex) बनाई जाती है ताकि फाइलिंग के समय किनारे गोल न हों और कम ताकत में कटिंग हो।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "7.3",
      title: "7.3 Hacksaw — Frame, Blade Pitch (TPI), Teeth Setting & Cutting",
      summary: "ब्लेड लगाने की दिशा, 14/18/24/32 TPI नियम, Staggered/Wave Setting व काटने की सही गति।",
      sections: [
        {
          heading: "Hacksaw ब्लेड चुनने और चलाने का सही तरीका",
          html: `
            <ul>
              <li><strong>दिशा का नियम:</strong> ब्लेड को फ्रेम में हमेशा इस प्रकार लगाएँ कि उसके <strong>दाँते आगे (Wing Nut की ओर)</strong> झुके हों — कटाई केवल <strong>Forward Stroke</strong> में होती है; वापस लाते समय दबाव हटा लें।</li>
              <li><strong>Setting of Teeth:</strong> कटिंग के समय ब्लेड स्लॉट में न फँसे, इसलिए दाँतों को दाएँ-बाएँ मोड़कर रास्ता थोड़ा चौड़ा किया जाता है (<em>Staggered Set</em> व पतले ब्लेड में <em>Wave Set</em>)।</li>
              <li><strong>काटने की गति व नियम:</strong> 40–50 strokes/min; हमेशा <strong>कम से कम 2–3 दाँते</strong> धातु पर टिके रहें (पतली शीट में मोटा ब्लेड लगाएँगे तो दाँत टूट जाएँगे!); पुराने कट में नया ब्लेड न चलाएँ वरना नया ब्लेड फँसकर टूट जाएगा।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 Hacksaw Pitch / TPI (100% Exam Question!)</div>
              <ul>
                <li><strong>1.8 mm (14 TPI — Coarse):</strong> नरम धातु (Brass, Copper, Al, Mild Steel) व मोटे टुकड़े।</li>
                <li><strong>1.4 mm (18 TPI — Medium):</strong> टूल स्टील, HCS, सामान्य कार्यशाला कार्य।</li>
                <li><strong>1.0 mm (24 TPI — Fine):</strong> पतले पाइप, एंगल आयरन, कंड्यूट।</li>
                <li><strong>0.8 mm (32 TPI — Very Fine):</strong> पतली शीट मेटल व पतली ट्यूबिंग।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "7.4",
      title: "7.4 Cold Chisel (छेनी) व Hammer (हथौड़ा)",
      summary: "Flat/Cross-Cut/Half-Round/Diamond/Web Chisel, Point Angles (30°–65°), Chipping Inclination व Ball/Cross/Straight Peen Hammer।",
      sections: [
        {
          heading: "Cold Chisel के प्रकार व चिपिंग कोण",
          html: `
            <ul>
              <li><strong>5 प्रमुख Cold Chisels:</strong> <em>Flat Chisel</em> (सपाट चिपिंग), <em>Cross-Cut / Cape Chisel</em> (की-वे व संकीर्ण खाँचे), <em>Half-Round Nose</em> (तेल की नालियाँ / Oil grooves), <em>Diamond Point</em> (V-ग्रूव व 90° कोने साफ करना), <em>Web Chisel</em> (चेन ड्रिलिंग के बाद धातु अलग करना)।</li>
              <li><strong>चिपिंग करते समय कोण:</strong> छेनी को सतह से <strong>35°–40°</strong> झुकाकर रखें — बहुत कम कोण पर छेनी ऊपर फिसलेगी, बहुत ज्यादा कोण पर अंदर धँस जाएगी!</li>
              <li><strong>Point Angles (धातु के अनुसार):</strong> Aluminium = <strong>30°</strong> | Copper = <strong>45°</strong> | Brass = <strong>50°</strong> | Mild Steel = <strong>55°</strong> | Cast Iron = <strong>60°</strong> | HCS = <strong>65°</strong>।</li>
            </ul>
          `
        },
        {
          heading: "Hammers (हथौड़े) — प्रकार व सही पकड़",
          html: `
            <ul>
              <li><strong>Ball Peen Hammer:</strong> गोल Peen — सामान्य चोट मारने व रिवेट हेड बनाने हेतु।</li>
              <li><strong>Cross Peen Hammer:</strong> हैंडल के 90° आड़ा Peen — धातु को एक दिशा में फैलाने व चैनल में ठोकने हेतु।</li>
              <li><strong>Straight Peen Hammer:</strong> हैंडल के समानांतर Peen — कोनों व ग्रूव में काम करने हेतु।</li>
              <li><strong>Sledge Hammer (2–10 kg) &amp; Mallet:</strong> भारी लोहार कार्य के लिए Sledge; शीट मेटल बिना दाग मोड़ने के लिए <strong>Mallet (लकड़ी/रबर/नायलॉन)</strong>।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🎓 Workshop Tip: Choke Nahi Karein!</div>
              हथौड़े को हमेशा <strong>हैंडल के आखिरी सिरे से 15–30 mm अंदर</strong> पकड़कर चलाएँ (गले के पास से नहीं), और नजर हमेशा चोट मारने की जगह (Chisel की धार) पर रखें, हेड पर नहीं!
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
  summary: "धातुओं के यांत्रिक गुण, Ferrous Metals (Pig/Cast/Wrought/Steel/HSS 18-4-1), Non-Ferrous Alloys (Brass/Bronze/Gun Metal/Babbitt) व Heat Treatment.",
  sections: [
    {
      heading: "8.1 धातुओं के प्रमुख यांत्रिक गुण (Mechanical Properties)",
      html: `
        <div class="non-exam-detail">
          <p>किसी भी मशीन या टूल के लिए सही धातु चुनने से पहले उसके यांत्रिक गुणों को समझना जरूरी है:</p>
          <ul>
            <li><strong>Ductility (तन्यता):</strong> बिना टूटे खींचकर पतले तार बनाने का गुण (जैसे ताँबा, सोना, एल्युमिनियम, Mild Steel)।</li>
            <li><strong>Malleability (आघातवर्धनीयता):</strong> बिना टूटे हथौड़े से पीटकर या रोल करके पतली चादर बनाने का गुण (जैसे सोना, लेड, ताँबा, Wrought Iron)।</li>
            <li><strong>Brittleness (भंगुरता):</strong> चोट या झटका लगने पर बिना मुड़े सीधे टूट जाना (जैसे Cast Iron, काँच)।</li>
            <li><strong>Toughness (चिमड़ापन):</strong> अचानक लगने वाले झटकों और कंपन को सहने का गुण (जैसे Mild Steel, Spring Steel)।</li>
            <li><strong>Hardness (कठोरता):</strong> खरोंच, घिसाव व काटने के प्रतिरोध का गुण (जैसे High Carbon Steel, Diamond)।</li>
            <li><strong>Elasticity (प्रत्यास्थता):</strong> बल हटाने पर पुनः अपने मूल आकार में लौट आने का गुण (जैसे स्प्रिंग स्टील)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Trick: Wire vs Sheet</div>
          तार खींचना = <strong>Ductility</strong> | पीटकर चादर बनाना = <strong>Malleability</strong> | झटका सहना = <strong>Toughness</strong>।
        </div>
      `
    },
    {
      heading: "8.2 लौह धातुएँ (Ferrous Metals) — जिनमें लोहा मुख्य हो",
      html: `
        <div class="non-exam-detail">
          <p>लोहे के मुख्य अयस्क <strong>Haematite (लाल, ~70% Fe), Magnetite (काला, ~72% Fe), Limonite और Siderite</strong> हैं। Blast Furnace में लौह अयस्क, कोक (ईंधन) और <strong>Limestone (फ्लक्स — Slag बनाने हेतु)</strong> डालकर पिघलाया जाता है जिससे Pig Iron बनता है।</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>धातु</th><th>कार्बन % व भट्टी</th><th>विशेष गुण व उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Pig Iron (कच्चा लोहा)</strong></td><td>3%–4% कार्बन (<strong>Blast Furnace</strong>)</td><td>अयस्क से बना पहला अशुद्ध व भंगुर उत्पाद; आगे Cast Iron व Steel बनाने का कच्चा माल।</td></tr>
              <tr><td><strong>Cast Iron (ढलवाँ लोहा)</strong></td><td>2%–4.5% कार्बन (<strong>Cupola Furnace</strong>)</td><td>भंगुर (Brittle), अच्छी Compressive strength, कंपन सोखता है (Grey CI)। मशीन बेड, सरफेस प्लेट, बेंच वाइस बॉडी।</td></tr>
              <tr><td><strong>Wrought Iron (पिटवाँ लोहा)</strong></td><td>&lt; 0.1% कार्बन (<strong>Puddling Furnace</strong>)</td><td><strong>सबसे शुद्ध लोहा (99.8%)</strong>, बहुत तन्य व जंगरोधी — क्रेन हुक, चेन, रेलवे कपलिंग।</td></tr>
              <tr><td><strong>Low Carbon / Mild Steel</strong></td><td>0.05% – 0.30% कार्बन</td><td>आसानी से वेल्ड, फोर्ज व मोड़ा जा सकता है — नट-बोल्ट, चादर, स्ट्रक्चर, रिवेट।</td></tr>
              <tr><td><strong>Medium Carbon Steel</strong></td><td>0.30% – 0.70% कार्बन</td><td>मजबूत व टफ — एक्सल, शाफ्ट, गियर, क्रैंकशाफ्ट, स्पैनर।</td></tr>
              <tr><td><strong>High Carbon Steel (HCS)</strong></td><td>0.70% – 1.50% कार्बन</td><td>हार्डनिंग के बाद बहुत कठोर — फाइल, छेनी, पंच, स्क्राइबर, हैमर, स्प्रिंग।</td></tr>
              <tr><td><strong>High Speed Steel (HSS)</strong></td><td><strong>18-4-1</strong> (18% Tungsten, 4% Chromium, 1% Vanadium)</td><td>लाल गर्म (600°C) होने पर भी कठोरता नहीं खोता (<strong>Red Hardness</strong>) — ड्रिल, रीमर, लेथ कटिंग टूल।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "8.3 अलौह धातुएँ व मिश्र धातुएँ (Non-Ferrous Metals & Alloys)",
      html: `
        <div class="non-exam-detail">
          <p>जिन धातुओं में लोहा नहीं होता (या नगण्य होता है), वे Non-Ferrous हैं — ये हल्की, जंगरोधी तथा बिजली/ऊष्मा की अच्छी सुचालक होती हैं:</p>
          <ul>
            <li><strong>Copper (ताँबा — Gal. Reddish):</strong> विद्युत व ऊष्मा का उत्तम सुचालक; सोल्डरिंग आयरन बिट, तार, ट्यूब।</li>
            <li><strong>Aluminium (एल्युमिनियम — Bauxite अयस्क):</strong> बहुत हल्का (Density ~2.7 g/cm³), जंगरोधी — बर्तन, हवाई जहाज, कंडक्टर।</li>
            <li><strong>Lead (सीसा — Galena अयस्क):</strong> बहुत भारी, नरम, एसिड-रोधी — इसलिए <strong>Acid Tanks</strong> लेड शीट के बनते हैं!</li>
            <li><strong>Brass (पीतल):</strong> <strong>Copper + Zinc (Cu + Zn)</strong> — जंगरोधी, अच्छी मशीनिंग, नल, सजावटी व इलेक्ट्रिकल पुर्जे।</li>
            <li><strong>Bronze (काँसा):</strong> <strong>Copper + Tin (Cu + Sn)</strong> — घिसाव-रोधी, बुश बेयरिंग, वर्म व्हील।</li>
            <li><strong>Gun Metal:</strong> 88% Cu + 10% Sn + 2% Zn — स्टीम वाल्व, बॉयलर फिटिंग, हैवी बेयरिंग।</li>
            <li><strong>Babbitt Metal (White Metal):</strong> Tin/Lead + Antimony + Copper — इंजन क्रैंकशाफ्ट बेयरिंग लाइनिंग हेतु (कम घर्षण)।</li>
            <li><strong>Duralumin:</strong> Aluminium (95%) + Copper + Mg + Mn — हल्का व अत्यंत मजबूत (विमान बॉडी)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "8.4 ऊष्मा उपचार (Heat Treatment) व Case Hardening",
      html: `
        <div class="non-exam-detail">
          <p>स्टील को एक निश्चित तापमान (Critical Temperature ~723°C–850°C) तक गर्म करके नियंत्रित दर से ठंडा करके उसके आंतरिक गुणों (कठोरता, कोमलता, ग्रेन साइज) में बदलाव करना <strong>Heat Treatment</strong> कहलाता है।</p>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Heat Treatment के 4 मुख्य प्रोसेस (ठंडा करने का तरीका ही पहचान है!)</div>
          <ol>
            <li><strong>Annealing:</strong> स्टील को बहुत नरम (Soft) व मशीनिंग योग्य बनाना — भट्टी बंद करके <em>भट्टी के अंदर ही बहुत धीरे</em> ठंडा करते हैं।</li>
            <li><strong>Normalizing:</strong> ग्रेन स्ट्रक्चर सुधारना व वेल्डिंग/फोर्जिंग का आंतरिक तनाव (Internal stress) हटाना — <em>शांत हवा (Still Air)</em> में ठंडा करते हैं।</li>
            <li><strong>Hardening:</strong> कठोरता व घिसाव प्रतिरोध बढ़ाना — पानी, Brine (नमक पानी) या तेल में <em>तेजी से डुबोकर (Quenching)</em> ठंडा करते हैं।</li>
            <li><strong>Tempering:</strong> हार्डनिंग के बाद आई भंगुरता (Brittleness) कम करके Toughness बढ़ाना — 200°C–500°C तक पुनः गर्म करके ठंडा करते हैं।</li>
          </ol>
        </div>
        <div class="non-exam-detail">
          <p><strong>Case Hardening (Surface Hardening):</strong> Mild Steel (&lt;0.3% C) को सीधे Hardening नहीं किया जा सकता, इसलिए <em>Carburizing, Nitriding, Cyaniding, Flame या Induction Hardening</em> द्वारा केवल बाहरी सतह (Case) को कठोर व अंदरूनी कोर को टफ रखा जाता है (जैसे गियर, कैम, कैलीपर के सिरे)।</p>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "8.1",
      title: "8.1 धातुओं के यांत्रिक गुण (Mechanical Properties)",
      summary: "Ductility, Malleability, Brittleness, Toughness, Hardness व Elasticity में अंतर और उदाहरण।",
      sections: [
        {
          heading: "यांत्रिक गुणों को आसान उदाहरणों से समझें",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>गुण (Property)</th><th>अर्थ (सरल हिंदी में)</th><th>उदाहरण</th></tr></thead>
                <tbody>
                  <tr><td><strong>Ductility (तन्यता)</strong></td><td>बिना टूटे खींचकर पतला तार बनाया जा सके</td><td>ताँबा (Copper), सोना, एल्युमिनियम, Mild Steel</td></tr>
                  <tr><td><strong>Malleability (आघातवर्धनीयता)</strong></td><td>बिना टूटे पीटकर या रोल करके पतली चादर बनाई जा सके</td><td>सोना, लेड, एल्युमिनियम, Wrought Iron</td></tr>
                  <tr><td><strong>Brittleness (भंगुरता)</strong></td><td>हल्का झटका या चोट लगने पर बिना मुड़े चूर-चूर टूट जाना</td><td>Cast Iron, काँच, हाई कार्बन स्टील (बिना टेम्पर)</td></tr>
                  <tr><td><strong>Toughness (चिमड़ापन)</strong></td><td>अचानक लगने वाले झटकों और मरोड़ (Shock/Impact) को सहना</td><td>Mild Steel, Spring Steel</td></tr>
                  <tr><td><strong>Hardness (कठोरता)</strong></td><td>खरोंच, घिसाव और कटने का विरोध करना</td><td>HCS, HSS, Tungsten Carbide, Diamond</td></tr>
                  <tr><td><strong>Elasticity (प्रत्यास्थता)</strong></td><td>बल हटाने पर फिर से अपने पुराने आकार में लौट आना</td><td>स्प्रिंग स्टील</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "8.2",
      title: "8.2 लौह धातुएँ (Ferrous Metals, Ores & HSS 18-4-1)",
      summary: "Haematite/Magnetite अयस्क, Blast/Cupola/Puddling भट्टी, Pig/Cast/Wrought Iron, कार्बन के आधार पर Steel व HSS (18-4-1)।",
      sections: [
        {
          heading: "कच्चे अयस्क से स्टील तक का सफर",
          html: `
            <p>लोहा जमीन से अयस्क (Ore) के रूप में निकलता है — मुख्य अयस्क: <strong>Magnetite (काला, ~72% Fe), Haematite (लाल, ~70% Fe), Limonite, Siderite</strong>।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>धातु</th><th>भट्टी (Furnace) व कार्बन %</th><th>गुण व प्रमुख उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>Pig Iron (कच्चा लोहा)</strong></td><td><strong>Blast Furnace</strong> (3%–4% C)</td><td>Limestone (फ्लक्स) + Coke के साथ पिघलाकर बना पहला उत्पाद; बहुत भंगुर।</td></tr>
                  <tr><td><strong>Grey Cast Iron</strong></td><td><strong>Cupola Furnace</strong> (2.5%–4% C, ग्रेफाइट फ्लेक्स)</td><td>कंपन सोखता है, अच्छी मशीनिंग — मशीन बेड, सरफेस प्लेट, बेंच वाइस बॉडी।</td></tr>
                  <tr><td><strong>White / Malleable / SG Iron</strong></td><td>2%–4% C (White भंगुर; SG/Nodular तन्य)</td><td>Malleable (Annealing द्वारा — पाइप फिटिंग); SG Iron (Mg मिलाने से मजबूत क्रैंकशाफ्ट)।</td></tr>
                  <tr><td><strong>Wrought Iron (पिटवाँ लोहा)</strong></td><td><strong>Puddling Furnace</strong> (&lt;0.1% C)</td><td><strong>सबसे शुद्ध लोहा (99.8% Fe)</strong> — बहुत तन्य व जंगरोधी: क्रेन हुक, चेन, कपलिंग।</td></tr>
                  <tr><td><strong>Mild Steel (LCS)</strong></td><td>0.05% – 0.30% C</td><td>नरम व आसानी से वेल्ड/फोर्ज होने वाला — नट-बोल्ट, चादर, पाइप, स्ट्रक्चर।</td></tr>
                  <tr><td><strong>Medium Carbon Steel</strong></td><td>0.30% – 0.70% C</td><td>मजबूत व टफ — शाफ्ट, एक्सल, गियर, क्रैंकशाफ्ट, स्पैनर।</td></tr>
                  <tr><td><strong>High Carbon Steel (HCS)</strong></td><td>0.70% – 1.50% C</td><td>कठोर — फाइल, छेनी, पंच, स्क्राइबर, हैमर, हैकसॉ ब्लेड।</td></tr>
                  <tr><td><strong>High Speed Steel (HSS)</strong></td><td><strong>18-4-1</strong> (18% W, 4% Cr, 1% V)</td><td>600°C (Red Hot) पर भी धार नहीं खोता (<strong>Red Hardness</strong>) — ड्रिल, रीमर, लेथ टूल।</td></tr>
                  <tr><td><strong>Stainless Steel (18-8)</strong></td><td>18% Chromium + 8% Nickel</td><td>जंग-रोधी (Corrosion resistant — क्रोमियम मुख्य तत्व!) — स्टील रूल, मेडिकल व किचन उपकरण।</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "8.3",
      title: "8.3 अलौह धातुएँ व मिश्र धातुएँ (Non-Ferrous Metals & Alloys)",
      summary: "Copper, Aluminium (Bauxite), Lead (Acid Tank), Brass (Cu+Zn), Bronze (Cu+Sn), Gun Metal, Babbitt Metal व Duralumin।",
      sections: [
        {
          heading: "प्रमुख Non-Ferrous धातुएँ व Alloys (Exam Favorites)",
          html: `
            <ul>
              <li><strong>Copper (ताँबा):</strong> लालिमा लिए हुए, बिजली/ऊष्मा का बेहतरीन सुचालक — सोल्डरिंग बिट, इलेक्ट्रिकल वायर, गैसकेट।</li>
              <li><strong>Aluminium (Bauxite अयस्क):</strong> बहुत हल्का (2.7 g/cm³), जंगरोधी — बर्तन, एयरोस्पेस, केबल।</li>
              <li><strong>Lead (Galena अयस्क):</strong> भारी, नरम व एसिड-रोधी — इसलिए <strong>Acid Storage Tanks</strong> लेड से अस्तरित होते हैं।</li>
              <li><strong>Brass (पीतल) = Copper + Zinc:</strong> नल, इलेक्ट्रिकल टर्मिनल, बुश, सजावटी सामान।</li>
              <li><strong>Bronze (काँसा) = Copper + Tin:</strong> घिसाव कम, पानी/स्टीम से जंग नहीं — बुश बेयरिंग, वर्म गियर।</li>
              <li><strong>Gun Metal = 88% Cu + 10% Sn + 2% Zn:</strong> बॉयलर फिटिंग, स्टीम वाल्व, हैवी बेयरिंग।</li>
              <li><strong>Babbitt Metal (White Metal):</strong> Tin/Lead + Antimony + Cu — इंजन क्रैंकशाफ्ट बेयरिंग लाइनिंग हेतु।</li>
              <li><strong>Duralumin:</strong> 95% Al + Cu + Mg + Mn — अत्यंत हल्का व मजबूत (हवाई जहाज़ की बॉडी)।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "8.4",
      title: "8.4 ऊष्मा उपचार (Heat Treatment) व Case Hardening",
      summary: "Annealing, Normalizing, Hardening, Tempering और Mild Steel के लिए Case Hardening विधियाँ।",
      sections: [
        {
          heading: "Heat Treatment के 4 मुख्य प्रोसेस — ठंडा करने की दर ही असली अंतर है!",
          html: `
            ${window.ITI_DIAGRAMS.tt_sheet_heat}
            <p>स्टील को उसके Critical Temperature (~723°C–850°C) तक गर्म करके अलग-अलग गति से ठंडा करके उसके अंदर के गुणों को बदला जाता है:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रोसेस</th><th>कैसे ठंडा करते हैं?</th><th>मुख्य उद्देश्य</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Annealing</strong></td><td><strong>भट्टी के अंदर ही बहुत धीरे-धीरे</strong> (राख/चूना में दबाकर)</td><td>स्टील को एकदम नरम (Soft) व मशीनिंग/फाइलिंग योग्य बनाना।</td></tr>
                  <tr><td><strong>2. Normalizing</strong></td><td><strong>शांत हवा (Still Air)</strong> में कमरे के तापमान पर</td><td>फोर्जिंग/वेल्डिंग से आया आंतरिक तनाव हटाना व ग्रेन स्ट्रक्चर सुधारना।</td></tr>
                  <tr><td><strong>3. Hardening</strong></td><td><strong>पानी, Brine (नमक पानी) या तेल</strong> में तेज़ी से डुबोकर (Quenching)</td><td>स्टील को अत्यंत कठोर व घिसाव-रोधी बनाना (Brine सबसे तेज ठंडा करता है)।</td></tr>
                  <tr><td><strong>4. Tempering</strong></td><td>हार्डनिंग के बाद <strong>200°C–500°C</strong> तक पुनः गर्म कर ठंडा करना</td><td>भंगुरता (Brittleness) कम करके Toughness बढ़ाना (रंग: 230°C Pale Straw — स्क्राइबर; 280°C Purple — पंच/छेनी; 300°C Blue — स्प्रिंग)।</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Case Hardening (Surface Hardening):</strong> Mild Steel (&lt;0.3% C) को सीधे Hardening नहीं कर सकते, इसलिए केवल बाहरी परत को कठोर और कोर को टफ रखते हैं:</p>
            <ul>
              <li><strong>Carburizing:</strong> चारकोल/कार्बन माध्यम में 900°C पर गर्म कर सतह में कार्बन बढ़ाना।</li>
              <li><strong>Nitriding:</strong> अमोनिया गैस (500°C) द्वारा नाइट्रोजन सोखकर अति-कठोर सतह (बिना क्वेंचिंग के)।</li>
              <li><strong>Cyaniding:</strong> पिघले साइनाइड लवण में कार्बन + नाइट्रोजन दोनों प्रवेश कराना।</li>
              <li><strong>Flame / Induction Hardening:</strong> केवल गियर दाँतों या लेथ बेड को स्थानीय रूप से गर्म व क्वेंच करना।</li>
            </ul>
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
  summary: "SWG नियम, Snips, Stakes (Hatchet/Funnel/Bick Iron), Hems & Seams, Rivet प्रकार व Pitch/Margin सूत्र, Soldering vs Brazing.",
  sections: [
    {
      heading: "9.1 Sheet Metal चादरें, SWG और कटिंग/मार्किंग टूल्स",
      html: `
        <div class="non-exam-detail">
          <p>शीट मेटल कार्य में Black Iron, Galvanized Iron (GI — जिंक की परत), Stainless Steel, Copper, Aluminium और Tin Plate की पतली चादरों का उपयोग होता है।</p>
          <ul>
            <li><strong>SWG (Standard Wire Gauge):</strong> शीट व तार की मोटाई मापने का गोल डिस्क गेज (0 से 36 नंबर)। <strong>नियम:</strong> <em>SWG नंबर जितना बड़ा होगा, शीट उतनी ही पतली होगी</em> (जैसे 22 SWG, 14 SWG से पतली होती है)।</li>
            <li><strong>Snips (कैंची):</strong> <em>Straight Snip</em> (सीधी व बाहरी वक्र कटाई) तथा <em>Bent Snip</em> (अंदरूनी गोल छेद व घुमावदार कटाई)।</li>
            <li><strong>Trammel &amp; Scratch Awl:</strong> बड़ी चादरों पर बड़े वृत्त व रेखाएँ खींचने हेतु।</li>
            <li><strong>Mallet (मैलेट):</strong> लकड़ी, रबर या रॉहाइड का हथौड़ा — शीट को बिना दाग/डेंट डाले सीधा करने व मोड़ने हेतु।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Point: Stakes (सपोर्ट टूल्स) व Groover</div>
          <ul>
            <li><strong>Hatchet Stake:</strong> तेज व सीधा 90° मोड़ (Sharp bend) और किनारे मोड़ने हेतु।</li>
            <li><strong>Funnel Stake:</strong> शंक्वाकार (Conical/Funnel) आकार बनाने हेतु।</li>
            <li><strong>Bick Iron / Creasing Iron:</strong> छोटे पाइप, बेलनाकार जॉब व तार लपेटने (Wiring) हेतु।</li>
            <li><strong>Half-Moon Stake:</strong> गोल डिस्क के किनारों को ऊपर उठाने (Flanging) हेतु।</li>
            <li><strong>Groover:</strong> Grooved / Locked Seam को दबाकर पक्का लॉक करने का टूल।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "9.2 Hems, Seams & Notches (किनारे व जोड़)",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Hem (हेम):</strong> शीट के तीखे किनारे को मोड़कर सुरक्षित व मजबूत बनाना: <em>Single Hem</em>, <em>Double Hem</em> (अतिरिक्त मजबूती), <em>Wired Edge</em> (मजबूती के लिए अंदर तार डालकर मोड़ना — तार की लंबाई Allowance ≈ <code>2.5 × d</code>)।</li>
            <li><strong>Seam (सीम):</strong> दो शीट मेटल के टुकड़ों को आपस में जोड़ना: <em>Lap Seam</em>, <em>Grooved Seam</em>, <em>Single/Double Seam</em> (बर्तन/कंटेनर के तल में), <em>Paned-down Seam</em>।</li>
            <li><strong>Notch (नॉच):</strong> मोड़ते समय कोनों पर अतिरिक्त धातु को आपस में टकराने (Overlapping) से बचाने हेतु काटे गए कट — <em>Straight Notch, Square Notch, Slant Notch, V-Notch, Wire Notch</em>।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "9.3 Riveting — प्रकार, दोष व दूरी सूत्र",
      html: `
        <div class="non-exam-detail">
          <p><strong>Riveting:</strong> दो या अधिक प्लेटों/शीटों को जोड़ने का <strong>अर्ध-स्थायी (Semi-permanent)</strong> फास्टनर (Mild Steel, Copper, Aluminium, Brass)।</p>
          <ul>
            <li><strong>Rivet हेड के प्रकार:</strong> <em>Snap / Button Head</em> (सबसे आम — मजबूत जोड़), <em>Pan Head</em> (भारी संरचना/बॉयलर), <em>Countersunk Head</em> (जहाँ सतह बिल्कुल सपाट चाहिए), <em>Flat / Tinman's Rivet</em> (पतली शीट मेटल हेतु)।</li>
            <li><strong>रिवेटिंग टूल्स:</strong> <em>Rivet Set</em> (शीटों को दबाकर पास लाने हेतु), <em>Rivet Snap</em> (हेड को गोल अंतिम आकार देने हेतु), <em>Dolly</em> (नीचे से हेड को सहारा देने हेतु), <em>Drift</em> (छिद्रों को सीध में लाने हेतु)।</li>
            <li><strong>दोष:</strong> होल का एक सीध में न होना, Margin कम होने से प्लेट का किनारा फटना (Tearing), Pitch अधिक होने से गैप/लीकेज रहना।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Riveting के महत्वपूर्ण सूत्र (जहाँ d = रिवेट व्यास)</div>
          <ul>
            <li><strong>Edge Margin (किनारे से केंद्र की दूरी):</strong> <code>1.5 × d</code></li>
            <li><strong>Minimum Pitch (दो रिवेट के बीच की दूरी):</strong> <code>3 × d</code></li>
            <li><strong>Snap Head Rivet की लंबाई:</strong> <code>L = T + 1.5d</code> (जहाँ T = प्लेटों की कुल मोटाई)</li>
          </ul>
        </div>
      `
    },
    {
      heading: "9.4 Soldering & Brazing (Exam Comparison)",
      html: `
        <div class="non-exam-detail">
          <p>दो धातुओं को बिना मूल धातु (Base metal) को पिघलाए एक तीसरी कम गलनांक वाली फिलर धातु से जोड़ना Soldering या Brazing कहलाता है। इसमें <strong>Flux</strong> ऑक्साइड हटाने व जोड़ को साफ रखने का कार्य करता है।</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>अंतर का आधार</th><th>Soldering (टांका लगाना)</th><th>Brazing (ब्रेज़िंग)</th></tr></thead>
            <tbody>
              <tr><td><strong>तापमान</strong></td><td><strong>450°C से कम</strong> (~183°C–250°C)</td><td><strong>450°C से अधिक</strong> (~600°C–900°C)</td></tr>
              <tr><td><strong>Filler Metal</strong></td><td><strong>Soft Solder (Lead + Tin)</strong></td><td><strong>Spelter (Copper + Zinc)</strong>; सोने के लिए Silver Solder</td></tr>
              <tr><td><strong>मुख्य Flux</strong></td><td>Zinc Chloride (GI/ताँबा), Dilute HCl (GI), Rosin (इलेक्ट्रिकल), Tallow (लेड)</td><td><strong>Borax (सुहागा)</strong></td></tr>
              <tr><td><strong>उपकरण / स्रोत</strong></td><td>Soldering Iron (ताँबे की बिट) / Blowlamp</td><td>Oxy-acetylene Torch / Furnace</td></tr>
              <tr><td><strong>जोड़ की मजबूती</strong></td><td>कम (इलेक्ट्रिकल वायर, हल्की शीट)</td><td>अधिक मजबूत (पाइप, साइकिल फ्रेम, कार्बाइड टूल टिप)</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "9.1",
      title: "9.1 Sheet Metal चादरें, SWG नियम, Snips व Stakes",
      summary: "GI/Black Iron/Tin Plate, SWG उल्टा नियम, Straight vs Bent Snip व सभी Stakes के उपयोग।",
      sections: [
        {
          heading: "चादरें, SWG और कटिंग टूल्स",
          html: `
            <ul>
              <li><strong>प्रमुख चादरें:</strong> Black Iron (अनकोटेड), <strong>GI Sheet</strong> (Galvanized Iron — जिंक की परत से जंगरोधी, ट्रंक/डक्ट हेतु), Tin Plate (टिन कोटेड — खाद्य डिब्बे), Copper/Aluminium/Stainless Steel।</li>
              <li><strong>SWG (Standard Wire Gauge — 0 से 36 नंबर):</strong> शीट की मोटाई मापने की गोल डिस्क। <strong>गोल्डन नियम:</strong> <em>SWG नंबर जितना बड़ा होगा, शीट उतनी ही पतली होगी!</em> (जैसे 24 SWG शीट, 16 SWG से काफी पतली होती है)।</li>
              <li><strong>Snips (कैंची):</strong> <strong>Straight Snip</strong> (सीधी व बाहरी वक्र कटाई); <strong>Bent Snip</strong> (बंद गोलाकार छेद व अंदरूनी घुमावदार कटाई)।</li>
              <li><strong>Mallet:</strong> लकड़ी/रबर/रॉहाइड का हथौड़ा ताकि मोड़ते समय शीट पर निशान न पड़े।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 Stakes (शीट सपोर्ट टूल्स) व Groover</div>
              <ul>
                <li><strong>Hatchet Stake:</strong> तेज 90° मोड़ व किनारे मोड़ने हेतु।</li>
                <li><strong>Funnel Stake:</strong> शंक्वाकार (Cone / Funnel) आकार बनाने हेतु।</li>
                <li><strong>Bick Iron / Creasing Iron:</strong> छोटे पाइप, बेलनाकार जॉब व तार लपेटने (Wiring) हेतु।</li>
                <li><strong>Half-Moon Stake:</strong> गोल डिस्क के किनारों को ऊपर उठाने (Flanging) हेतु।</li>
                <li><strong>Groover:</strong> Grooved Seam को ठोककर पक्का लॉक करने का टूल।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "9.2",
      title: "9.2 Hems, Seams & Notches (किनारे व जोड़)",
      summary: "Single/Double/Wired Hem (2.5d allowance), Grooved/Locked/Double Seam और 5 प्रकार के Notches।",
      sections: [
        {
          heading: "शीट को मोड़ना, जोड़ना और कोने काटना",
          html: `
            <ul>
              <li><strong>Hem (हेम):</strong> शीट के तीखे किनारे को अंदर मोड़कर सुरक्षित व मजबूत बनाना — <em>Single Hem</em>, <em>Double Hem</em>, तथा <em>Wired Edge</em> (अंदर तार डालकर मोड़ना — तार मोड़ने का Allowance ≈ <strong>2.5 × d</strong> जहाँ d = तार का व्यास)।</li>
              <li><strong>Seam (सीम):</strong> दो शीट टुकड़ों को आपस में लॉक करके जोड़ना — <em>Lap Seam</em>, <em>Grooved Seam</em> (Groover से लॉक), <em>Single/Double Seam</em> (बर्तन/बाल्टी का तला जोड़ने हेतु), <em>Paned-down Seam</em>।</li>
              <li><strong>Notch (नॉच):</strong> मोड़ते समय कोनों पर अतिरिक्त शीट आपस में न टकराए (Overlapping न हो), इसके लिए कोने से काटा गया कट — <em>Straight Notch, Square Notch, Slant Notch (45°), V-Notch (90° मोड़ हेतु), Wire Notch</em>।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "9.3",
      title: "9.3 Riveting — प्रकार, टूल्स, सूत्र व दोष",
      summary: "Snap/Pan/Countersunk/Tinman Rivet, Rivet Set/Snap/Dolly/Drift और Margin/Pitch/Length के हल उदाहरण।",
      sections: [
        {
          heading: "Riveting प्रक्रिया, टूल्स व मुख्य सूत्र",
          html: `
            ${window.ITI_DIAGRAMS.tt_sheet_heat}
            <p><strong>Riveting</strong> दो प्लेटों/चादरों को जोड़ने की <strong>Semi-permanent (अर्ध-स्थायी)</strong> विधि है (क्योंकि बिना प्लेट तोड़े रिवेट काटकर अलग की जा सकती है)।</p>
            <ul>
              <li><strong>Rivet Head प्रकार:</strong> <em>Snap/Button Head</em> (सबसे मजबूत, संरचनात्मक), <em>Pan Head</em> (बॉयलर/भारी कार्य), <em>Countersunk Head</em> (जहाँ सतह सपाट चाहिए), <em>Flat/Tinman's Rivet</em> (पतली शीट)।</li>
              <li><strong>4 जरूरी टूल्स:</strong> <strong>Drift</strong> (दोनों प्लेटों के छेदों को सीध में लाना), <strong>Rivet Set</strong> (चादरों को दबाकर सटाना), <strong>Dolly</strong> (नीचे से बने हुए हेड को सहारा देना), <strong>Rivet Snap</strong> (ऊपरी हेड को गोल अंतिम रूप देना)।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 Riveting सूत्र व हल उदाहरण (d = रिवेट का व्यास)</div>
              <ul>
                <li><strong>Edge Margin (किनारे से केंद्र):</strong> <code>1.5 × d</code> (कम होने पर प्लेट फट जाएगी!)</li>
                <li><strong>Minimum Pitch (दो रिवेट की दूरी):</strong> <code>3 × d</code></li>
                <li><strong>Snap Head Rivet की लंबाई:</strong> <code>L = T + 1.5d</code> (T = प्लेटों की कुल मोटाई)</li>
                <li><em>उदाहरण:</em> यदि <code>4 mm</code> की दो प्लेटें (<code>T = 8 mm</code>) और <code>d = 6 mm</code> की Snap Rivet हो:<br/>
                ⇒ Margin = <code>1.5×6 = 9 mm</code> | Pitch = <code>3×6 = 18 mm</code> | Length = <code>8 + 9 = <strong>17 mm</strong></code>।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "9.4",
      title: "9.4 Soldering & Brazing (फ्लक्स, फिलर व अंतर)",
      summary: "450°C की सीमा, Soft Solder (Pb+Sn) vs Spelter (Cu+Zn), Zinc Chloride/Rosin vs Borax Flux।",
      sections: [
        {
          heading: "Soldering बनाम Brazing (पूरी तुलना)",
          html: `
            <p>दोनों विधियों में मूल धातु (Base Metal) नहीं पिघलती — केवल कम गलनांक वाली Filler Metal पिघलकर जोड़ बनाती है, और <strong>Flux</strong> सतह से ऑक्साइड हटाकर प्रवाह बढ़ाता है।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>तुलना बिंदु</th><th>Soldering (टांका लगाना)</th><th>Brazing (ब्रेज़िंग)</th></tr></thead>
                <tbody>
                  <tr><td><strong>तापमान सीमा</strong></td><td><strong>450°C से कम</strong> (~183°C–250°C)</td><td><strong>450°C से अधिक</strong> (~600°C–900°C)</td></tr>
                  <tr><td><strong>Filler Metal</strong></td><td><strong>Soft Solder (Lead + Tin)</strong></td><td><strong>Spelter (Copper + Zinc)</strong>; Silver Solder</td></tr>
                  <tr><td><strong>Flux</strong></td><td><strong>Zinc Chloride</strong> (ताँबा/पीतल), <strong>Dilute HCl</strong> (GI), <strong>Rosin</strong> (इलेक्ट्रिकल), Tallow (लेड)</td><td><strong>Borax (सुहागा)</strong></td></tr>
                  <tr><td><strong>ताकत व उपयोग</strong></td><td>हल्का जोड़ — वायरिंग, रेडियो, टिन की चादर</td><td>मजबूत जोड़ — साइकिल फ्रेम, पाइप, कार्बाइड टूल टिप</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "9.5",
      title: "9.5 Sheet Metal Pattern Development (सतह विकास विधियाँ)",
      summary: "Parallel Line (Cylinder/Prism/Elbow), Radial Line (Cone/Funnel/Pyramid) व Triangulation (Transition Piece) विधि।",
      sections: [
        {
          heading: "चादर काटने से पहले Pattern Development कैसे करें?",
          html: `
            <p>किसी 3D शीट मेटल वस्तु (जैसे बाल्टी, फनल, पाइप एल्बो, स्क्वायर ट्रे) को मोड़ने से पहले चपटी शीट पर उसका सही आकार खींचना <strong>Pattern Development</strong> कहलाता है:</p>
            <ul>
              <li><strong>1. Parallel Line Method:</strong> समान क्रॉस-सेक्शन वाली वस्तुओं — जैसे <em>Cylinder, Square/Hexagonal Prism, Pipe Elbow व T-Joint</em> के लिए। (वृत्त की परिधि = <code>π × D</code> लेकर शीट की लंबाई तय करते हैं)।</li>
              <li><strong>2. Radial Line Method:</strong> नुकीले शीर्ष वाली शंक्वाकार वस्तुओं — जैसे <em>Cone, Funnel (कीप), बाल्टी (Frustum) व Pyramid</em> के लिए।</li>
              <li><strong>3. Triangulation Method:</strong> टेढ़े-मेढ़े या बदलने वाले क्रॉस-सेक्शन (जैसे <em>Square-to-Round Transition Hood / Hopper</em>) के लिए।</li>
              <li><strong>Unwin's Formula (प्लेट की मोटाई t के अनुसार Rivet व्यास):</strong> <code>d = 6 × √t</code> (mm में)।</li>
            </ul>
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
      summary: "एसिटिलीन निर्माण, Oxygen (Black/RH) vs Acetylene (Maroon/LH), Acetone क्यों, Backfire vs Flashback।",
      sections: [
        {
          heading: "गैस वेल्डिंग सेटअप व सिलेंडर नियम",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/welding_flames_arc.jpg", "चित्र: ऑक्सी-एसिटिलीन ज्वालाएँ व आर्क वेल्डिंग सेटअप")}
            <ul>
              <li><strong>एसिटिलीन गैस निर्माण:</strong> <code>CaC₂ (Calcium Carbide) + 2H₂O → C₂H₂ (Acetylene) + Ca(OH)₂</code> (लौ का तापमान ~3100°C–3300°C)।</li>
              <li><strong>सिलेंडर में Acetone क्यों भरते हैं?</strong> शुद्ध एसिटिलीन <code>&gt;1.5 kg/cm²</code> दबाव पर अस्थिर व विस्फोटक हो जाती है, इसलिए सिलेंडर के अंदर झरझरा पदार्थ और <strong>Acetone द्रव</strong> भरकर उसमें एसिटिलीन घोली जाती है।</li>
              <li><strong>सिलेंडर सुरक्षा:</strong> सिलेंडर को हमेशा खड़ा (Upright) रखें; रेगुलेटर/वाल्व पर कभी <strong>तेल या ग्रीस न लगाएँ</strong> (शुद्ध ऑक्सीजन के संपर्क में विस्फोट हो सकता है!)।</li>
              <li><strong>Backfire vs Flashback:</strong> नोजल के मुँह पर पटाखे जैसी आवाज़ के साथ लौ बुझना = <em>Backfire</em>; लौ का होज़ पाइप के अंदर से पीछे सिलेंडर की तरफ भागना = <em>Flashback</em> (बचाव हेतु टॉर्च/रेगुलेटर पर <strong>Flashback Arrestor</strong> लगाएँ)।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 सिलेंडर व थ्रेड पहचान (100% Exam Question)</div>
              <ul>
                <li><strong>Oxygen:</strong> रंग = <strong>काला (Black)</strong>, वाल्व/नट थ्रेड = <strong>Right-Hand Thread</strong></li>
                <li><strong>Acetylene:</strong> रंग = <strong>मैरून/लाल (Maroon)</strong>, वाल्व/नट थ्रेड = <strong>Left-Hand Thread</strong> (पहचान: नट के कोनों पर छोटा कट/ग्रूव बना होता है!)</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "10.2",
      title: "10.2 तीन ऑक्सी-एसिटिलीन ज्वालाएँ (Flames) व गैस कटिंग",
      summary: "Neutral (1:1), Carburizing (3 कोन) व Oxidizing (Brass) ज्वाला और 900°C Oxy-Acetylene Cutting सिद्धांत।",
      sections: [
        {
          heading: "3 प्रकार की ज्वालाएँ पहचानना और चुनना",
          html: `
            ${window.ITI_DIAGRAMS.oxy_flames}
            <div class="table-wrap">
              <table>
                <thead><tr><th>ज्वाला (Flame)</th><th>अनुपात (O₂ : C₂H₂)</th><th>पहचान व उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>Neutral Flame</strong></td><td><strong>1 : 1</strong> (बराबर)</td><td>2 साफ क्षेत्र (चमकदार इनर कोन + बाहरी लिफाफा), ~3200°C — Mild Steel, Cast Iron, SS, Copper, Al (सबसे आम)।</td></tr>
                  <tr><td><strong>Carburizing (Reducing)</strong></td><td>एसिटिलीन अधिक</td><td><strong>3 कोन</strong> (बीच में सफेद Feather दिखता है), ~3100°C — High Carbon Steel, Alloy Steel, Stellite Hard Facing।</td></tr>
                  <tr><td><strong>Oxidizing Flame</strong></td><td>ऑक्सीजन अधिक</td><td>नुकीला छोटा सफेद कोन व तेज़ सरसराहट, ~3300°C — <strong>Brass (पीतल — जिंक वाष्पन रोकने हेतु)</strong> व Bronze।</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Oxy-Acetylene Gas Cutting:</strong> कटिंग टॉर्च में किनारों पर प्री-हीटिंग होल और बीच में एक बड़ा <strong>Oxygen Jet</strong> होल होता है। पहले लोहे को ~900°C (लाल गर्म) किया जाता है, फिर लीवर दबाकर शुद्ध ऑक्सीजन का जेट छोड़ा जाता है जो लोहे को ऑक्साइड (Slag) बनाकर काटता है।</p>
          `
        }
      ]
    },
    {
      id: "10.3",
      title: "10.3 Electric Arc Welding, Polarity (DCEN/DCEP) व Electrodes",
      summary: "AC vs DC वेल्डिंग, Arc Blow, Electrode Flux Coating के कार्य, Straight vs Reverse Polarity।",
      sections: [
        {
          heading: "आर्क वेल्डिंग कैसे काम करती है?",
          html: `
            <p>Electrode और Workpiece के बीच 2–3 mm का छोटा गैप रखने पर उच्च करंट (50–300 A) कूदकर बिजली की चिंगारी (Arc) बनाता है, जिसका तापमान <strong>3600°C–4000°C</strong> होता है।</p>
            <ul>
              <li><strong>AC Transformer vs DC Rectifier:</strong> AC मशीन सस्ती, रखरखाव आसान और इसमें <strong>Arc Blow</strong> (चुंबकीय बल से आर्क का भटकना) नहीं होता। DC में आर्क अधिक स्थिर रहता है और Non-ferrous धातुओं के लिए Polarity बदली जा सकती है।</li>
              <li><strong>Electrode Flux Coating के 3 काम:</strong> (1) आर्क को स्थिर रखना, (2) जलकर गैस की सुरक्षा ढाल बनाना (ताकि ऑक्सीजन/नाइट्रोजन वेल्ड को खराब न करे), (3) ऊपर <strong>Slag</strong> की परत बनाना जो धीरे ठंडा करती है (बाद में <strong>Chipping Hammer + Wire Brush</strong> से हटाते हैं)।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 DC Polarity (कहाँ 2/3 गर्मी जाती है?)</div>
              <ul>
                <li><strong>Straight Polarity (DCEN):</strong> Electrode (−), Workpiece (+) ⇒ <strong>2/3 गर्मी वर्कपीस</strong> पर (मोटी प्लेट व गहरी Penetration हेतु)।</li>
                <li><strong>Reverse Polarity (DCEP):</strong> Electrode (+), Workpiece (−) ⇒ <strong>2/3 गर्मी इलेक्ट्रोड</strong> पर (पतली शीट, Cast Iron व Non-ferrous हेतु)।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "10.4",
      title: "10.4 प्रमुख वेल्डिंग दोष (Weld Defects) व PPE",
      summary: "Undercut, Porosity, Slag Inclusion, Spatter, Lack of Fusion के कारण व बचाव और अनिवार्य PPE।",
      sections: [
        {
          heading: "वेल्डिंग दोष व उन्हें सुधारने के उपाय",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>दोष (Defect)</th><th>क्यों होता है?</th><th>कैसे रोकें?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Undercut</strong></td><td>बहुत ज्यादा करंट, गलत इलेक्ट्रोड कोण या तेज स्पीड</td><td>सही करंट सेट करें व किनारों पर हल्का रुकें।</td></tr>
                  <tr><td><strong>Porosity / Blowholes</strong></td><td>गीला/नमी वाला इलेक्ट्रोड या तेल/जंग लगा जॉब</td><td>इलेक्ट्रोड को ओवन में सुखाएँ व जॉब साफ करें।</td></tr>
                  <tr><td><strong>Slag Inclusion</strong></td><td>मल्टी-पास वेल्ड में पुराना स्लैग ठीक से साफ न करना</td><td>हर पास के बाद Chipping Hammer से पूरी तरह साफ करें।</td></tr>
                  <tr><td><strong>Spatter</strong></td><td>बहुत ज्यादा करंट या बहुत लंबी आर्क लेंथ</td><td>आर्क लेंथ (~इलेक्ट्रोड व्यास के बराबर) कम रखें।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ वेल्डिंग सुरक्षा</div>
              आर्क की तेज UV/IR किरणों से आँखों को बचाने (Arc Eye से बचाव) हेतु हमेशा <strong>Dark Filter Glass</strong> वाला हेलमेट, <strong>Leather Apron</strong>, <strong>Leather Gloves</strong> और स्लैग हटाते समय <strong>Clear Safety Goggles</strong> पहनें।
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
      summary: "Countersinking vs Counterboring vs Spot Facing और Reaming का Clockwise-only गोल्डन नियम।",
      sections: [
        {
          heading: "छेद की फिनिशिंग व हेड बैठाने की प्रक्रियाएँ",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रक्रिया</th><th>उद्देश्य व पहचान</th></tr></thead>
                <tbody>
                  <tr><td><strong>Countersinking</strong></td><td>छेद के मुँह को शंक्वाकार (Conical — 75°, 80°, 90°, 120°) बनाना ताकि Countersunk Screw/Rivet सतह के बराबर बैठ सके।</td></tr>
                  <tr><td><strong>Counterboring</strong></td><td>छेद के ऊपरी हिस्से को बेलनाकार (Cylindrical, Flat bottom) बड़ा करना ताकि <strong>Allen Bolt / Socket Head Screw</strong> अंदर छिप सके।</td></tr>
                  <tr><td><strong>Spot Facing</strong></td><td>कास्टिंग की खुरदुरी सतह पर छेद के चारों ओर छोटा-सा समतल स्थान बनाना ताकि नट/वॉशर सीधा बैठे।</td></tr>
                  <tr><td><strong>Reaming</strong></td><td>पहले से ड्रिल किए छेद को सटीक साइज (±0.01 mm) व चिकनी फिनिश देना (Allowance केवल <strong>0.1–0.3 mm</strong>)।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ Reamer गोल्डन नियम</div>
              Reamer को हमेशा केवल <strong>Clockwise (घड़ी की सुई की दिशा)</strong> में ही घुमाएँ — छेद से बाहर निकालते समय भी कभी Anti-clockwise (उल्टा) न घुमाएँ, वरना चिप्स फँसकर दाँते टूट जाएँगे!
            </div>
          `
        }
      ]
    },
    {
      id: "11.3",
      title: "11.3 Tapping, Tap Drill Size (TDS) & Broken Tap",
      summary: "Taper/Intermediate/Bottoming Tap Set, Cast Iron Dry Tapping, TDS (D−P) के हल सवाल व टूटा टैप निकालना।",
      sections: [
        {
          heading: "Hand Tap के 3 चरण व चलाने के नियम",
          html: `
            <p>हैंड टैप हमेशा 3 के सेट में आते हैं (HSS/HCS):</p>
            <ol>
              <li><strong>Taper (First) Tap:</strong> आगे के 6–10 थ्रेड चम्फर्ड (~4° टेपर) — थ्रेड शुरू करने व सीध में रखने हेतु।</li>
              <li><strong>Intermediate (Second) Tap:</strong> 3–4 थ्रेड चम्फर्ड (~10° टेपर) — थ्रेड गहरा करने हेतु।</li>
              <li><strong>Bottoming / Plug (Third) Tap:</strong> मात्र 1–2 थ्रेड चम्फर्ड (~20° टेपर) — <strong>Blind Hole</strong> के अंतिम तल तक पूरी थ्रेड काटने हेतु।</li>
            </ol>
            <ul>
              <li><strong>चिप्स तोड़ने का नियम:</strong> हर 1/2 चक्कर आगे घुमाने पर लगभग 1/4 चक्कर <strong>पीछे (Reverse)</strong> घुमाएँ ताकि चिप्स टूट जाएँ।</li>
              <li><strong>लुब्रिकेंट नियम:</strong> Mild Steel/Al में ऑयल/केरोसिन लगाएँ, पर <strong>Cast Iron की टैपिंग सूखी (Dry)</strong> की जाती है!</li>
              <li><strong>टूटा हुआ Tap/Stud निकालना:</strong> <em>Ezy-Out (Screw Extractor)</em>, Tap Extractor या Prick Punch से।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 Tap Drill Size (TDS) सूत्र व हल उदाहरण</div>
              <strong>सटीक सूत्र:</strong> <code>TDS = Major Diameter (D) − Pitch (P)</code> &nbsp;|&nbsp; अनुमानित: <code>0.8 × D</code><br/>
              <ul>
                <li><strong>M10 × 1.5</strong> के लिए: <code>TDS = 10 − 1.5 = <strong>8.5 mm</strong></code></li>
                <li><strong>M12 × 1.75</strong> के लिए: <code>TDS = 12 − 1.75 = <strong>10.25 mm</strong></code></li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "11.4",
      title: "11.4 Die (बाहरी थ्रेड) व Screw Thread कोण",
      summary: "Circular Split Die, Die Nut और Metric (60°), BSW (55°), BA (47.5°), Acme (29°), Square (90°), Buttress (45°)।",
      sections: [
        {
          heading: "Die के प्रकार व मानक Thread Angles",
          html: `
            <p><strong>Die (डाई):</strong> बेलनाकार छड़ या पाइप पर बाहरी (External) थ्रेड काटने हेतु (Die Stock में लगाते हैं) — <em>Circular Split Die</em> (साइज सेट करने हेतु स्क्रू), <em>Half Die</em>, <em>Die Nut</em> (चोट खाई/खराब थ्रेड सुधारने हेतु — नई थ्रेड नहीं काटती)।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Thread प्रकार</th><th>कोण</th><th>मुख्य उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>Metric (ISO V-Thread)</strong></td><td><strong>60°</strong></td><td>भारत में मानक नट-बोल्ट</td></tr>
                  <tr><td><strong>BSW / BSP</strong></td><td><strong>55°</strong></td><td>ब्रिटिश बोल्ट (BSW) व पाइप फिटिंग (BSP)</td></tr>
                  <tr><td><strong>BA (British Association)</strong></td><td><strong>47.5°</strong></td><td>घड़ी, इलेक्ट्रॉनिक्स, छोटे इंस्ट्रूमेंट स्क्रू</td></tr>
                  <tr><td><strong>Acme Thread</strong></td><td><strong>29°</strong></td><td>लेथ मशीन का <strong>Lead Screw</strong></td></tr>
                  <tr><td><strong>Square Thread</strong></td><td><strong>90°</strong></td><td>स्क्रू जैक, बेंच वाइस स्पिंडल (न्यूनतम घर्षण)</td></tr>
                  <tr><td><strong>Buttress Thread</strong></td><td><strong>45°</strong></td><td>एक दिशा में भारी भार (Quick release vice)</td></tr>
                </tbody>
              </table>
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
      summary: "Flat, Half-Round व Triangular Scraper और Prussian Blue से High Spots जाँचने की विधि।",
      sections: [
        {
          heading: "Scraping क्यों और कैसे करते हैं?",
          html: `
            <p>मशीनिंग के बाद भी सतह पर सूक्ष्म ऊँचे बिंदु (High spots) रह जाते हैं। इन्हें हाथ से <strong>Scraper</strong> द्वारा खुरचकर बेयरिंग पॉकेट व बिल्कुल समतल गाइडवे तैयार करने की प्रक्रिया <strong>Scraping</strong> है।</p>
            <ul>
              <li><strong>प्रकार:</strong> <em>Flat Scraper</em> (सपाट गाइडवे), <em>Half-Round Scraper</em> (बेलनाकार बुश बेयरिंग के अंदर), <em>Triangular Scraper</em> (छोटे गोल छेदों से Burr हटाने हेतु)।</li>
              <li><strong>High Spots कैसे जाँचें?</strong> Surface Plate पर हल्का <strong>Prussian Blue</strong> फैलाकर जॉब को उस पर हल्के से रगड़ते हैं — जो नीले धब्बे (High spots) उभरते हैं, केवल उन्हीं को खुरचा जाता है।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "12.3",
      title: "12.3 Limits, Fits, Tolerance & Interchangeability (Solved Example)",
      summary: "Basic Size, Upper/Lower Limit, Tolerance, Hole Basis System (H), 3 प्रकार के Fits व हल उदाहरण।",
      sections: [
        {
          heading: "Limits, Tolerance व Fits को आसानी से समझें",
          html: `
            ${window.ITI_DIAGRAMS.limits_fits}
            <ul>
              <li><strong>Interchangeability:</strong> मास प्रोडक्शन में किसी भी खराब पुर्जे को बिना अतिरिक्त फाइलिंग के दूसरे नए पुर्जे से सीधे बदल सकना।</li>
              <li><strong>Tolerance:</strong> स्वीकृत अधिकतम साइज (Upper Limit) और न्यूनतम साइज (Lower Limit) का अंतर — यह <strong>हमेशा धनात्मक (Positive)</strong> होता है।</li>
              <li><strong>Hole Basis System (H):</strong> होल का Lower Deviation <code>0</code> स्थिर रखकर शाफ्ट का साइज बदलकर अलग-अलग Fit प्राप्त किए जाते हैं (सबसे ज्यादा प्रचलित)।</li>
              <li><strong>3 Fits:</strong> <strong>Clearance Fit</strong> (होल हमेशा बड़ा — ढीला/स्लाइडिंग फिट), <strong>Interference Fit</strong> (शाफ्ट हमेशा बड़ा — प्रेस/श्रिंक फिट), <strong>Transition Fit</strong> (हल्का क्लियरेंस या हल्का इंटरफेरेंस — जैसे Dowel Pin)।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Example (Limits &amp; Tolerance)</div>
              यदि ड्राइंग में किसी शाफ्ट का साइज <code>25.00 ± 0.04 mm</code> दिया है:<br/>
              ⇒ Upper Limit = <code>25.04 mm</code> | Lower Limit = <code>24.96 mm</code> | <strong>Tolerance = 25.04 − 24.96 = <code>0.08 mm</code></strong>।
            </div>
          `
        }
      ]
    },
    {
      id: "12.4",
      title: "12.4 Inspection & Limit Gauges (Wringing सहित)",
      summary: "Feeler, Screw Pitch, Radius, Go/No-Go Plug vs Snap/Ring Gauge, Telescopic व Slip Gauges (Wringing)।",
      sections: [
        {
          heading: "प्रमुख Gauges व उनके उपयोग",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Gauge</th><th>किसकी जाँच करता है?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Feeler Gauge</strong></td><td>दो मिलने वाले पुर्जों के बीच संकीर्ण गैप (Clearance — जैसे वाल्व टैपेट, स्पार्क प्लग)।</td></tr>
                  <tr><td><strong>Screw Pitch Gauge</strong></td><td>थ्रेड की पिच (mm या TPI) की पहचान।</td></tr>
                  <tr><td><strong>Radius / Fillet Gauge</strong></td><td>अंदरूनी (Concave) व बाहरी (Convex) गोलाई।</td></tr>
                  <tr><td><strong>Go / No-Go Plug Gauge</strong></td><td><strong>होल (Hole)</strong> की सीमा (Go अंदर जाए; No-Go लाल निशान वाला अंदर न जाए)।</td></tr>
                  <tr><td><strong>Snap / Ring Gauge</strong></td><td><strong>शाफ्ट (External Dia)</strong> की Limit जाँचने हेतु।</td></tr>
                  <tr><td><strong>Telescopic &amp; Small Hole Gauge</strong></td><td>Indirect छिद्र माप (रीडिंग Micrometer पर पढ़ते हैं)।</td></tr>
                  <tr><td><strong>Slip Gauges (Johansson)</strong></td><td>अति-सटीक कैलिब्रेशन ब्लॉक — इन्हें स्लाइड व प्रेस करके जोड़ने की विधि को <strong>Wringing</strong> कहते हैं।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Taylor's Principle &amp; Slip Gauge Grades</div>
              <ul>
                <li><strong>Taylor's Principle (Limit Gauges):</strong> <em>GO Gauge</em> एक साथ सभी अधिकतम सामग्री सीमा (Size + Form/Alignment) जांचता है; <em>NO-GO Gauge</em> केवल एक बार में एक ही डायमेंशन जाँचता है।</li>
                <li><strong>Slip Gauge Grades:</strong> <strong>Grade 00</strong> (Reference/Calibration लैब), <strong>Grade 0</strong> (Inspection), <strong>Grade I</strong> (Tool Room), <strong>Grade II</strong> (Workshop उपयोग)।</li>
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
      summary: "Mother of Machine Tools, 4 Specification बिंदु, Cast Iron Bed, Headstock, Tailstock, Carriage व Acme Lead Screw।",
      sections: [
        {
          heading: "Lathe की पहचान, Specification व मुख्य भाग",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/centre_lathe.jpg", "चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक")}
            <p><strong>Lathe</strong> को <em>"Mother of all Machine Tools"</em> कहते हैं क्योंकि इसमें जॉब घूमता है और कटिंग टूल को फीड देकर बेलनाकार, टेपर, थ्रेड व ड्रिलिंग लगभग हर काम किया जा सकता है।</p>
            <ul>
              <li><strong>Specification (साइज कैसे बताते हैं?):</strong> (1) Height of Centres (बेड से केंद्र की ऊँचाई), (2) दोनों केंद्रों के बीच की अधिकतम दूरी, (3) Swing Diameter over Bed (बेड के ऊपर घूमने वाला अधिकतम व्यास = 2 × Centre Height), (4) Bed की कुल लंबाई।</li>
              <li><strong>Bed:</strong> Close-grained Cast Iron (कंपन सोखने व उच्च Compressive strength हेतु)।</li>
              <li><strong>Headstock:</strong> बायाँ स्थिर सिरा — स्पिंडल व स्पीड गियर बॉक्स।</li>
              <li><strong>Tailstock:</strong> दायाँ चलने वाला सिरा — लंबे जॉब को Dead/Revolving Centre से सहारा देना, ड्रिलिंग करना व <strong>Set-over विधि से हल्का Taper Turning</strong> करना।</li>
              <li><strong>Carriage:</strong> इसमें <em>Saddle (H-आकार), Cross Slide, Compound Rest (तेज टेपर काटने हेतु), Tool Post</em> और <em>Apron</em> होते हैं।</li>
              <li><strong>Lead Screw vs Feed Rod:</strong> केवल थ्रेडिंग के लिए <strong>Lead Screw (Acme Thread — 29°)</strong>; सामान्य टर्निंग फीड के लिए Feed Rod।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "13.2",
      title: "13.2 3-Jaw vs 4-Jaw Chuck, Turning Ops & Taper सूत्र",
      summary: "Self-Centering vs Independent Chuck, Facing Centre Height नियम, Knurling (Pressing), Taper की 4 विधियाँ व tan(α/2) न्यूमेरिकल।",
      sections: [
        {
          heading: "3-Jaw बनाम 4-Jaw Chuck व मुख्य Turning Operations",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>बिंदु</th><th>3-Jaw (Universal) Chuck</th><th>4-Jaw (Independent) Chuck</th></tr></thead>
                <tbody>
                  <tr><td>जबड़ों की चाल</td><td>Scroll plate से तीनों <strong>एक साथ</strong> चलते हैं</td><td>प्रत्येक जबड़ा अपने स्क्रू से <strong>अलग-अलग</strong></td></tr>
                  <tr><td>उपयोग</td><td>गोल व षट्कोणीय जॉब तेज़ी से पकड़ना</td><td>चौकोर, अनियमित, Eccentric व भारी जॉब</td></tr>
                  <tr><td>सटीकता</td><td>कम (घिसने पर run-out)</td><td>उच्चतम (DTI / Surface gauge से True करते हैं)</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Facing:</strong> सिरे को समतल करना — यदि टूल ठीक <strong>Centre Height</strong> पर न हो तो बीच में पिप (Pip/उभार) छूट जाता है!</li>
              <li><strong>Knurling:</strong> अच्छी ग्रिप के लिए सतह पर हीरे या सीधी रेखा का पैटर्न उभारना — यह कटिंग नहीं बल्कि <strong>Pressing</strong> क्रिया है (धीमी गति व भरपूर कूलैंट)।</li>
              <li><strong>Taper Turning की 4 विधियाँ:</strong> Compound Rest Swivel (छोटे तेज टेपर), Tailstock Set-over (लंबे हल्के टेपर), Taper Attachment, Form Tool।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">📐 Taper सूत्र व हल उदाहरण</div>
              <code>tan(α/2) = (D − d) / (2 × L)</code><br/>
              <em>उदाहरण:</em> यदि <code>D = 40 mm</code>, <code>d = 20 mm</code>, और टेपर लंबाई <code>L = 100 mm</code> हो:<br/>
              ⇒ <code>tan(α/2) = (40 − 20) / (2 × 100) = 20 / 200 = <strong>0.10</strong></code> (≈ 5.7° पर Compound rest सेट करें)।
            </div>
          `
        }
      ]
    },
    {
      id: "13.3",
      title: "13.3 Fasteners, Keys, Dowel Pins व Bearings",
      summary: "Dowel Pin alignment, Sunk/Feather/Gib-head/Woodruff Keys, Lock/Castle Nut व Ball vs Roller Bearings।",
      sections: [
        {
          heading: "असेंबली Fasteners व Bearings की पहचान",
          html: `
            <ul>
              <li><strong>Dowel Pin:</strong> दो पार्ट्स के छेदों को बिल्कुल सटीक स्थान (Alignment) में लॉक रखने हेतु।</li>
              <li><strong>Keys (चाबियाँ):</strong> शाफ्ट व गियर/पुल्ली के बीच टॉर्क ट्रांसमिट करना — <em>Sunk Key</em>, <em>Feather Key</em> (अक्षीय स्लाइडिंग की अनुमति), <em>Gib-head Key</em> (आसानी से निकालने के लिए सिर), <em>Woodruff Key</em> (अर्ध-वृत्ताकार — ऑटोमोबाइल टेपर शाफ्ट में)।</li>
              <li><strong>Locking Devices:</strong> Castle Nut + Split Pin, Lock Nut (Check nut), Spring Washer — कंपन से नट को खुलने से रोकते हैं।</li>
              <li><strong>Bearings:</strong> Ball Bearing (हल्का/मध्यम रेडियल भार, कम घर्षण); Roller / Tapered Roller Bearing (भारी रेडियल व एक्सियल थ्रस्ट भार)।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "13.4",
      title: "13.4 Maintenance (रखरखाव), Availability % व Lubrication",
      summary: "Preventive vs Breakdown vs Predictive Maintenance, Availability न्यूमेरिकल, Lubricants व BIS Oiling Symbols।",
      sections: [
        {
          heading: "मशीन Maintenance व स्नेहन प्रणाली",
          html: `
            <ul>
              <li><strong>Preventive Maintenance:</strong> मशीन खराब होने से <em>पहले</em> नियमित सफाई, जाँच, ऑयलिंग व समय पर पार्ट बदलना।</li>
              <li><strong>Breakdown Maintenance:</strong> मशीन रुकने/टूटने के <em>बाद</em> मरम्मत करना (महँगा व उत्पादन रोकने वाला)।</li>
              <li><strong>Predictive Maintenance:</strong> कंपन, आवाज़ व तापमान देखकर पहले से खराबी का अनुमान लगाना।</li>
              <li><strong>Lubricants:</strong> Liquid (Oil — गियर बॉक्स/स्पिंडल), Semi-solid (Grease — बेयरिंग/धीमी चाल), Solid (Graphite, MoS₂ — अत्यधिक गर्मी व दबाव)।</li>
              <li><strong>BIS Oiling Symbols:</strong> <strong>Daily = वृत्त (Circle)</strong> | <strong>Weekly = त्रिभुज (Triangle)</strong> | <strong>Monthly = वर्ग (Square)</strong>।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Example (Availability %)</div>
              <code>Availability % = (Actual Running Hours / Available Hours) × 100</code><br/>
              यदि 20 उपलब्ध घंटों में से मशीन 15 घंटे चली हो ⇒ <code>(15 / 20) × 100 = <strong>75%</strong></code>।
            </div>
          `
        }
      ]
    },
    {
      id: "13.5",
      title: "13.5 Single-Point Tool Angles, Cutting Speed & Lathe Safety",
      summary: "Rake/Clearance/Lip Angle, Machining Time सूत्र (L/(f×N)), Soluble Oil (1:20) व Lathe सुरक्षा नियम।",
      sections: [
        {
          heading: "लेथ कटिंग टूल कोण, कूलैंट व सुरक्षा नियम",
          html: `
            <ul>
              <li><strong>Single-Point Tool के मुख्य कोण:</strong> <em>Rake Angle</em> (चिप्स आसानी से बहने देने व कटिंग बल कम करने हेतु — <strong>Aluminium के लिए अधिक Positive (~15°–20°), Brass के लिए 0°</strong>), <em>Clearance (Relief) Angle</em> (6°–8° ताकि टूल जॉब से न रगड़े), <em>Wedge / Lip Angle</em>।</li>
              <li><strong>Coolant / Cutting Fluid:</strong> Mild Steel हेतु <strong>Soluble Oil (1 भाग तेल + 20 भाग पानी — सफेद दूध जैसा)</strong>; Aluminium हेतु Kerosene; <strong>Cast Iron व Brass को सूखा (Dry)</strong> काटा जाता है!</li>
              <li><strong>Machining Time सूत्र:</strong> <code>T = L / (f × N)</code> (जहाँ L = टर्निंग लंबाई, f = feed mm/rev, N = RPM)।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ लेथ मशीन पर 4 पक्के सुरक्षा नियम</div>
              1. स्पिंडल चालू करने से पहले हमेशा <strong>Chuck Key चक से बाहर</strong> निकाल लें! 2. घूमते जॉब को हाथ से कभी न रोकें व न मापें। 3. लंबे चिप्स हाथ से नहीं बल्कि <em>Chip Hook</em> से हटाएँ। 4. ढीले कपड़े, घड़ी या दस्ताने पहनकर लेथ न चलाएँ।
            </div>
          `
        }
      ]
    }
  ]
};
