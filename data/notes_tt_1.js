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
        <div class="callout tip">
          <strong>NIMI CBT परीक्षा नोट:</strong> DGT / NIMI प्रश्न बैंक में बुनियादी सुरक्षा संकेत की <strong>4 श्रेणियाँ</strong> (Prohibition, Mandatory, Warning, Information) पूछी जाती हैं, जबकि ISO 7010 में <strong>5वीं श्रेणी</strong> (Fire Equipment) अलग से शामिल है।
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
  ],
  subSections: [
    {
      id: "1.1",
      title: "1.1 कार्यशाला सुरक्षा (Workshop Safety) व प्रकार",
      summary: "दुर्घटना के मुख्य कारण, General, Personal और Machine Safety के नियम, और वर्कशॉप अनुशासन।",
      sections: [
        {
          heading: "सुरक्षा (Safety) क्यों सबसे पहला अध्याय है?",
          html: `
            <p>एक फिटर को प्रतिदिन नुकीले औज़ारों (File, Chisel, Hacksaw, Scriber), भारी लोहे के जॉब, तेज़ घूमती मशीनों (Drilling, Lathe, Grinding) और बिजली/वेल्डिंग के बीच काम करना होता है। जरा-सी लापरवाही स्थायी चोट या मशीन खराब होने का कारण बन सकती है। इसलिए NIMI पाठ्यक्रम में <strong>"Safety First"</strong> को सबसे पहले पढ़ाया जाता है।</p>
            <div class="callout tip">
              <div class="callout-title">💡 दुर्घटना (Accident) के 5 सबसे बड़े कारण</div>
              <ol>
                <li><strong>अज्ञानता (Ignorance):</strong> बिना प्रशिक्षण या जानकारी के मशीन या टूल चलाना।</li>
                <li><strong>जल्दबाज़ी व ओवरकॉन्फिडेंस:</strong> शॉर्टकट लेना या बिना गार्ड लगाए काम करना।</li>
                <li><strong>लापरवाही (Carelessness):</strong> काम पर ध्यान न होना या सहकर्मियों से मज़ाक करना।</li>
                <li><strong>गलत औज़ार (Wrong Tool):</strong> जैसे पेचकस से छेनी का काम लेना, या बिना हैंडल की फाइल चलाना।</li>
                <li><strong>अव्यवस्थित कार्यस्थल:</strong> फर्श पर तेल/ग्रीस फैला होना, रास्ते (Gangway) में सामान बिखरा होना या कम रोशनी।</li>
              </ol>
            </div>
          `
        },
        {
          heading: "सुरक्षा के 3 प्रमुख वर्ग (General, Personal & Machine Safety)",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>सुरक्षा प्रकार</th><th>मुख्य नियम (क्या करें / क्या न करें)</th><th>उदाहरण</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>1. General Safety<br/>(सामान्य सुरक्षा)</strong></td>
                    <td>फर्श साफ व सूखा रखें; रास्ते (Gangways) खाली रखें; वर्कशॉप में न दौड़ें; पर्याप्त रोशनी व वेंटिलेशन रखें; तेल गिरने पर तुरंत <strong>Sawdust (लकड़ी का बुरादा) या सूखी रेत</strong> डालकर साफ करें।</td>
                    <td>औज़ार सही रैक में रखना, कचरा अलग बिन में डालना।</td>
                  </tr>
                  <tr>
                    <td><strong>2. Personal Safety<br/>(व्यक्तिगत सुरक्षा)</strong></td>
                    <td>ढीले कपड़े, टाई, मफलर, अंगूठी, घड़ी या खुले लंबे बाल न रखें; सही PPE पहनें; <strong>काम पर पूरा ध्यान (Concentration)</strong> रखें; टूल्स जेब में न रखें।</td>
                    <td>घूमती मशीन पर आधी बाजू की शर्ट या फिट एप्रन पहनना।</td>
                  </tr>
                  <tr>
                    <td><strong>3. Machine Safety<br/>(मशीन सुरक्षा)</strong></td>
                    <td>बिना अनुमति दूसरे की मशीन न चलाएँ; सभी बेल्ट, गियर व पुली पर <strong>Safety Guard</strong> लगे हों; <strong>सफाई, ऑयलिंग या माप लेने से पहले मशीन बंद करें</strong>; खराबी आने पर तुरंत मेन स्विच ऑफ करें।</td>
                    <td>चलती लेथ या ड्रिल पर कभी भी माइक्रोमीटर से माप न लेना।</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Exam &amp; Viva Point</div>
              <ul>
                <li>प्रश्न: <em>"Concentrate on your work"</em> किस सुरक्षा में आता है? → <strong>Personal Safety</strong>।</li>
                <li>प्रश्न: फर्श पर गिरे तेल/ग्रीस को किससे साफ करते हैं? → <strong>Sawdust (बुरादा) / Sand</strong> (पानी से कभी न धोएँ, वरना फिसलन बढ़ेगी!)।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "1.2",
      title: "1.2 व्यक्तिगत सुरक्षा उपकरण (PPE)",
      summary: "Respiratory vs Non-Respiratory PPE, सभी 9 उपकरणों के उपयोग, सामग्री व घूमती मशीन के नियम।",
      sections: [
        {
          heading: "PPE क्या है और इसके दो मुख्य वर्ग",
          html: `
            <p><strong>PPE (Personal Protective Equipment)</strong> वह अंतिम सुरक्षा कवच है जो इंजीनियरिंग व प्रशासनिक नियंत्रणों के बाद भी बचे खतरों से शरीर के संवेदनशील अंगों की रक्षा करता है।</p>
            <ul>
              <li><strong>Non-Respiratory PPE (बाहरी अंग सुरक्षा):</strong> हेलमेट (सिर), गॉगल्स/फेस शील्ड (आँख व चेहरा), ईयर प्लग/मफ (कान), दस्ताने (हाथ), सेफ्टी शूज (पैर), लेदर एप्रन (शरीर), सेफ्टी बेल्ट/हार्नेस (ऊँचाई से गिरने से बचाव)।</li>
              <li><strong>Respiratory PPE (श्वसन सुरक्षा):</strong> डस्ट मास्क, केमिकल कार्ट्रिज रेस्पिरेटर, एयर-लाइन रेस्पिरेटर और <strong>SCBA</strong> (Self-Contained Breathing Apparatus — जहरीली गैस या कम ऑक्सीजन वाले टैंक में)।</li>
            </ul>
          `
        },
        {
          heading: "प्रमुख PPE उपकरण, उपयोग व महत्वपूर्ण सावधानियाँ",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>PPE उपकरण</th><th>अंग</th><th>सामग्री व विशेष नियम</th></tr></thead>
                <tbody>
                  <tr><td><strong>Safety Helmet</strong></td><td>सिर</td><td>HDPE / Fiberglass; ऊपर से गिरते औज़ारों और टकराने से सुरक्षा।</td></tr>
                  <tr><td><strong>Safety Goggles / Face Shield</strong></td><td>आँख व चेहरा</td><td>ग्राइंडिंग व चिपिंग में Clear Polycarbonate चश्मा; आर्क वेल्डिंग में <strong>Dark Filter Glass</strong> (UV/IR से बचाव)।</td></tr>
                  <tr><td><strong>Safety Gloves</strong></td><td>हाथ</td><td><strong>Leather Gloves</strong> (वेल्डिंग/गर्म धातु); <strong>Rubber/Insulated Gloves</strong> (इलेक्ट्रिकल व एसिड); <strong>Canvas/Cotton</strong> (सामान्य हैंडलिंग)।</td></tr>
                  <tr><td><strong>Safety Shoes</strong></td><td>पैर</td><td>आगे <strong>Steel Toe Cap</strong> (भारी जॉब गिरने से उंगलियों की रक्षा) + Oil-resistant, Non-slip सोल।</td></tr>
                  <tr><td><strong>Ear Plugs / Ear Muffs</strong></td><td>कान</td><td><strong>85 dB</strong> से अधिक शोर वाले क्षेत्र (प्रेस शॉप, ग्राइंडिंग, हैवी मशीन) में अनिवार्य।</td></tr>
                  <tr><td><strong>Safety Harness</strong></td><td>पूरा शरीर</td><td><strong>1.8 मीटर (6 फीट)</strong> से अधिक ऊँचाई पर काम करते समय गिरने से रोकने हेतु।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ Practical Golden Rule: घूमती मशीन पर Gloves मना हैं!</div>
              <strong>Drilling Machine, Lathe Machine या Bench Grinder</strong> पर काम करते समय कभी भी कपड़े या चमड़े के दस्ताने (Gloves) न पहनें। घूमता हुआ स्पिंडल या ड्रिल बिट दस्ताने को पकड़कर हाथ को मशीन के अंदर खींच सकता है।
            </div>
          `
        }
      ]
    },
    {
      id: "1.3",
      title: "1.3 खतरे (Hazards), जोखिम व नियंत्रण क्रम",
      summary: "Hazard vs Risk, Accident vs Near Miss, 7 प्रकार के कार्यस्थल Hazards और Hierarchy of Control।",
      sections: [
        {
          heading: "Hazard, Risk, Accident और Near Miss में अंतर",
          html: `
            <ul>
              <li><strong>Hazard (खतरा):</strong> कोई भी वस्तु, रसायन या स्थिति जिसमें नुकसान पहुँचाने की क्षमता हो — जैसे <em>फर्श पर पड़ा तेल, खुला बिजली का तार, बिना गार्ड का ग्राइंडर</em>।</li>
              <li><strong>Risk (जोखिम):</strong> उस Hazard से वास्तव में चोट लगने की संभावना (Probability) और चोट कितनी गंभीर होगी (Severity) इसका संयोजन।</li>
              <li><strong>Accident (दुर्घटना):</strong> अनियोजित घटना जिसमें चोट लगे या संपत्ति को नुकसान हो।</li>
              <li><strong>Near Miss (बाल-बाल बचना):</strong> ऐसी घटना जिसमें चोट लगते-लगते बच गई हो (जैसे ऊपर से हथौड़ा गिरा पर पास से निकल गया) — इसे भी रिपोर्ट करना चाहिए ताकि बड़ा हादसा रोका जा सके।</li>
            </ul>
          `
        },
        {
          heading: "कार्यशाला के 7 मुख्य Hazards व Hierarchy of Control",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Hazard प्रकार</th><th>कार्यशाला में उदाहरण</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Mechanical</strong></td><td>घूमते गियर, बेल्ट, तेज धार वाले कटिंग टूल, फ्लाइंग चिप्स।</td></tr>
                  <tr><td><strong>2. Electrical</strong></td><td>खराब इंसुलेशन, ओवरलोडिंग, गीले हाथ, बिना अर्थिंग की मशीन।</td></tr>
                  <tr><td><strong>3. Chemical</strong></td><td>कूलैंट, एसिड (HCl), पेंट, सॉल्वेंट, वेल्डिंग धुआँ (Fumes)।</td></tr>
                  <tr><td><strong>4. Physical</strong></td><td>अत्यधिक शोर (&gt;85 dB), कंपन, अत्यधिक गर्मी/ठंड, खराब रोशनी, UV किरणें।</td></tr>
                  <tr><td><strong>5. Ergonomic</strong></td><td>बेंच वाइस की गलत ऊँचाई (कोहनी के स्तर पर न होना), गलत तरीके से भारी वजन उठाना।</td></tr>
                  <tr><td><strong>6. Biological</strong></td><td>सड़े हुए कूलैंट में बैक्टीरिया, फंगस, गंदा पानी।</td></tr>
                  <tr><td><strong>7. Psychosocial</strong></td><td>मानसिक तनाव, थकान, नाइट शिफ्ट का दबाव।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Hierarchy of Control (सबसे प्रभावी से सबसे कम प्रभावी क्रम)</div>
              <ol>
                <li><strong>Elimination (हटाना):</strong> खतरे को जड़ से खत्म करना — <em>सबसे असरदार</em>।</li>
                <li><strong>Substitution (बदलना):</strong> खतरनाक रसायन/प्रक्रिया की जगह सुरक्षित विकल्प चुनना।</li>
                <li><strong>Engineering Control:</strong> मशीनों पर Guard, Interlock, Exhaust Fan लगाना।</li>
                <li><strong>Administrative Control:</strong> ट्रेनिंग, जॉब रोटेशन, साइन बोर्ड, SOP बनाना।</li>
                <li><strong>PPE:</strong> सुरक्षा कवच पहनना — <em>सबसे अंतिम उपाय</em> (क्योंकि यह खतरा हटाता नहीं, केवल बचाता है)।</li>
              </ol>
            </div>
          `
        }
      ]
    },
    {
      id: "1.4",
      title: "1.4 अग्नि सुरक्षा (Fire Safety) व Extinguishers",
      summary: "Fire Triangle & Tetrahedron, आग बुझाने के 3 सिद्धांत, Class A/B/C/D/F, Live Electrical Fire व PASS विधि।",
      sections: [
        {
          heading: "आग कैसे लगती है और कैसे बुझती है?",
          html: `
            <p>आग एक रासायनिक दहन (Combustion) प्रक्रिया है जिसके लिए 3 तत्व एक साथ होना आवश्यक हैं — इसे <strong>Fire Triangle</strong> कहते हैं: <strong>Fuel (ईंधन) + Heat (ऊष्मा/तापमान) + Oxygen (ऑक्सीजन)</strong>। आधुनिक विज्ञान में चौथा तत्व <strong>Chemical Chain Reaction</strong> जोड़कर <strong>Fire Tetrahedron</strong> कहा जाता है।</p>
            <div class="callout formula">
              <div class="callout-title">🔥 आग बुझाने के 3 सिद्धांत (किसी भी एक तत्व को तोड़ना)</div>
              <ul>
                <li><strong>Cooling (ठंडा करना):</strong> पानी आदि से तापमान (Heat) कम करना।</li>
                <li><strong>Starving (भूखा मारना):</strong> आग के पास से ईंधन (Fuel) हटाना या गैस वाल्व बंद करना।</li>
                <li><strong>Smothering (दम घोंटना):</strong> झाग (Foam), CO₂, सूखी रेत या कंबल से ऑक्सीजन (O₂) की सप्लाई रोकना।</li>
              </ul>
            </div>
          `
        },
        {
          heading: "आग के प्रकार (Fire Classes), उपयुक्त Extinguisher व PASS विधि",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Class</th><th>ईंधन (Fuel)</th><th>सही Extinguisher व सिद्धांत</th></tr></thead>
                <tbody>
                  <tr><td><strong>Class A</strong></td><td>लकड़ी, कागज, कपड़ा, रबर (Solid Carbonaceous)</td><td><strong>Water</strong> (Cooling), Foam, ABC Dry Powder</td></tr>
                  <tr><td><strong>Class B</strong></td><td>पेट्रोल, डीजल, तेल, ग्रीस, पेंट (Flammable Liquids)</td><td><strong>Foam</strong> (Smothering), CO₂, DCP — <em>पानी कभी न डालें, तेल ऊपर तैरकर आग फैलाएगा!</em></td></tr>
                  <tr><td><strong>Class C</strong></td><td>LPG, प्रोपेन, एसिटिलीन (Flammable Gases)</td><td><strong>Dry Chemical Powder (DCP)</strong>, CO₂ (पहले गैस वाल्व बंद करें — Starving!)</td></tr>
                  <tr><td><strong>Class D</strong></td><td>मैग्नीशियम, सोडियम, पोटैशियम (Combustible Metals)</td><td><strong>Special Dry Powder (TEC)</strong> / सूखी रेत (पानी से विस्फोट हो सकता है!)</td></tr>
                  <tr><td><strong>Class F / K</strong></td><td>रसोई का तेल व वसा (Cooking Oil)</td><td><strong>Wet Chemical Extinguisher</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ बिजली की आग (Live Electrical Fire) व PASS विधि</div>
              <ul>
                <li>भारतीय मानक (BIS) में <strong>Class E</strong> का कोई अलग वर्ग नहीं होता।</li>
                <li>बिजली से लगी आग पर <strong>Water या Foam कभी इस्तेमाल न करें</strong> (बिजली का झटका लगेगा!) — पहले मेन स्विच काटें और <strong>CO₂ (Carbon Dioxide)</strong>, <strong>Halon/CTC</strong> या <strong>DCP</strong> का उपयोग करें।</li>
                <li><strong>PASS विधि (चलाने का क्रम):</strong> <strong>P</strong>ull (सेफ्टी पिन खींचें) → <strong>A</strong>im (आग की जड़ पर निशाना लगाएँ) → <strong>S</strong>queeze (हैंडल/लीवर दबाएँ) → <strong>S</strong>weep (दाएँ-बाएँ झाड़ू की तरह घुमाएँ)।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "1.5",
      title: "1.5 प्राथमिक चिकित्सा (First Aid), Shock व कचरा पृथक्करण",
      summary: "3P & ABC नियम, Electric Shock पर तुरंत कार्यवाही, कृत्रिम श्वसन विधियाँ और Waste Bin Colour Code।",
      sections: [
        {
          heading: "First Aid के नियम व Electric Shock पर कार्यवाही",
          html: `
            <p><strong>First Aid (प्राथमिक चिकित्सा):</strong> किसी दुर्घटना में डॉक्टर के आने से पहले मौके पर उपलब्ध संसाधनों से दी जाने वाली शुरुआती मदद, ताकि घायल की जान बचे और हालत और न बिगड़े।</p>
            <ul>
              <li><strong>3P of First Aid:</strong> <strong>P</strong>reserve life (जान बचाना), <strong>P</strong>revent deterioration (स्थिति बिगड़ने से रोकना), <strong>P</strong>romote recovery (जल्दी सुधार लाना)।</li>
              <li><strong>ABC जाँच क्रम:</strong> <strong>A</strong>irway (मुँह/गले का रास्ता साफ करना) → <strong>B</strong>reathing (साँस चल रही है या नहीं देखना) → <strong>C</strong>irculation (नाड़ी व धड़कन जाँचना)।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚡ बिजली का झटका (Electric Shock) लगने पर Step-by-Step कार्यवाही</div>
              <ol>
                <li><strong>नंगे हाथ से पीड़ित को न छुएँ!</strong> वरना आपको भी करंट लग जाएगा।</li>
                <li>तुरंत <strong>Main Power Switch / Isolator</strong> बंद करें या प्लग निकालें।</li>
                <li>यदि स्विच दूर हो, तो सूखी लकड़ी के डंडे, रबर मैट या सूखे कपड़े पर खड़े होकर सूखी लकड़ी से पीड़ित को तार से अलग करें।</li>
                <li>तंग कपड़े ढीले करें; यदि साँस नहीं चल रही हो तो तुरंत कृत्रिम श्वसन (<strong>Mouth-to-Mouth, Schafer's या Silvester's विधि</strong>) व CPR शुरू करें और एम्बुलेंस (<strong>108 / 112</strong>) बुलाएँ।</li>
              </ol>
            </div>
          `
        },
        {
          heading: "First Aid Box व Waste Bin Colour Code",
          html: `
            <ul>
              <li><strong>First Aid Box सामग्री:</strong> Sterile Gauze, पट्टियाँ (Roller/Triangular), Antiseptic लोशन (Dettol/Savlon), Burn ointment, कैंची, सेफ्टी पिन, कॉटन, ORS। <em>(ध्यान दें: बिना डॉक्टर की सलाह की खाने वाली गोलियाँ फर्स्ट एड बॉक्स में नहीं रखनी चाहिए।)</em></li>
              <li><strong>Waste Segregation (कचरा पृथक्करण कलर कोड — Exam #1 MCQ):</strong>
                <ul>
                  <li><strong>नीला (Blue):</strong> बेकार कागज (Waste Paper)</li>
                  <li><strong>पीला (Yellow):</strong> प्लास्टिक कचरा</li>
                  <li><strong>लाल (Red):</strong> धातु के टुकड़े / स्क्रैप (Metal Chips)</li>
                  <li><strong>हरा (Green):</strong> काँच (Glass)</li>
                  <li><strong>काला (Black):</strong> खाद्य एवं जैविक कचरा</li>
                </ul>
              </li>
            </ul>
          `
        }
      ]
    },
    {
      id: "1.6",
      title: "1.6 सुरक्षा संकेत (Safety Signs — ISO 7010 & IS 9457)",
      summary: "5 प्रकार के Safety Signs के आकार, पृष्ठभूमि रंग, प्रतिशत नियम, Prefix कोड और पहचान।",
      sections: [
        {
          heading: "5 मानक सुरक्षा संकेतों की पहचान",
          html: `
            ${window.ITI_DIAGRAMS.safety_signs}
            <p>सुरक्षा संकेत बिना किसी भाषा की बाधा के तुरंत खतरा या नियम बता देते हैं। हर संकेत का एक निश्चित <strong>आकार (Shape)</strong> और <strong>रंग (Colour)</strong> होता है:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>संकेत वर्ग</th><th>आकार व रंग</th><th>Prefix</th><th>उदाहरण</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Prohibition (निषेध — मना है)</strong></td><td>गोलाकार, सफेद पृष्ठभूमि, लाल बॉर्डर व तिरछी लाल क्रॉस लाइन (लाल ≥ 35%)</td><td><strong>P</strong></td><td>धूम्रपान निषेध (P002), No Entry, पानी से आग न बुझाएँ</td></tr>
                  <tr><td><strong>2. Warning (चेतावनी — सावधान)</strong></td><td>समबाहु त्रिभुज (Triangle), पीली पृष्ठभूमि, काला बॉर्डर व प्रतीक (पीला ≥ 50%)</td><td><strong>W</strong></td><td>बिजली का झटका (W012), आग, जहरीला पदार्थ</td></tr>
                  <tr><td><strong>3. Mandatory (अनिवार्य — जरूर करें)</strong></td><td>गोलाकार, ठोस नीली पृष्ठभूमि पर सफेद प्रतीक (नीला ≥ 50%)</td><td><strong>M</strong></td><td>Safety Goggles पहनें (M004), हैलमेट/दस्ताने पहनें</td></tr>
                  <tr><td><strong>4. Safe Condition (आपात स्थिति)</strong></td><td>वर्गाकार/आयताकार, हरी पृष्ठभूमि पर सफेद प्रतीक (हरा ≥ 50%)</td><td><strong>E</strong></td><td>Emergency Exit (E001), First Aid (E003)</td></tr>
                  <tr><td><strong>5. Fire Equipment (अग्नि सुरक्षा)</strong></td><td>वर्गाकार/आयताकार, लाल पृष्ठभूमि पर सफेद प्रतीक (लाल ≥ 50%)</td><td><strong>F</strong></td><td>Fire Extinguisher (F001), Fire Alarm</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 रटने की आसान ट्रिक &amp; NIMI CBT नोट</div>
              <strong>गोल + लाल क्रॉस</strong> = मना है (Prohibition) | <strong>त्रिभुज + पीला</strong> = खतरा (Warning) | <strong>गोल + नीला</strong> = पहनना जरूरी (Mandatory) | <strong>चौकोर + हरा</strong> = बचाव/रास्ता (Safe) | <strong>चौकोर + लाल</strong> = आग का सामान।<br/>
              <strong>⚠️ परीक्षा ध्यान:</strong> DGT / NIMI प्रश्न बैंक में "सुरक्षा संकेतों की बुनियादी श्रेणियाँ" पूछे जाने पर उत्तर <strong>4 (Four)</strong> माना जाता है (Prohibition, Mandatory, Warning, Information — ISO 7010 में Fire Equipment 5वीं श्रेणी है)।
            </div>
          `
        }
      ]
    },
    {
      id: "1.7",
      title: "1.7 5S सिद्धांत, LOTO, Tool & Material Handling Safety",
      summary: "जापानी 5S (Seiri से Shitsuke), LOTO ('One Person, One Lock'), Mushroom Chisel / File Tang सुरक्षा व सही वजन उठाने की मुद्रा।",
      sections: [
        {
          heading: "जापानी 5S कार्यस्थल प्रबंधन (Housekeeping)",
          html: `
            <p><strong>5S</strong> जापान में विकसित एक व्यवस्थित कार्यप्रणाली है जिससे समय की बचत, कम दुर्घटनाएँ और उच्च गुणवत्ता प्राप्त होती है:</p>
            <ol>
              <li><strong>Seiri (Sort — छँटाई):</strong> काम की चीज़ें रखें, बेकार/खराब सामान को <strong>Red Tag</strong> लगाकर अलग करें।</li>
              <li><strong>Seiton (Set in Order — सुव्यवस्था):</strong> "हर वस्तु के लिए एक निश्चित स्थान और हर वस्तु अपने स्थान पर" — जैसे टूल्स के लिए <strong>Shadow Board</strong> बनाना।</li>
              <li><strong>Seiso (Shine — सफाई):</strong> मशीन व फर्श की रोज़ सफाई और साथ ही लीकेज/ढ़ीले बोल्ट की जाँच।</li>
              <li><strong>Seiketsu (Standardize — मानकीकरण):</strong> पहले तीनों S के लिए स्थायी नियम, कलर कोड और चेकलिस्ट बनाना।</li>
              <li><strong>Shitsuke (Sustain — अनुशासन):</strong> बिना कहे रोज़ाना इन नियमों का पालन करने की आदत बनाना।</li>
            </ol>
          `
        },
        {
          heading: "LOTO, Hand Tool Safety व Manual Material Handling",
          html: `
            <ul>
              <li><strong>LOTO (Lockout / Tagout):</strong> किसी मशीन की मरम्मत से पहले मेन पावर/हाइड्रोलिक/न्यूमैटिक वाल्व को बंद करके उस पर व्यक्तिगत ताला (Lock) और नाम वाला चेतावनी टैग (Tag) लगाना ताकि कोई गलती से मशीन चालू न कर दे। नियम: <strong>"One Person, One Lock"</strong> (Lockout Hasp में 6 छेद होते हैं)।</li>
              <li><strong>Hand Tool Safety (परीक्षा में बार-बार पूछा जाता है):</strong>
                <ul>
                  <li><strong>Mushroom Head Chisel:</strong> बार-बार हथौड़े की चोट से छेनी का ऊपरी सिरा फूलकर छतरी जैसा (Mushroom) बन जाता है — इसे तुरंत ग्राइंड करके चम्फर करें, वरना टुकड़ा टूटकर आँख में लग सकता है।</li>
                  <li><strong>File (रेती) बिना हैंडल के न चलाएँ:</strong> बिना हैंडल की फाइल फिसलने पर उसका नुकीला <strong>Tang</strong> हथेली में घुस सकता है।</li>
                  <li><strong>Hammer (हथौड़ा):</strong> ढीले हेड या टूटे हैंडल से चोट न मारें — हमेशा सही <strong>Wedge (फन्नी)</strong> लगा हो और हैंडल चिकना/तेल लगा न हो।</li>
                </ul>
              </li>
              <li><strong>Manual Material Handling (सही तरीके से भारी सामान उठाना):</strong> वजन उठाते समय कभी कमर (Back) न मोड़ें — पैरों में थोड़ा अंतर रखकर <strong>घुटनों को मोड़ें, पीठ सीधी रखें</strong> और टाँगों की मांसपेशियों से ऊपर उठें, सामान शरीर के पास रखें।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🎓 Practical Viva Check</div>
              अगर इंटरव्यू या प्रैक्टिकल में पूछा जाए: <em>"बिना हैंडल की फाइल क्यों नहीं चलानी चाहिए?"</em> → उत्तर: क्योंकि फिसलने पर फाइल का नुकीला <strong>Tang</strong> हाथ में चुभ कर गंभीर चोट पहुँचा सकता है।
            </div>
          `
        }
      ]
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
  ],
  subSections: [
    {
      id: "2.1",
      title: "2.1 Fitter Tools परिचय व धातु (Materials)",
      summary: "फिटर ट्रेड में Hand Tools की भूमिका, सही टूल चयन का सिद्धांत, Heat Treatment व प्रत्येक टूल की धातु।",
      sections: [
        {
          heading: "फिटर वर्कशॉप में Hand Tools का महत्व",
          html: `
            <p>फ़िटर (Fitter) का अर्थ है — धातु के पुर्जों को सही माप में काटकर, घिसकर और ड्रिल करके आपस में सटीकता से <strong>Fit (जोड़ना)</strong> करना। भले ही उद्योग में बड़ी CNC या लेथ मशीनें आ गई हों, लेकिन असेंबली, मार्किंग, फाइलिंग, स्क्रैपिंग और मेंटेनेंस के लगभग <strong>75% काम</strong> आज भी हस्त औज़ारों (Hand Tools) से ही होते हैं।</p>
            <ul>
              <li><strong>सही टूल का नियम:</strong> हर काम के लिए एक विशेष औज़ार बना है। यदि आप नट खोलने के लिए Spanner की जगह Plier लगाएंगे तो नट के कोने गोल हो जाएंगे; यदि Screwdriver को Chisel बना देंगे तो उसकी टिप टूट जाएगी।</li>
              <li><strong>Heat Treatment क्यों जरूरी है?</strong> कटिंग टूल्स (File, Chisel, Drill) को पहले <strong>Hardening</strong> (कठोर बनाना ताकि घिसे नहीं) और फिर <strong>Tempering</strong> (ताकि झटका लगने पर टूटे नहीं) किया जाता है।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 धातु पहचान तालिका (Material Chart — हर परीक्षा में आता है!)</div>
              <ul>
                <li><strong>Cutting &amp; Marking Tools (File, Chisel, Hacksaw, Scriber, Punch):</strong> <strong>High Carbon Steel (HCS)</strong> / Tool Steel</li>
                <li><strong>Twist Drill, Reamer, Lathe Tool Bit:</strong> <strong>High Speed Steel (HSS 18-4-1)</strong></li>
                <li><strong>Spanners, Wrenches, Allen Key:</strong> <strong>Chrome Vanadium Steel</strong> (Drop-forged)</li>
                <li><strong>Bench Vice Body, Surface Plate, Angle Plate:</strong> <strong>Cast Iron (ढलवाँ लोहा)</strong></li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "2.2",
      title: "2.2 कार्य के आधार पर 5 मुख्य श्रेणियाँ",
      summary: "Measuring, Holding, Cutting, Striking/Fastening व Precision Tools की पूरी समझ।",
      sections: [
        {
          heading: "फिटर औज़ारों का वर्गीकरण (Classification)",
          html: `
            <p>शुरुआती छात्र अक्सर टूल्स के नाम याद करने में उलझ जाते हैं। इन्हें काम के अनुसार <strong>5 परिवारों</strong> में बाँटकर समझना सबसे आसान है:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>श्रेणी</th><th>क्या काम करती है?</th><th>प्रमुख औज़ार</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Measuring &amp; Marking</strong></td><td>लंबाई मापना, समकोण जाँचना, धातु पर लाइन खींचना</td><td>Steel Rule, Calipers, Try Square, Scriber, Punch, Divider</td></tr>
                  <tr><td><strong>2. Holding &amp; Supporting</strong></td><td>काम करते समय जॉब को हिलने से रोकना व सहारा देना</td><td>Bench Vice, Pipe Vice, Hand Vice, Pin Vice, C-Clamp, V-Block</td></tr>
                  <tr><td><strong>3. Cutting &amp; Finishing</strong></td><td>धातु को काटना, छीलना, छेद बनाना और चिकना करना</td><td>Hacksaw, File, Chisel, Twist Drill, Reamer, Tap, Die, Scraper</td></tr>
                  <tr><td><strong>4. Striking &amp; Fastening</strong></td><td>चोट मारना व नट-बोल्ट/स्क्रू कसना-खोलना</td><td>Ball Peen Hammer, Mallet, Spanners, Pliers, Screwdriver, Allen Key</td></tr>
                  <tr><td><strong>5. Precision Instruments</strong></td><td>0.02 mm से 0.001 mm तक सूक्ष्म माप व जाँच</td><td>Vernier Caliper, Micrometer, Bevel Protractor, Dial Indicator</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "2.3",
      title: "2.3 Holding, Spanners, Pliers & Screwdrivers",
      summary: "Pin/Hand/Pipe Vice, Open-end (15°) vs Ring vs Adjustable Spanner, Allen Key, Pliers व Screwdriver का सही प्रयोग।",
      sections: [
        {
          heading: "छोटे व विशेष Holding Devices (Pin, Hand, Pipe Vice)",
          html: `
            <ul>
              <li><strong>Pin Vice (पिन वाइस):</strong> पेंसिल जैसा छोटा वाइस जिसके आगे Collet Chuck होता है — घड़ीसाज़ या फिटर पतले तार, पिन या छोटे रिमर/ड्रिल पकड़ने में उपयोग करते हैं।</li>
              <li><strong>Hand Vice (हैण्ड वाइस):</strong> छोटे स्क्रू, चाबी या कील पर ड्रिलिंग/फाइलिंग करते समय हाथ से पकड़ने हेतु (दोनों जबड़े एक Wing Nut से कसते हैं)।</li>
              <li><strong>Pipe Vice (पाइप वाइस):</strong> गोल पाइप या छड़ काटने/थ्रेडिंग हेतु — इसके V-आकार के दाँतेदार जबड़े पाइप को <strong>4 बिंदुओं</strong> पर कसकर पकड़ते हैं ताकि पाइप घूमे नहीं।</li>
              <li><strong>Tool Maker's Clamp / C-Clamp:</strong> मार्किंग या ड्रिलिंग के समय दो प्लेटों को आपस में दबाकर पकड़ने के लिए।</li>
            </ul>
          `
        },
        {
          heading: "Spanners, Allen Key, Pliers व Screwdriver — सही तरीका",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>टूल</th><th>मुख्य पहचान व सही उपयोग नियम</th></tr></thead>
                <tbody>
                  <tr><td><strong>Open-ended Spanner</strong></td><td>सिरे अक्ष से <strong>15° कोण</strong> पर मुड़े होते हैं — तंग जगह में पाना पलटकर (Flip) बोल्ट घुमाने में मदद करता है।</td></tr>
                  <tr><td><strong>Ring Spanner</strong></td><td>बोल्ट के सिर को <strong>12 बिंदुओं</strong> से चारों ओर से घेरता है — सबसे कम फिसलता है और ज्यादा टॉर्क देता है।</td></tr>
                  <tr><td><strong>Adjustable Spanner</strong></td><td>वर्म स्क्रू से साइज बदलता है; बल हमेशा <strong>Fixed Jaw (स्थिर जबड़े)</strong> की दिशा में लगाएँ वरना मूवेबल जबड़ा टूट सकता है!</td></tr>
                  <tr><td><strong>Allen Key</strong></td><td>L-आकार की षट्कोणीय छड़ (Chrome Vanadium Steel) — Socket Head Cap Screws (जिनके सिर के अंदर 6-कोना गड्ढा होता है) कसने हेतु।</td></tr>
                  <tr><td><strong>Pliers (प्लायर)</strong></td><td>Combination Plier (पकड़ने/तार काटने), Long Nose Plier (संकरी जगह), <strong>Circlip Plier</strong> (शाफ्ट/बोर की लॉक रिंग निकालने हेतु)।</td></tr>
                  <tr><td><strong>Screwdriver</strong></td><td>साइज <strong>Blade की लंबाई और Tip की चौड़ाई</strong> से मापा जाता है। हमेशा स्क्रू स्लॉट के बिल्कुल बराबर चौड़ाई वाली टिप चुनें।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout tip">
              <div class="callout-title">💡 Workshop Tip: पाना हमेशा अपनी ओर खींचें (Pull, Don't Push!)</div>
              पाना कसते या खोलते समय हमेशा उसे <strong>अपनी तरफ खींचें</strong>। अगर धक्का (Push) देंगे और पाना फिसला, तो आपका हाथ लोहे के तीखे किनारों से टकराकर छिल सकता है।
            </div>
          `
        }
      ]
    },
    {
      id: "2.4",
      title: "2.4 औजारों की देखभाल, रखरखाव व सुरक्षा",
      summary: "Precision vs Cutting Tools भंडारण, Anti-rust तेल, Cheater Bar से बचाव व Hammer Wedge नियम।",
      sections: [
        {
          heading: "औज़ारों की उम्र बढ़ाने के 5 सुनहरे नियम",
          html: `
            <ol>
              <li><strong>Separate Storage:</strong> Measuring Tools (Steel Rule, Vernier, Micrometer) को कभी File, Hammer या Hacksaw के ढेर में न रखें — खरोंच से स्केल मिट जाता है।</li>
              <li><strong>Clean &amp; Oil:</strong> काम पूरा होते ही पसीना व धातु के कण कपड़े से पोंछकर हल्का मशीन ऑयल/वैसलीन लगा दें ताकि जंग (Rust) न लगे।</li>
              <li><strong>No Cheater Bar:</strong> Spanner या Allen Key को बढ़ाने के लिए पीछे पाइप फँसाकर न खींचें — इससे टूल टूटता है या नट स्लिप होता है।</li>
              <li><strong>Check Hammer Wedge:</strong> हथौड़े के हैंडल में लोहे की <strong>Wedge (फन्नी)</strong> हमेशा कसी होनी चाहिए वरना स्विंग करते समय हेड निकलकर किसी को लग सकता है।</li>
              <li><strong>File Card Cleaning:</strong> फाइल में चिपके कण हमेशा Wire Brush (File Card) से साफ करके लटकाकर या अलग खाँचे में रखें।</li>
            </ol>
          `
        }
      ]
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
  ],
  subSections: [
    {
      id: "3.1",
      title: "3.1 परिचय, धातु व Graduations (0.5 mm व 1/64\")",
      summary: "Steel Rule क्या है, Spring/Stainless Steel क्यों, Satin Chrome फिनिश और Metric/British स्केल पढ़ना।",
      sections: [
        {
          heading: "Direct Line Measuring Tool — बुनियादी समझ",
          html: `
            ${window.ITI_DIAGRAMS.tt_steel_rule}
            <p><strong>Steel Rule</strong> फिटर के हाथ का सबसे पहला मापने वाला औज़ार है। इसे <strong>Direct Measuring Tool</strong> कहते हैं क्योंकि आप इस पर सीधे आँखों से माप (mm या inch में) पढ़ सकते हैं।</p>
            <ul>
              <li><strong>धातु (Material):</strong> यह <strong>Spring Steel</strong> या <strong>Stainless Steel</strong> से बनाया जाता है — Spring Steel लचीला होता है (हल्का मुड़ने पर भी वापस सीधा हो जाता है) और Stainless Steel पर हाथ के पसीने से जंग नहीं लगता।</li>
              <li><strong>Satin Chrome Finish:</strong> सतह को हल्का मैट (चमक-रहित) बनाया जाता है ताकि वर्कशॉप की लाइट चमककर आँखों में न लगे और बारीक निशान साफ दिखें।</li>
              <li><strong>स्केल कैसे पढ़ें (Graduations)?</strong>
                <ul>
                  <li><em>Metric Side:</em> ऊपर की तरफ 1 mm के बड़े निशान (10 mm = 1 cm) और नीचे की तरफ हर mm के बीच आधा निशान यानी <strong>0.5 mm</strong> होता है। इसलिए Metric <strong>Least Count = 0.5 mm</strong>।</li>
                  <li><em>British (Inch) Side:</em> 1 इंच को 8, 16, 32 या <strong>64 बराबर भागों</strong> में बाँटा जाता है ⇒ <strong>Least Count = 1/64 inch</strong>।</li>
                </ul>
              </li>
            </ul>
          `
        }
      ]
    },
    {
      id: "3.2",
      title: "3.2 Steel Rule के 6 प्रमुख प्रकार व उपयोग",
      summary: "Standard, Flexible, Hook, Narrow, Short Rule Set और Shrink Rule (Foundry) का अंतर।",
      sections: [
        {
          heading: "हर काम के लिए अलग Steel Rule",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>बनावट व खास उपयोग (उदाहरण सहित)</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Standard Engineer's Rule</strong></td><td>सबसे आम 150 mm / 300 mm स्केल — साधारण लंबाई व Caliper से माप ट्रांसफर करने हेतु।</td></tr>
                  <tr><td><strong>2. Flexible Rule</strong></td><td>बहुत पतली Spring Steel पत्ती — गोल पाइप की परिधि या मुड़ी हुई (Curved) सतह मापने हेतु।</td></tr>
                  <tr><td><strong>3. Hook Rule</strong></td><td>0 सिरे पर 90° हुक लगा होता है — जब किनारा अंदर छिपा हो या पाइप के अंदरूनी सिरे से माप लेनी हो।</td></tr>
                  <tr><td><strong>4. Narrow Rule</strong></td><td>सिर्फ <strong>5 mm चौड़ा</strong> — पतले खाँचे (Keyways/Slots) या छोटे सुराख के अंदर घुसकर मापने के लिए।</td></tr>
                  <tr><td><strong>5. Short Rule Set</strong></td><td>एक होल्डर के साथ 5 छोटे ब्लेड (1/4" से 1") — बहुत संकरी डाई या मशीन स्लॉट में जहाँ लंबा स्केल न जाए।</td></tr>
                  <tr><td><strong>6. Shrink Rule</strong></td><td><strong>Foundry / Pattern Making</strong> में उपयोग — पिघली धातु ठंडी होकर सिकुड़ती है, इसलिए इसके mm/inch के निशान सामान्य से थोड़े बड़े होते हैं (जैसे 1%–2% अधिक)।</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "3.3",
      title: "3.3 सही माप लेने का तरीका व Parallax Error",
      summary: "Parallax Error (लंबन त्रुटि) क्या है, Edgewise रखने का नियम व घिसे हुए 0 सिरे से सही माप कैसे लें।",
      sections: [
        {
          heading: "रीडिंग गलत होने से कैसे बचाएँ?",
          html: `
            <ul>
              <li><strong>Parallax Error (लंबन त्रुटि):</strong> अगर आप स्केल को तिरछी नज़र से देखेंगे तो निशान अपनी जगह से दाएँ या बाएँ खिसका दिखेगा। हमेशा आँख को माप के <strong>ठीक ऊपर 90° लंबवत</strong> रखें।</li>
              <li><strong>Edgewise (खड़ा) रखना:</strong> स्केल को चपटा (Flat) रखने के बजाय किनारे पर खड़ा रखें — इससे ग्रेजुएशन के निशान सीधे जॉब की सतह को छूते हैं और रीडिंग सटीक आती है।</li>
              <li><strong>अगर 0 वाला किनारा घिस जाए तो?</strong> यदि पुराना स्केल आगे से घिस गया हो, तो <code>0</code> के बजाय <code>10 mm</code> (1 cm) निशान को जॉब के किनारे पर रखें और पढ़ी गई रीडिंग से <code>10 mm</code> घटा दें!</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ क्या कभी न करें?</div>
              Steel Rule से कभी भी स्क्रू न कसें, चिप्स न खुरचें और न ही इसे Scriber की जगह चलाएँ — इसके किनारे मुड़ गए तो सटीकता खत्म हो जाती है।
            </div>
          `
        }
      ]
    },
    {
      id: "3.4",
      title: "3.4 Keyway Seat Rule, Steel Tape व Viva Points",
      summary: "Keyway Seat Rule (Box Section) से शाफ्ट पर समानांतर लाइन खींचना व परीक्षा के 4 पक्के प्रश्न।",
      sections: [
        {
          heading: "संबद्ध मापन औज़ार व Viva अभ्यास",
          html: `
            <ul>
              <li><strong>Keyway Seat Rule (Box Section Rule):</strong> यह L-आकार के दो समकोण किनारों वाला रूल है। जब किसी गोल शाफ्ट पर लंबाई के समानांतर (Parallel) सीधी लाइन खींचनी हो (Keyway काटने के लिए), तो इसे शाफ्ट पर टिकाकर लाइन खींचते हैं।</li>
              <li><strong>Steel Measuring Tape:</strong> बड़ी शीट मेटल या वर्कशॉप लेआउट (2 मीटर से 5 मीटर) मापने के लिए स्प्रिंग टेप।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 Exam &amp; Viva Quick Check</div>
              <ul>
                <li>Q: Steel Rule किस धातु का बनता है? → <strong>Spring Steel / Stainless Steel</strong></li>
                <li>Q: Metric व British LC? → <strong>0.5 mm</strong> और <strong>1/64 inch</strong></li>
                <li>Q: पैटर्न मेकिंग में कौन सा रूल? → <strong>Shrink Rule</strong></li>
              </ul>
            </div>
          `
        }
      ]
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
  ],
  subSections: [
    {
      id: "4.1",
      title: "4.1 साधारण कैलीपर (Ordinary Caliper — Indirect Tool)",
      summary: "Firm Joint vs Spring Joint, Outside/Inside/Jenny (Odd-leg) Caliper, साइज मापने व Steel Rule पर ट्रांसफर का तरीका।",
      sections: [
        {
          heading: "Indirect Measuring Tool क्या होता है?",
          html: `
            <p>साधारण कैलीपर पर कोई नंबर या लाइन नहीं लिखी होती — इसलिए इससे अकेले माप नहीं पढ़ी जा सकती। पहले आप इसकी टाँगों को जॉब पर सेट करते हैं, फिर इसे <strong>Steel Rule</strong> पर रखकर लंबाई पढ़ते हैं (इसीलिए इसे <strong>Indirect / Transfer Tool</strong> कहते हैं)।</p>
            <ul>
              <li><strong>साइज कैसे तय होता है?</strong> कैलीपर के <strong>रिवेट/पिवट के केंद्र से टाँग की नोक</strong> तक की सीधी दूरी ही उसका साइज है (जैसे 150 mm, 200 mm)।</li>
              <li><strong>Firm Joint vs Spring Joint:</strong> Firm Joint में टाँगें केवल रिवेट के घर्षण से टिकती हैं (गिरने पर माप बदल सकती है), जबकि <strong>Spring Joint Caliper</strong> में ऊपर स्प्रिंग व थ्रेडेड स्क्रू-नट होता है — जिससे बारीक सेटिंग आसान और स्थिर रहती है।</li>
            </ul>
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>टाँगों की बनावट</th><th>उपयोग व ट्रांसफर विधि</th></tr></thead>
                <tbody>
                  <tr><td><strong>Outside Caliper</strong></td><td>दोनों टाँगें अंदर की ओर मुड़ी</td><td>गोल छड़ का बाहरी व्यास व मोटाई। Steel Rule के 0 सिरे पर एक उँगली टिकाकर पढ़ते हैं।</td></tr>
                  <tr><td><strong>Inside Caliper</strong></td><td>दोनों टाँगें बाहर की ओर मुड़ी</td><td>छेद का अंदरूनी व्यास व स्लॉट चौड़ाई। Steel Rule का 0 सिरा <strong>Surface Plate</strong> से सटाकर पढ़ते हैं।</td></tr>
                  <tr><td><strong>Jenny / Odd-Leg / Hermaphrodite</strong></td><td>एक टाँग सीधी नुकीली, दूसरी <strong>45°</strong> पर अंदर मुड़ी (Heel)</td><td>यह <strong>Marking Tool</strong> है! किनारे के समानांतर लाइन खींचने और गोल छड़ का <strong>Center निकालने</strong> हेतु।</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "4.2",
      title: "4.2 वर्नियर कैलीपर — सिद्धांत, भाग, LC व रीडिंग अभ्यास",
      summary: "Pierre Vernier सिद्धांत, Type A/B/C, LC = 0.02 mm सूत्र, हल उदाहरण व इंटरैक्टिव कैलकुलेटर।",
      sections: [
        {
          heading: "Vernier Caliper के भाग व कार्य सिद्धांत",
          html: `
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/vernier_caliper.jpg", "चित्र: वर्नियर कैलीपर के सभी मुख्य भाग (Metric Vernier Caliper)")}
            ${window.ITI_DIAGRAMS.vernier_caliper}
            <p><strong>सिद्धांत:</strong> जब दो स्केलों — <strong>Main Scale (MSD)</strong> और <strong>Vernier Scale (VSD)</strong> — के एक-एक डिवीज़न के साइज में बहुत थोड़ा-सा अंतर रखा जाए, तो उस अंतर से 0.02 mm तक की सूक्ष्म माप पढ़ी जा सकती है।</p>
            <ul>
              <li><strong>Outside Jaws (बाहरी जबड़े):</strong> लंबाई, मोटाई, बाहरी व्यास मापने के लिए।</li>
              <li><strong>Inside Jaws (भीतरी जबड़े):</strong> छेद का भीतरी व्यास व स्लॉट मापने के लिए।</li>
              <li><strong>Depth Probe (डेप्थ रॉड):</strong> ब्लाइंड होल या स्टेप की गहराई मापने के लिए।</li>
              <li><strong>Fine Adjustment Screw:</strong> जबड़ों को बिना झटके हल्के से आगे-पीछे सरकाने हेतु।</li>
            </ul>
          `
        },
        {
          heading: "Least Count व Reading निकालना (Step-by-Step)",
          html: `
            <div class="callout formula">
              <div class="callout-title">📐 सूत्र: LC = 1 MSD − 1 VSD</div>
              <ul>
                <li><strong>मानक Metric Vernier (50 भाग):</strong> Vernier Scale के <strong>50 भाग = Main Scale के 49 mm (49 MSD)</strong><br/>
                ⇒ 1 VSD = 49/50 = <code>0.98 mm</code> ⇒ <strong>LC = 1.00 − 0.98 = <code>0.02 mm</code></strong>।</li>
                <li><strong>Total Reading = MSR + (VSR × LC)</strong><br/>
                (<em>MSR</em> = Vernier के <code>0</code> निशान के ठीक बाईं ओर Main Scale का पूरा mm; <em>VSR</em> = Vernier की वह रेखा जो Main Scale की किसी भी रेखा से बिल्कुल सीध में हो)।</li>
              </ul>
            </div>
            <div class="callout tip">
              <div class="callout-title">📌 हल उदाहरण (Solved Numericals)</div>
              <ol>
                <li><strong>उदाहरण 1:</strong> Vernier का <code>0</code>, Main Scale के <code>24 mm</code> से आगे है और Vernier की <strong>15वीं लाइन</strong> सीध में है (LC = 0.02 mm):<br/>
                <code>Reading = 24 + (15 × 0.02) = 24 + 0.30 = <strong>24.30 mm</strong></code></li>
                <li><strong>उदाहरण 2:</strong> यदि MSR = <code>37 mm</code> और Vernier की <strong>42वीं लाइन</strong> सीध में है:<br/>
                <code>Reading = 37 + (42 × 0.02) = 37 + 0.84 = <strong>37.84 mm</strong></code></li>
              </ol>
            </div>
            <div id="vernierSimMount"></div>
          `
        }
      ]
    },
    {
      id: "4.3",
      title: "4.3 Zero Error (शून्य त्रुटि) व मापन सावधानियाँ",
      summary: "Positive vs Negative Zero Error सुधार का हल उदाहरण, जॉब प्रेशर व देखभाल नियम।",
      sections: [
        {
          heading: "Zero Error कैसे पहचानें और सही करें?",
          html: `
            <p>जब दोनों बाहरी जबड़ों को हल्के से मिलाया जाए (बीच में कोई धूल/कण न हो), तो Main Scale का <code>0</code> और Vernier Scale का <code>0</code> बिल्कुल एक सीध में होना चाहिए।</p>
            <ul>
              <li><strong>Positive Zero Error (+):</strong> यदि Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>दाईं ओर (आगे)</strong> हो — इसका मतलब कैलीपर पहले से ही कुछ ज्यादा पढ़ रहा है ⇒ <strong>अंतिम Reading में से घटाएँ (−)</strong>।<br/>
              <em>उदाहरण:</em> मान लें +0.04 mm त्रुटि है और माप 25.40 mm आई ⇒ <code>सही माप = 25.40 − 0.04 = <strong>25.36 mm</strong></code>।</li>
              <li><strong>Negative Zero Error (−):</strong> यदि Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>बाईं ओर (पीछे)</strong> हो ⇒ <strong>अंतिम Reading में जोड़ें (+)</strong>।<br/>
              <em>उदाहरण:</em> मान लें −0.04 mm त्रुटि है और माप 25.40 mm आई ⇒ <code>सही माप = 25.40 + 0.04 = <strong>25.44 mm</strong></code>।</li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ आम गलतियाँ जो छात्र करते हैं</div>
              <ul>
                <li>जबड़ों को जॉब पर बहुत ज़ोर से दबाना — इससे जबड़े मुड़ सकते हैं और माप 0.05–0.10 mm तक गलत आती है।</li>
                <li>चलती मशीन/घूमते जॉब पर कभी कैलीपर न लगाएँ।</li>
                <li>रखते समय जबड़ों को पूरा सटाकर न रखें — हल्का-सा (1–2 mm) गैप छोड़कर बॉक्स में रखें।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "4.4",
      title: "4.4 Vernier vs Digital vs Dial Caliper तुलना",
      summary: "Rack & Pinion मैकेनिज्म (Dial), Digital Zeroing व तीनों के Exam Points।",
      sections: [
        {
          heading: "तीनों आधुनिक कैलीपरों की तुलना",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>बिंदु</th><th>Vernier Caliper</th><th>Dial Caliper</th><th>Digital Caliper</th></tr></thead>
                <tbody>
                  <tr><td>रीडिंग कैसे दिखती है?</td><td>Main + Vernier Scale</td><td>गोलाकार डायल + सुई (0.02 mm)</td><td>LCD स्क्रीन (0.01 mm / inch बटन)</td></tr>
                  <tr><td>मुख्य तकनीक</td><td>Vernier Principle</td><td><strong>Rack and Pinion</strong></td><td>Capacitive Sensor (बैटरी चालित)</td></tr>
                  <tr><td>फायदा</td><td>मजबूत, बैटरी नहीं, कूलैंट में भी सुरक्षित</td><td>Vernier से पढ़ना आसान, Parallax कम</td><td>सबसे तेज रीडिंग, mm ↔ inch एक बटन में</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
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
  ],
  subSections: [
    {
      id: "5.1",
      title: "5.1 परिचय व कार्य सिद्धांत (Screw & Nut Principle)",
      summary: "Micrometer क्या है, 25 mm रेंज स्टेप्स और Screw & Nut (Lead & Pitch) सिद्धांत।",
      sections: [
        {
          heading: "Micrometer की ज़रूरत और सिद्धांत",
          html: `
            <p>जहाँ Vernier Caliper <code>0.02 mm</code> तक मापता है, वहीं <strong>Micrometer</strong> उससे भी दोगुनी सटीकता यानी <strong>0.01 mm</strong> (और Vernier Micrometer <strong>0.001 mm</strong>) तक मापता है। इसकी मानक माप क्षमता 25 mm के अंतराल में होती है: <code>0–25 mm</code>, <code>25–50 mm</code>, <code>50–75 mm</code>, <code>75–100 mm</code>।</p>
            <div class="callout exam">
              <div class="callout-title">🎯 कार्य सिद्धांत (100% Exam Question)</div>
              यह <strong>Screw and Nut (पेंच और ढिबरी)</strong> या <strong>Lead and Pitch</strong> के सिद्धांत पर काम करता है। इसके स्पिंडल पर <strong>0.5 mm पिच</strong> की सिंगल-स्टार्ट थ्रेड होती है — यानी थिम्बल को 1 पूरा चक्कर घुमाने पर स्पिंडल ठीक <strong>0.5 mm</strong> आगे या पीछे बढ़ता है (2 चक्कर = 1 mm)।
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/outside_micrometer.jpg", "चित्र: आउटसाइड माइक्रोमीटर (0–25 mm, LC = 0.01 mm) के मुख्य भाग")}
            ${window.ITI_DIAGRAMS.micrometer}
          `
        }
      ]
    },
    {
      id: "5.2",
      title: "5.2 Outside Micrometer के 7 मुख्य भाग व धातु",
      summary: "Frame, Tungsten Carbide Anvil, Spindle, Sleeve, Thimble, Ratchet Stop (Uniform Pressure) व Lock Nut।",
      sections: [
        {
          heading: "प्रत्येक भाग का काम व मटेरियल",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>भाग</th><th>धातु / बनावट</th><th>कार्य व परीक्षा बिंदु</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Frame (C/U फ्रेम)</strong></td><td>Drop-forged Steel / Cast Iron</td><td>सभी भागों को पकड़ता है; हाथ की गर्मी से धातु न फैले इसलिए Heat Insulation Pad लगा होता है।</td></tr>
                  <tr><td><strong>2. Anvil (स्थिर सिरा)</strong></td><td>Alloy Steel + <strong>Tungsten Carbide Tip</strong></td><td>बायाँ स्थिर सिरा — Carbide टिप घिसने से बचाती है।</td></tr>
                  <tr><td><strong>3. Spindle (चलने वाला सिरा)</strong></td><td>Hardened &amp; Ground Alloy Steel</td><td>अंदर <strong>0.5 mm पिच</strong> की सटीक थ्रेड कटी होती है।</td></tr>
                  <tr><td><strong>4. Sleeve / Barrel</strong></td><td>Satin Chrome Plated Steel</td><td>बीच में <strong>Datum Line</strong>; ऊपर <code>1 mm</code> के निशान और नीचे <code>0.5 mm</code> (आधे mm) के निशान।</td></tr>
                  <tr><td><strong>5. Thimble</strong></td><td>बेवेल्ड किनारा + नर्लिंग</td><td>गोलाई पर <strong>0 से 50 बराबर भाग</strong> बने होते हैं।</td></tr>
                  <tr><td><strong>6. Ratchet Stop</strong></td><td>थिम्बल के पीछे स्प्रिंग क्लच</td><td><strong>सबसे महत्वपूर्ण:</strong> जॉब पर <strong>एकसमान दबाव (Uniform Pressure)</strong> बनाए रखता है — अधिक दबाने पर 'टिक-टिक' करके फिसलता है।</td></tr>
                  <tr><td><strong>7. Lock Nut / Lever</strong></td><td>नर्ल्ड रिंग/लीवर</td><td>रीडिंग लेने के बाद स्पिंडल को जाम (Lock) करने हेतु।</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: "5.3",
      title: "5.3 Least Count, Reading फॉर्मूला व इंटरैक्टिव अभ्यास",
      summary: "Metric (0.01 mm) व British (0.001\") LC की गणित, 3 Solved Examples और लाइव सिम्युलेटर।",
      sections: [
        {
          heading: "Least Count कैसे निकलता है?",
          html: `
            <div class="callout formula">
              <div class="callout-title">📐 Least Count (अल्पतमांक) की पूरी गणित</div>
              <ul>
                <li><strong>Metric Micrometer:</strong> <code>LC = Pitch / Thimble Divisions = 0.5 mm / 50 = <strong>0.01 mm</strong></code></li>
                <li><strong>British Micrometer:</strong> Sleeve पर 1 inch में 40 भाग ⇒ <code>1 Pitch = 1/40 = 0.025"</code>; Thimble पर 25 भाग ⇒ <code>LC = 0.025 / 25 = <strong>0.001 inch</strong></code>।</li>
                <li><strong>Reading सूत्र:</strong> <code>Total Reading = Sleeve Reading + (Thimble Division × 0.01 mm)</code></li>
              </ul>
            </div>
          `
        },
        {
          heading: "रीडिंग लेने के 3 पक्के उदाहरण (Step-by-Step)",
          html: `
            <div class="callout tip">
              <div class="callout-title">उदाहरण 1 (जब नीचे वाला 0.5 mm निशान न दिखे):</div>
              Sleeve पर ऊपर <code>12 mm</code> दिख रहा है (नीचे 0.5 mm नहीं दिख रहा), Thimble की <code>28वीं</code> रेखा Datum line पर है:<br/>
              ⇒ <code>12.00 + (28 × 0.01) = <strong>12.28 mm</strong></code>
            </div>
            <div class="callout tip">
              <div class="callout-title">उदाहरण 2 (जब 0.5 mm निशान भी दिखे):</div>
              Sleeve पर ऊपर <code>12 mm</code> और उसके आगे नीचे <code>0.5 mm</code> का निशान भी दिख रहा है, Thimble की <code>16वीं</code> रेखा सीध में है:<br/>
              ⇒ Sleeve = <code>12.50 mm</code> ⇒ <code>12.50 + (16 × 0.01) = <strong>12.66 mm</strong></code>
            </div>
            <div class="callout tip">
              <div class="callout-title">उदाहरण 3 (0.5 mm के बिल्कुल पास की रीडिंग):</div>
              Sleeve पर <code>7.50 mm</code> दिख रहा है और Thimble की <code>47वीं</code> रेखा सीध में है:<br/>
              ⇒ <code>7.50 + 0.47 = <strong>7.97 mm</strong></code> (अगले 3 भाग घुमाते ही ठीक 8.00 mm हो जाएगा!)
            </div>
            <div id="micrometerSimMount"></div>
          `
        }
      ]
    },
    {
      id: "5.4",
      title: "5.4 Zero Error, C-Spanner व Micrometer के प्रकार",
      summary: "Positive/Negative Zero Error सुधार, C-Spanner, Setting Piece, Inside, Depth (उल्टा स्केल), Vernier (0.001 mm) व Thread Micrometer।",
      sections: [
        {
          heading: "Zero Error जाँच व ठीक करने की विधि",
          html: `
            <ul>
              <li><strong>0–25 mm Micrometer:</strong> Anvil और Spindle को Ratchet से धीरे-धीरे मिलाएँ। बड़े Micrometer (जैसे 25–50 mm) में <strong>Setting Piece / Test Piece</strong> (25.00 mm स्टैंडर्ड रॉड) बीच में लगाकर चेक करते हैं।</li>
              <li><strong>Positive Error:</strong> जब Thimble का 0 Datum Line से <em>नीचे/पीछे</em> रह जाए ⇒ <strong>Reading से घटाएँ (−)</strong>।</li>
              <li><strong>Negative Error:</strong> जब Thimble का 0 Datum Line से <em>ऊपर/आगे</em> निकल जाए ⇒ <strong>Reading में जोड़ें (+)</strong>।</li>
              <li><strong>C-Spanner Adjustment:</strong> Zero Error को भौतिक रूप से ठीक करने के लिए Sleeve के पीछे बने छोटे छेद में <strong>C-Spanner</strong> फँसाकर Sleeve को हल्का घुमाते हैं।</li>
            </ul>
          `
        },
        {
          heading: "माइक्रोमीटर के 6 मुख्य प्रकार (Exam Comparison)",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>विशेष पहचान व उपयोग</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Outside Micrometer</strong></td><td>बाहरी व्यास, तार की मोटाई, शीट की मोटाई मापना।</td></tr>
                  <tr><td><strong>2. Inside Micrometer</strong></td><td>बड़े सुराख या सिलिंडर का अंदरूनी व्यास (Extension rods के साथ)।</td></tr>
                  <tr><td><strong>3. Depth Micrometer</strong></td><td>ब्लाइंड होल व स्टेप की गहराई — ध्यान दें: इसमें <strong>Sleeve की रीडिंग उल्टी (25 से 0)</strong> चलती है!</td></tr>
                  <tr><td><strong>4. Vernier Micrometer</strong></td><td>Sleeve पर 10 अतिरिक्त Vernier लाइन्स ⇒ <strong>LC = 0.001 mm (1 Micron)</strong>।</td></tr>
                  <tr><td><strong>5. Screw Thread Micrometer</strong></td><td>V-Anvil व 60° Conical Spindle — थ्रेड का <strong>Pitch Diameter</strong> मापने हेतु।</td></tr>
                  <tr><td><strong>6. Tube / Flange Micrometer</strong></td><td>पाइप की दीवार की मोटाई / गियर दाँते की कॉर्डल मोटाई मापने हेतु।</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    }
  ]
};
