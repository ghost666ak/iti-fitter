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
          heading: "फिटर वर्कशॉप में Hand Tools का महत्व — क्या और क्यों?",
          html: `
            <p><strong>Fitter (फ़िटर)</strong> का मूल काम है — धातु के पुर्जों को सही माप में काटकर, घिसकर (Filing), ड्रिल करके और थ्रेड काटकर आपस में सटीकता से <strong>Fit (जोड़ना)</strong> करना। आज भले ही उद्योगों में CNC और रोबोटिक मशीनें आ गई हों, लेकिन पार्ट्स की <strong>Marking, Assembly, Maintenance और Repair</strong> के लगभग <strong>75% काम</strong> आज भी हस्त औज़ारों (Hand Tools) से ही किए जाते हैं।</p>
            <ul>
              <li><strong>सही टूल = सुरक्षित काम और सही माप:</strong> हर काम के लिए एक विशेष औज़ार बना है। यदि आप नट खोलने के लिए <em>Spanner</em> की जगह <em>Plier</em> लगाएंगे तो नट के कोने गोल हो जाएंगे (Slipping); यदि <em>Screwdriver</em> को <em>Chisel</em> की तरह ठोकेंगे तो उसका हैंडल और टिप दोनों टूट जाएंगे।</li>
              <li><strong>Cutting Tool कैसे काम करता है?</strong> फाइल, छेनी और ड्रिल जैसी चीज़ें धातु को तभी काट सकती हैं जब वे जॉब (Workpiece) की धातु से अधिक कठोर हों। इसलिए इन्हें पहले <strong>Hardening</strong> (गर्म करके अचानक ठंडा करना ताकि कठोरता बढ़े) और फिर <strong>Tempering</strong> (ताकि भंगुरता घटे और झटका लगने पर न टूटे) किया जाता है।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">💡 शुरुआती छात्र की समझ (Beginner Rule)</div>
              <p>फ़िटर का काम 3 चरणों में चलता है: <strong>1. Measure &amp; Mark</strong> (मापो और निशान लगाओ) → <strong>2. Hold &amp; Cut</strong> (जॉब पकड़ो और काटो/घिसो) → <strong>3. Check &amp; Assemble</strong> (दोबारा जाँचो और जोड़ो)। यदि पहला चरण गलत हुआ, तो पूरी मेहनत बेकार हो जाती है।</p>
            </div>
          `
        },
        {
          heading: "टूल की धातु पहचान और Common गलतियाँ",
          html: `
            <p>इंटरव्यू और CBT परीक्षा में यह सवाल बार-बार आता है कि कौन-सा औज़ार किस धातु (Material) से बना होता है — क्योंकि हर काम के लिए अलग मजबूती और कठोरता चाहिए:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>औज़ार (Tool)</th><th>धातु (Material)</th><th>क्यों यही धातु?</th></tr></thead>
                <tbody>
                  <tr><td><strong>File, Chisel, Hacksaw Blade, Scriber, Punch</strong></td><td><strong>High Carbon Steel (HCS)</strong> / Tool Steel</td><td>धार तेज़ रहती है और आसानी से Harden/Temper हो जाती है</td></tr>
                  <tr><td><strong>Twist Drill, Reamer, Lathe Tool Bit</strong></td><td><strong>High Speed Steel (HSS 18-4-1)</strong></td><td>तेज़ घूमने से पैदा होने वाली 600°C गर्मी में भी धार नरम नहीं पड़ती</td></tr>
                  <tr><td><strong>Spanners, Wrenches, Allen Key</strong></td><td><strong>Chrome Vanadium Steel</strong></td><td>ज़्यादा Torque झेलती है, मुड़ती या चटकती नहीं (Drop-forged)</td></tr>
                  <tr><td><strong>Bench Vice Body, Surface Plate, Angle Plate</strong></td><td><strong>Cast Iron (ढलवाँ लोहा)</strong></td><td>कंपन (Vibration) सोखती है और भारी दबाव में आकार नहीं बदलती</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ आम गलती (Common Mistake)</div>
              <p>कभी भी <strong>High Carbon Steel (HCS)</strong> की फ़ाइल या छेनी को ज़्यादा गर्म ग्राइंडिंग व्हील पर बिना पानी में ठंडा किए (Quenching) न घिसें — नीला पड़ते ही उसका <strong>Temper उड़ जाता है</strong> और वह तुरंत कुंद (Blunt) हो जाती है।</p>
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
          heading: "फिटर औज़ारों का वर्गीकरण (5 Tool Families)",
          html: `
            <p>वर्कशॉप में सैकड़ों छोटे-बड़े औज़ार होते हैं। शुरुआती छात्र अक्सर इनके नाम याद करने में उलझ जाते हैं। इन्हें काम के अनुसार <strong>5 परिवारों (Families)</strong> में बाँटकर समझना सबसे आसान है:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>श्रेणी (Family)</th><th>क्या काम करती है?</th><th>प्रमुख उदाहरण (Examples)</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Measuring &amp; Marking</strong></td><td>लंबाई मापना, समकोण (90°) जाँचना, धातु पर लाइन खींचना</td><td>Steel Rule, Calipers, Try Square, Scriber, Punch, Divider</td></tr>
                  <tr><td><strong>2. Holding &amp; Supporting</strong></td><td>काम करते समय जॉब को मज़बूती से पकड़ना व सहारा देना</td><td>Bench Vice, Pipe Vice, Hand Vice, Pin Vice, C-Clamp, V-Block</td></tr>
                  <tr><td><strong>3. Cutting &amp; Finishing</strong></td><td>धातु को काटना, छीलना, छेद बनाना और चिकना करना</td><td>Hacksaw, File, Chisel, Twist Drill, Reamer, Tap, Die, Scraper</td></tr>
                  <tr><td><strong>4. Striking &amp; Fastening</strong></td><td>चोट मारना व नट-बोल्ट/स्क्रू कसना-खोलना</td><td>Ball Peen Hammer, Mallet, Spanners, Pliers, Screwdriver, Allen Key</td></tr>
                  <tr><td><strong>5. Precision Instruments</strong></td><td>0.02 mm से 0.001 mm तक सूक्ष्म (Micro) माप व जाँच</td><td>Vernier Caliper, Micrometer, Bevel Protractor, Dial Indicator</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "Direct vs Indirect Measuring Tools (अंतर समझें)",
          html: `
            <p>मापने वाले औज़ारों को भी <strong>2 समूहों</strong> में बाँटा जाता है, जिस पर परीक्षा में सीधा प्रश्न आता है:</p>
            <ul>
              <li><strong>Direct Measuring Tools (प्रत्यक्ष मापी):</strong> जिन पर खुद स्केल (Graduations) छपा होता है और माप सीधे पढ़ी जा सकती है — जैसे <em>Steel Rule, Vernier Caliper, Outside Micrometer</em>।</li>
              <li><strong>Indirect Measuring Tools (अप्रत्यक्ष मापी):</strong> जिन पर कोई स्केल नहीं होता। ये पहले जॉब का साइज अपनी टाँगों (Legs) में उठाते हैं, फिर उस साइज को Steel Rule पर रखकर पढ़ते हैं — जैसे <em>Outside Caliper, Inside Caliper, Odd-leg Caliper</em>।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा व Viva प्रश्न</div>
              <p><strong>प्रश्न:</strong> <em>Odd-leg (Jenny) Caliper</em> किस काम आता है? → यह गोल छड़ का <strong>Centre निकालने</strong> और किसी किनारे के समानांतर (Parallel) लाइन खींचने के काम आता है, जबकि सामान्य Inside/Outside Caliper से सिर्फ तुलनात्मक माप ली जाती है।</p>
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
            <p>एक अच्छे फ़िटर की पहचान उसके काम से पहले उसके <strong>Tool Box की व्यवस्था</strong> से होती है। सही देखभाल न केवल औज़ार को खराब होने से बचाती है, बल्कि दुर्घटनाओं को भी रोकती है:</p>
            <ol>
              <li><strong>Separate Storage (अलग भंडारण):</strong> Measuring व Precision Tools (Steel Rule, Vernier, Micrometer) को कभी File, Hammer या Hacksaw के ढेर में न रखें — धातु की खरोंच से स्केल मिट जाता है और शुद्धता खत्म हो जाती है।</li>
              <li><strong>Clean &amp; Oil (सफाई और तेल):</strong> काम पूरा होते ही हाथों का पसीना (जिसमें नमक होता है) और धातु के कण सूखे कपड़े से पोंछकर हल्का मशीन ऑयल या वैसलीन लगा दें ताकि जंग (Rust) न लगे।</li>
              <li><strong>No Cheater Bar (पाइप न फँसाएँ):</strong> Spanner या Allen Key का लीवर बढ़ाने के लिए पीछे पाइप फँसाकर न खींचें — इससे टूल टूट सकता है या झटके से नट स्लिप होकर हाथ चोटिल कर सकता है।</li>
              <li><strong>Check Hammer Wedge (फन्नी जाँचें):</strong> हथौड़े के हैंडल में लोहे की <strong>Wedge (फन्नी)</strong> हमेशा कसी होनी चाहिए, और हैंडल पर तेल/ग्रीस नहीं लगा होना चाहिए वरना स्विंग करते समय हेड निकलकर किसी को लग सकता है।</li>
              <li><strong>File Card Cleaning:</strong> फाइल के दाँतों में फँसी धातु (Pinning) हमेशा <strong>File Card (Wire Brush)</strong> से साफ करें और फाइल को कभी एक के ऊपर एक न रगड़ें।</li>
            </ol>
          `
        },
        {
          heading: "टूल स्टोरेज व गलत उपयोग से बचाव (Quick Checklist)",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>क्या न करें (Don't)</th><th>क्या नुकसान होता है?</th><th>सही तरीका (Do)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Vernier/Micrometer के Jaws कसकर बंद करना</strong></td><td>थर्मल एक्सपेंशन व धूल से Zero Error व तनाव</td><td>Jaws के बीच हल्का गैप छोड़कर केस में रखें</td></tr>
                  <tr><td><strong>File को बिना हैंडल चलाना</strong></td><td>अचानक अटकने पर नोंकदार Tang हथेली में घुस सकती है</td><td>हमेशा सही साइज का Wooden Handle लगाकर काम करें</td></tr>
                  <tr><td><strong>Mushroom Head Chisel चलाना</strong></td><td>हथौड़े की चोट से ऊपरी उभरा किनारा टूटकर आँख में लग सकता है</td><td>Chisel के ऊपरी सिर को Grinder से Chamfer कर लें</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा प्रश्न</div>
              <p>फिटर वर्कशॉप में <strong>Micrometer</strong> को लंबे समय तक स्टोर करते समय उस पर कौन-सा तेल लगाया जाता है? → <strong>हल्का Acid-free Oil या Petroleum Jelly (Vaseline)</strong>। ग्रीस नहीं लगाते क्योंकि वह धूल चिपकाती है।</p>
            </div>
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
            <p><strong>Steel Rule</strong> फिटर के हाथ का सबसे पहला मापने वाला औज़ार है। इसे <strong>Direct Line Measuring Tool</strong> कहते हैं क्योंकि बिना किसी दूसरे औज़ार की मदद लिए आप इस पर सीधे आँखों से लंबाई पढ़ सकते हैं।</p>
            <ul>
              <li><strong>धातु (Material):</strong> यह <strong>Spring Steel</strong> या <strong>Stainless Steel</strong> से बनाया जाता है — Spring Steel लचीला होता है (हल्का मुड़ने पर भी टूटता नहीं) और Stainless Steel पर हाथ के पसीने से जंग (Rust) नहीं लगता।</li>
              <li><strong>Satin Chrome Finish:</strong> इसकी सतह को हल्का मैट (चमक-रहित) बनाया जाता है ताकि वर्कशॉप की तेज़ लाइट चमककर आँखों में न लगे (No Glare) और बारीक निशान साफ दिखें।</li>
              <li><strong>स्केल कैसे पढ़ें (Graduations)?</strong>
                <ul>
                  <li><em>Metric Side:</em> ऊपर की तरफ <strong>1 mm</strong> के निशान (10 mm = 1 cm) और नीचे की तरफ हर mm के बीच आधा निशान यानी <strong>0.5 mm</strong> होता है। इसलिए Metric <strong>Least Count = 0.5 mm</strong>।</li>
                  <li><em>British (Inch) Side:</em> 1 इंच को 8, 16, 32 या सबसे बारीक <strong>64 बराबर भागों</strong> में बाँटा जाता है ⇒ <strong>Least Count = 1/64 inch</strong>।</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          heading: "स्केल पढ़ने का अभ्यास (Reading Example) व मानक साइज",
          html: `
            <p>इंजीनियरिंग ड्रॉइंग व फ़िटर वर्कशॉप में माप हमेशा <strong>mm (मिलीमीटर)</strong> में ली जाती है, सेंटीमीटर में नहीं!</p>
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण: स्केल पर 4 cm के बाद 7 छोटे खाने और एक आधा निशान दिखे तो रीडिंग?</div>
              <ol>
                <li>सबसे पहले सेंटीमीटर को mm में बदलें: <code>4 cm × 10 = 40 mm</code></li>
                <li>उसके आगे पूरे mm के निशान गिनें: <code>+ 7 mm = 47 mm</code></li>
                <li>आधा निशान (0.5 mm वाला) जोड़ें: <code>47 + 0.5 = <strong>47.5 mm</strong></code></li>
              </ol>
              <p><strong>मानक लंबाई (Standard Lengths):</strong> वर्कशॉप में मुख्यतः <strong>150 mm (6")</strong>, <strong>300 mm (12")</strong>, <strong>600 mm (24")</strong> और <strong>1000 mm (1 m)</strong> के Steel Rule मिलते हैं। जेब के लिए 150 mm (6 इंच) सबसे प्रचलित है।</p>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ शुरुआती गलती: cm को mm समझ लेना</div>
              <p>Steel Rule पर <code>1, 2, 3...</code> अंक <strong>cm</strong> दिखाते हैं, जबकि फिटर की ड्रॉइंग में <code>50</code> का मतलब <strong>50 mm (यानी स्केल पर 5 का निशान)</strong> होता है — 50 cm नहीं!</p>
            </div>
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
          heading: "हर काम के लिए एक ही रूल क्यों नहीं चलता?",
          html: `
            <p>सीधी फ्लैट प्लेट को आप <em>Standard Steel Rule</em> से आसानी से माप लेते हैं, लेकिन अगर किसी गोल पाइप की गोलाई मापनी हो, या किसी मशीन के अंदर 8 mm चौड़े गहरे खाँचे (Keyway) की गहराई देखनी हो, या ढलाई (Foundry) के लिए साँचा बनाना हो — तो वहाँ साधारण स्केल फेल हो जाता है। इसलिए काम के अनुसार विशेष रूप से 6 प्रकार के Steel Rule बनाए गए हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>खास बनावट</th><th>कब और कहाँ उपयोग करें (उदाहरण)</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Standard Engineer's Rule</strong></td><td>मजबूत Spring Steel (150/300 mm)</td><td>सीधी प्लेट की लंबाई मापने व Caliper/Divider से साइज सेट करने हेतु</td></tr>
                  <tr><td><strong>2. Flexible Rule</strong></td><td>बहुत पतली लचीली पत्ती</td><td>गोल पाइप या मुड़ी हुई (Curved) सतह पर मोड़कर माप लेने हेतु</td></tr>
                  <tr><td><strong>3. Hook Rule</strong></td><td>0 सिरे पर 90° मुड़ा हुआ हुक</td><td>जब किनारा अंदर छिपा हो या फ्लैंज/पाइप के अंदरूनी सिरे से 0 टिकाना हो</td></tr>
                  <tr><td><strong>4. Narrow Rule</strong></td><td>चौड़ाई सिर्फ <strong>5 mm</strong></td><td>पतले खाँचे (Keyways/Slots) या छोटे सुराख के अंदर घुसाकर मापने हेतु</td></tr>
                  <tr><td><strong>5. Short Rule Set</strong></td><td>होल्डर में 5 छोटे ब्लेड (1/4" से 1")</td><td>संकरी डाई या स्लॉट में जहाँ लंबा स्केल अंदर जा ही नहीं सकता</td></tr>
                  <tr><td><strong>6. Shrink Rule</strong></td><td>निशान सामान्य से 1%–2% बड़े</td><td><strong>Foundry / Pattern Making</strong> — पिघली धातु ठंडी होकर सिकुड़ने के बाद भी सही साइज मिले</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "सही Rule कैसे चुनें? (Decision Guide & Exam Points)",
          html: `
            <ul>
              <li><strong>स्थिति A:</strong> कास्ट आयरन की ढलाई के लिए लकड़ी का पैटर्न बनाना है, जिसका अंतिम साइज 100 mm चाहिए → <strong>Shrink Rule</strong> चुनें (ताकि पैटर्न अपने आप थोड़ा बड़ा बने और ठंडा होने पर 100 mm रहे)।</li>
              <li><strong>स्थिति B:</strong> 6 mm चौड़े Keyway की गहराई और अंदर से दूरी मापनी है → <strong>Narrow Rule</strong> (5 mm चौड़ा) आसानी से अंदर घुस जाएगा।</li>
              <li><strong>स्थिति C:</strong> बेल्डिंग या फ्लैंज के पीछे छुपे किनारे से माप लेनी है जहाँ उँगली न पहुँचे → <strong>Hook Rule</strong> का हुक किनारे पर अटका दें।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा में पूछे जाने वाले मुख्य तथ्य</div>
              <p><strong>1.</strong> Narrow Rule की मानक चौड़ाई ≈ <strong>5 mm</strong> होती है। &nbsp;|&nbsp; <strong>2.</strong> Foundry में हमेशा <strong>Shrink Rule</strong> का उपयोग होता है। &nbsp;|&nbsp; <strong>3.</strong> <em>Short Rule Set</em> में ब्लेड को होल्डर से 30°, 45°, 60° या 90° पर सेट किया जा सकता है।</p>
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
          heading: "माप लेते समय 3 तकनीकी नियम (Zero Mistake Technique)",
          html: `
            <p>एक ही स्केल से दो छात्र अलग-अलग रीडिंग निकाल सकते हैं अगर उन्हें देखने और रखने का सही तरीका न पता हो:</p>
            <ul>
              <li><strong>1. Parallax Error (लंबन त्रुटि) से बचें:</strong> जब आप किसी मोटी चीज़ (जैसे बाइक का स्पीडोमीटर या Steel Rule) को दाएँ या बाएँ से तिरछा देखते हैं, तो निशान अपनी वास्तविक जगह से 0.5–1 mm खिसका हुआ दिखता है। सही माप के लिए आँख हमेशा माप के निशान के <strong>ठीक ऊपर 90° लंबवत (Perpendicular)</strong> होनी चाहिए।</li>
              <li><strong>2. Edgewise (किनारे पर खड़ा) रखें:</strong> यदि स्केल को जॉब पर चपटा (Flat) रखा जाए तो स्केल की मोटाई के कारण निशान जॉब से थोड़ा ऊपर रहते हैं और छाया/कोण से गलती होती है। स्केल को <strong>किनारे पर खड़ा (Edgewise)</strong> रखने से ग्रेजुएशन के निशान सीधे जॉब की सतह को छूते हैं।</li>
              <li><strong>3. घिसे हुए Zero सिरे का इलाज (Datum Shift Method):</strong> वर्कशॉप में पुराना Steel Rule अक्सर <code>0</code> वाले सिरे से घिसकर या टकराकर थोड़ा छोटा हो जाता है। ऐसे में <code>0</code> के बजाय <code>10 mm (1 cm)</code> के साफ निशान को जॉब के किनारे से मिलाएँ और अंतिम रीडिंग से <code>10 mm</code> घटा दें।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧮 उदाहरण (घिसा हुआ किनारा)</div>
              <p>यदि आपने जॉब का बायाँ किनारा <code>10 mm (1 cm)</code> पर रखा और दायाँ किनारा <code>56.5 mm</code> पर मिला, तो सही लंबाई = <code>56.5 - 10.0 = <strong>46.5 mm</strong></code> होगी।</p>
            </div>
          `
        },
        {
          heading: "Steel Rule के Do's & Don'ts (सुरक्षा और देखभाल)",
          html: `
            <div class="callout warn">
              <div class="callout-title">⚠️ ये 4 गलतियाँ Steel Rule को बर्बाद कर देती हैं</div>
              <ul>
                <li>कभी भी Steel Rule से पेच न कसें (Screwdriver न बनाएँ) — इसका कोना मुड़ते ही Zero सिरा खराब हो जाएगा।</li>
                <li>मशीन टेबल से लोहे के चिप्स (Burrs) या ग्रीस खुरचने के लिए इसका उपयोग न करें।</li>
                <li>इसे कभी फाइल या हैमर के ऊपर न रखें; पसीना पोंछकर अलग खाँचे में रखें।</li>
                <li>चलती मशीन (Lathe/Drill) के पास माप लेने की कोशिश कभी न करें — स्पिंडल बंद होने पर ही मापें।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "3.4",
      title: "3.4 Keyway Seat Rule, Steel Tape व Viva Points",
      summary: "Keyway Seat Rule (Box Section) से शाफ्ट पर समानांतर लाइन खींचना, Steel Tape का Secret व Viva अभ्यास।",
      sections: [
        {
          heading: "विशेष रेखीय मापन औज़ार (Keyway Rule & Steel Tape)",
          html: `
            <p>जब जॉब सपाट न होकर गोल (Cylindrical Shaft) हो या लंबाई 1 मीटर से ज़्यादा हो, तो सामान्य Steel Rule से काम नहीं चलता:</p>
            <ul>
              <li><strong>Keyway Seat Rule (Box Section Rule):</strong> यह L-आकार के दो 90° किनारों वाला रूल होता है। जब किसी गोल शाफ्ट पर चाबी का खाँचा (Keyway) काटने के लिए उसकी लंबाई के समानांतर (Parallel) सीधी लाइन खींचनी होती है, तो इसके दोनों किनारे शाफ्ट पर खुद-ब-खुद टिक जाते हैं और Scriber से बिल्कुल सीधी अक्षीय लाइन खिंच जाती है।</li>
              <li><strong>Steel Measuring Tape (2 m – 5 m):</strong> बड़ी शीट मेटल, पाइपलाइन या वर्कशॉप लेआउट मापने के लिए स्प्रिंग रिट्रैक्टेबल टेप।</li>
              <li><strong>Circumference Rule:</strong> इसके एक तरफ साधारण लंबाई और दूसरी तरफ सीधे Diameter से जुड़ी परिधि (πD) लिखी होती है (शीट मेटल में बेलनाकार जॉब बनाते समय उपयोगी)।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">💡 वर्कशॉप का Secret: Steel Tape का हुक ढीला क्यों होता है?</div>
              <p>कई छात्रों को लगता है कि टेप का आगे वाला हुक टूटकर ढीला हो गया है — जबकि यह जानबूझकर हुक की मोटाई (~1 mm) जितना आगे-पीछे खिसकने लायक बनाया जाता है! जब आप <strong>बाहरी किनारा फँसाकर</strong> खींचते हैं तो हुक की मोटाई जुड़ती है, और जब <strong>अंदरूनी दीवार से सटाकर</strong> दबाते हैं तो हुक अंदर खिसककर अपनी मोटाई घटा देता है — इससे दोनों बार माप एकदम सही आती है!</p>
            </div>
          `
        },
        {
          heading: "Exam & Viva Quick Check (पूरा अध्याय एक नज़र में)",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 Viva & CBT के 5 पक्के प्रश्न</div>
              <ul>
                <li><strong>Q1:</strong> Steel Rule किस धातु का बनता है? → <strong>Spring Steel / Stainless Steel</strong></li>
                <li><strong>Q2:</strong> Metric व British Least Count क्या है? → <strong>0.5 mm</strong> और <strong>1/64 inch</strong></li>
                <li><strong>Q3:</strong> गोल शाफ्ट पर अक्ष के समानांतर लाइन किससे खींचते हैं? → <strong>Keyway Seat Rule</strong></li>
                <li><strong>Q4:</strong> पैटर्न मेकिंग (Foundry) में कौन-सा रूल इस्तेमाल होता है? → <strong>Shrink Rule</strong></li>
                <li><strong>Q5:</strong> स्केल तिरछा देखने पर कौन-सी त्रुटि होती है? → <strong>Parallax Error</strong> (सही कोण: 90°)</li>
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
          heading: "Indirect Measuring Tool क्या और क्यों ज़रूरी है?",
          html: `
            <p>साधारण कैलीपर (Ordinary Caliper) पर कोई नंबर या ग्रेजुएशन नहीं लिखा होता — इसलिए इससे अकेले माप नहीं पढ़ी जा सकती। पहले आप इसकी टाँगों को जॉब के साइज पर सेट करते हैं, फिर इसे <strong>Steel Rule</strong> पर रखकर लंबाई पढ़ते हैं (इसीलिए इसे <strong>Indirect / Transfer Tool</strong> कहते हैं)।</p>
            <p><em>सवाल: जब हमारे पास Vernier Caliper है तो साधारण Caliper क्यों सीखते हैं?</em> → रफ फ़ाइलिंग, फ़ोर्जिंग (गर्म लोहा) या लेथ मशीन पर मोटाई की बार-बार तुलना (Comparison) करते समय साधारण कैलीपर तेज़, मज़बूत और सस्ता होता है — इससे महंगा Vernier खराब होने से बचता है।</p>
            <ul>
              <li><strong>धातु (Material):</strong> High Carbon Steel या Mild Steel (जिसके मापने वाले सिरों को घिसने से बचाने के लिए <strong>Case Hardened</strong> किया जाता है)।</li>
              <li><strong>साइज (Specification):</strong> कैलीपर का साइज उसके <strong>रिवेट या पिवट के केंद्र (Center of Pivot/Rivet) से टाँग की नोक (Point of Leg)</strong> तक की सीधी दूरी से तय होता है (जैसे 100, 150, 200, 300 mm)।</li>
              <li><strong>Firm Joint vs Spring Joint:</strong> Firm Joint में टाँगें केवल रिवेट के घर्षण से टिकती हैं (हल्का झटका लगने पर माप खिसक सकती है), जबकि <strong>Spring Joint Caliper</strong> में ऊपर स्प्रिंग व थ्रेडेड स्क्रू-नट होता है — जिससे बारीक सेटिंग आसान और माप स्थिर रहती है।</li>
            </ul>
          `
        },
        {
          heading: "तीनों प्रकार, माप ट्रांसफर विधि और Jenny Caliper",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>टाँगों की बनावट</th><th>उपयोग व Steel Rule पर पढ़ने का सही तरीका</th></tr></thead>
                <tbody>
                  <tr><td><strong>Outside Caliper</strong></td><td>दोनों टाँगें अंदर (Inward) मुड़ी</td><td>गोल छड़ का बाहरी व्यास व मोटाई। एक टाँग Steel Rule के <code>0</code> किनारे पर उँगली के सहारे टिकाकर दूसरी टाँग से रीडिंग पढ़ते हैं।</td></tr>
                  <tr><td><strong>Inside Caliper</strong></td><td>दोनों टाँगें बाहर (Outward) मुड़ी</td><td>छेद का अंदरूनी व्यास व स्लॉट। Steel Rule का <code>0</code> सिरा समतल <strong>Surface Plate / Angle Plate</strong> से सटाकर अंदरूनी माप पढ़ते हैं।</td></tr>
                  <tr><td><strong>Jenny / Odd-Leg / Hermaphrodite</strong></td><td>एक टाँग सीधी नुकीली, दूसरी <strong>45°</strong> पर अंदर मुड़ी (Heel)</td><td>यह मुख्यतः <strong>Marking Tool</strong> है! किनारे के समानांतर लाइन खींचने और गोल छड़ का <strong>Center निकालने</strong> हेतु।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा में बार-बार आने वाले बिंदु</div>
              <p><strong>1.</strong> Jenny Caliper के दूसरे नाम: <em>Odd-leg Caliper</em> या <em>Hermaphrodite Caliper</em>। &nbsp;|&nbsp; <strong>2.</strong> माप सेट करते समय कैलीपर जॉब पर बहुत ढीला या ज़बरदस्ती टाइट नहीं होना चाहिए — हल्का "Feel" (स्लिप फिट) आना चाहिए।</p>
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
      summary: "Positive vs Negative Zero Error पहचानना, मान निकालना, सुधार उदाहरण व जॉब प्रेशर सावधानियाँ।",
      sections: [
        {
          heading: "Zero Error कैसे पहचानें, गिनें और सही करें?",
          html: `
            <p>लगातार उपयोग से, गिरने से या जबड़ों के बीच धूल फँसने से Vernier के जबड़े मिलाने पर भी Main Scale का <code>0</code> और Vernier Scale का <code>0</code> सीध में नहीं मिलते — इसी को <strong>Zero Error (शून्य त्रुटि)</strong> कहते हैं।</p>
            <ul>
              <li><strong>Positive Zero Error (+):</strong> जब दोनों बाहरी जबड़े सटाने पर Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>दाईं ओर (आगे)</strong> हो। इसका मतलब जॉब लगाने से पहले ही स्केल कुछ आगे बढ़ा हुआ है ⇒ <strong>अंतिम Reading में से घटाएँ (−)</strong>।<br/>
              <em>हल उदाहरण:</em> यदि जबड़े सटाने पर Vernier आगे है और <strong>3री रेखा</strong> सीध में है, तो Zero Error = <code>+3 × 0.02 = +0.06 mm</code>। यदि जॉब की माप <code>25.40 mm</code> आई, तो:<br/>
              <code>सही माप = 25.40 − 0.06 = <strong>25.34 mm</strong></code>।</li>
              <li><strong>Negative Zero Error (−):</strong> जब दोनों बाहरी जबड़े सटाने पर Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>बाईं ओर (पीछे)</strong> रह जाए। इसका मतलब स्केल कम पढ़ रहा है ⇒ <strong>अंतिम Reading में जोड़ें (+)</strong>।<br/>
              <em>हल उदाहरण:</em> यदि Vernier पीछे है और 50-भाग स्केल पर <strong>48वीं रेखा</strong> सीध में है, तो Error = <code>−(50 − 48) × 0.02 = −0.04 mm</code>। यदि जॉब की माप <code>25.40 mm</code> आई, तो:<br/>
              <code>सही माप = 25.40 + 0.04 = <strong>25.44 mm</strong></code>।</li>
            </ul>
          `
        },
        {
          heading: "मापन की सावधानियाँ व आम गलतियाँ (Workshop Discipline)",
          html: `
            <div class="callout warn">
              <div class="callout-title">⚠️ ये गलतियाँ माप गलत कर देती हैं</div>
              <ul>
                <li><strong>अधिक दबाव (Excessive Pressure):</strong> जबड़ों को जॉब पर बहुत ज़ोर से दबाने से स्लाइडर मुड़ता है और माप 0.05–0.10 mm तक कम आ सकती है। हमेशा <em>Fine Adjustment Screw</em> से हल्का संपर्क लें।</li>
                <li><strong>तिरछा रखना (Tilting):</strong> लंबाई/व्यास मापते समय जबड़ों को जॉब के ठीक समानांतर रखें — थोड़ा भी तिरछा होने पर बाहरी माप ज़्यादा और भीतरी माप कम आती है।</li>
                <li><strong>चलती मशीन पर न मापें:</strong> घूमती हुई Lathe Chuck या Drill के पास कभी Vernier न लगाएँ — टूल टूटने व गंभीर चोट का खतरा रहता है।</li>
                <li><strong>भंडारण नियम:</strong> काम के बाद जबड़े साफ कपड़े से पोंछें, हल्का तेल लगाएँ और जबड़ों के बीच <strong>1–2 mm का गैप</strong> छोड़कर केस में रखें।</li>
              </ul>
            </div>
          `
        }
      ]
    },
    {
      id: "4.4",
      title: "4.4 Vernier vs Digital vs Dial Caliper तुलना",
      summary: "Rack & Pinion मैकेनिज्म (Dial), Capacitive Digital Sensor, फायदे-नुकसान व अध्याय Recap।",
      sections: [
        {
          heading: "तीनों आधुनिक कैलीपरों की तकनीकी तुलना",
          html: `
            <p>आधुनिक इंडस्ट्री में काम की गति और वातावरण (तेल, कूलैंट, धूल) के अनुसार तीन प्रकार के प्रिसिजन कैलीपर इस्तेमाल होते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>विशेषता</th><th>Vernier Caliper</th><th>Dial Caliper</th><th>Digital Caliper</th></tr></thead>
                <tbody>
                  <tr><td>रीडिंग प्रदर्शन</td><td>Main + Vernier Scale</td><td>गोलाकार डायल + सुई (0.02 mm)</td><td>LCD स्क्रीन (0.01 mm / inch)</td></tr>
                  <tr><td>मुख्य तकनीक</td><td>Vernier Principle</td><td><strong>Rack and Pinion</strong></td><td>Capacitive Electronic Sensor</td></tr>
                  <tr><td>बैटरी</td><td>नहीं चाहिए</td><td>नहीं चाहिए</td><td>हाँ (CR2032 / LR44 सेल)</td></tr>
                  <tr><td>फायदे व सीमाएँ</td><td>मजबूत, पानी/कूलैंट में भी सुरक्षित; पढ़ने में अभ्यास चाहिए</td><td>सुई से पढ़ना तेज व आसान; रैक दाँतों में चिप्स फँसने से बचाव जरूरी</td><td>सबसे तेज रीडिंग, किसी भी स्थान पर Zero बटन व mm ↔ inch बदलना आसान; नमी से बचाना पड़ता है</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: "अध्याय 4 Exam & Viva Quick Recap",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा के 5 पक्के प्रश्न</div>
              <ul>
                <li><strong>1. Dial Caliper किस मैकेनिज्म पर काम करता है?</strong> → <strong>Rack and Pinion</strong></li>
                <li><strong>2. सामान्य Metric Vernier Caliper का LC?</strong> → <strong>0.02 mm</strong> (49 MSD = 50 VSD) | British Vernier LC = <strong>0.001 inch</strong></li>
                <li><strong>3. Jenny / Odd-leg Caliper की मुड़ी टाँग का कोण?</strong> → <strong>45°</strong> (यह Marking tool है)</li>
                <li><strong>4. Vernier Caliper के अविष्कारक?</strong> → <strong>Pierre Vernier</strong></li>
                <li><strong>5. Inside Caliper से माप पढ़ते समय Steel Rule कहाँ टिकाते हैं?</strong> → <strong>Surface Plate</strong> पर</li>
              </ul>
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
  summary: "Outside, Depth, Inside, 3-Point Bore, Vernier (0.001 mm), Digital, Screw Thread व Tube/Flange/Blade Micrometer — सिद्धांत, LC, Zero Error व रीडिंग अभ्यास।",
  sections: [
    {
      heading: "5.1 परिचय व कार्य सिद्धांत (Working Principle — Exam #1 MCQ!)",
      html: `
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Guarantee: माइक्रोमीटर का कार्य सिद्धांत</div>
          माइक्रोमीटर <strong>Screw and Nut (स्क्रू और नट / पेंच और ढिबरी)</strong> या <strong>Lead and Pitch</strong> के सिद्धांत पर कार्य करता है। जब थिम्बल को 1 पूरा चक्कर घुमाया जाता है, तो स्पिंडल अपनी 1 पिच (<strong>0.5 mm</strong>) के बराबर आगे या पीछे बढ़ता है। (आविष्कारक: <em>William Gascoigne / Jean Laurent Palmer</em>; मानक रेंज: <code>25 mm</code> के स्टेप्स जैसे <code>0–25, 25–50, 50–75 mm</code>)।
        </div>
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/outside_micrometer.jpg", "चित्र: आउटसाइड माइक्रोमीटर (0–25 mm, LC = 0.01 mm) के मुख्य भाग")}
        ${window.ITI_DIAGRAMS.micrometer}
      `
    },
    {
      heading: "5.2 Outside Micrometer के मुख्य भाग व धातु (Quick Revision)",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>भाग का नाम</th><th>धातु / विशेषता</th><th>कार्य व Exam Key Point</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Frame (U/C-फ्रेम)</strong></td><td>Drop-forged Steel / Cast Iron</td><td>रेंज व LC अंकित; हाथ की गर्मी रोकने हेतु <strong>Heat Insulation Pad</strong>।</td></tr>
              <tr><td><strong>2. Anvil (एन्विल)</strong></td><td>Alloy Steel + <strong>Tungsten Carbide Tip</strong></td><td>स्थिर बायाँ सिरा — Carbide टिप घिसाव से बचाती है।</td></tr>
              <tr><td><strong>3. Spindle (स्पिंडल)</strong></td><td>Hardened &amp; Ground Alloy Steel</td><td>चलने वाला सिरा; अंदर <strong>0.5 mm पिच</strong> की थ्रेड व Split Adjusting Nut।</td></tr>
              <tr><td><strong>4. Sleeve / Barrel (स्लीव)</strong></td><td>Satin Chrome Plated Steel</td><td>Datum Line; ऊपर <code>1 mm</code> व नीचे <code>0.5 mm</code> के निशान।</td></tr>
              <tr><td><strong>5. Thimble (थिम्बल)</strong></td><td>बेवेल्ड किनारा + नर्लिंग</td><td>बेवेल किनारे पर <strong>0 से 50 बराबर भाग</strong> (British में 0–25)।</td></tr>
              <tr><td><strong>6. Ratchet Stop (रैचेट स्टॉप)</strong></td><td>स्प्रिंग-लोडेड क्लच</td><td>जॉब पर <strong>एकसमान व सीमित दबाव (Uniform Pressure)</strong> डालने हेतु।</td></tr>
              <tr><td><strong>7. Lock Nut / Lever</strong></td><td>नर्ल्ड रिंग/लीवर</td><td>रीडिंग लेने के बाद स्पिंडल को लॉक (स्थिर) करने हेतु।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "5.3 Least Count, Reading फॉर्मूला व Exam Memory Tricks",
      html: `
        <div class="callout formula">
          <div class="callout-title">📐 Metric, British व Vernier Micrometer की गणित (1 सेकंड ट्रिक)</div>
          <ul>
            <li><strong>Metric Micrometer LC:</strong> <code>0.5 mm / 50 = <strong>0.01 mm</strong></code> &nbsp;|&nbsp; <code>Reading = Base Range + Sleeve + (Thimble × 0.01)</code></li>
            <li><strong>British Micrometer LC:</strong> <code>0.025" / 25 = <strong>0.001 inch</strong></code> (1 inch = 40 भाग = 0.025" प्रति Pitch)</li>
            <li><strong>Vernier Micrometer LC:</strong> <code>0.01 mm / 10 = <strong>0.001 mm (1 Micron)</strong></code> (Sleeve पर 10 Vernier डिवीज़न = 9 Thimble डिवीज़न)</li>
            <li><strong>Zero Error सुधार ट्रिक ("P− / N+"):</strong> <strong>P</strong>ositive (Thimble <code>0</code> नीचे) ⇒ <strong>घटाएँ (−)</strong> | <strong>N</strong>egative (Thimble <code>0</code> ऊपर) ⇒ <strong>जोड़ें (+)</strong> | ठीक करने हेतु टूल: <strong>C-Spanner</strong>।</li>
          </ul>
        </div>
        <div id="micrometerSimMount"></div>
      `
    },
    {
      heading: "5.4 सभी प्रकार के Micrometers — Exam Identification & Suffix Tricks",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Micrometer का नाम / Keyword</th><th>विशेष पहचान (Anvil / Scale)</th><th>मुख्य उपयोग व Exam Trap</th></tr></thead>
            <tbody>
              <tr><td><strong>Outside Micrometer</strong></td><td>C-Frame + Flat Carbide Anvil</td><td>बाहरी व्यास, मोटाई (25 mm स्टेप्स; Setting Piece से Zero जाँच)</td></tr>
              <tr><td><strong>Depth Micrometer</strong></td><td>Hardened Flat Base + Interchangeable Rods</td><td>ब्लाइंड होल/स्टेप गहराई; <strong>Sleeve रीडिंग उल्टी (0→25)</strong>!</td></tr>
              <tr><td><strong>Inside Micrometer (Tubular)</strong></td><td>Micrometer Head + Spacing Collar + Rods + Handle</td><td>बड़े बोर का आंतरिक व्यास; इसमें Ratchet नहीं, <strong>Rocking</strong> से माप</td></tr>
              <tr><td><strong>3-Point Bore Micrometer</strong></td><td><strong>120°</strong> पर 3 Self-Centering Anvils</td><td>सटीक बोर व्यास (0.005/0.001 mm); Zero जाँच: <strong>Setting Ring Gauge</strong></td></tr>
              <tr><td><strong>Vernier Micrometer</strong></td><td>Sleeve पर Datum के ऊपर <strong>10 Vernier लाइन्स</strong></td><td><strong>0.001 mm (1 Micron)</strong> सटीकता हेतु (10 VSD = 9 TD)</td></tr>
              <tr><td><strong>Digital Micrometer</strong></td><td>LCD स्क्रीन + ZERO / mm-in / HOLD बटन</td><td>त्वरित <code>0.001 mm</code> रीडिंग; कूलैंट व बैटरी सावधानी</td></tr>
              <tr><td><strong>Screw Thread Micrometer</strong></td><td><strong>V-Anvil</strong> (Interchangeable) + <strong>60° Conical Spindle</strong></td><td>थ्रेड का <strong>Pitch / Effective Diameter</strong> (Major/Root नहीं!)</td></tr>
              <tr><td><strong>Tube Micrometer</strong></td><td>बेलनाकार (Cylindrical / Ball) Anvil</td><td>पाइप या ट्यूब की <strong>दीवार की मोटाई (Wall Thickness)</strong></td></tr>
              <tr><td><strong>Flange / Disc Micrometer</strong></td><td>दोनों सिरों पर बड़ी गोल डिस्क (Flange)</td><td><strong>Gear Tooth Chordal Thickness</strong>, पतली रिब व स्लॉट</td></tr>
              <tr><td><strong>Blade Micrometer</strong></td><td>पतली चपटी Non-Rotating Blade टिप</td><td>सँकरे खाँचे (Narrow Grooves) व O-Ring सीट का व्यास</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ Exam Traps व Workshop Rules</div>
          <ul>
            <li><strong>50–75 mm रेंज प्रश्न:</strong> रीडिंग में हमेशा Base <code>50.00 mm</code> जोड़ना न भूलें!</li>
            <li><strong>Interchangeable Anvils किसमें?</strong> → <em>Screw Thread Micrometer</em> (Pitch अनुसार) | <strong>Extension Rods किसमें?</strong> → <em>Depth</em> व <em>Inside Micrometer</em>।</li>
            <li>भंडारण: <strong>Acid-free Oil / Petroleum Jelly</strong> लगाएँ और Anvil-Spindle में थोड़ा गैप छोड़ें।</li>
          </ul>
        </div>
      `
    }
  ],
  subSections: [
    {
      id: "5.1",
      title: "5.1 परिचय, कार्य सिद्धांत (Screw & Nut) व 25 mm रेंज विज्ञान",
      summary: "Micrometer का आविष्कार, Screw & Nut (Lead & Pitch) सिद्धांत, 25 mm रेंज स्टेप्स क्यों होते हैं और Setting Piece का उपयोग।",
      sections: [
        {
          heading: "Micrometer की आवश्यकता और आविष्कार",
          html: `
            <p>फिटर वर्कशॉप में जब हमें <strong>Vernier Caliper (0.02 mm)</strong> से भी दोगुनी सटीकता — यानी <strong>0.01 mm</strong> (और Vernier Micrometer में <strong>0.001 mm = 1 Micron</strong>) — की आवश्यकता होती है, तब <strong>Micrometer (माइक्रोमीटर)</strong> का उपयोग किया जाता है। उदाहरण के लिए, Engine Piston Pin, Shaft Bearing Seat या Slip Gauge की जांच में <code>0.01 mm</code> का अंतर भी फिट (Clearance / Interference Fit) को खराब कर सकता है।</p>
            <p>इसका प्रारंभिक विचार 17वीं सदी में <strong>William Gascoigne</strong> ने खगोलीय मापन के लिए दिया और आधुनिक हैंड-हेल्ड रूप (U-फ्रेम डिजाइन) 1848 में फ्रांसीसी आविष्कारक <strong>Jean Laurent Palmer</strong> ने विकसित किया। इसे <em>Micrometer Screw Gauge</em> भी कहते हैं।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/outside_micrometer.jpg", "चित्र: आउटसाइड माइक्रोमीटर (0–25 mm, LC = 0.01 mm) के मुख्य भाग")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_micrometer_parts.png", "NIMI चित्र (Ex. 1.2.33): Outside Micrometer के भाग (Frame, Anvil, Spindle, Sleeve, Thimble, Ratchet Stop)")}
            ${window.ITI_DIAGRAMS.micrometer}
          `
        },
        {
          heading: "कार्य सिद्धांत: Screw and Nut (Lead & Pitch Principle)",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 कार्य सिद्धांत (100% CBT &amp; Viva Question)</div>
              माइक्रोमीटर <strong>Screw and Nut (पेंच और ढिबरी)</strong> या <strong>Lead and Pitch</strong> के सिद्धांत पर कार्य करता है। जब एक नट (Sleeve के अंदर स्थिर) के भीतर सिंगल-स्टार्ट थ्रेडेड स्क्रू (Spindle) को घुमाया जाता है, तो उसकी <strong>वृत्ताकार गति (Rotary Motion)</strong> बहुत सूक्ष्म <strong>सीधी गति (Linear Motion)</strong> में बदल जाती है।
            </div>
            <p>सामान्य Metric Micrometer के Spindle पर <strong>0.5 mm Pitch</strong> की सिंगल-स्टार्ट V-थ्रेड कटी होती है (जहाँ Single-start में <code>Lead = Pitch = 0.5 mm</code> होता है)। इसका अर्थ है:</p>
            <ul>
              <li>जब आप Thimble को <strong>1 पूरा चक्कर (360° = 50 डिवीज़न)</strong> घुमाते हैं, तो Spindle ठीक <strong>0.50 mm</strong> आगे या पीछे बढ़ता है।</li>
              <li>Thimble को <strong>2 पूरे चक्कर</strong> घुमाने पर Spindle ठीक <strong>1.00 mm</strong> चलता है।</li>
              <li>Thimble के केवल <strong>1 डिवीज़न</strong> घुमाने पर Spindle <code>0.50 ÷ 50 = <strong>0.01 mm</strong></code> सरकता है — यही इसका Least Count है!</li>
            </ul>
            ${window.ITI_DIAGRAMS.micrometer_principle}
          `
        },
        {
          heading: "25 mm रेंज के स्टेप्स क्यों बनाए जाते हैं? (0–25, 25–50, 50–75...)",
          html: `
            <p>एक आम सवाल होता है कि जब Vernier Caliper एक ही टूल में 0 से 150 mm या 300 mm तक माप लेता है, तो Micrometer केवल <strong>25 mm के स्टेप्स</strong> में ही क्यों बनता है? इसके पीछे <strong>3 मुख्य तकनीकी कारण</strong> हैं:</p>
            <ol>
              <li><strong>थ्रेड की पिच त्रुटि (Cumulative Pitch Error):</strong> 25 mm से अधिक लंबी थ्रेड काटने पर पूरी लंबाई में <code>0.500 mm</code> पिच की एकरूपता बनाए रखना बहुत कठिन हो जाता है; पिच की थोड़ी-सी गलती भी जुड़कर <code>0.01 mm</code> से बड़ा एरर पैदा कर देती है।</li>
              <li><strong>फ्रेम का लचीलापन (Frame Deflection):</strong> बड़ा C-फ्रेम लंबाई बढ़ने पर थोड़ा लचीला हो जाता है और मापते समय दबाव से मुड़ सकता है।</li>
              <li><strong>थर्मल एक्सपेंशन (Thermal Expansion):</strong> लंबी स्टील रॉड हाथ की या कमरे की गर्मी से ज़्यादा फैलती है, जिससे माइक्रोन स्तर की शुद्धता प्रभावित होती है।</li>
            </ol>
            <div class="callout tip">
              <div class="callout-title">📏 मानक रेंज व Setting Piece (Test Piece)</div>
              <p>Micrometer हमेशा 25 mm के अंतराल में आते हैं: <code>0–25 mm</code>, <code>25–50 mm</code>, <code>50–75 mm</code>, <code>75–100 mm</code>, <code>100–125 mm</code>, <code>125–150 mm</code>। चूँकि <code>25–50 mm</code> या बड़े Micrometer के Anvil व Spindle आपस में नहीं मिल सकते, इसलिए उनका Zero चेक करने के लिए बॉक्स में एक परिशुद्ध बेलनाकार छड़ मिलती है जिसे <strong>Setting Piece / Test Piece / Reference Rod</strong> कहते हैं (जैसे 25–50 mm के लिए <code>25.00 mm</code> की रॉड)।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "5.2",
      title: "5.2 Outside Micrometer के मुख्य भाग, धातु व आंतरिक बनावट",
      summary: "Frame (Heat Pad), Carbide Tipped Anvil, Spindle, Split Adjusting Nut, Sleeve, Thimble, Ratchet Stop व रखरखाव।",
      sections: [
        {
          heading: "Outside Micrometer की आंतरिक बनावट व भाग",
          html: `
            <p>बाहर से सरल दिखने वाले Outside Micrometer के अंदर थ्रेड का ढीलापन रोकने, गर्मी से बचाने और समान दबाव देने के लिए विशेष इंजीनियरिंग भाग लगे होते हैं। नीचे NIMI टेक्स्टबुक के Exploded और Cutaway चित्र देखें:</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_micrometer_exploded.png", "NIMI चित्र: Outside Micrometer Exploded View — Barrel, Tapered Nut, Spindle, Thimble, Washer & Ratchet Stop")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_micrometer_split_nut.png", "NIMI चित्र: Barrel पर Split Internal Thread & External Taper Thread + Tapered Nut")}
            ${window.ITI_DIAGRAMS.micrometer_parts_cutaway}
            <ul>
              <li><strong>1. Frame (C / U-Frame):</strong> यह <strong>Drop-forged Steel</strong> या <strong>Malleable Cast Iron</strong> का बना होता है ताकि यह मजबूत रहे और आसानी से मुड़े नहीं। फ्रेम के बीच में अक्सर प्लास्टिक या एबोनाइट का <strong>Heat Insulation Pad (ऊष्मा रोधी पैड)</strong> लगा होता है — ताकि पकड़ने वाले के हाथ की गर्मी फ्रेम में न जाए और धातु न फैले। इसी पर माप रेंज (जैसे <code>0–25 mm</code>) व LC (<code>0.01 mm</code>) खुदा रहता है।</li>
              <li><strong>2. Anvil (एन्विल — स्थिर सिरा):</strong> यह फ्रेम के बाएँ छोर पर लगा होता है। मापते समय जॉब इस पर टिकता है, इसलिए इसकी सतह को घिसने से बचाने के लिए इसके सिरे पर <strong>Tungsten Carbide (टंगस्टन कार्बाइड)</strong> की टिप ब्रेज़ की जाती है (या High-grade Alloy Steel को हार्ड व लैप किया जाता है)।</li>
              <li><strong>3. Spindle (स्पिंडल — चलने वाला सिरा):</strong> यह <strong>Hardened &amp; Ground Alloy Steel</strong> का बना होता है। इसके बाएँ सिरे पर भी Carbide टिप होती है (जो Anvil के ठीक समानांतर व समतल होती है) और दाएँ हिस्से पर <code>0.5 mm</code> पिच की थ्रेड व सिर पर एक सटीक <strong>Taper Nose</strong> बना होता है।</li>
              <li><strong>4. Tapered Split Adjusting Nut:</strong> Barrel के अंदर स्पिंडल जिस आंतरिक थ्रेड (<em>Split Internal Thread</em>) में घूमता है, उसके बाहरी हिस्से पर <strong>External Taper Threads</strong> कटी होती हैं जिस पर एक <strong>Tapered Nut</strong> चढ़ा होता है। इस नट को कसने या ढीला करने से Split थ्रेड बंद या खुलती है — जिससे पुरानी थ्रेड का घिसाव (Wear / Backlash) ठीक हो जाता है!</li>
              <li><strong>5. Sleeve / Barrel (स्लीव या बैरल):</strong> यह फ्रेम से जुड़ा स्थिर बेलनाकार हिस्सा है जिस पर चमक (Glare) कम करने के लिए <strong>Satin Chrome Plating</strong> होती है। इसके बीचों-बीच एक क्षैतिज <strong>Datum Line</strong> होती है — जिसके ऊपर हर <code>1 mm</code> के निशान और नीचे ठीक दो लाइनों के बीच <code>0.5 mm</code> के निशान होते हैं।</li>
              <li><strong>6. Thimble (थिम्बल):</strong> यह नर्ल्ड (Knurled) घूमने वाला बेलनाकार भाग है जिसके भीतर <strong>Hollow Taper</strong> बना होता है जो स्पिंडल की <em>Taper Nose</em> पर सटीकता से बैठता है (ताकि अक्षीय सीध व Zero Setting ठीक हो सके)। इसका आगे वाला किनारा <strong>Bevelled (तिरछा)</strong> होता है और इस पर <strong>0 से 50 बराबर भाग</strong> अंकित होते हैं।</li>
              <li><strong>7. Ratchet Stop (रैचेट स्टॉप):</strong> थिम्बल के दाएँ सिरे पर लगा छोटा स्प्रिंग-लोडेड क्लच मैकेनिज्म। जैसे ही स्पिंडल जॉब की सतह को छूता है, हल्के निर्धारित दबाव के बाद इसके अंदर का Pawl 'टिक-टिक' आवाज़ के साथ फिसलने (Slip) लगता है। इससे हर कारीगर को <strong>एकसमान दबाव (Uniform Measuring Pressure)</strong> मिलता है।</li>
              <li><strong>8. Lock Nut / Lock Lever:</strong> थिम्बल और फ्रेम के बीच लगा होता है। रीडिंग लेने के बाद जॉब से माइक्रोमीटर हटाते समय माप न बदले, इसके लिए इसे लॉक कर दिया जाता है।</li>
            </ul>
          `
        },
        {
          heading: "वर्कशॉप अभ्यास व देखभाल (Care, Cleaning & Storage)",
          html: `
            <ul>
              <li><strong>माप लेने की सही तकनीक:</strong> बड़े अंतर को जल्दी बंद करने के लिए Thimble घुमाएँ, लेकिन जब स्पिंडल जॉब से लगभग 1–2 mm दूर रह जाए तब केवल <strong>Ratchet Stop</strong> का उपयोग करें और जॉब छूने के बाद केवल <strong>2 से 3 क्लिक</strong> घुमाएँ।</li>
              <li><strong>कागज से सिरे साफ करना:</strong> माप लेने से पहले Anvil और Spindle के बीच एक साफ सूखा कागज दबाकर धीरे से बाहर खींचें ताकि कोई सूक्ष्म धूल या तेल की परत हट जाए।</li>
              <li><strong>Dismantling व Cleaning सावधानियाँ (NIMI नियम):</strong>
                <ul>
                  <li>बार-बार माइक्रोमीटर को खोलना-जोड़ना नहीं चाहिए। खोलते समय पुर्जों को किसी <strong>धातु की मेज पर न रखकर Enameled Tray (इनेमल्ड ट्रे)</strong> पर रखें।</li>
                  <li>पुर्जे साफ करने के लिए <strong>Carbon Tetrachloride (CCl₄)</strong> का उपयोग करें और मापने वाले सिरों को कभी <strong>नंगी उँगलियों (Bare Fingers) से न छुएँ</strong> (हाथ के पसीने से जंग लगता है)।</li>
                  <li>दोबारा जोड़ते समय थ्रेड पर <strong>पतले तेल (Thin Spindle Oil)</strong> की कुछ बूँदें लगाएँ और लंबे समय के भंडारण में <strong>1–2 mm का गैप</strong> छोड़कर केस में रखें।</li>
                </ul>
              </li>
            </ul>
            <div class="callout warn">
              <div class="callout-title">⚠️ ये 3 गलतियाँ माइक्रोमीटर को स्थायी रूप से खराब कर देती हैं</div>
              <p><strong>1.</strong> थिम्बल से ज़ोर लगाकर जॉब कसना (फ्रेम फैल जाता है व थ्रेड घिसती है)। &nbsp;|&nbsp; <strong>2.</strong> चलती हुई Lathe या Grinding मशीन पर माप लेना। &nbsp;|&nbsp; <strong>3.</strong> File, Hammer या Hacksaw के साथ टूलबॉक्स में पटककर रखना।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "5.3",
      title: "5.3 Least Count, Metric & British Reading गणित व सिम्युलेटर",
      summary: "Metric (0.01 mm) व British (0.001\") स्केल कैसे पढ़ें, 50–75 mm रेंज के उदाहरण, 47–49 Trap और लाइव प्रैक्टिस सिम्युलेटर।",
      sections: [
        {
          heading: "Metric और British Least Count की पूरी व्युत्पत्ति (Derivation)",
          html: `
            <p><strong>Least Count (अल्पतमांक)</strong> किसी उपकरण से मापी जा सकने वाली सबसे छोटी शुद्ध माप होती है। माइक्रोमीटर में यह दो चीजों पर निर्भर करता है — स्पिंडल थ्रेड की <strong>Pitch</strong> और थिम्बल पर बने <strong>Divisions</strong>:</p>
            <div class="callout formula">
              <div class="callout-title">📐 Metric बनाम British Micrometer सूत्र</div>
              <ul>
                <li><strong>Metric Micrometer (0.01 mm):</strong><br/>
                <code>Spindle Pitch = 0.5 mm</code> | <code>Thimble Divisions = 50</code><br/>
                ⇒ <code>LC = Pitch ÷ Thimble Divisions = 0.5 ÷ 50 = <strong>0.01 mm</strong></code></li>
                <li><strong>British / Inch Micrometer (0.001"):</strong><br/>
                Sleeve पर <code>1 inch</code> को <strong>10 मुख्य भागों</strong> (<code>0.100"</code> प्रत्येक) में बाँटा जाता है, और हर मुख्य भाग के <strong>4 उप-भाग</strong> होते हैं (कुल <code>40 भाग प्रति इंच</code>)। इसलिए 1 पिच = <code>1/40 inch = <strong>0.025"</strong></code>। थिम्बल पर <strong>25 बराबर भाग</strong> होते हैं:<br/>
                ⇒ <code>LC = 0.025" ÷ 25 = <strong>0.001 inch</strong></code> (एक हज़ारवाँ इंच)।</li>
              </ul>
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_micrometer_graduations.png", "NIMI चित्र: Metric Outside Micrometer Graduations (Full mm, Half mm, Datum Line व Thimble 0.01 mm)")}
            ${window.ITI_DIAGRAMS.micrometer_reading_guide}
          `
        },
        {
          heading: "Step-by-Step Reading विधि व Solved Numericals (बड़ी रेंज सहित)",
          html: `
            <p>माइक्रोमीटर पढ़ते समय हमेशा <strong>4 चरणों का क्रम</strong> अपनाएँ ताकि कभी गलती न हो:</p>
            <ol>
              <li><strong>चरण 1 — Base Range लिखें:</strong> <code>0–25 mm</code> में Base = <code>0 mm</code>, लेकिन <code>50–75 mm</code> में Base = <code>50.00 mm</code> होता है!</li>
              <li><strong>चरण 2 — Sleeve के ऊपर वाले पूरे mm गिनें:</strong> Thimble के बेवेल किनारे के ठीक बाईं ओर दिखने वाली अंतिम <code>1 mm</code> रेखा गिनें।</li>
              <li><strong>चरण 3 — नीचे की 0.50 mm रेखा देखें:</strong> क्या अंतिम ऊपर वाली mm रेखा के <em>आगे</em> नीचे की <code>0.5 mm</code> वाली छोटी रेखा दिख रही है? यदि हाँ, तो <code>+0.50 mm</code> जोड़ें; यदि नहीं दिख रही, तो <code>0.00</code>।</li>
              <li><strong>चरण 4 — Thimble की रेखा जोड़ें:</strong> Datum Line की बिल्कुल सीध में आने वाली थिम्बल संख्या को <code>0.01 mm</code> से गुणा कर जोड़ दें।</li>
            </ol>

            <div class="callout tip">
              <div class="callout-title">📌 4 महत्वपूर्ण Solved Examples (CBT Exam Patterns)</div>
              <ul>
                <li><strong>उदाहरण 1 (केवल 1 mm रेखा दिखे):</strong> 0–25 mm माइक्रोमीटर में Sleeve पर <code>12 mm</code> दिख रहा है (0.5 mm की लाइन नहीं दिख रही) और Thimble का <code>28वाँ</code> निशान Datum पर है:<br/>
                ⇒ <code>12.00 + 0.00 + (28 × 0.01) = <strong>12.28 mm</strong></code></li>
                <li><strong>उदाहरण 2 (0.5 mm रेखा भी दिखे):</strong> Sleeve पर <code>12 mm</code> के बाद नीचे <code>0.5 mm</code> दिख रहा है और Thimble पर <code>16</code> सीध में है:<br/>
                ⇒ <code>12.00 + 0.50 + (16 × 0.01) = <strong>12.66 mm</strong></code></li>
                <li><strong>उदाहरण 3 (50–75 mm बड़ी रेंज — NIMI PYQ!):</strong> 50–75 mm Outside Micrometer में Sleeve पर <code>13 mm</code>, एक <code>0.50 mm</code> उप-भाग और Thimble पर <code>13वाँ</code> डिवीज़न सीध में है:<br/>
                ⇒ <code>Base (50.00) + 13.00 + 0.50 + (13 × 0.01) = <strong>63.63 mm</strong></code></li>
                <li><strong>उदाहरण 4 (47–49 Exam Trap!):</strong> यदि Sleeve पर <code>7.50 mm</code> दिख रहा है और Thimble का बेवेल ठीक <code>8 mm</code> की रेखा को छू रहा है, लेकिन Thimble पर <code>47</code> Datum पर है:<br/>
                ⇒ याद रखें कि <code>8.00 mm</code> तभी पूरा होगा जब Thimble का <code>0</code> Datum पर पहुँचेगा! अभी 3 डिवीज़न बाकी हैं, अतः रीडिंग = <code>7.50 + 0.47 = <strong>7.97 mm</strong></code> होगी (न कि <code>8.47 mm</code>!)।</li>
                <li><strong>उदाहरण 5 (British Micrometer — 0.001"):</strong> Sleeve पर <code>2</code> बड़ा निशान (<code>0.200"</code>), उसके आगे <code>1</code> छोटा निशान (<code>0.025"</code>) दिख रहा है और Thimble पर <code>12</code> Datum पर है:<br/>
                ⇒ <code>0.200" + 0.025" + (12 × 0.001") = <strong>0.237 inch</strong></code></li>
              </ul>
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q85.png", "असली NIMI CBT प्रश्न चित्र: 50–75 mm Outside Micrometer (50 + 13.50 + 0.13 = 63.63 mm)")}
            <div id="micrometerSimMount"></div>
          `
        }
      ]
    },
    {
      id: "5.4",
      title: "5.4 Zero Error (शून्य त्रुटि), C-Spanner समायोजन व मापन त्रुटियाँ",
      summary: "Positive/Negative Zero Error की पहचान, कारण, गणितीय सुधार, C-Spanner द्वारा Sleeve एडजस्टमेंट व थ्रेड Backlash सुधार।",
      sections: [
        {
          heading: "Zero Error क्या है और कैसे जाँचा जाता है?",
          html: `
            <p>किसी भी सटीक माप से पहले Anvil व Spindle के सिरों को कागज से साफ कर Ratchet Stop से धीरे-धीरे मिलाया जाता है (और <code>25–50 mm</code> या बड़े माइक्रोमीटर में बीच में <strong>Setting Piece</strong> रखकर मिलाया जाता है)। आदर्श स्थिति में Sleeve की <strong>Datum Line</strong> ठीक Thimble के <strong>0</strong> निशान से मिलनी चाहिए। यदि ऐसा न हो, तो उपकरण में <strong>Zero Error (शून्य त्रुटि)</strong> है।</p>
            ${window.ITI_DIAGRAMS.micrometer_zero_error}
            <ul>
              <li><strong>Positive Zero Error (+ve):</strong> जब Anvil व Spindle मिलाने पर Thimble का <code>0</code> निशान Datum Line से <strong>नीचे (पीछे)</strong> रह जाए — अर्थात <code>0</code> अभी Datum तक पहुँचा ही नहीं, बल्कि <code>1, 2, 3...</code> जैसी कोई संख्या Datum पर आ गई है। इसका अर्थ है माइक्रोमीटर बिना जॉब के ही <code>+0.03 mm</code> जैसी बढ़ी हुई रीडिंग दिखा रहा है।<br/>
              <em>सुधार नियम:</em> <strong>Reading में से घटाया (−) जाता है।</strong><br/>
              <em>उदाहरण:</em> यदि Positive Zero Error = <code>+0.03 mm</code> है और किसी शाफ्ट की Observed Reading = <code>18.45 mm</code> आई, तो:<br/>
              <code>सही व्यास = 18.45 − (+0.03) = <strong>18.42 mm</strong></code>।</li>

              <li><strong>Negative Zero Error (−ve):</strong> जब Anvil व Spindle मिलाने पर Thimble का <code>0</code> निशान Datum Line को पार कर <strong>ऊपर (आगे)</strong> निकल जाए — अर्थात <code>49, 48, 47...</code> जैसा कोई निशान Datum Line पर आ जाए। इसका अर्थ है माइक्रोमीटर वास्तविक माप से कम पढ़ रहा है।<br/>
              <em>गणना व सुधार नियम:</em> 50 में से Datum वाली संख्या घटाकर Error निकालते हैं, जैसे <code>48</code> मिलने पर Error = <code>−(50 − 48) × 0.01 = −0.02 mm</code>। इसे <strong>Reading में जोड़ा (+) जाता है।</strong><br/>
              <em>उदाहरण:</em> यदि Negative Zero Error = <code>−0.02 mm</code> है और Observed Reading = <code>18.45 mm</code> आई, तो:<br/>
              <code>सही व्यास = 18.45 − (−0.02) = 18.45 + 0.02 = <strong>18.47 mm</strong></code>।</li>
            </ul>
          `
        },
        {
          heading: "C-Spanner द्वारा Zero Error ठीक करना व सामान्य मापन त्रुटियाँ",
          html: `
            <p>यदि Zero Error बहुत कम है तो हम गणना में जोड़-घटाव कर सकते हैं, लेकिन वर्कशॉप में इसे स्थायी रूप से ठीक (Zero Setting) भी किया जाता है:</p>
            <ol>
              <li>सबसे पहले Anvil और Spindle को अच्छी तरह साफ करें और Ratchet से 2–3 क्लिक तक मिलाएँ (या बड़े माइक्रोमीटर में Setting Piece लगाएँ), फिर <strong>Lock Nut</strong> कस दें ताकि Spindle न हिले।</li>
              <li>माइक्रोमीटर बॉक्स के साथ मिलने वाले छोटे अर्ध-चंद्राकार टूल — <strong>C-Spanner (Hook Spanner)</strong> — की नोक को Sleeve के पीछे बने छोटे सुराख (Pin Hole) में फँसाएँ।</li>
              <li>अब Sleeve को हल्का-सा घुमाकर उसकी <strong>Datum Line</strong> को ठीक Thimble के <code>0</code> की सीध में ले आएँ। (नोट: कुछ आधुनिक माइक्रोमीटर में Thimble की पिछली कैप ढीली कर Thimble घुमाकर Zero सेट किया जाता है)।</li>
            </ol>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_micrometer_c_spanner.png", "NIMI चित्र: Zero Error व Tapered Nut एडजस्टमेंट के लिए प्रयुक्त Special C-Spanner")}
            <div class="callout tip">
              <div class="callout-title">🔧 थ्रेड में ढीलापन (Backlash) व अन्य प्रकारों की Zero जाँच</div>
              <ul>
                <li><strong>Backlash सुधार:</strong> यदि Thimble घुमाने पर Spindle तुरंत न चलकर हल्का खाली घूमे (Play), तो Thimble खोलकर <strong>Split Adjusting Nut</strong> को हल्का कसकर थ्रेड की स्नग-फिट वापस लाई जाती है।</li>
                <li><strong>Depth Micrometer Zero Check:</strong> इसे एक बिल्कुल समतल, साफ <strong>Surface Plate</strong> (या Toolmaker's Flat) पर रखकर Extension Rod नीचे छुआकर Zero जाँचते हैं।</li>
                <li><strong>Inside Micrometer Zero Check:</strong> Tubular Inside Micrometer का Zero माप <strong>Outside Micrometer</strong> या <strong>Master Setting Ring Gauge</strong> से मिलाया जाता है।</li>
              </ul>
            </div>
            <h3>माप में आने वाली 4 मुख्य त्रुटियाँ व Vernier Caliper से तुलना</h3>
            <ul>
              <li><strong>1. Parallax Error:</strong> Thimble व Datum Line को तिरछा देखने पर गलत डिवीज़न दिखना (बचाव: ठीक 90° ऊपर से देखें)।</li>
              <li><strong>2. Thermal Expansion:</strong> C-फ्रेम को अधिक देर नंगे हाथ में पकड़े रहने से शरीर की गर्मी से माप में बदलाव (बचाव: <em>Heat Insulation Pad</em> से पकड़ें)।</li>
              <li><strong>3. Pressure Error:</strong> Thimble से ज़ोर लगाने पर फ्रेम फैलना (बचाव: हमेशा <em>Ratchet Stop</em> से 2–3 क्लिक लें)।</li>
              <li><strong>4. Vernier Caliper vs Micrometer:</strong> Vernier (<code>0.02 mm</code>) एक ही टूल में <code>0–150/300 mm</code> तक बाहरी, भीतरी व गहराई तीनों मापता है और तेज़ है; जबकि Micrometer (<code>0.01 mm</code>) दोगुनी सटीकता देता है, लेकिन इसकी रेंज <code>25 mm</code> के स्टेप्स में होती है।</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "5.5",
      title: "5.5 Depth Micrometer — बनावट, उल्टा स्केल व Extension Rods",
      summary: "ब्लाइंड होल, स्लॉट व स्टेप की गहराई मापना, Hardened Base, Reverse Sleeve Graduations (0→25) और Extension Rods से रेंज बढ़ाना।",
      sections: [
        {
          heading: "Depth Micrometer क्या है और इसकी बनावट कैसी होती है?",
          html: `
            <p><strong>Depth Micrometer (डेप्थ माइक्रोमीटर)</strong> का उपयोग किसी <strong>ब्लाइंड होल (Blind Hole)</strong>, कीवे (Keyway), स्टेप (Step), शोल्डर या स्लॉट की गहराई को <strong>0.01 mm</strong> की सटीकता से मापने के लिए किया जाता है। जहाँ Depth Vernier Caliper केवल <code>0.02 mm</code> तक मापता है, वहीं Depth Micrometer दोगुनी सटीकता से गहराई मापता है।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_depth_micrometer.png", "NIMI चित्र (Ex. 1.2.34): Depth Micrometer के मुख्य भाग (Cap, Thimble, Graduated Sleeve, Lock, Stock)")}
            ${window.ITI_DIAGRAMS.depth_micrometer}
            <ul>
              <li><strong>Hardened &amp; Ground Base (Stock):</strong> इसमें C-फ्रेम के बजाय एक चौड़ा, चपटा और कठोर स्टील का आधार (Base) होता है जो जॉब की ऊपरी समतल सतह पर मजबूती से टिकता है।</li>
              <li><strong>Spindle Head (25 mm Travel):</strong> बेस के बीचों-बीच Sleeve, Thimble और Ratchet Stop लगा होता है। मानक हेड की खुद की चाल केवल <code>25 mm</code> होती है।</li>
              <li><strong>Interchangeable Extension Rods (विस्तार छड़ें):</strong> 25 mm से अधिक गहराई मापने के लिए इसके सेट में अलग-अलग लंबाई की सटीक लैप्ड छड़ें आती हैं — जैसे <code>0–25 mm</code>, <code>25–50 mm</code>, <code>50–75 mm</code>, <code>75–100 mm</code>, <code>100–125 mm</code>, <code>125–150 mm</code>। ऊपर का Knurled Cap खोलकर जरूरत के अनुसार रॉड बदली जाती है (<em>यह NIMI/AITT CBT का सबसे पसंदीदा प्रश्न है!</em>)।</li>
            </ul>
          `
        },
        {
          heading: "सबसे जरूरी अंतर: Depth Micrometer का उल्टा स्केल (Reverse Graduations)",
          html: `
            <div class="callout exam">
              <div class="callout-title">🎯 Exam Trap: Depth Micrometer उल्टी दिशा में क्यों पढ़ा जाता है?</div>
              <p>Outside Micrometer में जब Thimble बाहर (दाईं ओर) खुलता है तो माप <code>0 → 25 mm</code> बढ़ती है। लेकिन <strong>Depth Micrometer</strong> में जब Thimble नीचे (जॉब के अंदर) की ओर बढ़ता है, तो Sleeve बाहर निकलने के बजाय <strong>Thimble खुद Sleeve को ढँकता जाता है</strong>! इसलिए गहराई बढ़ने पर नीचे वाला हिस्सा छुपता जाता है — इसी वजह से इसमें:</p>
              <ul>
                <li>Sleeve पर नंबर ऊपर (Thimble सिरे) से नीचे (Base की ओर) <strong>उल्टे क्रम</strong> में लिखे होते हैं: <code>0, 5, 10, 15, 20, 25</code> (Thimble जितना नीचे जाएगा, अधिक संख्या ढँकेगी और गहरी माप मिलेगी)।</li>
                <li>Thimble के <code>0–50</code> नंबर भी Outside Micrometer के विपरीत दिशा में चलते हैं!</li>
              </ul>
            </div>
            <div class="callout tip">
              <div class="callout-title">📌 Depth Micrometer Reading के हल उदाहरण (NIMI Book Example सहित)</div>
              <ul>
                <li><strong>उदाहरण 1 (0–25 mm रॉड — NIMI टेक्स्टबुक चित्र):</strong> Thimble द्वारा Sleeve के <code>8 mm</code> व <code>0.50 mm</code> निशान ढँक दिए गए हैं (<code>10 mm</code> अभी दिख रहा है) और Thimble पर <code>3</code> Datum Line की सीध में है:<br/>
                ⇒ <code>गहराई = 8.00 + 0.50 + (3 × 0.01) = <strong>8.53 mm</strong></code></li>
                <li><strong>उदाहरण 2 (25–50 mm Extension Rod सहित):</strong> यदि <code>25–50 mm</code> रॉड लगी है, Sleeve पर <code>14.50 mm</code> ढँका हुआ है और Thimble का <code>22वाँ</code> निशान Datum पर है:<br/>
                ⇒ <code>गहराई = Rod Base (25.00) + 14.50 + (22 × 0.01) = <strong>39.72 mm</strong></code></li>
              </ul>
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_depth_reading.png", "NIMI चित्र: Depth Micrometer का उल्टा स्केल (Thimble द्वारा ढँकी गई रीडिंग = 8.53 mm)")}
            <div class="callout warn">
              <div class="callout-title">⚠️ उपयोग में 3 सावधानियाँ</div>
              <p><strong>1.</strong> बेस और जॉब के किनारे पर कोई Burr (तीखा कण) नहीं होना चाहिए, वरना बेस टेढ़ा रहेगा। &nbsp;|&nbsp; <strong>2.</strong> बेस को दोनों उँगलियों से मजबूती से सतह पर दबाकर रखें ताकि Ratchet घुमाते समय बेस ऊपर न उठ जाए। &nbsp;|&nbsp; <strong>3.</strong> रॉड बदलते समय रॉड के Shoulder और Thimble कैप के अंदर की सीट बिल्कुल साफ रखें वरना Zero बदल जाएगा।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "5.6",
      title: "5.6 Inside Micrometer व Three-Point Bore Micrometer",
      summary: "Tubular Inside Micrometer (Extension Rods, Spacing Collar, Handle), Rocking Method, Jaw-Type Inside व 3-Point Bore Micrometer (120°)।",
      sections: [
        {
          heading: "1. Tubular / Rod-Type Inside Micrometer (बड़े बोर व स्लॉट मापन)",
          html: `
            <p><strong>Inside Micrometer</strong> का उपयोग सिलिंडर के बोर (Bore), बड़े छेद के आंतरिक व्यास, समानांतर दीवारों के बीच की दूरी और चौड़े स्लॉट की चौड़ाई मापने के लिए किया जाता है। इसके मुख्य दो प्रकार हैं — पारंपरिक <strong>Tubular (Stick-Type) Inside Micrometer</strong> और आधुनिक <strong>3-Point Bore Micrometer</strong>।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_inside_micrometer_parts.png", "NIMI चित्र: Tubular Inside Micrometer — Micrometer Head, Locking Collar Screw, Spacing Collar, Extension Rod व Handle")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_inside_deep_bore.png", "NIMI चित्र: गहरे बोर (Deep Bore) में Extended Handle की मदद से व्यास व Parallelism जाँच")}
            ${window.ITI_DIAGRAMS.inside_micrometer}
            <ul>
              <li><strong>Micrometer Head &amp; मानक रेंज:</strong> इसमें C-फ्रेम नहीं होता, केवल Sleeve और Thimble वाला एक छोटा हेड होता है (अधिकांश हेड की चाल <code>13 mm</code> होती है)। विभिन्न Extension Rods व Spacing Collars की मदद से यह <code>25–50 mm</code>, <code>50–200 mm</code>, <code>50–300 mm</code>, <code>200–500 mm</code> और <code>200–1000 mm</code> तक की रेंज में उपलब्ध होता है।</li>
              <li><strong>Spacing Collar (स्पेसिंग कॉलर):</strong> हेड के आगे <code>12 mm</code> (या <code>12.5 mm</code>) की एक सटीक स्टील की अंगूठी (Collar) लगाई जाती है ताकि <code>13 mm</code> के हेड के साथ मिलकर <code>25 mm</code> का पूरा स्टेप बन सके (जैसे <code>50–63 mm</code> में कॉलर जोड़कर <code>62–75 mm</code>)।</li>
              <li><strong>Extension Rods व Locking Screw:</strong> बड़े बोर मापने के लिए अलग-अलग लंबाई की छड़ें हेड के सिरे पर जोड़ी जाती हैं और <em>Locking Collar Screw</em> से कसी जाती हैं।</li>
              <li><strong>Extended Handle (हैंडल) व Deep Bore Parallelism Check:</strong> गहरे सिलिंडर बोर की समानांतरता (Parallelism) जाँचने के लिए हैंडल लगाकर बोर के <strong>3 स्थानों (Top, Middle, Bottom)</strong> पर रीडिंग लेते हैं — यदि तीनों रीडिंग बराबर हों, तो बोर बिल्कुल समानांतर है!</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">🧠 Inside Micrometer से सही माप लेने की "Rocking Method" (NIMI Golden Rule)</div>
              <p>पारंपरिक Tubular Inside Micrometer में <strong>Ratchet Stop नहीं होता</strong>। मापते समय NIMI का यह मुख्य नियम याद रखें:</p>
              <ul>
                <li><strong>गोल बोर (Bore) मापते समय:</strong> माप को <strong>सबसे बड़े मान (Largest Value)</strong> पर सेट करें (जो वृत्त के ठीक केंद्र से गुजरे — जीवा नहीं, बल्कि व्यास हो!)।</li>
                <li><strong>दो समानांतर समतल सतहों (Flat Parallel Surfaces) के बीच मापते समय:</strong> माप को <strong>सबसे छोटे मान (Smallest Value)</strong> पर सेट करें (जो ठीक 90° सीधी लंबवत दूरी हो!)।</li>
              </ul>
            </div>
          `
        },
        {
          heading: "2. Jaw-Type Inside Micrometer व 3-Point Internal (Bore) Micrometer",
          html: `
            <ul>
              <li><strong>Caliper / Jaw-Type Inside Micrometer:</strong> बहुत छोटे बोर (<code>5–30 mm</code> या <code>25–50 mm</code>) में Tubular माइक्रोमीटर फिट नहीं हो सकता, इसलिए इसमें Vernier के भीतरी जबड़ों जैसे दो नुकीले जबड़े होते हैं। इसका Zero चेक करने के लिए <strong>Master Ring Gauge</strong> या Outside Micrometer का उपयोग करते हैं।</li>
              <li><strong>Three-Point Internal / Bore Micrometer (Holtest):</strong> यह आज के आधुनिक CNC व इंजन बोरिंग वर्कशॉप का सबसे सटीक आंतरिक टूल है। इसमें एक ही बिंदु के बजाय गोलाई पर बराबर <strong>120° के कोण पर 3 Anvils</strong> बाहर निकलती हैं।
                <ul>
                  <li><strong>Self-Centering फायदा:</strong> 3 बिंदु होने से यह बोर में अपने-आप केंद्र (Center) में आ जाता है — आपको हाथ से Rocking करने की जरूरत नहीं पड़ती!</li>
                  <li><strong>सटीकता व रेंज:</strong> इसका Least Count <code>0.005 mm</code> या <code>0.001 mm</code> तक होता है और इसमें <strong>Ratchet Stop</strong> भी लगा होता है।</li>
                  <li><strong>Zero Calibration:</strong> इसका Zero हमेशा साथ मिलने वाले सटीक <strong>Setting Ring Gauge</strong> के अंदर डालकर चेक किया जाता है।</li>
                </ul>
              </li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 Inside Micrometer — Exam Key Points</div>
              <p><strong>1.</strong> Tubular Inside Micrometer की रेंज किससे बढ़ती है? → <strong>Extension Rods व Spacing Collar</strong> से। &nbsp;|&nbsp; <strong>2.</strong> 3-Point Bore Micrometer के Anvils कितने कोण पर होते हैं? → <strong>120°</strong> पर, और इसका Zero <strong>Setting Ring Gauge</strong> से चेक होता है।</p>
            </div>
          `
        }
      ]
    },
    {
      id: "5.7",
      title: "5.7 Vernier Micrometer (0.001 mm) व Digital Micrometer",
      summary: "0.001 mm (1 Micron) कैसे मापते हैं, Sleeve पर 10 Vernier डिवीज़न की गणित, Solved PYQ Example व Digital Micrometer के फीचर्स।",
      sections: [
        {
          heading: "Vernier Micrometer (LC = 0.001 mm / 1 Micron)",
          html: `
            <p>जब जॉब पर Tolerance <code>0.01 mm</code> से भी कम — जैसे <strong>0.001 mm (1 Micron)</strong> — मापना हो (उदाहरण: Slip Gauge, Fuel Injector Plunger, High-precision Die/Punch), तब सामान्य Micrometer के बजाय <strong>Vernier Micrometer</strong> का उपयोग किया जाता है।</p>
            <div class="callout exam">
              <div class="callout-title">🎯 NIMI Exam Highlight: Vernier Micrometer किस धातु का बनता है?</div>
              <strong>Vernier Micrometer "Invar Steel" (इंवार स्टील — 36% Nickel + 64% Iron) के बनाए जाते हैं!</strong> क्योंकि Invar Steel का ऊष्मीय प्रसार गुणांक (Thermal Expansion) लगभग शून्य होता है — जिससे हाथ की गर्मी से <code>0.001 mm</code> की शुद्धता खराब नहीं होती।
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_vernier_micrometer.png", "NIMI चित्र (Ex. 1.6.86): Metric Vernier Micrometer — Sleeve पर Datum के ऊपर 10 Vernier Divisions (LC = 0.001 mm)")}
            ${window.ITI_DIAGRAMS.vernier_digital_micrometer}
            <p><strong>इसकी खास बनावट:</strong> बाहर से यह बिल्कुल Outside Micrometer जैसा दिखता है, बस इसमें <strong>Sleeve (Barrel) पर Datum Line के ऊपर की ओर 10 अतिरिक्त समानांतर Vernier Scale की रेखाएँ</strong> (<code>0, 1, 2... 10</code>) अंकित होती हैं (<em>यह NIMI/AITT CBT का बार-बार पूछा जाने वाला प्रश्न है!</em>)।</p>
            <div class="callout formula">
              <div class="callout-title">📐 0.001 mm Least Count की गणित</div>
              <ul>
                <li>Sleeve पर बने <strong>10 Vernier Divisions</strong> की कुल चौड़ाई, Thimble के <strong>9 Divisions</strong> के बराबर होती है।</li>
                <li><code>1 Thimble Division (TD) = 0.01 mm</code> &nbsp;|&nbsp; <code>9 TD = 9 × 0.01 = 0.09 mm</code></li>
                <li>⇒ <code>1 Vernier Division (VSD) = 0.09 ÷ 10 = 0.009 mm</code></li>
                <li>⇒ <strong>Least Count = 1 TD − 1 VSD = 0.010 − 0.009 = <code>0.001 mm</code></strong> (या सीधे <code>0.01 ÷ 10 = 0.001 mm</code>)।</li>
              </ul>
            </div>
            <div class="callout tip">
              <div class="callout-title">📌 Vernier Micrometer Reading (असली NIMI PYQ उदाहरण!)</div>
              <p>एक वर्नियर माइक्रोमीटर में Sleeve पर <code>9.0 mm</code> के बाद <code>0.50 mm</code> की रेखा दिख रही है, Thimble का <code>46वाँ</code> निशान Datum Line को पार कर चुका है (<code>46</code> व <code>47</code> के बीच है), और Sleeve की ऊपर वाली <strong>4थी Vernier रेखा</strong> Thimble की किसी एक रेखा से बिल्कुल सीध में मिलती है:<br/>
              ⇒ <code>Total Reading = 9.00 + 0.50 + (46 × 0.01) + (4 × 0.001) = 9.960 + 0.004 = <strong>9.964 mm</strong></code></p>
            </div>
            ${window.ITI_DIAGRAMS.imgCard("images/pyq/pyq_tt_q14.png", "असली NIMI CBT प्रश्न चित्र: Vernier Micrometer Reading (9.00 + 0.50 + 0.46 + 0.004 = 9.964 mm)")}
          `
        },
        {
          heading: "Digital Micrometer (इलेक्ट्रॉनिक / LCD माइक्रोमीटर)",
          html: `
            <p>आधुनिक इंडस्ट्री में रीडिंग पढ़ने की मानवीय गलती (Human Reading Error) खत्म करने के लिए <strong>Digital Micrometer</strong> का व्यापक उपयोग होता है। इसमें थिम्बल की चाल को एक आंतरिक <strong>Rotary Encoder / Capacitive Sensor</strong> मापकर सीधे LCD स्क्रीन पर <code>0.001 mm</code> (या <code>0.00005 inch</code>) तक दिखाता है (Accuracy: <code>±0.001 mm / 0.0001"</code>)।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_digital_micrometer.png", "NIMI चित्र: Feature of Digital Micrometer (0–25 mm, Resolution 0.001 mm)")}
            <ul>
              <li><strong>प्रमुख बटन व कार्य:</strong>
                <ul>
                  <li><code>ZERO / ABS (Origin):</code> किसी भी स्थान पर शून्य सेट करने (जैसे Master Piece पर रखकर ± Deviation मापने के लिए) व Absolute मोड पर लौटने हेतु।</li>
                  <li><code>mm / in:</code> एक ही बटन से Metric (mm) और British (inch) में तुरंत बदलने हेतु।</li>
                  <li><code>HOLD / ON-OFF:</code> माप लॉक करके बाहर पढ़ने और idle रहने पर बंद करने हेतु।</li>
                </ul>
              </li>
              <li><strong>Digital Micrometer रखरखाव व Calibration नियम (NIMI Page 75 &amp; 267):</strong>
                <ul>
                  <li>इस पर कभी भी <strong>Electric Engraving Pen या Voltage</strong> न लगाएँ — आंतरिक इलेक्ट्रॉनिक सर्किट जल जाएगा।</li>
                  <li>यदि स्क्रीन <strong>Flash (चमकना)</strong> करे या खाली दिखे, तो बैटरी (Dead/Low Battery) तुरंत बदलें; बैटरी कवर में पानी जाने पर उसे खोलकर <strong>अधिकतम 40°C</strong> तापमान पर सुखाएँ।</li>
                  <li><strong>Calibration (अंशांकन):</strong> किसी भी माइक्रोमीटर की स्केल सटीकता जांचने के लिए <strong>Calibrated Slip Gauge</strong> और मापने वाले सिरों की Flatness व Parallelism जांचने के लिए <strong>Calibrated Optical Flat</strong> का उपयोग किया जाता है (BIS / NABL / ISO/IEC 17025 मानक)।</li>
                </ul>
              </li>
            </ul>
          `
        }
      ]
    },
    {
      id: "5.8",
      title: "5.8 Screw Thread Micrometer व अन्य विशेष Micrometers",
      summary: "Screw Thread Micrometer (Pitch Dia, V-Anvil, Three-Wire तुलना), Tube, Flange/Disc, Blade, Ball Anvil, Point, Hub व Sheet Micrometer।",
      sections: [
        {
          heading: "1. Screw Thread Micrometer (स्क्रू थ्रेड माइक्रोमीटर)",
          html: `
            <p>किसी नट और बोल्ट के सही फिट होने के लिए उसका बाहरी (Major) या भीतरी (Minor) व्यास नहीं, बल्कि <strong>Effective / Pitch Diameter (पिच व्यास)</strong> सबसे महत्वपूर्ण होता है — क्योंकि मिलने वाली थ्रेड्स (Mating Threads) के बीच अधिकतम बल का संचरण इसी <strong>Flanks (Pitch Line)</strong> पर होता है! इसे सीधे मापने के लिए <strong>Screw Thread Micrometer</strong> का उपयोग होता है।</p>
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_screw_thread_micrometer.png", "NIMI चित्र (Ex. 1.6.86-88): Screw Thread Micrometer — Flanks पर V-Anvil व Conical Spindle का संपर्क")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_interchangeable_anvils.png", "NIMI चित्र: अलग-अलग Thread Profile व Pitch के अनुसार Interchangeable Anvils")}
            ${window.ITI_DIAGRAMS.imgCard("images/diagrams/nimi_three_wire_method.png", "NIMI चित्र: Three-Wire Method — Pitch Line पर 3 सटीक तार (1 तार Spindle पर, 2 तार Anvil पर)")}
            ${window.ITI_DIAGRAMS.special_micrometers}
            <ul>
              <li><strong>विशेष Anvil व Spindle:</strong> इसके फ्रेम पर सपाट Anvil के बजाय एक <strong>V-आकार का Anvil (Double-V)</strong> होता है जो थ्रेड के दो दाँतों (Flanks) पर बैठता है, और Spindle की नोक <strong>60° (Metric/Unified) या 55° (BSW/BSP) शंक्वाकार (Conical)</strong> होती है।</li>
              <li><strong>Interchangeable Anvils (बदलने योग्य एन्विल):</strong> अलग-अलग Thread Profile और Pitch (जैसे 0.5 mm, 1.0 mm, 1.5 mm, 2.0 mm) के अनुसार इसके Spindle Tip और V-Anvil बदले जा सकते हैं (<em>NIMI PYQ: किस माइक्रोमीटर में Interchangeable Anvils होते हैं? → Screw Thread Micrometer!</em>)।</li>
              <li><strong>Three-Wire Method (तीन तार विधि — NIMI Detail):</strong> इसमें समान व्यास के 3 सटीक तार (Precision Wires) दो Wire-Holders में लगे होते हैं — <strong>1 तार Spindle वाले होल्डर</strong> में और <strong>2 तार Anvil वाले होल्डर</strong> में लगाए जाते हैं! 60° Metric थ्रेड में <strong>Best Wire Size = <code>0.57735 × Pitch</code></strong> होता है (तार का चयन हमेशा <em>Thread की Pitch</em> पर निर्भर करता है)।</li>
            </ul>
          `
        },
        {
          heading: "2. अन्य विशेष Micrometers (Special Purpose Micrometers)",
          html: `
            <p>जब जॉब का आकार गोल, खोखला, बहुत पतला या सँकरे खाँचे वाला हो, तो साधारण सपाट Anvil-Spindle वहाँ पहुँच नहीं पाते या गलत माप देते हैं। इसके लिए निम्न विशेष माइक्रोमीटर बनाए जाते हैं:</p>
            ${window.ITI_DIAGRAMS.micrometer_three_wire_v_anvil}
            <ul>
              <li><strong>Tube Micrometer (पाइप की मोटाई मापने हेतु):</strong> यदि आप किसी गोल पाइप या खोखले बुश की दीवार की मोटाई साधारण सपाट Anvil से मापेंगे, तो सपाट Anvil पाइप के अंदर की वक्र (Curved) सतह पर टिक नहीं पाएगा और गलत मोटाई बताएगा। Tube Micrometer में Anvil <strong>बेलनाकार (Cylindrical Pin जैसा, लंबवत या क्षैतिज)</strong> होता है जो पाइप के अंदर डालकर दीवार से केवल एक बिंदु पर संपर्क बनाता है।</li>
              <li><strong>Flange / Disc Micrometer (गियर दाँत व पतली रिब हेतु):</strong> इसमें Anvil और Spindle दोनों के सिरे पर चौड़ी, पतली <strong>गोलाकार डिस्क (Flanges)</strong> लगी होती हैं। इसका सबसे बड़ा उपयोग <strong>Spur/Helical Gear के दाँतों की Chordal / Span (Base Tangent) मोटाई</strong> मापने, स्लॉट के बीच की दूरी और कागज/शीट की मोटाई मापने में होता है।</li>
              <li><strong>Blade Micrometer (सँकरे खाँचे / O-Ring Groove हेतु):</strong> इसमें Anvil और Spindle पतली चपटी <strong>ब्लेड (Blade)</strong> के आकार के होते हैं और मापते समय Spindle घूमता नहीं है (Non-rotating)। यह O-Ring के खाँचे, शाफ्ट के पतले अंडरकट या सँकरे कीवे के नीचे का व्यास आसानी से माप लेता है।</li>
              <li><strong>V-Anvil Micrometer (Odd-Flute Cutting Tools हेतु):</strong> 3-flute या 5-flute Reamer, Tap और Endmill के बाहरी व्यास को साधारण 2-पॉइंट माइक्रोमीटर से नहीं मापा जा सकता! इसके लिए <strong>60° V-Anvil (3-flute हेतु)</strong> या <strong>108° V-Anvil (5-flute हेतु)</strong> वाला माइक्रोमीटर इस्तेमाल होता है।</li>
              <li><strong>Limit / Snap Micrometer व Dial Indicating Micrometer:</strong> <em>Limit Micrometer</em> में दो सेट-स्पिंडल (GO और NO-GO) होते हैं जिनसे मास प्रोडक्शन में तेजी से पास/फेल जाँच होती है। <em>Dial Indicating Micrometer</em> में रिट्रैक्टेबल एनविल के साथ <code>0.001 mm</code> का डायल लगा होता है।</li>
              <li><strong>Ball Anvil, Point, Hub व Sheet Metal Micrometer:</strong> <em>Ball Anvil</em> वक्राकार सतह हेतु; <em>Point Micrometer</em> (15°/30° नोक) ट्विस्ट ड्रिल के <strong>Web की मोटाई</strong> मापने हेतु; <em>Hub Micrometer</em> गियर हब के अंदर जाने हेतु; तथा <em>Deep-Throat Sheet Micrometer</em> बड़ी शीट के बीच से मोटाई मापने हेतु।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 अध्याय 5 Complete Viva &amp; CBT Revision Checklist</div>
              <p><strong>1. सिद्धांत:</strong> Screw &amp; Nut | <strong>2. LC:</strong> Metric <code>0.01 mm</code>, British <code>0.001"</code>, Vernier <code>0.001 mm</code> | <strong>3. टिप:</strong> Tungsten Carbide | <strong>4. दबाव:</strong> Ratchet Stop | <strong>5. उल्टा स्केल:</strong> Depth Micrometer | <strong>6. 120° 3-Anvil:</strong> Bore Micrometer (Setting Ring से जाँच) | <strong>7. Pitch Dia + Interchangeable Anvil:</strong> Screw Thread Micrometer | <strong>8. Gear Chordal Span:</strong> Flange/Disc Micrometer।</p>
            </div>
          `
        }
      ]
    }
  ]
};
