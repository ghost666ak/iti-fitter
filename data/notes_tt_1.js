// Trade Theory Part 1: Detailed NIMI/NSQF Year 1 Study Notes (Chapters 1–5)
// Includes .non-exam-detail layers for deep study and .callout.exam / .callout.formula for Exam Mode highlights.

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_1_safety"] = {
  id: "tt_1_safety",
  subject: "Trade Theory (TT)",
  title: "1. Safety & Occupational Health (कार्यशाला सुरक्षा)",
  summary: "संपूर्ण Safety नोट्स: PPE, Hazards, Hierarchy of Control, Fire Safety, Electric Shock & First Aid, ISO 7010 Signs, 5S, LOTO, Waste Disposal व Hand Tool Safety.",
  sections: [
    {
      heading: "1.1 कार्यशाला सुरक्षा (Workshop Safety) व प्रकार",
      html: `
        <div class="non-exam-detail">
          <p><strong>परिभाषा:</strong> कार्यशाला में काम करते समय स्वयं को, सहकर्मियों को, मशीनों को और उपकरणों को दुर्घटना, चोट एवं नुकसान से बचाना ही <strong>Workshop Safety</strong> कहलाता है। अधिकांश दुर्घटनाएँ जल्दबाज़ी, लापरवाही, अज्ञानता, अनुचित औज़ार या गलत मुद्रा (Posture) के कारण होती हैं।</p>
          <ul>
            <li><strong>General Safety (सामान्य सुरक्षा):</strong> पूरे कार्यस्थल के नियम — फर्श पर तेल/ग्रीस न फैलने देना (अन्यथा Sawdust/रेत डालकर साफ करें), वर्कशॉप में न दौड़ना, पर्याप्त रोशनी व वेंटिलेशन रखना और गैंगवे (रास्ता) हमेशा खाली रखना।</li>
            <li><strong>Personal Safety (व्यक्तिगत सुरक्षा):</strong> ढीले कपड़े, टाई, घड़ी, अंगूठी या खुले लंबे बाल न रखना; काम पर पूरा ध्यान (Concentration) रखना; सही PPE पहनना।</li>
            <li><strong>Machine Safety (मशीन सुरक्षा):</strong> सफाई, माप लेने या ऑयलिंग से पहले मशीन बंद व आइसोलेट करना; सभी घूमते हिस्सों पर Safety Guard लगे होना; किसी और की मशीन बिना अनुमति न चलाना।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Point: Personal vs General vs Machine Safety</div>
          <strong>"अपने काम पर ध्यान केंद्रित रखना"</strong> = Personal Safety | <strong>"फर्श व गैंगवे साफ रखना"</strong> = General Safety | <strong>"गार्ड लगाना व मेन स्विच बंद करना"</strong> = Machine Safety।
        </div>
      `
    },
    {
      heading: "1.2 व्यक्तिगत सुरक्षा उपकरण (PPE — Personal Protective Equipment)",
      html: `
        <div class="non-exam-detail">
          <p>PPE वे सुरक्षा कवच और उपकरण हैं जिन्हें कर्मचारी शरीर के संवेदनशील अंगों को कार्यस्थल के खतरों से बचाने के लिए पहनते हैं। इन्हें दो वर्गों में बाँटा जाता है: <strong>Non-Respiratory</strong> (हैलमेट, चश्मा, दस्ताने, जूते, एप्रन) और <strong>Respiratory</strong> (डस्ट मास्क, गैस रेस्पिरेटर, SCBA)।</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>PPE उपकरण</th><th>सुरक्षा अंग</th><th>मुख्य उपयोग / खतरा</th></tr></thead>
            <tbody>
              <tr><td><strong>Safety Helmet (हैलमेट)</strong></td><td>सिर (Head)</td><td>ऊपर से गिरने वाली वस्तुओं और सिर की चोट से सुरक्षा</td></tr>
              <tr><td><strong>Safety Goggles (चश्मा)</strong></td><td>आँख (Eyes)</td><td>ग्राइंडिंग/चिपिंग के उड़ते धातु कण (Chips) व धूल से</td></tr>
              <tr><td><strong>Safety Gloves (दस्ताने)</strong></td><td>हाथ (Hands)</td><td>कटने, जलने, गर्मी व रसायन से (चमड़ा वेल्डिंग में; रबर इलेक्ट्रिकल/एसिड में)</td></tr>
              <tr><td><strong>Safety Shoes (सुरक्षा जूते)</strong></td><td>पैर (Feet)</td><td>भारी जॉब गिरने से बचाव (<strong>Steel Toe Cap</strong>) व तेल में फिसलने से</td></tr>
              <tr><td><strong>Ear Plugs / Ear Muffs</strong></td><td>कान (Ears)</td><td>उच्च डेसिबल शोर (&gt; 85 dB) से बहरापन रोकने हेतु</td></tr>
              <tr><td><strong>Respirator / Mask</strong></td><td>फेफड़े (Lungs)</td><td>वेल्डिंग धुआँ (Fumes), धूल व जहरीली गैस से श्वसन सुरक्षा</td></tr>
              <tr><td><strong>Face Shield / Welding Screen</strong></td><td>पूरा चेहरा व आँख</td><td>आर्क वेल्डिंग (UV/IR किरणें — Dark Glass) और ग्राइंडिंग के छींटों से</td></tr>
              <tr><td><strong>Leather Apron (चमड़े का एप्रन)</strong></td><td>शरीर / छाती</td><td>वेल्डिंग व गैस कटिंग की उड़ती चिंगारियों (Sparks) से</td></tr>
              <tr><td><strong>Safety Harness & High-Vis Vest</strong></td><td>पूरा शरीर</td><td>1.8 मीटर से अधिक ऊँचाई पर गिरने से बचाव (Harness)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ ध्यान दें: घूमती मशीन पर Gloves मना हैं!</div>
          <strong>Lathe, Drilling या Milling</strong> जैसी घूमने वाली मशीनों पर कभी भी ढीले कपड़े या दस्ताने पहनकर काम नहीं करना चाहिए, क्योंकि वे घूमते स्पिंडल में फँसकर हाथ खींच सकते हैं।
        </div>
      `
    },
    {
      heading: "1.3 खतरे (Hazards), जोखिम (Risk) और नियंत्रण क्रम",
      html: `
        <div class="non-exam-detail">
          <p><strong>Hazard:</strong> कोई भी स्रोत, वस्तु या स्थिति जिससे चोट, बीमारी या संपत्ति को नुकसान हो सकता है (जैसे: खुला बिजली का तार, बिना गार्ड ग्राइंडर)।<br/>
          <strong>Risk:</strong> किसी Hazard से नुकसान होने की संभावना (Probability) और उसकी गंभीरता (Severity) का मेल।<br/>
          <strong>Accident vs Near Miss:</strong> अनियोजित घटना जिससे चोट/नुकसान हो = <em>Accident</em>; जिसमें चोट लगते-लगते बच जाए = <em>Near Miss</em>।</p>
          <ul>
            <li><strong>7 मुख्य कार्यस्थल Hazards:</strong> (1) <em>Mechanical</em> (घूमते गियर, बेल्ट, तेज धार), (2) <em>Electrical</em> (शॉर्ट सर्किट, गीले हाथ, खराब अर्थिंग), (3) <em>Chemical</em> (एसिड, सॉल्वेंट, जहरीली गैस), (4) <em>Physical</em> (शोर, कंपन, अत्यधिक गर्मी/ठंड, रेडिएशन), (5) <em>Ergonomic</em> (गलत ऊँचाई/मुद्रा, बार-बार झुकना), (6) <em>Biological</em> (बैक्टीरिया, वायरस, फंगस), (7) <em>Psychosocial</em> (तनाव, थकान, नाइट शिफ्ट)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam High-Yield: खतरे को नियंत्रित करने का क्रम (Hierarchy of Control)</div>
          <ol>
            <li><strong>Elimination (हटाना):</strong> खतरे को जड़ से पूरी तरह खत्म करना — <em>सबसे अधिक प्रभावी</em>।</li>
            <li><strong>Substitution (बदलना):</strong> अधिक खतरनाक पदार्थ/प्रक्रिया की जगह कम खतरनाक विकल्प चुनना।</li>
            <li><strong>Engineering Control:</strong> मशीनों पर Guard, Interlock, Exhaust Hood लगाना।</li>
            <li><strong>Administrative Control:</strong> नियम, शिफ्ट रोटेशन, ट्रेनिंग व साइन बोर्ड लगाना।</li>
            <li><strong>PPE:</strong> व्यक्तिगत सुरक्षा उपकरण पहनना — <em>सबसे अंतिम व कम प्रभावी उपाय</em>।</li>
          </ol>
        </div>
      `
    },
    {
      heading: "1.4 अग्नि सुरक्षा (Fire Safety), Extinguisher & PASS विधि",
      html: `
        <div class="callout formula">
          <div class="callout-title">🔥 Fire Triangle (अग्नि त्रिकोण) & Fire Tetrahedron</div>
          आग लगने के 3 आवश्यक तत्व: <strong>1. Heat (ऊष्मा) + 2. Fuel (ईंधन) + 3. Oxygen (ऑक्सीजन)</strong>।<br/>
          आधुनिक <strong>Fire Tetrahedron</strong> में 4वाँ तत्व <strong>Chemical Chain Reaction</strong> है।<br/>
          <strong>आग बुझाने के 3 सिद्धांत:</strong> <em>Cooling</em> (पानी से Heat कम करना) | <em>Starving</em> (ईंधन हटाना/काटना) | <em>Smothering</em> (झाग/CO₂/कंबल से Oxygen रोकना)।
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Fire Class</th><th>ईंधन का प्रकार</th><th>उपयुक्त Fire Extinguisher</th></tr></thead>
            <tbody>
              <tr><td><strong>Class A</strong></td><td>ठोस कार्बनिक पदार्थ (लकड़ी, कागज, कपड़ा, रबर)</td><td>Water (पानी), Foam, ABC Dry Powder</td></tr>
              <tr><td><strong>Class B</strong></td><td>ज्वलनशील तरल (पेट्रोल, डीजल, तेल, ग्रीस, पेंट)</td><td>Foam, CO₂, Dry Chemical Powder (DCP)</td></tr>
              <tr><td><strong>Class C</strong></td><td>ज्वलनशील गैसें (LPG, प्रोपेन, मीथेन, एसिटिलीन)</td><td>Dry Chemical Powder (DCP), Halon/CO₂</td></tr>
              <tr><td><strong>Class D</strong></td><td>ज्वलनशील धातुएँ (मैग्नीशियम, सोडियम, पोटैशियम, टाइटेनियम)</td><td>Special Dry Powder (TEC Powder / सूखी रेत)</td></tr>
              <tr><td><strong>Class F / K</strong></td><td>खाना पकाने के तेल व वसा (Kitchen Oil / Fat)</td><td>Wet Chemical Extinguisher</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ बिजली की आग व BIS मानक नोट (Exam Top Question!)</div>
          <ul>
            <li>भारतीय मानक (BIS) में <strong>Class E</strong> का कोई अलग वर्ग नहीं होता।</li>
            <li><strong>Live Electrical Fire:</strong> बिजली के उपकरणों में लगी आग पर कभी भी Water या Foam न डालें (करंट का खतरा!) — हमेशा <strong>CO₂ (Carbon Dioxide)</strong>, <strong>Halon / CTC</strong> या <strong>DCP</strong> (Non-conductive) का उपयोग करें।</li>
            <li><strong>PASS विधि:</strong> <strong>P</strong>ull (पिन खींचें) → <strong>A</strong>im (आग की जड़/आधार पर निशाना) → <strong>S</strong>queeze (लीवर दबाएँ) → <strong>S</strong>weep (दाएँ-बाएँ घुमाएँ)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "1.5 प्राथमिक चिकित्सा (First Aid), Electric Shock व Waste Disposal",
      html: `
        <div class="non-exam-detail">
          <p>डॉक्टर या एम्बुलेंस आने से पहले घायल व्यक्ति की जान बचाने के लिए मौके पर दी जाने वाली प्रारंभिक सहायता <strong>First Aid</strong> है।</p>
          <ul>
            <li><strong>बिजली का झटका (Electric Shock) लगने पर:</strong> सबसे पहले मुख्य पावर स्विच बंद करें; यदि स्विच दूर हो तो सूखे लकड़ी के डंडे, रबर मैट या सूखे कपड़े से पीड़ित को अलग करें (कभी नंगे हाथ से न छुएँ!)। साँस न चलने पर तुरंत कृत्रिम श्वसन (<strong>Artificial Respiration — Schafer's / Silvester's / Mouth-to-Mouth</strong>) व CPR दें।</li>
            <li><strong>ABC of First Aid:</strong> <strong>A</strong> = Airway (श्वसन मार्ग साफ करना), <strong>B</strong> = Breathing (साँस की जाँच), <strong>C</strong> = Circulation (नाड़ी/हृदय गति जाँचना)।</li>
            <li><strong>First Aid Box:</strong> Sterile Gauze, पट्टियाँ (Triangular/Crepe), Antiseptic (Dettol/Savlon), Burn Gel, Scissors, Safety Pins, Cotton, ORS। (बिना डॉक्टर की सलाह की गोलियाँ/दवाइयाँ नहीं रखते)।</li>
            <li><strong>आपातकालीन नंबर:</strong> <strong>112</strong> (राष्ट्रीय आपातकालीन), <strong>108</strong> (एम्बुलेंस), <strong>101</strong> (फायर ब्रिगेड)।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 First Aid के 3P & कचरा पृथक्करण (Waste Bin Colour Code)</div>
          <ul>
            <li><strong>3P of First Aid:</strong> <strong>P</strong>reserve life (जान बचाना), <strong>P</strong>revent deterioration (हालत बिगड़ने से रोकना), <strong>P</strong>romote recovery (जल्दी ठीक करना)। प्रतीक: हरे रंग पर सफेद <strong>(+)</strong>।</li>
            <li><strong>Waste Bin Colour Code:</strong> <strong>कागज (Paper)</strong> = नीला (Blue) | <strong>प्लास्टिक (Plastic)</strong> = पीला (Yellow) | <strong>धातु (Metal)</strong> = लाल (Red) | <strong>काँच (Glass)</strong> = हरा (Green) | <strong>खाद्य/जैविक</strong> = काला (Black)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "1.6 सुरक्षा संकेत (Safety Signs — ISO 7010 & IS 9457)",
      html: `
        ${window.ITI_DIAGRAMS.safety_signs}
        <div class="table-wrap">
          <table>
            <thead><tr><th>संकेत प्रकार</th><th>आकार व रंग</th><th>Prefix</th><th>उदाहरण</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Prohibition (निषेध)</strong></td><td>गोल, सफेद पृष्ठभूमि, लाल बॉर्डर व तिरछी लाल रेखा (Red ≥ 35%)</td><td><strong>P</strong></td><td>P002 धूम्रपान निषेध, No Entry</td></tr>
              <tr><td><strong>2. Warning (चेतावनी)</strong></td><td>समबाहु त्रिभुज, पीली पृष्ठभूमि, काला बॉर्डर व प्रतीक (Yellow ≥ 50%)</td><td><strong>W</strong></td><td>W012 बिजली का खतरा, आग का खतरा</td></tr>
              <tr><td><strong>3. Mandatory (अनिवार्य)</strong></td><td>गोल, ठोस नीली पृष्ठभूमि पर सफेद प्रतीक (Blue ≥ 50%)</td><td><strong>M</strong></td><td>M004 आँखों की सुरक्षा पहनें, हैलमेट पहनें</td></tr>
              <tr><td><strong>4. Safe Condition</strong></td><td>वर्गाकार/आयताकार, हरी पृष्ठभूमि पर सफेद प्रतीक (Green ≥ 50%)</td><td><strong>E</strong></td><td>E001 Emergency Exit, E003 First Aid</td></tr>
              <tr><td><strong>5. Fire Equipment</strong></td><td>वर्गाकार/आयताकार, लाल पृष्ठभूमि पर सफेद प्रतीक (Red ≥ 50%)</td><td><strong>F</strong></td><td>F001 Fire Extinguisher</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "1.7 5S सिद्धांत, LOTO, Machine & Hand Tool Safety",
      html: `
        <div class="callout exam">
          <div class="callout-title">🎯 जापानी 5S सिद्धांत (Housekeeping — बहुत पूछा जाता है!)</div>
          <ol>
            <li><strong>Seiri (सेइरी) — Sort (छँटाई):</strong> अनावश्यक वस्तुओं को हटाकर केवल जरूरी सामान रखना (Red Tag विधि)।</li>
            <li><strong>Seiton (सेइतोन) — Set in Order (सुव्यवस्था):</strong> "हर वस्तु के लिए एक स्थान और हर वस्तु अपने स्थान पर" (Shadow Board)।</li>
            <li><strong>Seiso (सेइसो) — Shine (सफाई):</strong> मशीन व कार्यस्थल की नियमित सफाई व जाँच।</li>
            <li><strong>Seiketsu (सेइकेत्सु) — Standardize (मानकीकरण):</strong> पहले तीन S के लिए नियम, रंग कोड व चेकलिस्ट बनाना।</li>
            <li><strong>Shitsuke (शित्सुके) — Sustain (अनुशासन):</strong> सभी नियमों की आदत डालना व लगातार पालन करना।</li>
          </ol>
        </div>
        <div class="non-exam-detail">
          <ul>
            <li><strong>LOTO (Lockout Tagout):</strong> मशीन की मरम्मत के दौरान ऊर्जा स्रोत को बंद करके ताला व चेतावनी टैग लगाना। मुख्य नियम: <strong>"One Person, One Lock"</strong> (एक व्यक्ति, एक ताला — Lockout Hasp में 6 छेद होते हैं)।</li>
            <li><strong>Hand Tool Safety:</strong> ढीले हैंडल का हथौड़ा न चलाएँ (Wedge ठीक हो); <strong>Mushroom Head वाली Chisel</strong> ग्राइंड करके ठीक करें; बिना हैंडल की <strong>File</strong> कभी न चलाएँ (Tang हाथ में घुस सकता है); नुकीले औज़ार जेब में न रखें।</li>
            <li><strong>Manual Material Handling (सही तरीके से वजन उठाना):</strong> कमर/पीठ सीधी रखें, पैरों में संतुलित दूरी हो और घुटनों को मोड़कर टाँगों की मांसपेशियों की ताकत से वजन उठाएँ।</li>
          </ul>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_2_tools_overview"] = {
  id: "tt_2_tools_overview",
  subject: "Trade Theory (TT)",
  title: "2. Fitter Tools — Overview (फिटर औजारों का परिचय)",
  summary: "फिटर ट्रेड के 5 मुख्य औज़ार वर्ग, उनकी धातु (HCS/Tool Steel), Holding/Fastening/Striking Tools (Spanners, Pliers, Screwdriver) व देखभाल।",
  sections: [
    {
      heading: "2.1 Fitter Tools क्या हैं और इनकी मुख्य धातुएँ",
      html: `
        <div class="non-exam-detail">
          <p>वर्कशॉप में किसी धातु के टुकड़े को मापने, निशान लगाने, मजबूती से पकड़ने, काटने, छीलने, छेद करने, घिसने और दो पुर्जों को आपस में फिट करने के लिए जिन हस्त औज़ारों (Hand Tools) का उपयोग होता है, उन्हें <strong>Fitter Tools</strong> कहते हैं। आधुनिक सीएनसी मशीनों के बावजूद एक कुशल फिटर के लगभग <strong>75% कार्य</strong> सटीक हैंड टूल्स की मदद से ही पूरे किए जाते हैं।</p>
          <ul>
            <li><strong>Tool Selection का सिद्धांत:</strong> हमेशा काम के अनुसार सही साइज व प्रकार का टूल चुनें — गलत टूल (जैसे पेचकस को छेनी बनाना या पाना की जगह प्लायर लगाना) से नट-बोल्ट के कोने घिसते हैं और चोट लगती है।</li>
            <li><strong>Heat Treatment:</strong> कटिंग व स्ट्राइकिंग टूल्स को Hardened और Tempered किया जाता है ताकि किनारा मुड़े या टूटे नहीं।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Capsule: किस टूल की कौन-सी धातु?</div>
          <ul>
            <li><strong>Cutting & Marking Tools (File, Chisel, Scriber, Punch, Hacksaw):</strong> <strong>High Carbon Steel (HCS)</strong> या Tool Steel</li>
            <li><strong>Drills, Reamers, Milling Cutters:</strong> <strong>High Speed Steel (HSS 18-4-1)</strong></li>
            <li><strong>Spanners, Wrenches, Hammers:</strong> <strong>Chrome Vanadium Steel / Drop-forged Carbon Steel</strong></li>
            <li><strong>Bench Vice Body / Surface Plate:</strong> <strong>Cast Iron (ढलवाँ लोहा)</strong></li>
          </ul>
        </div>
      `
    },
    {
      heading: "2.2 कार्य के आधार पर फिटर औजारों की 5 श्रेणियाँ",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>श्रेणी</th><th>मुख्य कार्य</th><th>प्रमुख उदाहरण</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Measuring & Marking</strong></td><td>साइज मापना, समतलता जाँचना, निशान लगाना</td><td>Steel Rule, Calipers, Try Square, Scriber, Punch, Surface Plate</td></tr>
              <tr><td><strong>2. Holding & Supporting</strong></td><td>जॉब को मजबूती से पकड़ना व सहारा देना</td><td>Bench Vice, Pipe Vice, Hand Vice, Pin Vice, C-Clamp, V-Block</td></tr>
              <tr><td><strong>3. Cutting & Finishing</strong></td><td>काटना, छीलना, छेद करना, सतह चिकनी करना</td><td>Hacksaw, File (रेती), Chisel (छेनी), Drill, Tap & Die, Scraper</td></tr>
              <tr><td><strong>4. Striking & Fastening</strong></td><td>चोट मारना, नट-बोल्ट या स्क्रू कसना/खोलना</td><td>Hammer (हथौड़ा), Spanners (पाने), Screwdriver, Allen Key, Pliers</td></tr>
              <tr><td><strong>5. Precision Instruments</strong></td><td>बहुत बारीक व सटीक (0.01 mm तक) माप लेना</td><td>Vernier Caliper, Micrometer, Dial Test Indicator, Slip Gauges</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "2.3 Holding & Fastening Tools (Spanners, Pliers, Screwdrivers)",
      html: `
        <div class="non-exam-detail">
          <p>फिटर वर्कशॉप में कटिंग टूल्स के अलावा छोटे-बड़े नट-बोल्ट कसने व छोटे जॉब पकड़ने वाले टूल्स से भी हर साल प्रश्न पूछे जाते हैं:</p>
          <ul>
            <li><strong>Pin Vice (पिन वाइस):</strong> बहुत पतले तार, पिन या छोटे गोल जॉब पकड़ने के लिए (हैंडल घुमाने पर Collet चक कसता है)।</li>
            <li><strong>Hand Vice (हैण्ड वाइस):</strong> छोटे स्क्रू, रिवेट, चाबी आदि पर ड्रिलिंग या फाइलिंग करते समय हाथ में पकड़ने हेतु (Wing nut से कसता है)।</li>
            <li><strong>Pipe Vice (पाइप वाइस):</strong> गोल पाइप या रॉड को काटते/थ्रेडिंग करते समय मजबूती से जकड़ने हेतु (V-आकार के दाँतेदार जबड़े, 4 बिंदुओं पर पकड़)।</li>
            <li><strong>Spanners (पाने):</strong>
              <ul>
                <li><em>Open-ended Spanner:</em> जबड़ों का सिरा अक्ष से <strong>15°</strong> कोण पर झुका होता है ताकि तंग जगह में पाना पलटकर घुमाया जा सके।</li>
                <li><em>Ring Spanner:</em> 12 बिंदुओं पर नट को पूरी तरह घेरता है — सबसे कम फिसलता है और अधिक टॉर्क देता है।</li>
                <li><em>Adjustable Spanner:</em> वर्म स्क्रू से जबड़े का साइज बदला जाता है; हमेशा <strong>Fixed Jaw की दिशा में</strong> बल लगाना चाहिए।</li>
                <li><em>Allen Key (Hexagonal Wrench):</em> Socket Head Cap Screws (हेक्सागोनल सॉकेट स्क्रू) कसने/खोलने हेतु (L-आकार, Chrome Vanadium Steel)।</li>
              </ul>
            </li>
            <li><strong>Pliers (प्लायर):</strong> Combination Plier (काटने व पकड़ने), Long Nose Plier (तंग जगह व इलेक्ट्रॉनिक्स), Circlip Plier (Internal/External लॉक रिंग निकालने हेतु)।</li>
            <li><strong>Screwdriver (पेचकस):</strong> साइज <strong>Blade की लंबाई और टिप की चौड़ाई</strong> से लिया जाता है। Phillips (+) और Flat (−) मुख्य प्रकार हैं।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Quick Points: Vice & Spanner</div>
          <ul>
            <li>अत्यधिक छोटे/पतले तार पकड़ने हेतु = <strong>Pin Vice</strong> | 15° झुके जबड़े = <strong>Open-end Spanner</strong>।</li>
            <li>नट के कोने खराब होने से बचाने के लिए सबसे सुरक्षित = <strong>Ring Spanner / Box Socket</strong>।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "2.4 औजारों की देखभाल, 5S भंडारण और सुरक्षा नियम",
      html: `
        <div class="non-exam-detail">
          <ol>
            <li><strong>अलग-अलग भंडारण:</strong> Precision Measuring Tools (Micrometer, Vernier) को कभी भी File, Hammer या Chisel के साथ न रखें — हमेशा उनके मखमली बॉक्स में रखें।</li>
            <li><strong>जंग से बचाव:</strong> काम खत्म होने पर टूल्स को सूखे कपड़े से पोंछकर हल्का तेल (Anti-rust oil) लगाएँ।</li>
            <li><strong>Spanner पर पाइप न लगाएँ:</strong> अतिरिक्त टॉर्क के लिए पाने के सिरे पर लोहे का पाइप (Cheater bar) लगाकर जोर न लगाएँ — पाना टूट सकता है।</li>
            <li><strong>Hammers को कभी बिना Wedge (फन्नी) के न चलाएँ:</strong> हैंडल में तिरछी धातु या लकड़ी की Wedge कसकर लगी होनी चाहिए।</li>
          </ol>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_3_steel_rule"] = {
  id: "tt_3_steel_rule",
  subject: "Trade Theory (TT)",
  title: "3. Measuring Tools: Steel Rule (स्टील रूल)",
  summary: "सीधा (Direct / Line Measuring) औज़ार: धातु, साइज, Metric (0.5 mm) व British (1/64\") Least Count, 6 प्रमुख प्रकार, Parallax Error और देखभाल।",
  sections: [
    {
      heading: "3.1 परिचय, धातु और Graduations",
      html: `
        <div class="non-exam-detail">
          <p><strong>Steel Rule</strong> एक <strong>Direct Line Measuring Tool</strong> (सीधा लंबाई मापने का औज़ार) है, जिसका उपयोग साधारण (Non-precision) माप लेने तथा ड्राइंग से जॉब पर सीधे निशान लगाने के लिए किया जाता है।</p>
          <ul>
            <li><strong>धातु (Material):</strong> <strong>Spring Steel</strong> या <strong>Stainless Steel</strong> (ताकि इसमें लचीलापन बना रहे, मुड़ने पर टूटे नहीं और पसीने/नमी से जंग न लगे)। सतह को चमक-रहित (Satin Chrome finish) बनाया जाता है ताकि रोशनी में रीडिंग आसानी से पढ़ी जा सके।</li>
            <li><strong>मानक साइज:</strong> <strong>150 mm (6 इंच), 300 mm (12 इंच), 600 mm (24 इंच)</strong> और <strong>1000 mm</strong>। (सामान्य चौड़ाई 18–25 mm और मोटाई ~0.5–1 mm)।</li>
            <li><strong>स्केल अंकन (Graduations):</strong> एक किनारे पर Metric (ऊपर mm में बड़े निशान और नीचे <strong>0.5 mm</strong> के निशान) तथा दूसरे किनारे पर British/Inch (1/8", 1/16", 1/32", <strong>1/64"</strong>) अंकित होते हैं।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Steel Rule का अल्पतमांक (Least Count — Exam Guarantee!)</div>
          <ul>
            <li><strong>मीट्रिक प्रणाली (Metric LC):</strong> <strong>0.5 mm</strong></li>
            <li><strong>ब्रिटिश प्रणाली (British/Inch LC):</strong> <strong>1/64 inch</strong></li>
          </ul>
        </div>
      `
    },
    {
      heading: "3.2 Steel Rule के 6 प्रमुख प्रकार व विशेष उपयोग",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>प्रकार</th><th>विशेषता व उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Standard Engineer's Rule</strong></td><td>सामान्य कार्यशाला में सीधी लंबाई मापने और Caliper से माप स्थानांतरित करने के लिए।</td></tr>
              <tr><td><strong>2. Flexible Steel Rule</strong></td><td>अति-पतला और लचीला (Spring Steel); घुमावदार, बेलनाकार या वक्र (Curved) सतहों पर माप लेने के लिए।</td></tr>
              <tr><td><strong>3. Hook Rule</strong></td><td>एक सिरे पर 90° मुड़ा हुआ हुक लगा होता है; छिद्र, पाइप के अंदरूनी किनारे या छिपे हुए कंधे (Shoulder) से सटीक माप लेने हेतु।</td></tr>
              <tr><td><strong>4. Narrow Rule</strong></td><td>चौड़ाई मात्र <strong>5 mm</strong>; संकरी नालियों (Keyways/Slots) या छोटे छेदों के अंदर की गहराई मापने के लिए।</td></tr>
              <tr><td><strong>5. Short Rule Set (5-piece)</strong></td><td>3/8" से 1" तक के छोटे ब्लेड और अलग हैंडल — बहुत तंग जगह या डाई कैविटी मापने हेतु।</td></tr>
              <tr><td><strong>6. Shrink Rule</strong></td><td><strong>Foundry / Pattern Making</strong> में उपयोग! पिघली धातु ठंडी होकर सिकुड़ती (Shrinkage) है, इसलिए इसके mm/inch निशान वास्तविक से थोड़े बड़े बने होते हैं।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "3.3 सही रीडिंग लेने की विधि व Parallax Error",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Parallax Error (लंबन त्रुटि):</strong> यदि आँख को Steel Rule के निशान के ठीक लंबवत (90° ऊपर) न रखकर तिरछा देखा जाए, तो रीडिंग 0.5 mm तक गलत पढ़ी जा सकती है — इसे <strong>Parallax Error</strong> कहते हैं।</li>
            <li><strong>सही रखने का तरीका:</strong> रूल को मापी जाने वाली सतह पर खड़ा (Edgewise) रखना चाहिए ताकि स्केल के निशान जॉब की सतह को सीधे स्पर्श करें और छाया या गैप न बने।</li>
            <li><strong>Reference Edge के साथ:</strong> यदि रूल का 0 सिरा घिस गया हो, तो 10 mm या 1 cm के निशान से माप शुरू करें और अंत में कुल रीडिंग से 10 mm घटा दें।</li>
          </ul>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ सावधानियाँ (Precautions)</div>
          इसे कभी भी स्क्रूड्राइवर, स्क्राइबर या धातु खुरचने के औज़ार की तरह उपयोग न करें; इसके किनारों को चोट से बचाएँ; फाइल/छेनी के साथ मिलाकर न रखें (Graduations घिस जाएँगी); उपयोग के बाद हल्का तेल लगाकर रखें।
        </div>
      `
    },
    {
      heading: "3.4 Keyway Seat Rule & Steel Tape (संबद्ध रूल)",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Keyway Seat Rule (Box Section Rule):</strong> 90° L-आकार के क्रॉस-सेक्शन वाला विशेष रूल — बेलनाकार शाफ्ट की लंबाई के समानांतर (Parallel) सीधी रेखा खींचने के काम आता है।</li>
            <li><strong>Steel Measuring Tape:</strong> लंबी दूरी (2m, 3m, 5m) मापने हेतु स्प्रिंग कॉइल टेप।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Recap: Steel Rule से 4 पक्के सवाल</div>
          1. Metric LC = <strong>0.5 mm</strong> | 2. British LC = <strong>1/64"</strong> | 3. Pattern Making में = <strong>Shrink Rule</strong> | 4. पतली नाली में = <strong>Narrow Rule (5 mm)</strong>।
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_4_calipers"] = {
  id: "tt_4_calipers",
  subject: "Trade Theory (TT)",
  title: "4. Measuring Tools: Calipers (साधारण, वर्नियर, डिजिटल व डायल)",
  summary: "विस्तृत Calipers नोट्स: Ordinary Calipers (Firm/Spring, Outside/Inside/Jenny) तथा Precision Calipers (Vernier, Digital, Dial), LC गणना व इंटरैक्टिव सिम्युलेटर।",
  sections: [
    {
      heading: "4.1 साधारण कैलीपर (Ordinary Caliper — Indirect Measuring Tool)",
      html: `
        <div class="non-exam-detail">
          <p><strong>परिचय:</strong> साधारण कैलीपर एक <strong>Indirect / Transfer Measuring Instrument</strong> है क्योंकि इस पर कोई ग्रेजुएशन (स्केल) नहीं होता — पहले इसकी टाँगों को जॉब के साइज पर सेट करते हैं, फिर उसे Steel Rule पर रखकर माप पढ़ी जाती है।</p>
          <ul>
            <li><strong>धातु:</strong> High Carbon Steel (HCS) या Mild Steel (Mild Steel के मापने वाले सिरों को घिसने से बचाने हेतु <strong>Case Hardened</strong> किया जाता है)।</li>
            <li><strong>साइज (Specification):</strong> कैलीपर का साइज उसके <strong>रिवेट या पिवट के केंद्र (Center of Rivet/Pivot) से टाँग की नोक (Point of Leg)</strong> तक की सीधी दूरी से लिया जाता है (100, 150, 200, 300 mm)।</li>
            <li><strong>माप ट्रांसफर नियम:</strong> Outside Caliper को Steel Rule के 0 सिरे पर <em>उँगली के सहारे</em> लगाकर पढ़ते हैं; Inside Caliper के लिए Steel Rule का सिरा किसी समतल प्लेट (Surface Plate) पर टिकाकर पढ़ते हैं।</li>
          </ul>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>वर्गीकरण</th><th>प्रकार</th><th>विशेषता व उपयोग</th></tr></thead>
            <tbody>
              <tr><td rowspan="2"><strong>जोड़ के आधार पर</strong></td><td>Firm Joint Caliper</td><td>रिवेट और वॉशर से जुड़ा; हल्की चोट/झटका लगने पर माप बदल सकती है।</td></tr>
              <tr><td>Spring Joint Caliper</td><td>ऊपर स्प्रिंग व पिवट + स्क्रू-नट; फाइन एडजस्टमेंट आसान, माप जल्दी नहीं हिलती।</td></tr>
              <tr><td rowspan="3"><strong>आकार व उपयोग</strong></td><td>Outside Caliper</td><td>टाँगें अंदर की ओर मुड़ी; बाहरी व्यास, लंबाई/मोटाई मापने हेतु।</td></tr>
              <tr><td>Inside Caliper</td><td>टाँगें बाहर की ओर मुड़ी; सुराख (Hole) का भीतरी व्यास व स्लॉट चौड़ाई।</td></tr>
              <tr><td><strong>Odd-Leg / Jenny / Hermaphrodite</strong></td><td>एक टाँग सीधी व नुकीली, दूसरी <strong>45°</strong> पर अंदर मुड़ी। किनारे के समानांतर रेखा खींचने व गोल छड़ का केंद्र ज्ञात करने हेतु (<strong>मुख्यतः Marking Tool</strong>!)।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "4.2 वर्नियर कैलीपर (Vernier Caliper — Pierre Vernier)",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/vernier_caliper.jpg", "चित्र: वर्नियर कैलीपर के सभी मुख्य भाग (Metric Vernier Caliper)")}
        ${window.ITI_DIAGRAMS.vernier_caliper}
        <div class="non-exam-detail">
          <p><strong>आविष्कारक:</strong> फ्रांसीसी गणितज्ञ <strong>Pierre Vernier</strong> (1631)।</p>
          <p><strong>कार्य सिद्धांत:</strong> यह दो अलग-अलग पैमानों — <strong>Main Scale</strong> और <strong>Vernier Scale</strong> के एक डिवीज़न के सूक्ष्म अंतर (Difference between 1 MSD and 1 VSD) के सिद्धांत पर कार्य करता है।</p>
          <ul>
            <li><strong>मुख्य भाग व कार्य:</strong>
              <ul>
                <li><em>Fixed &amp; Movable Outside Jaws:</em> बाहरी व्यास, लंबाई और मोटाई मापने हेतु।</li>
                <li><em>Fixed &amp; Movable Inside Jaws:</em> छेद/स्लॉट का आंतरिक व्यास मापने हेतु (दोनों जबड़ों के बीच की मोटाई पहले से कैलिब्रेटेड होती है)।</li>
                <li><em>Depth Rod / Probe:</em> स्टेप, स्लॉट या ब्लाइंड होल की गहराई मापने हेतु।</li>
                <li><em>Locking Screw &amp; Fine Adjustment:</em> रीडिंग स्थिर करने और बारीक सेटिंग के लिए।</li>
              </ul>
            </li>
            <li><strong>3 प्रकार के Vernier Caliper:</strong> Type A (दोनों तरफ निशान + Depth bar), Type B (नीचे-ऊपर जबड़े नहीं, केवल एक तरफ बाहरी/आंतरिक माप), Type C (दोनों तरफ Knife-edge व बड़ी रेंज)।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Vernier Caliper के सूत्र व हल उदाहरण</div>
          <ul>
            <li><strong>Least Count (LC):</strong> <code>LC = 1 MSD − 1 VSD</code> (सामान्य मीट्रिक वर्नियर में: 49 MSD = 50 VSD ⇒ <code>LC = 1 − 49/50 = <strong>0.02 mm</strong></code>; कुछ में 9 MSD = 10 VSD ⇒ <code>0.1 mm</code> या 19 MSD = 20 VSD ⇒ <code>0.05 mm</code>)।</li>
            <li><strong>Total Reading:</strong> <code>Reading = MSR + (VSR × LC)</code></li>
            <li><strong>उदाहरण:</strong> यदि LC = <code>0.02 mm</code>, Main Scale Reading (MSR) = <code>24 mm</code>, और Vernier की 15वीं रेखा सीध में है (VSR = 15):<br/>
            ⇒ <code>Reading = 24 + (15 × 0.02) = 24 + 0.30 = <strong>24.30 mm</strong></code>।</li>
          </ul>
        </div>
        <div id="vernierSimMount"></div>
      `
    },
    {
      heading: "4.3 Zero Error, रीडिंग सावधानियाँ व Error सुधार",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Zero Error की जाँच:</strong> दोनों जबड़ों को धीरे से मिलाने पर Main Scale का '0' और Vernier Scale का '0' एक सीध में होने चाहिए।
              <ul>
                <li><em>Positive Error:</em> Vernier का 0, Main Scale के 0 से <strong>दाईं ओर (आगे)</strong> हो ⇒ रीडिंग में से <strong>घटाते (-)</strong> हैं।</li>
                <li><em>Negative Error:</em> Vernier का 0, Main Scale के 0 से <strong>बाईं ओर (पीछे)</strong> हो ⇒ रीडिंग में <strong>जोड़ते (+)</strong> हैं।</li>
              </ul>
            </li>
            <li><strong>वर्कशॉप सावधानियाँ:</strong> जबड़ों को बहुत ज़ोर से न दबाएँ (चपटा होने से त्रुटि आती है); घूमते जॉब पर कभी न मापें; उपयोग के बाद जबड़ों के बीच हल्का गैप छोड़कर साफ़ बॉक्स में रखें।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "4.4 Vernier vs Digital vs Dial Caliper तुलना",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>विशेषता</th><th>Vernier Caliper</th><th>Digital Caliper</th><th>Dial Caliper</th></tr></thead>
            <tbody>
              <tr><td>माप दिखाने का तरीका</td><td>Main + Vernier Scale</td><td>LCD स्क्रीन (mm/inch बटन)</td><td>गोलाकार डायल व सुई (Pointer)</td></tr>
              <tr><td>बैटरी</td><td>नहीं</td><td>हाँ (CR2032 / LR44)</td><td>नहीं</td></tr>
              <tr><td>मुख्य तकनीक</td><td>Vernier Principle</td><td>Capacitive / Electronic Sensor</td><td><strong>Rack and Pinion</strong></td></tr>
              <tr><td>Zero Setting</td><td>Zero Error जाँच</td><td>किसी भी स्थिति में Zero Button</td><td>Dial Bezel घुमाकर + Lock</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Points: Calipers</div>
          <ul>
            <li>Jenny / Odd-leg Caliper = <strong>45° मुड़ी टाँग</strong> (Marking tool)।</li>
            <li>Dial Caliper का मैकेनिज्म = <strong>Rack and Pinion</strong>।</li>
            <li>सामान्य Metric Vernier Caliper LC = <strong>0.02 mm</strong> (British Vernier LC = <strong>0.001 inch</strong>)।</li>
          </ul>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_5_micrometer"] = {
  id: "tt_5_micrometer",
  subject: "Trade Theory (TT)",
  title: "5. Measuring Tools: Micrometer (माइक्रोमीटर)",
  summary: "Outside, Inside, Depth, Thread व Vernier Micrometer, Screw & Nut सिद्धांत, 0.01 mm & 0.001\" LC, Zero Error व इंटरैक्टिव रीडिंग सिम्युलेटर।",
  sections: [
    {
      heading: "5.1 परिचय व कार्य सिद्धांत (Working Principle — Exam #1 MCQ!)",
      html: `
        <div class="non-exam-detail">
          <p><strong>Micrometer</strong> का आविष्कार William Gascoigne / Jean Laurent Palmer द्वारा किया गया। यह एक अति-सूक्ष्ममापी (Precision Measuring Instrument) है जो <strong>0.01 mm</strong> (और Vernier Micrometer में <strong>0.001 mm</strong>) तक की सटीकता से माप लेता है। इसकी मानक माप रेंज 25 mm के अंतराल में होती है (जैसे 0–25 mm, 25–50 mm, 50–75 mm, 75–100 mm)।</p>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: माइक्रोमीटर का कार्य सिद्धांत</div>
          माइक्रोमीटर <strong>Screw and Nut (स्क्रू और नट / पेंच और ढिबरी)</strong> या <strong>Lead and Pitch</strong> के सिद्धांत पर कार्य करता है। जब थिम्बल को 1 पूरा चक्कर घुमाया जाता है, तो स्पिंडल अपनी 1 पिच (<strong>0.5 mm</strong>) के बराबर आगे या पीछे बढ़ता है।
        </div>
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/outside_micrometer.jpg", "चित्र: आउटसाइड माइक्रोमीटर (0–25 mm, LC = 0.01 mm) के मुख्य भाग")}
        ${window.ITI_DIAGRAMS.micrometer}
      `
    },
    {
      heading: "5.2 Outside Micrometer के मुख्य भाग (Parts & Materials)",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>भाग का नाम</th><th>धातु / विशेषता</th><th>कार्य (Function)</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Frame (U/C-फ्रेम)</strong></td><td>Drop-forged Steel या Cast Iron</td><td>अन्य भागों को पकड़ता है; इस पर रेंज (जैसे 0–25 mm) व LC लिखा होता है; हीट इंसुलेशन पैड लगा होता है।</td></tr>
              <tr><td><strong>2. Anvil (एन्विल)</strong></td><td>Alloy Steel (<strong>Tungsten Carbide</strong> tipped)</td><td>फ्रेम के बाएँ सिरे पर स्थिर मापने वाला सिरा।</td></tr>
              <tr><td><strong>3. Spindle (स्पिंडल)</strong></td><td>Alloy Steel (Hardened &amp; ground)</td><td>चलने वाला सिरा जिस पर <strong>0.5 mm पिच की थ्रेड</strong> कटी होती है।</td></tr>
              <tr><td><strong>4. Sleeve / Barrel (स्लीव)</strong></td><td>क्रोम प्लेटेड स्टील</td><td>स्थिर बेलनाकार भाग जिस पर <strong>Datum Line</strong>, ऊपर 1 mm व नीचे 0.5 mm के निशान होते हैं।</td></tr>
              <tr><td><strong>5. Thimble (थिम्बल)</strong></td><td>बेवेल्ड किनारा + नर्लिंग</td><td>इसके बेवेल किनारे पर <strong>0 से 50 बराबर भाग</strong> अंकित होते हैं।</td></tr>
              <tr><td><strong>6. Ratchet Stop (रैचेट स्टॉप)</strong></td><td>थिम्बल के पीछे छोटा सिरा</td><td><strong>बहुत महत्वपूर्ण:</strong> जॉब पर <strong>एकसमान और सीमित दबाव (Uniform Pressure)</strong> डालने के लिए ('टिक-टिक' करके फिसलता है)।</td></tr>
              <tr><td><strong>7. Lock Nut / Lever</strong></td><td>स्पिंडल के पास नर्ल्ड रिंग</td><td>माप लेने के बाद स्पिंडल को लॉक (स्थिर) करने के लिए।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "5.3 Least Count (अल्पतमांक) व Reading लेने का सूत्र",
      html: `
        <div class="callout formula">
          <div class="callout-title">📐 Metric & British Micrometer की गणित</div>
          <ul>
            <li><strong>Metric Spindle Thread Pitch:</strong> <code>0.5 mm</code> (1 पूरे चक्कर में 0.5 mm चाल; 2 चक्कर = 1 mm)</li>
            <li><strong>Metric Thimble Divisions:</strong> <code>50 divisions</code> ⇒ <strong>LC = 0.5 / 50 = <code>0.01 mm</code></strong></li>
            <li><strong>British Micrometer LC:</strong> <code>0.001 inch</code> (Sleeve पर 1 inch = 40 भाग = 0.025" प्रति Pitch; Thimble = 25 भाग ⇒ 0.025 / 25 = <strong>0.001"</strong>)</li>
            <li><strong>Reading Formula:</strong> <code>Total Reading = Main Scale (Sleeve) Reading + (Thimble Division × 0.01 mm)</code></li>
          </ul>
        </div>
        <div class="non-exam-detail">
          <h3>📌 Solved Reading Examples (ध्यान से समझें):</h3>
          <div class="callout tip">
            <div class="callout-title">उदाहरण 1 (केवल 1 mm वाला निशान):</div>
            यदि Sleeve पर <strong>12 mm</strong> का निशान दिख रहा है (0.5 mm का आधा निशान नहीं दिख रहा) और Thimble की <strong>28वीं रेखा</strong> Datum line की सीध में है:<br/>
            ⇒ <code>Reading = 12.00 + (28 × 0.01) = <strong>12.28 mm</strong></code>
          </div>
          <div class="callout tip">
            <div class="callout-title">उदाहरण 2 (जब 0.5 mm का निशान भी दिखे):</div>
            यदि Sleeve पर <strong>12 mm</strong> के बाद नीचे <strong>0.5 mm का निशान भी दिख रहा है</strong>, तो Sleeve Reading = <code>12.50 mm</code>। यदि Thimble की <strong>16वीं रेखा</strong> सीध में है:<br/>
            ⇒ <code>Reading = 12.50 + (16 × 0.01) = <strong>12.66 mm</strong></code>
          </div>
        </div>
        <div id="micrometerSimMount"></div>
      `
    },
    {
      heading: "5.4 Zero Error (शून्य त्रुटि) और Micrometer के प्रकार",
      html: `
        <div class="non-exam-detail">
          <ul>
            <li><strong>Zero Error (+ve / -ve):</strong> जब Anvil व Spindle को मिलाने पर (0–25 mm में) Thimble का 0 और Datum Line सीध में न हों:
              <ul>
                <li><strong>Positive Zero Error:</strong> Thimble का 0, Datum line से <em>नीचे/पीछे</em> रह जाए ⇒ <strong>Reading से घटाया (-) जाता है</strong>।</li>
                <li><strong>Negative Zero Error:</strong> Thimble का 0, Datum line से <em>ऊपर/आगे</em> निकल जाए ⇒ <strong>Reading में जोड़ा (+) जाता है</strong>।</li>
                <li><em>Zero Error ठीक करने के लिए फ्रेम के साथ मिलने वाले <strong>C-Spanner</strong> से Sleeve को हल्का घुमाया जाता है।</em></li>
              </ul>
            </li>
            <li><strong>प्रमुख प्रकार:</strong>
              <ol>
                <li><strong>Outside Micrometer:</strong> बाहरी व्यास, मोटाई मापने हेतु (0–25, 25–50, 50–75 mm आदि रेंज)।</li>
                <li><strong>Inside Micrometer:</strong> बड़े छिद्रों का आंतरिक व्यास मापने हेतु (Extension rods के साथ)।</li>
                <li><strong>Depth Micrometer:</strong> स्लॉट, ब्लाइंड होल व स्टेप की गहराई हेतु (इसमें Sleeve की रीडिंग <em>उल्टी दिशा</em> में 0 से 25 चलती है!)।</li>
                <li><strong>Vernier Micrometer:</strong> Sleeve पर 10 अतिरिक्त Vernier divisions होते हैं ⇒ <strong>LC = 0.001 mm</strong>।</li>
                <li><strong>Screw Thread Micrometer:</strong> थ्रेड का <strong>Pitch Diameter</strong> मापने हेतु (V-Anvil व 60° Conical Spindle)।</li>
                <li><strong>Tube / Flange Micrometer:</strong> पाइप की दीवार की मोटाई या गियर टूथ कॉर्डल मोटाई मापने हेतु।</li>
              </ol>
            </li>
          </ul>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ सावधानियाँ एवं Viva Questions</div>
          <ul>
            <li>माप लेते समय हमेशा <strong>Ratchet Stop</strong> से ही घुमाएँ (2–3 क्लिक), Thimble से ज़ोर न लगाएँ।</li>
            <li>घूमते हुए जॉब पर कभी Micrometer न लगाएँ।</li>
            <li>25–50 mm या बड़े Micrometer का शून्य चेक करने के लिए <strong>Setting Piece / Test Piece</strong> उपयोग होता है।</li>
          </ul>
        </div>
      `
    }
  ]
};
