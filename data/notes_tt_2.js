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
      summary: "2 Datum Edges नियम, Surface Plate Grades (1/2/3 व Granite), Angle Plate व 4 Marking Media के उपयोग।",
      sections: [
        {
          heading: "Marking Out क्या है और Datum क्यों ज़रूरी है?",
          html: `
            <p>कच्चे धातु के टुकड़े को काटने, घिसने या ड्रिल करने से पहले उस पर ड्राइंग के अनुसार रेखाएँ, केंद्र बिंदु और चाप खींचना <strong>Marking Out (लेआउट)</strong> कहलाता है।</p>
            <p><strong>Datum Rule (आधार किनारा नियम):</strong> जिस तरह घर की दीवारें बनाने से पहले एक सीधी सूत की लाइन खींची जाती है, उसी तरह धातु की दो संलग्न भुजाओं को पहले 90° पर फाइल करके <strong>Datum Edges</strong> बनाया जाता है — ताकि सारी माप एक ही स्थिर रेफरेंस से जुड़ें और गलती न जुड़े।</p>
            <ul>
              <li><strong>Surface Plate:</strong> पूरी मार्किंग का बिल्कुल समतल आधार। यह <strong>Close-grained Cast Iron</strong> या <strong>Granite</strong> से बनती है (Granite पर जंग नहीं लगता, चुंबकीय असर नहीं होता और खरोंच लगने पर धातु का Burr ऊपर नहीं उठता!)। <strong>Grade 1</strong> = टूल रूम/इंस्पेक्शन, <strong>Grade 2</strong> = वर्कशॉप, <strong>Grade 3</strong> = रफ कार्य।</li>
              <li><strong>Angle Plate:</strong> 90° पर सटीक Cast Iron ब्लॉक; स्लॉटेड टाइप में जॉब को नट-बोल्ट से क्लैम्प करके <strong>Vernier Height Gauge</strong> से ऊँचाई की समानांतर रेखाएँ खींची जाती हैं।</li>
            </ul>
          `
        },
        {
          heading: "4 प्रमुख Marking Media और Surface Plate सावधानियाँ",
          html: `
            <p>धातु की चमकदार या काली सतह पर Scriber की बारीक रेखा साफ दिखाई दे, इसके लिए पहले सतह पर एक पतली कोटिंग (<strong>Marking Media</strong>) लगाई जाती है:</p>
            <div class="callout exam">
              <div class="callout-title">🎯 4 Marking Media — किस सतह पर कौन-सा?</div>
              <ul>
                <li><strong>1. Whitewash (Chalk powder + पानी/स्पिरिट):</strong> खुरदुरी कास्टिंग और रफ फोर्जिंग सतह पर।</li>
                <li><strong>2. Prussian Blue:</strong> फाइल या मशीन की हुई चिकनी सतह पर — यह बहुत स्पष्ट और गहरी नीली लाइन देता है (सूखने में थोड़ा समय लेता है)।</li>
                <li><strong>3. Copper Sulphate (CuSO₄ + पानी + नाइट्रिक एसिड की कुछ बूँदें):</strong> मशीन की हुई स्टील पर रासायनिक क्रिया से तांबे (Copper) जैसा लाल रंग छोड़ता है (जहरीला — हाथ से न छुएँ, ब्रश से लगाएँ)।</li>
                <li><strong>4. Cellulose Lacquer:</strong> तुरंत सूखने वाला व्यावसायिक मीडिया (विभिन्न रंगों में स्प्रे/ब्रश से उपलब्ध)।</li>
              </ul>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ आम गलती: Surface Plate पर हथौड़ी चलाना</div>
              <p>कभी भी Surface Plate के ऊपर पंच (Punch) से ठोकाई न करें — इससे उसकी समतलता खराब हो जाती है। पंचिंग हमेशा अलग <strong>Marking Block / Anvil</strong> पर करें।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "6.2",
      title: "6.2 Scriber, Punches (30°/60°/90°), Divider, Try Square & V-Block",
      summary: "30°/60°/90° पंच कोणों का वैज्ञानिक कारण, Try Square Light-Gap टेस्ट, V-Block ग्रेड व Universal Surface Gauge।",
      sections: [
        {
          heading: "मार्किंग टूल्स और उनके कोणों का महत्व",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/marking_tools.jpg", "चित्र: प्रमुख मार्किंग एवं लेआउट टूल्स (Try Square, Scriber, Punches, V-Block, Surface Plate)")}
            <div class="table-wrap">
              <table>
                <thead><tr><th>टूल (Material)</th><th>कोण / ग्रेड</th><th>व्यावहारिक उपयोग व क्यों यही कोण?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Scriber (HCS)</strong></td><td>नोक <strong>12°–15°</strong></td><td>धातु की पेंसिल — Straight edge से सटाकर 30°–45° झुकाकर <strong>एक ही स्ट्रोक</strong> में लाइन खींचें।</td></tr>
                  <tr><td><strong>Prick Punch (HCS)</strong></td><td><strong>30°</strong> (या 60°)</td><td><strong>30°</strong> की तीखी नोक से लाइन पर हल्का गड्ढा बनता है ताकि <strong>Divider</strong> की नोक वृत्त खींचते समय फिसले नहीं।</td></tr>
                  <tr><td><strong>Dot Punch (HCS)</strong></td><td><strong>60°</strong></td><td>स्क्राइब्ड लाइन पर <strong>Witness Marks (गवाह बिंदु)</strong> लगाने हेतु — ताकि फाइलिंग में लाइन न मिटे।</td></tr>
                  <tr><td><strong>Centre Punch (HCS)</strong></td><td><strong>90°</strong></td><td>ड्रिलिंग से पहले चौड़ा 90° गड्ढा बनाने हेतु ताकि Drill की 118° धार केंद्र से बाहर न भागे।</td></tr>
                  <tr><td><strong>Try Square</strong></td><td>90° (Blade: Hardened Steel)</td><td><strong>90° समकोणता</strong> व <strong>समतलता (Light Gap Test)</strong> जाँचने हेतु। साइज Blade लंबाई से।</td></tr>
                  <tr><td><strong>V-Block &amp; U-Clamp</strong></td><td>V-कोण = <strong>90°</strong>; Grade A/B</td><td>गोल छड़/पाइप पकड़ने हेतु। <strong>Grade A</strong> (Steel, 100 mm तक, टूल रूम) व <strong>Grade B</strong> (CI, 300 mm तक, वर्कशॉप)।</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "Divider, Trammel और Universal Surface Gauge",
          html: `
            <ul>
              <li><strong>Try Square से समतलता जाँच (Light Gap Test):</strong> ब्लेड का किनारा फाइल की हुई सतह पर रखकर लाइट की तरफ देखें — जहाँ से रोशनी दिखे, वहाँ सतह नीची (Hollow) है और जहाँ टिका हो, वहाँ ऊँची।</li>
              <li><strong>Divider vs Trammel (Beam Compass):</strong> छोटे वृत्त/चाप (Arcs) खींचने और दूरियाँ ट्रांसफर करने के लिए <em>Divider</em>; जब बहुत बड़े वृत्त या टैंक लेआउट (जैसे 500 mm व्यास) खींचने हों तब <strong>Trammel</strong> इस्तेमाल होता है।</li>
              <li><strong>Universal Surface Gauge (Scribing Block):</strong> इसके बेस में <strong>2 Guide Pins</strong> (किनारे पर चलाने हेतु), <strong>Rocker Arm</strong> व <strong>Fine Adjusting Screw</strong> होता है। यह न केवल मार्किंग करता है, बल्कि लेथ मशीन के <strong>4-Jaw Chuck में जॉब को True (केंद्र में)</strong> करने का भी मुख्य यंत्र है!</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "6.3",
      title: "6.3 Vernier Height Gauge, Bevel Protractor व Sine Bar",
      summary: "Offset Scriber, Bevel Protractor 5' LC रीडिंग उदाहरण व Sine Bar का sin θ = H/L न्यूमेरिकल।",
      sections: [
        {
          heading: "Vernier Height Gauge व Vernier Bevel Protractor (5' LC)",
          html: `
            <ul>
              <li><strong>Vernier Height Gauge (LC = 0.02 mm):</strong> हमेशा Surface Plate पर रखकर सटीक ऊँचाई मापने व समानांतर लाइनें खींचने हेतु उपयोग होता है। इसके स्लाइडर में मुड़ा हुआ <strong>Offset Scriber</strong> लगा होता है ताकि Scriber की नोक Base की शून्य (0) सतह को ठीक छू सके।</li>
              <li><strong>Vernier Bevel Protractor (LC = 5 मिनट / 5'):</strong> यह सटीक कोण मापने का यंत्र है। Main Scale पर 1° के निशान होते हैं; Vernier Scale पर Main Scale के <code>23°</code> को <code>12</code> बराबर भागों में बाँटा जाता है ⇒ <code>1 VSD = 23°/12 = 1°55'</code> ⇒ <strong>LC = 2° − 1°55' = 5'</strong> (1° = 60')।</li>
              <li><strong>Bevel Protractor रीडिंग उदाहरण:</strong> यदि Vernier का <code>0</code> Main Scale के <code>45°</code> से आगे है और Vernier की <strong>7वीं रेखा</strong> सीध में है:<br/>
              ⇒ <code>Total Angle = 45° + (7 × 5') = <strong>45° 35'</strong></code>। (90° से कम के न्यून कोण हेतु <strong>Acute Angle Attachment</strong> लगाते हैं)।</li>
            </ul>
          `
        },
        {
          heading: "Sine Bar — सिद्धांत, मानक लंबाई व Solved Numericals",
          html: `
            <p><strong>Sine Bar</strong> अत्यंत सटीक कोण (1 मिनट तक) मापने व मशीन पर टेपर सेट करने का यंत्र है। इसके नीचे दो सटीक रोलर होते हैं जिनके केंद्रों के बीच मानक दूरी <code>L = 100, 200, या 250 mm</code> होती है। इसे Surface Plate पर <strong>Slip Gauges (ऊँचाई H)</strong> पर रखकर <strong>Trigonometry</strong> के <code>sin θ = H / L</code> से कोण निकाला जाता है।</p>
            <div class="callout tip">
              <div class="callout-title">📌 Solved Examples (Sine Bar)</div>
              <ol>
                <li><strong>उदाहरण 1:</strong> यदि <code>200 mm</code> के Sine Bar को <code>30°</code> कोण पर सेट करना हो, तो Slip Gauge की ऊँचाई H कितनी होगी? (<code>sin 30° = 0.5</code>)<br/>
                ⇒ <code>H = L × sin θ = 200 × 0.5 = <strong>100.00 mm</strong></code>।</li>
                <li><strong>उदाहरण 2:</strong> यदि <code>100 mm</code> Sine Bar पर <code>25.88 mm</code> के Slip Gauge लगाने पर सतह समतल मिले, तो कोण कितना होगा? ⇒ <code>sin θ = 25.88 / 100 = 0.2588 ⇒ <strong>θ = 15°</strong></code>।</li>
              </ol>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ 45° की सीमा</div>
              <p>Sine Bar का प्रयोग <strong>45° से अधिक कोण</strong> के लिए नहीं करना चाहिए क्योंकि बड़े कोण पर Slip Gauge में मामूली अंतर से भी कोण में बड़ी त्रुटि (Error) आने लगती है।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "6.4",
      title: "6.4 मार्किंग चरण (Step-by-Step) व सावधानियाँ",
      summary: "वर्कशॉप में मार्किंग करने के 6 क्रमबद्ध चरण, आम गलतियाँ और अध्याय 6 का Exam Recap।",
      sections: [
        {
          heading: "वर्कशॉप में सही Marking करने के 6 क्रमबद्ध चरण",
          html: `
            <ol>
              <li><strong>सफाई व बबर (Burr) हटाना:</strong> कच्चे जॉब के तेज किनारे फाइल से हल्के साफ करें ताकि हाथ न कटे और Surface Plate पर खरोंच न आए।</li>
              <li><strong>Datum Edge बनाना:</strong> दो संलग्न किनारों को 90° पर समकोण फाइल करके Try Square से चेक करें।</li>
              <li><strong>Marking Media लगाना:</strong> जॉब की सतह के अनुसार Whitewash या Prussian Blue की पतली, एकसमान परत लगाएँ व सूखने दें।</li>
              <li><strong>सेंटर व समानांतर रेखाएँ:</strong> Surface Plate पर Angle Plate व Vernier Height Gauge (या Jenny Caliper) से सभी रेखीय माप खींचें — हर लाइन <strong>एक ही स्ट्रोक</strong> में खींचें।</li>
              <li><strong>वृत्त व चाप:</strong> Prick Punch (30°) से हल्का केंद्र लगाकर Divider से वृत्त खींचें।</li>
              <li><strong>Witness &amp; Drill Punching:</strong> कटिंग लाइन पर Dot Punch (60°) से हर 3–5 mm पर बिंदु लगाएँ और जहाँ छेद करना हो वहाँ <strong>Centre Punch (90°)</strong> से गहरा निशान बनाएँ।</li>
            </ol>
          `
        },
        {
          heading: "आम गलतियाँ व Exam Recap (अध्याय 6)",
          html: `
            <div class="callout warn">
              <div class="callout-title">⚠️ इन 3 गलतियों से बचें</div>
              <ul>
                <li>Scriber को बार-बार आगे-पीछे चलाने से दोहरी लाइन बनती है और साइज गलत कटता है।</li>
                <li>प्रिक पंच (30°) की जगह सेंटर पंच (90°) से Divider बैठाने पर केंद्र सटीक नहीं मिलता।</li>
                <li>Surface Plate उपयोग न होने पर हमेशा लकड़ी के कवर से ढककर रखें व हल्का तेल लगाएँ।</li>
              </ul>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 अध्याय 6 Quick Revision</div>
              <p>Scriber = <strong>12°–15°</strong> | Prick Punch = <strong>30°</strong> | Dot Punch = <strong>60°</strong> | Centre Punch = <strong>90°</strong> | Bevel Protractor LC = <strong>5'</strong> | Height Gauge LC = <strong>0.02 mm</strong> | रफ सतह मीडिया = <strong>Whitewash</strong>।</p>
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
      summary: "Bench Vice के सभी भाग व धातु (Phosphor Bronze Box Nut क्यों?), सही ऊँचाई (~106 cm), Soft Jaws व Clamping नियम।",
      sections: [
        {
          heading: "Bench Vice की बनावट, धातु व सही ऊँचाई",
          html: `
            <p>फ़िटर जब फ़ाइलिंग, हैकसॉइंग या चिपिंग करता है, तो जॉब बिल्कुल हिलना नहीं चाहिए — इसके लिए वर्कबेंच के किनारे पर <strong>Bench Vice (Engineer's Parallel Jaw Vice)</strong> बोल्ट किया जाता है। इसका साइज <strong>जबड़ों की चौड़ाई (Width of Jaws: 100, 125, 150 mm)</strong> से बताया जाता है।</p>
            <ul>
              <li><strong>भाग व धातु:</strong> Fixed &amp; Movable Jaw Body = <strong>Cast Iron</strong> (कंपन सहने व मज़बूती हेतु); दाँतेदार Jaw Plates = Tool Steel (Hardened); Spindle = Mild Steel (<em>Square</em> या <em>Buttress thread</em>); Box Nut = <strong>Phosphor Bronze / Cast Iron</strong>।</li>
              <li><strong>Box Nut, Phosphor Bronze का क्यों बनाते हैं?</strong> यह स्टील स्पिंडल से नरम होता है ताकि लगातार कसने-खोलने पर घिसाव केवल सस्ते Box Nut में हो और महंगा Spindle सुरक्षित रहे (साथ ही घर्षण भी कम होता है)।</li>
              <li><strong>सही ऊँचाई का नियम:</strong> वाइस के ऊपर के जबड़े कारीगर की <strong>कोहनी की ऊँचाई (~106 cm)</strong> पर होने चाहिए (हाथ की मुट्ठी ठुड्डी के नीचे रखने पर कोहनी वाइस के ऊपरी सिरे को छूती हो) — इससे पूरा शरीर संतुलित दबाव डाल पाता है।</li>
            </ul>
          `
        },
        {
          heading: "Job Clamping के नियम, Soft Jaws व सुरक्षा",
          html: `
            <ul>
              <li><strong>Soft Jaws (Aluminium / Copper / Lead Caps):</strong> जब किसी तैयार या पॉलिश किए हुए जॉब या पतले एल्युमिनियम को पकड़ना हो, तो वाइस के सख्त दाँतेदार जबड़ों पर नरम धातु के कवर लगा देते हैं ताकि निशान न पड़ें।</li>
              <li><strong>वाइस से बाहर न लटकाएँ:</strong> फाइलिंग/हैकसॉइंग करते समय जॉब वाइस के जबड़ों से केवल <strong>5–10 mm</strong> ऊपर रखें — बहुत ऊँचा छोड़ने पर जॉब काँपेगा (Chattering) और तेज़ आवाज़ करेगा।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ ध्यान दें (Box Nut सुरक्षा)</div>
              <p>वाइस के हैंडल को कभी भी हथौड़े से मारकर या पाइप लगाकर अतिरिक्त कसने की कोशिश न करें — अंदर का Box Nut चटक सकता है। काम के बाद जबड़ों को पूरा चिपकाकर न रखें (हल्का गैप छोड़ें)।</p>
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
      summary: "ब्लेड लगाने की दिशा, Teeth Setting (Staggered/Wave), 14/18/24/32 TPI चयन व 2–3 दाँते नियम।",
      sections: [
        {
          heading: "Hacksaw Frame, ब्लेड की दिशा और Teeth Setting",
          html: `
            <p><strong>Hacksaw</strong> धातु को काटने का मुख्य हस्त औज़ार है। इसका Frame <em>Solid</em> या <em>Adjustable</em> (250–300 mm ब्लेड हेतु) होता है और ब्लेड की लंबाई <strong>दोनों पिन होल्स के केंद्र के बीच</strong> मापी जाती है।</p>
            <ul>
              <li><strong>ब्लेड लगाने की दिशा:</strong> ब्लेड को फ्रेम में हमेशा ऐसे लगाएँ कि उसके <strong>दाँते आगे (Wing Nut की ओर)</strong> झुके हों — कटाई केवल <strong>Forward (आगे) Stroke</strong> में होती है; वापस लाते समय दबाव पूरी तरह हटा लें।</li>
              <li><strong>Teeth Setting क्यों करते हैं?</strong> यदि सभी दाँते बिल्कुल सीध में होंगे, तो कट के अंदर ब्लेड की बॉडी दीवारों से रगड़कर फँस (Jam) जाएगी। इसलिए दाँतों को थोड़ा दाएँ-बाएँ मोड़ा जाता है ताकि कट ब्लेड से चौड़ा बने (<em>Staggered Set</em>, <em>Wave Set</em> पतले ब्लेड में, और <em>Raker Set</em>)।</li>
              <li><strong>धातु व गति:</strong> ब्लेड <strong>HCS (All-Hard / Flexible)</strong> या <strong>HSS</strong> के होते हैं; काटने की सही गति <strong>40–50 strokes/min</strong> है (इससे तेज चलाने पर दाँत गर्म होकर कुंद हो जाते हैं)।</li>
            </ul>
          `
        },
        {
          heading: "TPI / Pitch का चुनाव और काटने के 3 गोल्डन नियम",
          html: `
            <div class="callout formula">
              <div class="callout-title">📐 Hacksaw Pitch / TPI चयन (100% Exam Question!)</div>
              <ul>
                <li><strong>1.8 mm (14 TPI — Coarse):</strong> नरम धातु (Brass, Copper, Al, Mild Steel) व मोटे टुकड़े (तेज़ कटाई व चिप्स बाहर निकालने हेतु)।</li>
                <li><strong>1.4 mm (18 TPI — Medium):</strong> टूल स्टील, HCS, सामान्य कार्यशाला कार्य।</li>
                <li><strong>1.0 mm (24 TPI — Fine):</strong> पतले पाइप, एंगल आयरन, कंड्यूट।</li>
                <li><strong>0.8 mm (32 TPI — Very Fine):</strong> पतली शीट मेटल (Thin Sheet) व पतली ट्यूबिंग।</li>
              </ul>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ 2–3 दाँते का नियम व ब्लेड टूटने के कारण</div>
              <p>काटते समय हमेशा <strong>कम से कम 2 से 3 दाँते</strong> एक साथ धातु पर टिके रहने चाहिए — यदि 1.5 mm पतली शीट पर 14 TPI (1.8 mm पिच) चलाएंगे तो शीट दाँतों के बीच फँसकर दाँत तोड़ देगी! साथ ही, <strong>पुराने कट में कभी नया ब्लेड न चलाएँ</strong> (नया ब्लेड थोड़ा मोटा होने से कट में फँसकर टूट जाता है; जॉब को घुमाकर दूसरी तरफ से नया कट लगाएँ)।</p>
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
      summary: "Ductility vs Malleability, Toughness vs Hardness, Elasticity vs Plasticity में अंतर, असली उदाहरण व Exam Tricks।",
      sections: [
        {
          heading: "यांत्रिक गुण क्या होते हैं? (अक्सर भ्रमित होने वाले जोड़े)",
          html: `
            <p>एक फ़िटर को फाइलिंग, बेंडिंग या कटिंग करने से पहले पता होना चाहिए कि धातु दबाव, खिंचाव या चोट सहने पर कैसा व्यवहार करेगी। इसे <strong>Mechanical Properties</strong> कहते हैं — इन्हें उलझन वाली जोड़ियों (Pairs) में समझना सबसे आसान है:</p>
            <ul>
              <li><strong>Ductility (तन्यता) vs Malleability (आघातवर्धनीयता):</strong> दोनों में धातु बिना टूटे आकार बदलती है, लेकिन <em>Ductility</em> में धातु को <strong>खींचकर तार</strong> बनाया जाता है (Tensile force — जैसे ताँबे का तार), जबकि <em>Malleability</em> में धातु को <strong>ठोककर या रोल करके पतली चादर</strong> बनाया जाता है (Compressive force — जैसे सोने/एल्युमिनियम की फॉयल)।</li>
              <li><strong>Hardness (कठोरता) vs Toughness (चिमड़ापन):</strong> बहुत कठोर चीज़ हमेशा मजबूत नहीं होती! <em>काँच और बिना टेम्पर की हुई फाइल</em> बहुत <strong>Hard</strong> होती हैं (खरोंच नहीं लगती), पर गिरते ही चूर-चूर टूट जाती हैं क्योंकि वे <strong>Brittle</strong> हैं। वहीं <em>Mild Steel और हैमर शाफ्ट</em> में <strong>Toughness</strong> होती है — वे झटके व मोड़ को बिना टूटे सोख लेते हैं।</li>
              <li><strong>Elasticity (प्रत्यास्थता) vs Plasticity (सुघट्यता):</strong> स्प्रिंग को खींचकर छोड़ने पर वह वापस अपने आकार में लौट आता है = <em>Elasticity</em>; लेकिन लोहे को गर्म करके पीटने पर वह नए आकार में ही रुक जाता है = <em>Plasticity</em>।</li>
            </ul>
          `
        },
        {
          heading: "मुख्य यांत्रिक गुणों की तालिका व परीक्षा बिंदु",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>गुण (Property)</th><th>सरल अर्थ</th><th>असली उदाहरण</th></tr></thead>
                <tbody>
                  <tr><td><strong>Ductility (तन्यता)</strong></td><td>खींचकर पतला तार बनाया जा सके</td><td>ताँबा (Copper), सोना, एल्युमिनियम, Mild Steel</td></tr>
                  <tr><td><strong>Malleability (आघातवर्धनीयता)</strong></td><td>ठोककर/रोल कर पतली चादर बने</td><td>सोना (सर्वश्रेष्ठ), लेड, एल्युमिनियम, Wrought Iron</td></tr>
                  <tr><td><strong>Brittleness (भंगुरता)</strong></td><td>हल्के झटके से बिना मुड़े चूर हो जाना</td><td><strong>Cast Iron</strong>, काँच, हाई कार्बन स्टील (बिना टेम्पर)</td></tr>
                  <tr><td><strong>Toughness (चिमड़ापन)</strong></td><td>अचानक झटके व मरोड़ (Shock) को सहना</td><td>Mild Steel, Wrought Iron, Spring Steel</td></tr>
                  <tr><td><strong>Hardness (कठोरता)</strong></td><td>खरोंच, घिसाव और कटने का विरोध करना</td><td>HCS, HSS, Tungsten Carbide, Diamond</td></tr>
                  <tr><td><strong>Elasticity (प्रत्यास्थता)</strong></td><td>बल हटाने पर पुराने आकार में लौटना</td><td><strong>Steel</strong> (इंजीनियरिंग में स्टील रबर से अधिक Elastic है!)</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Exam Trick: सबसे ज्यादा पूछा जाने वाला विज्ञान प्रश्न</div>
              <p><strong>"स्टील और रबर में अधिक Elastic कौन है?"</strong> → वैज्ञानिक रूप से <strong>Steel (स्टील)</strong> रबर से अधिक Elastic है, क्योंकि आकार बदलने का विरोध करने की शक्ति (Young's Modulus) स्टील में रबर से कई गुना ज्यादा होती है! साथ ही सबसे अधिक Malleable व Ductile धातु <strong>सोना (Gold)</strong> है।</p>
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
      summary: "Copper, Aluminium (Bauxite), Lead (Acid Tank), Zinc, और प्रमुख Alloys (Brass, Bronze, Gun Metal 88-10-2, Babbitt, Duralumin) तुलना।",
      sections: [
        {
          heading: "प्रमुख Non-Ferrous धातुएँ (जिनमें लोहा नहीं होता)",
          html: `
            <p>जिन धातुओं में मुख्य घटक लोहा (Iron) नहीं होता, उन्हें <strong>Non-Ferrous Metals</strong> कहते हैं। इनका उपयोग मुख्यतः वहाँ होता है जहाँ <strong>कम वजन</strong>, <strong>जंग से सुरक्षा</strong>, <strong>बिजली/गर्मी का अच्छा चालन</strong> या <strong>कम घर्षण (Bearing)</strong> चाहिए:</p>
            <ul>
              <li><strong>Copper (ताँबा — Cu):</strong> लालिमा लिए भूरी धातु; बिजली और ऊष्मा की बेहतरीन सुचालक (चंदी के बाद दूसरा स्थान), अत्यधिक तन्य (Ductile) — <em>उपयोग:</em> सोल्डरिंग आयरन बिट, इलेक्ट्रिकल वायर, गैसकेट व बुश।</li>
              <li><strong>Aluminium (एल्युमिनियम — अयस्क: Bauxite):</strong> अत्यंत हल्की धातु (घनत्व <code>2.7 g/cm³</code>, स्टील से लगभग तिहाई वजन), सतह पर ऑक्साइड परत से जंगरोधी — <em>उपयोग:</em> हवाई जहाज, ओवरहेड केबल, बर्तन, रेडिएटर।</li>
              <li><strong>Lead (सीसा — अयस्क: Galena):</strong> बहुत भारी, नरम और तेज़ाब (Acid) का इस पर कोई असर नहीं होता — इसलिए <strong>Acid Storage Tanks व बैटरी प्लेट</strong> लेड से बनाए जाते हैं।</li>
              <li><strong>Zinc (जस्ता — Zn) व Tin (टिन — Sn):</strong> जिंक का मुख्य उपयोग लोहे पर जंगरोधी परत चढ़ाने (<strong>Galvanizing / GI Sheet</strong>) में होता है; टिन का उपयोग सोल्डर और खाद्य डिब्बों की कोटिंग में होता है।</li>
            </ul>
          `
        },
        {
          heading: "मिश्र धातुएँ (Alloys Table) और Exam Memory Trick",
          html: `
            <p>एक शुद्ध धातु में दूसरी धातु मिलाकर उसके गुण (मजबूती, कठोरता, घर्षण प्रतिरोध) कई गुना बढ़ाए जाते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>मिश्र धातु (Alloy)</th><th>मुख्य घटक (Composition)</th><th>प्रमुख उपयोग (Applications)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Brass (पीतल)</strong></td><td><strong>Copper (Cu) + Zinc (Zn)</strong></td><td>नल (Taps), कंडेंसर ट्यूब, इलेक्ट्रिकल टर्मिनल, रेडिएटर</td></tr>
                  <tr><td><strong>Bronze (काँसा)</strong></td><td><strong>Copper (Cu) + Tin (Sn)</strong></td><td>कम घर्षण, जंग व भाप रोधी — बुश बेयरिंग, वर्म व्हील, पंप पुर्जे</td></tr>
                  <tr><td><strong>Gun Metal</strong></td><td><strong>88% Cu + 10% Sn + 2% Zn</strong></td><td>बॉयलर फिटिंग, स्टीम वाल्व, भारी बेयरिंग</td></tr>
                  <tr><td><strong>Babbitt Metal (White Metal)</strong></td><td>Tin/Lead + Antimony + Cu</td><td>इंजन क्रैंकशाफ्ट की सॉफ्ट बेयरिंग लाइनिंग (ताकि शाफ्ट न घिसे)</td></tr>
                  <tr><td><strong>Duralumin</strong></td><td>95% Al + Cu + Mg + Mn</td><td>अत्यंत हल्का व स्टील जैसा मजबूत — <strong>हवाई जहाज की बॉडी (Aircraft)</strong></td></tr>
                  <tr><td><strong>Monel Metal</strong></td><td>Nickel (~67%) + Copper (~30%)</td><td>समुद्री खारे पानी और केमिकल पंप शाफ्ट (उच्च जंगरोधी)</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Exam Trick: Brass vs Bronze कभी न भूलें</div>
              <p><strong>Bra<u>zz</u> = Cu + <u>Z</u>inc</strong> (जहाँ नाम में Z की ध्वनि आए, वहाँ <strong>Z</strong>inc नहीं होगा — उल्टा याद रखें: <strong>Brass = Cu + Zinc</strong> और <strong>Bronze = Cu + Tin</strong>! साथ ही <strong>Gun Metal = 88-10-2</strong> व <strong>Aluminium अयस्क = Bauxite</strong> हर परीक्षा के पक्के प्रश्न हैं)।</p>
            </div>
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
      summary: "GI/Black Iron/Tin Plate, SWG का उल्टा नियम (कैसे नापते हैं), Straight vs Bent Snip व सभी Stakes के उपयोग।",
      sections: [
        {
          heading: "चादरें, SWG और कटिंग/मोड़ने के औज़ार",
          html: `
            <p>फ़िटर वर्कशॉप में पतली धातु की चादरों (обычно <code>0.4 mm से 3 mm</code> मोटी) को काटकर, मोड़कर और जोड़कर बक्से, कीप (Funnel), पाइप डक्ट व टैंक बनाना <strong>Sheet Metal Work</strong> कहलाता है।</p>
            <ul>
              <li><strong>प्रमुख चादरें:</strong> Black Iron (अनकोटेड — पेंट करके उपयोग), <strong>GI Sheet</strong> (Galvanized Iron — जिंक कोटिंग से जंगरोधी, डक्ट/बाल्टी/ट्रंक हेतु), Tin Plate (टिन कोटेड — खाद्य डिब्बे), Copper/Aluminium/Stainless Steel।</li>
              <li><strong>SWG (Standard Wire Gauge — 0 से 36 नंबर):</strong> चादर व तार की मोटाई नापने की गोल स्लॉटेड डिस्क। शीट को इसके बाहरी <strong>Slot (खाँचे)</strong> में डालकर चेक करते हैं (अंदर के गोल छेद केवल चिप/रिलीफ हेतु होते हैं, मापने के लिए नहीं!)।<br/>
              <strong>गोल्डन नियम:</strong> <em>SWG नंबर जितना बड़ा होगा, शीट उतनी ही पतली होगी!</em> (जैसे <code>16 SWG ≈ 1.6 mm</code> मोटी होती है, जबकि <code>24 SWG ≈ 0.56 mm</code> पतली होती है)।</li>
              <li><strong>Snips (शीट की कैंची):</strong> <strong>Straight Snip</strong> (सीधी कटाई व बाहरी गोलाई के लिए); <strong>Bent Snip</strong> (अंदरूनी गोल छेद और घुमावदार कटाई के लिए — इसके ब्लेड मुड़े होते हैं ताकि कटी शीट ऊपर न फँसे)।</li>
              <li><strong>Mallet:</strong> लकड़ी, रबर या रॉहाइड का हल्का हथौड़ा — शीट को सीधा करने व मोड़ने के लिए (ताकि शीट पर डेंट न पड़े या वह फैल न जाए)।</li>
            </ul>
          `
        },
        {
          heading: "Stakes (शीट सपोर्ट टूल्स) व आम गलती",
          html: `
            <p>जैसे लोहार के लिए निहाई (Anvil) होती है, वैसे ही शीट मेटल कारीगर के लिए अलग-अलग आकार की छोटी-छोटी निहाइयाँ होती हैं जिन्हें <strong>Stakes</strong> कहते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Stake / टूल</th><th>खास आकार</th><th>कहाँ उपयोग करें?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Hatchet Stake</strong></td><td>कुल्हाड़ी जैसा तेज किनारा</td><td>तेज 90° मोड़ (Sharp bend) व किनारे (Hems) मोड़ने हेतु।</td></tr>
                  <tr><td><strong>Funnel Stake</strong></td><td>शंक्वाकार (Tapered Cone)</td><td>कीप (Funnel) व शंक्वाकार पाइप मोड़ने हेतु।</td></tr>
                  <tr><td><strong>Bick Iron / Creasing Iron</strong></td><td>पतला बेलनाकार सींग + खाँचे</td><td>छोटे पाइप, बेलनाकार जॉब व किनारों पर तार लपेटने (Wiring) हेतु।</td></tr>
                  <tr><td><strong>Half-Moon Stake</strong></td><td>अर्ध-चंद्राकार धार</td><td>गोल डिस्क (जैसे बाल्टी के तले) के किनारों को ऊपर उठाने (Flanging) हेतु।</td></tr>
                  <tr><td><strong>Groover</strong></td><td>नीचे U/चपटा खाँचा वाला टूल</td><td>Grooved Seam को ऊपर से ठोककर पक्का लॉक (Lock) करने हेतु।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ आम गलती: लोहे के हथौड़े से शीट पीटना</div>
              <p>कभी भी पतली चादर को सीधा करने के लिए सीधे Ball Peen Steel Hammer न मारें — इससे धातु पतली होकर फैल (Stretch) जाती है और लहरदार (Buckled) हो जाती है। हमेशा <strong>Wooden/Rubber Mallet</strong> का इस्तेमाल करें।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "9.2",
      title: "9.2 Hems, Seams & Notches (किनारे, जोड़ व कोनों के कट)",
      summary: "Single/Double/Wired Hem (2.5d allowance), Grooved/Double Seam और मोड़ते समय Overlapping रोकने वाले 5 Notches।",
      sections: [
        {
          heading: "Hems (किनारे सुरक्षित करना) व Seams (शीट जोड़ना)",
          html: `
            <ul>
              <li><strong>Hem (हेम):</strong> कटी हुई शीट का किनारा रेज़र की तरह तेज होता है और जल्दी मुड़ सकता है। उसे अंदर मोड़कर सुरक्षित व सख्त बनाना Hem कहलाता है:
                <ul>
                  <li><em>Single Hem:</em> किनारे को 180° एक बार अंदर मोड़ना।</li>
                  <li><em>Double Hem:</em> किनारे को दो बार मोड़ना (बड़े बक्सों में अधिक मजबूती हेतु)।</li>
                  <li><em>Wired Edge (False Wiring):</em> किनारे में गोल तार लपेटकर मोड़ना — तार मोड़ने का <strong>Allowance = <code>2.5 × d</code></strong> (जहाँ <code>d</code> = तार का व्यास; जैसे <code>3 mm</code> तार के लिए <code>2.5 × 3 = <strong>7.5 mm</strong></code> अतिरिक्त शीट छोड़नी होगी!)।</li>
                </ul>
              </li>
              <li><strong>Seam (सीम):</strong> दो शीट टुकड़ों को आपस में मोड़कर लॉक करना — <em>Lap Seam</em> (ओवरलैप जोड़), <em>Grooved Seam</em> (Groover से लॉक — पाइप/डक्ट हेतु), <em>Single/Double Seam</em> (बर्तन या बाल्टी के नीचे तला जोड़ने हेतु), <em>Paned-down Seam</em>।</li>
            </ul>
          `
        },
        {
          heading: "Notches (नॉच) — कोने काटना क्यों ज़रूरी है?",
          html: `
            <p>जब आप किसी चपटी शीट के चारों किनारे मोड़कर एक चौकोर डिब्बा या ट्रे बनाते हैं, तो कोनों पर दो तरफ की पट्टियाँ आपस में टकराकर मोटी परत (Overlapping/Bulging) बना लेंगी। इससे बचने के लिए मोड़ने से पहले कोनों पर जो अतिरिक्त टुकड़ा काटा जाता है, उसे <strong>Notch (नॉच)</strong> कहते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Notch का नाम</th><th>आकार</th><th>कब काटते हैं?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Straight Notch</strong></td><td>सीधा कट</td><td>केवल किनारा मोड़ने वाली लाइन तक कट देने हेतु।</td></tr>
                  <tr><td><strong>Square Notch</strong></td><td>90° वर्गाकार टुकड़ा</td><td>चपटे किनारे वाला चौकोर डिब्बा (Square Box) बनाते समय।</td></tr>
                  <tr><td><strong>Slant Notch</strong></td><td>45° तिरछा कट</td><td>जब Single Hem को 90° कोने पर मोड़ना हो ताकि किनारे न टकराएँ।</td></tr>
                  <tr><td><strong>V-Notch</strong></td><td>V-आकार का कट</td><td>90° या किसी निश्चित कोण पर मोड़कर सटीक जोड़ बनाने हेतु।</td></tr>
                  <tr><td><strong>Wire Notch</strong></td><td>सीढ़ी जैसा विशेष कट</td><td>Wired Edge वाले कोनों पर तार खुला रखने हेतु।</td></tr>
                </tbody>
              </table>
            </div>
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
      title: "9.4 Soldering & Brazing (फ्लक्स, फिलर व कार्य विधि)",
      summary: "Capillary Action, 450°C सीमा, Soft Solder (Pb+Sn) vs Spelter (Cu+Zn), सही Flux चयन व Tinning/Cleaning नियम।",
      sections: [
        {
          heading: "Soldering बनाम Brazing — सिद्धांत व पूरी तुलना",
          html: `
            <p>दोनों प्रक्रियाओं में मूल धातु (Base Metal) को पिघलाया <strong>नहीं</strong> जाता — केवल कम गलनांक वाली Filler Metal पिघलकर <strong>Capillary Action (केशिका आकर्षण)</strong> से दो सटी हुई धातुओं के सूक्ष्म गैप में समा जाती है।</p>
            <p><strong>Flux (फ्लक्स) क्यों लगाते हैं?</strong> गर्म करने पर धातु पर ऑक्सीजन की परत (Oxide) बन जाती है, जिस पर पिघला सोल्डर नहीं चिपकता। Flux इस ऑक्साइड को घोलकर हटाता है और पिघले सोल्डर को आसानी से फैलाता है।</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>तुलना बिंदु</th><th>Soldering (टांका लगाना)</th><th>Brazing (ब्रेज़िंग)</th></tr></thead>
                <tbody>
                  <tr><td><strong>तापमान सीमा</strong></td><td><strong>450°C से कम</strong> (~183°C–250°C)</td><td><strong>450°C से अधिक</strong> (~600°C–900°C)</td></tr>
                  <tr><td><strong>Filler Metal</strong></td><td><strong>Soft Solder (Lead + Tin)</strong></td><td><strong>Spelter (Copper + Zinc)</strong>; Silver Solder</td></tr>
                  <tr><td><strong>मुख्य Flux</strong></td><td><strong>Zinc Chloride</strong> (ताँबा/पीतल), <strong>Dilute HCl / Killed Acid</strong> (GI), <strong>Rosin</strong> (इलेक्ट्रिकल), Tallow (लेड)</td><td><strong>Borax (सुहागा)</strong></td></tr>
                  <tr><td><strong>ताकत व उपयोग</strong></td><td>हल्का जोड़ — इलेक्ट्रिकल वायर, पीसीबी, टिन/GI चादर</td><td>मजबूत जोड़ — साइकिल फ्रेम, पाइप, कार्बाइड टूल टिप</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "सही Soldering करने के नियम (Tinning व Acid Cleaning)",
          html: `
            <ul>
              <li><strong>Soldering Bit की धातु:</strong> हमेशा <strong>ताँबे (Copper)</strong> की बनती है क्योंकि ताँबा ऊष्मा को तेजी से सोखता और छोड़ता है तथा टिन इसके साथ आसानी से चिपक जाता है।</li>
              <li><strong>Tinning of Bit:</strong> नया काम शुरू करने से पहले गरम ताँबे की बिट को फाइल से साफ करके <strong>Sal Ammoniac (नौसादर / NH₄Cl)</strong> पर रगड़ते हैं और सोल्डर की पतली चमकदार परत चढ़ाते हैं — तभी जोड़ साफ बनता है।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ आम गलती: एसिड फ्लक्स को बिना धोए छोड़ देना</div>
              <p>GI शीट पर <strong>Dilute HCl</strong> या <strong>Zinc Chloride</strong> (Corrosive Flux) से सोल्डरिंग करने के बाद जोड़ को तुरंत गुनगुने पानी से धोकर सुखा देना चाहिए — वरना बचा हुआ एसिड कुछ दिनों में शीट को गलाकर जंग लगा देगा! (इलेक्ट्रिकल काम में इसीलिए केवल Non-corrosive <strong>Rosin</strong> लगाते हैं)।</p>
            </div>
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
              <div class="callout-title">🧮 उदाहरण 1: सिलेंडर बनाने के लिए चपटी शीट की लंबाई?</div>
              <p>यदि <code>D = 140 mm</code> व्यास और <code>200 mm</code> ऊँचाई का बेलनाकार पाइप बनाना हो (Seam allowance = <code>12 mm</code>):<br/>
              ⇒ शीट की लंबाई = <code>π × D + Seam Allowance = (22/7 × 140) + 12 = 440 + 12 = <strong>452 mm</strong></code> (चौड़ाई = 200 mm)।</p>
            </div>
            <div class="callout formula">
              <div class="callout-title">📐 Unwin's Formula (प्लेट की मोटाई से रिवेट व्यास)</div>
              <p><code>d = 6 × √t</code> (mm में) | <em>उदाहरण:</em> यदि <code>4 mm</code> मोटी प्लेट जोड़नी हो, तो Rivet व्यास <code>d = 6 × √4 = 6 × 2 = <strong>12 mm</strong></code> होगा।</p>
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
