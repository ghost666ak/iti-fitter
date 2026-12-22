// Trade Theory Part 1: Notebook-Synced Chapters + Micrometer (Next Topic)

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_1_safety"] = {
  id: "tt_1_safety",
  subject: "Trade Theory (TT)",
  title: "1. Safety & Occupational Health (कार्यशाला सुरक्षा)",
  summary: "संपूर्ण Safety नोट्स (PPE, Hazards, Fire Safety, First Aid, ISO 7010 / IS 9457 Signs, 5S, LOTO, Machine & Hand Tool Safety) परीक्षा-उपयोगी रूप में।",
  sections: [
    {
      heading: "1.1 कार्यशाला सुरक्षा (Workshop Safety) व प्रकार",
      html: `
        <p><strong>परिभाषा:</strong> कार्य करते समय स्वयं को, दूसरे व्यक्तियों को, मशीनों और उपकरणों को दुर्घटना एवं नुकसान से बचाना ही <strong>Workshop Safety</strong> कहलाता है।</p>
        <p><strong>Safety के 3 मुख्य प्रकार:</strong></p>
        <ul>
          <li><strong>General Safety (सामान्य सुरक्षा):</strong> पूरे कार्यस्थल के नियम (साफ फर्श, न दौड़ना, सही रोशनी)।</li>
          <li><strong>Personal Safety (स्वयं की सुरक्षा):</strong> ढीले कपड़े न पहनना, सही PPE पहनना, काम पर ध्यान देना।</li>
          <li><strong>Machine Safety (मशीन की सुरक्षा):</strong> सफाई/मरम्मत से पहले बिजली बंद करना, गार्ड लगाना, चलती मशीन को हाथ न लगाना।</li>
        </ul>
      `
    },
    {
      heading: "1.2 व्यक्तिगत सुरक्षा उपकरण (PPE — Personal Protective Equipment)",
      html: `
        <p>PPE वे उपकरण हैं जिन्हें पहनकर कर्मचारी अपने शरीर को कार्यस्थल के खतरों से बचाता है।</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>PPE उपकरण</th><th>सुरक्षा अंग</th><th>मुख्य उपयोग / खतरा</th></tr></thead>
            <tbody>
              <tr><td><strong>Safety Helmet (हैलमेट)</strong></td><td>सिर (Head)</td><td>ऊपर से गिरने वाली वस्तुओं से सुरक्षा</td></tr>
              <tr><td><strong>Safety Goggles (चश्मा)</strong></td><td>आँख (Eyes)</td><td>धूल, धातु के कण (Chips) व उड़ते टुकड़ों से</td></tr>
              <tr><td><strong>Safety Gloves (दस्ताने)</strong></td><td>हाथ (Hands)</td><td>चोट, कटने, गर्मी व रसायन से (चमड़ा/रबर)</td></tr>
              <tr><td><strong>Safety Shoes (सुरक्षा जूते)</strong></td><td>पैर (Feet)</td><td>भारी वस्तु गिरने (Steel toe) व फिसलने से</td></tr>
              <tr><td><strong>Ear Plugs / Ear Muffs</strong></td><td>कान (Ears)</td><td>तेज आवाज़ / शोर (Noise) से सुरक्षा</td></tr>
              <tr><td><strong>Respirator / Mask</strong></td><td>साँस (Lungs)</td><td>हानिकारक धूल, धुआँ व गैस से श्वसन सुरक्षा</td></tr>
              <tr><td><strong>Face Shield</strong></td><td>पूरा चेहरा</td><td>वेल्डिंग, ग्राइंडिंग या केमिकल के छींटों से</td></tr>
              <tr><td><strong>Apron (एप्रन)</strong></td><td>शरीर (Body)</td><td>चमड़े का एप्रन वेल्डिंग/गर्म धातु के छींटों से बचाता है</td></tr>
              <tr><td><strong>Safety Harness & High-Vis Vest</strong></td><td>पूरा शरीर</td><td>ऊँचाई पर गिरने से बचाव (Harness) व दूर से दिखने हेतु (Vest)</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "1.3 खतरे (Hazards), जोखिम (Risk) और नियंत्रण क्रम",
      html: `
        <p><strong>Hazard:</strong> ऐसा स्रोत या परिस्थिति जिससे चोट, बीमारी या नुकसान हो सकता है (जैसे: खुला तार, फर्श पर तेल)।<br/>
        <strong>Risk:</strong> किसी Hazard से नुकसान होने की संभावना और उसकी गंभीरता।<br/>
        <strong>Accident:</strong> अनियोजित, अचानक होने वाली घटना जिससे चोट/नुकसान होता है (जैसे: बिजली का झटका, फिसलकर गिरना)।</p>
        <ul>
          <li><strong>7 मुख्य Hazards:</strong> Mechanical (घूमते गियर/बेल्ट), Electrical (खुले तार), Chemical (एसिड/गैस), Physical (शोर/कंपन/गर्मी), Ergonomic (गलत मुद्रा में वजन उठाना), Biological (बैक्टीरिया/वायरस), Psychosocial (तनाव/नाइट शिफ्ट थकान)।</li>
        </ul>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam High-Yield: खतरे को नियंत्रित करने का क्रम (Hierarchy of Control)</div>
          <ol>
            <li><strong>Elimination</strong> — खतरे को जड़ से खत्म करना (सबसे प्रभावी)</li>
            <li><strong>Substitution</strong> — कम खतरनाक विकल्प चुनना</li>
            <li><strong>Engineering Control</strong> — मशीनों पर गार्ड या बैरियर लगाना</li>
            <li><strong>Administrative Control</strong> — नियम, ट्रेनिंग व साइन बोर्ड बनाना</li>
            <li><strong>PPE</strong> — व्यक्तिगत सुरक्षा उपकरण पहनना (सबसे अंतिम उपाय!)</li>
          </ol>
        </div>
      `
    },
    {
      heading: "1.4 अग्नि सुरक्षा (Fire Safety) व Extinguisher",
      html: `
        <div class="callout formula">
          <div class="callout-title">🔥 Fire Triangle (अग्नि त्रिकोण) & Tetrahedron</div>
          आग लगने के लिए 3 तत्व जरूरी हैं: <strong>1. Heat (ऊष्मा) + 2. Fuel (ईंधन) + 3. Oxygen (ऑक्सीजन)</strong>।<br/>
          आधुनिक सिद्धांत <strong>Fire Tetrahedron</strong> में 4वाँ तत्व <strong>Chemical Chain Reaction</strong> शामिल है। किसी एक को हटाने पर आग बुझ जाती है (Cooling = Heat हटाना, Starving = Fuel हटाना, Smothering = Oxygen रोकना)।
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Fire Class</th><th>ईंधन का प्रकार</th><th>उपयुक्त Fire Extinguisher</th></tr></thead>
            <tbody>
              <tr><td><strong>Class A</strong></td><td>ठोस पदार्थ (लकड़ी, कागज, कपड़ा)</td><td>Water, Foam, ABC Dry Powder</td></tr>
              <tr><td><strong>Class B</strong></td><td>ज्वलनशील तरल (पेट्रोल, डीजल, पेंट, तेल)</td><td>Foam, CO₂, Dry Chemical Powder (DCP)</td></tr>
              <tr><td><strong>Class C</strong></td><td>ज्वलनशील गैसें (LPG, प्रोपेन, एसिटिलीन)</td><td>Dry Chemical Powder (DCP)</td></tr>
              <tr><td><strong>Class D</strong></td><td>ज्वलनशील धातुएँ (मैग्नीशियम, सोडियम)</td><td>Special Dry Powder (TEC Powder)</td></tr>
              <tr><td><strong>Class F / K</strong></td><td>खाना पकाने के तेल व वसा (Kitchen oil)</td><td>Wet Chemical Extinguisher</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ BIS मानक नोट (महत्वपूर्ण परीक्षा बिंदु!)</div>
          भारतीय मानक (BIS) में <strong>Class E</strong> का कोई अलग Fire Class नहीं होता। बिजली के उपकरणों की आग पर कभी भी पानी या Foam का उपयोग न करें — केवल <strong>CO₂</strong> या <strong>Halon/CTC (Non-conductive)</strong> या DCP का प्रयोग करें।
        </div>
        <p><strong>अग्निशामक चलाने की विधि — PASS:</strong> <strong>P</strong> = Pull (पिन खींचें), <strong>A</strong> = Aim (आग के आधार पर निशाना), <strong>S</strong> = Squeeze (हैंडल दबाएँ), <strong>S</strong> = Sweep (दाएँ-बाएँ घुमाकर स्प्रे करें)।</p>
      `
    },
    {
      heading: "1.5 प्राथमिक चिकित्सा (First Aid) व आपातकाल",
      html: `
        <p>डॉक्टर/अस्पताल से सहायता मिलने से पहले दी जाने वाली तत्काल प्रारंभिक सहायता <strong>First Aid</strong> कहलाती है।</p>
        <ul>
          <li><strong>First Aid के 3P:</strong> <strong>1. Preserve Life</strong> (जीवन बचाना), <strong>2. Prevent Deterioration</strong> (स्थिति बिगड़ने से रोकना), <strong>3. Promote Recovery</strong> (जल्द स्वस्थ होने में मदद)।</li>
          <li><strong>First Aid Symbol:</strong> हरे रंग की पृष्ठभूमि पर सफेद धन/क्रॉस (<strong>+</strong>) चिह्न।</li>
          <li><strong>बॉक्स सामग्री:</strong> Sterile Gauze, Adhesive/Crepe/Triangular Bandage, Dettol/Savlon, Gloves, Cotton, Scissors, Tweezers, Safety Pins, Burn Gel, ORS। (कार्यस्थल के बॉक्स में बिना डॉक्टर की सलाह खाने वाली दवाइयाँ/एंटीबायोटिक्स नहीं रखी जातीं)।</li>
          <li><strong>आपातकालीन नंबर (भारत):</strong> <strong>112</strong> (एकीकृत नंबर), <strong>108</strong> (एम्बुलेंस), <strong>101</strong> (फायर ब्रिगेड)।</li>
        </ul>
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
              <tr><td><strong>2. Warning (चेतावनी)</strong></td><td>समबाहु त्रिभुज, पीली पृष्ठभूमि, काला बॉर्डर व प्रतीक (Yellow ≥ 50%)</td><td><strong>W</strong></td><td>W012 बिजली का खतरा</td></tr>
              <tr><td><strong>3. Mandatory (अनिवार्य)</strong></td><td>गोल, ठोस नीली पृष्ठभूमि पर सफेद प्रतीक (Blue ≥ 50%)</td><td><strong>M</strong></td><td>M004 आँखों की सुरक्षा पहनें</td></tr>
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
            <li><strong>Seiri (सेइरी) — Sort (छँटाई):</strong> जरूरी और गैर-जरूरी वस्तुओं को अलग करना।</li>
            <li><strong>Seiton (सेइतोन) — Set in Order (सुव्यवस्था):</strong> हर वस्तु के लिए निश्चित स्थान तय करना।</li>
            <li><strong>Seiso (सेइसो) — Shine (सफाई):</strong> मशीन, औजार और कार्यस्थल की नियमित सफाई।</li>
            <li><strong>Seiketsu (सेइकेत्सु) — Standardize (मानकीकरण):</strong> पहले तीन S बनाए रखने के नियम व मानक बनाना।</li>
            <li><strong>Shitsuke (शित्सुके) — Sustain (अनुशासन):</strong> बनाए गए नियमों का नियमित पालन करना।</li>
          </ol>
        </div>
        <ul>
          <li><strong>LOTO (Lockout Tagout):</strong> मरम्मत के समय मशीन के अचानक चालू होने से बचाव। <strong>नियम:</strong> <em>"One Person, One Lock"</em> (जिसने ताला लगाया, वही खोलेगा)। 6 चरण: तैयारी → Shutdown → Isolation → Lock & Tag → Stored Energy निकालना → Try-out। Lockout Hasp में 6 छेद होते हैं।</li>
          <li><strong>Machine Safety:</strong> बिना गार्ड मशीन न चलाएँ; <strong>E-Stop</strong> लाल बड़ा बटन होता है; लेथ/ड्रिल चालू करने से पहले <strong>Chuck Key</strong> निकालना न भूलें; चलती मशीन पर माप लेना या तेल देना मना है।</li>
          <li><strong>Hand Tool Safety:</strong> ढीले हैंडल का हथौड़ा न चलाएँ (Wedge ठीक हो); <strong>Mushroom Head वाली Chisel</strong> का प्रयोग न करें (टुकड़े छिटक सकते हैं); बिना हैंडल की <strong>File (रेती)</strong> का प्रयोग न करें (Tang हाथ में घुस सकता है); नुकीले औजार जेब में न रखें।</li>
          <li><strong>Manual Material Handling:</strong> वजन उठाते समय <strong>कमर/पीठ सीधी</strong> रखें और घुटनों को मोड़कर पैरों की मांसपेशियों से उठाएँ।</li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_2_tools_overview"] = {
  id: "tt_2_tools_overview",
  subject: "Trade Theory (TT)",
  title: "2. Fitter Tools — Overview (फिटर औजारों का परिचय)",
  summary: "फिटर ट्रेड के 5 मुख्य औजार वर्ग और उनकी धातु (High Carbon Steel / Tool Steel)।",
  sections: [
    {
      heading: "2.1 Fitter Tools क्या हैं और मुख्य धातु",
      html: `
        <p>वर्कशॉप में किसी धातु के टुकड़े को मापने, निशान लगाने, पकड़ने, काटने, घिसने और आपस में फिट करने के लिए जिन हस्त औजारों (Hand Tools) का उपयोग होता है, उन्हें <strong>Fitter Tools</strong> कहते हैं।</p>
        <ul>
          <li><strong>महत्व:</strong> एक फिटर के लगभग <strong>75% कार्य</strong> हैंड टूल्स से ही पूरे किए जाते हैं।</li>
          <li><strong>मुख्य धातु:</strong> अधिकतर कटिंग और मार्किंग टूल्स <strong>High Carbon Steel (HCS)</strong> या <strong>Tool Steel</strong> के बने होते हैं ताकि वे घिसें नहीं और कठोर रहें।</li>
        </ul>
      `
    },
    {
      heading: "2.2 कार्य के आधार पर औजारों की 5 श्रेणियाँ",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>श्रेणी</th><th>मुख्य कार्य</th><th>प्रमुख उदाहरण</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Measuring & Marking</strong></td><td>साइज मापना, समतलता जाँचना, निशान लगाना</td><td>Steel Rule, Calipers, Try Square, Scriber, Punch, Surface Plate</td></tr>
              <tr><td><strong>2. Holding & Supporting</strong></td><td>जॉब को मजबूती से पकड़ना व सहारा देना</td><td>Bench Vice, Pipe Vice, Hand Vice, C-Clamp, V-Block</td></tr>
              <tr><td><strong>3. Cutting & Finishing</strong></td><td>काटना, छीलना, छेद करना, सतह चिकनी करना</td><td>Hacksaw, File (रेती), Chisel (छेनी), Drill, Tap & Die, Scraper</td></tr>
              <tr><td><strong>4. Striking & Fastening</strong></td><td>चोट मारना, नट-बोल्ट या स्क्रू कसना/खोलना</td><td>Hammer (हथौड़ा), Spanners (पाने), Screwdriver, Pliers</td></tr>
              <tr><td><strong>5. Precision Instruments</strong></td><td>बहुत बारीक व सटीक (0.01 mm तक) माप लेना</td><td>Vernier Caliper, Micrometer, Dial Test Indicator, Gauges</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_3_steel_rule"] = {
  id: "tt_3_steel_rule",
  subject: "Trade Theory (TT)",
  title: "3. Measuring Tools: Steel Rule (स्टील रूल)",
  summary: "सीधा (Direct) व साधारण (Non-precision) माप लेने का सबसे बुनियादी यंत्र — Least Count, प्रकार और सावधानियाँ।",
  sections: [
    {
      heading: "3.1 परिचय, धातु और Least Count",
      html: `
        <ul>
          <li><strong>परिचय:</strong> यह एक सीधा (Direct / Line Measuring) औजार है, जिसका उपयोग साधारण माप (Non-precision measurement) लेने के लिए होता है।</li>
          <li><strong>धातु (Material):</strong> <strong>Spring Steel</strong> या <strong>Stainless Steel</strong> (जंग न लगे और लचीला बना रहे)।</li>
          <li><strong>आकार (Sizes):</strong> आमतौर पर <strong>150 mm (6 इंच), 300 mm (12 इंच), 600 mm, और 1000 mm</strong>।</li>
        </ul>
        <div class="callout formula">
          <div class="callout-title">📐 Steel Rule का अल्पतमांक (Least Count — Exam Favourite!)</div>
          <ul>
            <li><strong>मीट्रिक प्रणाली (Metric):</strong> <strong>0.5 mm</strong></li>
            <li><strong>ब्रिटिश प्रणाली (British/Inch):</strong> <strong>1/64 inch</strong></li>
          </ul>
        </div>
      `
    },
    {
      heading: "3.2 Steel Rule के मुख्य प्रकार व सावधानियाँ",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>प्रकार</th><th>विशेषता व उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Standard Steel Rule</strong></td><td>सामान्य कार्यशाला माप के लिए।</td></tr>
              <tr><td><strong>Flexible Steel Rule</strong></td><td>पतला व लचीला; घुमावदार या वक्र (Curved) सतहों को मापने के लिए।</td></tr>
              <tr><td><strong>Hook Rule</strong></td><td>एक सिरे पर हुक लगा होता है; पाइप, स्लॉट या किनारे के अंदर से सटीक माप लेने हेतु।</td></tr>
              <tr><td><strong>Narrow Rule</strong></td><td>चौड़ाई लगभग <strong>5 mm</strong>; संकरी जगहों या छोटे स्लॉट की गहराई मापने हेतु।</td></tr>
              <tr><td><strong>Shrink Rule</strong></td><td><strong>Foundry / Moulding (पैटर्न मेकिंग)</strong> में उपयोग; धातु के ठंडा होकर सिकुड़ने (Shrinkage allowance) के अनुसार निशान थोड़े बड़े बने होते हैं।</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ सावधानियाँ (Precautions)</div>
          इसे कभी भी स्क्रूड्राइवर या खुरचने के औजार की तरह इस्तेमाल न करें; कटिंग टूल्स के साथ मिलाकर न रखें (Graduations घिस जाएँगी); उपयोग के बाद हल्का तेल लगाकर रखें।
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_4_calipers"] = {
  id: "tt_4_calipers",
  subject: "Trade Theory (TT)",
  title: "4. Measuring Tools: Calipers (साधारण, वर्नियर, डिजिटल व डायल)",
  summary: "विस्तृत Calipers नोट्स: Ordinary Calipers (Firm/Spring, Outside/Inside/Jenny) तथा Precision Calipers (Vernier, Digital, Dial) व LC गणना।",
  sections: [
    {
      heading: "4.1 साधारण कैलीपर (Ordinary Caliper — Indirect Measuring Tool)",
      html: `
        <ul>
          <li><strong>परिचय:</strong> यह एक <strong>Indirect / Transfer Measuring Instrument</strong> है क्योंकि इस पर कोई स्केल नहीं होता — माप लेने के बाद उसे Steel Rule पर रखकर पढ़ा जाता है।</li>
          <li><strong>धातु:</strong> High Carbon Steel (HCS) या Mild Steel (Mild Steel के मापने वाले सिरों को घिसने से बचाने हेतु <strong>Case Hardened</strong> किया जाता है)।</li>
          <li><strong>साइज (Size):</strong> कैलीपर का साइज उसके <strong>रिवेट या पिवट के केंद्र (Center of Rivet/Pivot) से टाँग की नोक (Point of Leg)</strong> तक की दूरी से लिया जाता है (100, 150, 200, 300 mm)।</li>
        </ul>
        <div class="table-wrap">
          <table>
            <thead><tr><th>वर्गीकरण</th><th>प्रकार</th><th>विशेषता व उपयोग</th></tr></thead>
            <tbody>
              <tr><td rowspan="2"><strong>जोड़ के आधार पर</strong></td><td>Firm Joint Caliper</td><td>रिवेट और वॉशर से जुड़ा; झटका लगने पर माप बदल सकती है।</td></tr>
              <tr><td>Spring Joint Caliper</td><td>ऊपर स्प्रिंग व पिवट + स्क्रू-नट; अधिक सटीक, माप जल्दी नहीं हिलती।</td></tr>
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
        <ul>
          <li><strong>आविष्कारक:</strong> फ्रांसीसी गणितज्ञ <strong>Pierre Vernier</strong>।</li>
          <li><strong>कार्य सिद्धांत:</strong> दो अलग-अलग पैमानों — <strong>Main Scale</strong> और <strong>Vernier Scale</strong> के बीच के सूक्ष्म अंतर के सिद्धांत पर काम करता है।</li>
          <li><strong>मुख्य भाग:</strong> Main Beam/Scale, Vernier Scale, Outside Jaws (बाहरी माप), Inside Jaws (आंतरिक माप), Depth Rod/Probe (गहराई माप), Locking Screw, Thumb Wheel/Roller, Fine Adjustment Screw व Sliding Carrier।</li>
        </ul>
        <div class="callout formula">
          <div class="callout-title">📐 Vernier Caliper के सूत्र व हल उदाहरण</div>
          <ul>
            <li><strong>Least Count (LC):</strong> <code>LC = 1 MSD − 1 VSD</code> (सामान्य मीट्रिक वर्नियर में: 49 MSD = 50 VSD ⇒ <code>LC = 1 − 49/50 = 0.02 mm</code>; कुछ में <code>0.05 mm</code>)।</li>
            <li><strong>Total Reading:</strong> <code>Reading = MSR + (VSR × LC)</code></li>
            <li><strong>उदाहरण:</strong> यदि LC = <code>0.02 mm</code>, Main Scale Reading (MSR) = <code>24 mm</code>, और Vernier की 15वीं रेखा सीध में है (VSR = 15):<br/>
            ⇒ <code>Reading = 24 + (15 × 0.02) = 24 + 0.30 = <strong>24.30 mm</strong></code>।</li>
          </ul>
        </div>
        <div id="vernierSimMount"></div>
      `
    },
    {
      heading: "4.3 Vernier vs Digital vs Dial Caliper तुलना",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>विशेषता</th><th>Vernier Caliper</th><th>Digital Caliper</th><th>Dial Caliper</th></tr></thead>
            <tbody>
              <tr><td>माप दिखाने का तरीका</td><td>Main + Vernier Scale</td><td>LCD स्क्रीन</td><td>गोलाकार डायल व सुई (Pointer)</td></tr>
              <tr><td>बैटरी</td><td>नहीं</td><td>हाँ</td><td>नहीं</td></tr>
              <tr><td>मुख्य तकनीक</td><td>Vernier Principle</td><td>Electronic Sensor</td><td><strong>Rack and Pinion</strong></td></tr>
              <tr><td>Zero Setting</td><td>Zero Error जाँच</td><td>Zero Button + mm/inch</td><td>Dial Bezel घुमाकर + Lock</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_5_micrometer"] = {
  id: "tt_5_micrometer",
  subject: "Trade Theory (TT)",
  title: "5. Measuring Tools: Micrometer (माइक्रोमीटर)",
  summary: "Outside, Inside & Depth Micrometer, मुख्य भाग, Screw & Nut सिद्धांत, 0.01 mm Least Count, Zero Error व इंटरैक्टिव रीडिंग अभ्यास।",
  sections: [
    {
      heading: "5.1 परिचय व कार्य सिद्धांत (Working Principle — Exam #1 MCQ!)",
      html: `
        <p><strong>Micrometer</strong> एक अति-सूक्ष्ममापी (Precision Measuring Instrument) है जो <strong>0.01 mm</strong> (और Vernier Micrometer में <strong>0.001 mm</strong>) तक की सटीकता से माप ले सकता है।</p>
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
              <tr><td><strong>1. Frame (U/C-फ्रेम)</strong></td><td>Drop-forged Steel या Cast Iron</td><td>अन्य भागों को पकड़ता है; इस पर रेंज (जैसे 0–25 mm) व LC लिखा होता है।</td></tr>
              <tr><td><strong>2. Anvil (एन्विल)</strong></td><td>Alloy Steel (Carbide tipped)</td><td>फ्रेम के बाएँ सिरे पर स्थिर मापने वाला सिरा।</td></tr>
              <tr><td><strong>3. Spindle (स्पिंडल)</strong></td><td>Alloy Steel (Hardened & ground)</td><td>चलने वाला सिरा जिस पर <strong>0.5 mm पिच की थ्रेड</strong> कटी होती है।</td></tr>
              <tr><td><strong>4. Sleeve / Barrel (स्लीव)</strong></td><td>क्रोम प्लेटेड स्टील</td><td>स्थिर बेलनाकार भाग जिस पर <strong>Datum Line</strong>, ऊपर 1 mm व नीचे 0.5 mm के निशान होते हैं।</td></tr>
              <tr><td><strong>5. Thimble (थिम्बल)</strong></td><td>बेवेल्ड किनारा + नर्लिंग</td><td>इसके बेवेल किनारे पर <strong>0 से 50 बराबर भाग</strong> अंकित होते हैं।</td></tr>
              <tr><td><strong>6. Ratchet Stop (रैचेट स्टॉप)</strong></td><td>थिम्बल के पीछे छोटा सिरा</td><td><strong>बहुत महत्वपूर्ण:</strong> जॉब पर <strong>एकसमान और सीमित दबाव (Uniform Pressure)</strong> डालने के लिए (अधिक दबाव होने पर 'टिक-टिक' करके फिसल जाता है)।</td></tr>
              <tr><td><strong>7. Lock Nut (लॉक नट)</strong></td><td>स्पिंडल के पास नर्ल्ड रिंग</td><td>माप लेने के बाद स्पिंडल को लॉक (स्थिर) करने के लिए।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "5.3 Least Count (अल्पतमांक) व Reading लेने का सूत्र",
      html: `
        <div class="callout formula">
          <div class="callout-title">📐 Metric Outside Micrometer की गणित</div>
          <ul>
            <li><strong>Spindle Thread Pitch:</strong> <code>0.5 mm</code> (1 पूरे चक्कर में 0.5 mm चाल)</li>
            <li><strong>Thimble पर कुल भाग:</strong> <code>50 divisions</code></li>
            <li><strong>Least Count (LC):</strong> <code>Pitch / Thimble Divisions = 0.5 / 50 = <strong>0.01 mm</strong></code></li>
            <li><strong>British Micrometer LC:</strong> <code>0.001 inch</code> (Pitch = 1/40" = 0.025", Thimble = 25 भाग)</li>
            <li><strong>Reading Formula:</strong> <code>Total Reading = Main Scale (Sleeve) Reading + (Thimble Division × 0.01 mm)</code></li>
          </ul>
        </div>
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
        <div id="micrometerSimMount"></div>
      `
    },
    {
      heading: "5.4 Zero Error (शून्य त्रुटि) और Micrometer के प्रकार",
      html: `
        <ul>
          <li><strong>Zero Error (+ve / -ve):</strong> जब Anvil व Spindle को मिलाने पर (0–25 mm में) Thimble का 0 और Datum Line सीध में न हों:
            <ul>
              <li><strong>Positive Zero Error:</strong> Thimble का 0, Datum line से <em>नीचे/पीछे</em> रह जाए ⇒ <strong>Reading से घटाया (-) जाता है</strong>।</li>
              <li><strong>Negative Zero Error:</strong> Thimble का 0, Datum line से <em>ऊपर/आगे</em> निकल जाए ⇒ <strong>Reading में जोड़ा (+) जाता है</strong>।</li>
              <li><em>Zero Error ठीक करने के लिए C-Spanner का प्रयोग किया जाता है।</em></li>
            </ul>
          </li>
          <li><strong>प्रमुख प्रकार:</strong>
            <ol>
              <li><strong>Outside Micrometer:</strong> बाहरी व्यास, मोटाई मापने हेतु (0–25 mm, 25–50 mm, 50–75 mm आदि रेंज में)।</li>
              <li><strong>Inside Micrometer:</strong> बड़े छिद्रों का आंतरिक व्यास मापने हेतु (Extension rods के साथ)।</li>
              <li><strong>Depth Micrometer:</strong> स्लॉट, ब्लाइंड होल व स्टेप की गहराई हेतु (इसमें Sleeve की रीडिंग <em>उल्टी दिशा</em> में चलती है!)।</li>
              <li><strong>Vernier Micrometer:</strong> Sleeve पर 10 अतिरिक्त Vernier divisions होते हैं ⇒ <strong>LC = 0.001 mm</strong>।</li>
              <li><strong>Screw Thread Micrometer:</strong> थ्रेड का Pitch Diameter मापने हेतु (V-Anvil व Conical Spindle)।</li>
            </ol>
          </li>
        </ul>
        <div class="callout warn">
          <div class="callout-title">⚠️ सावधानियाँ एवं Viva Questions</div>
          <ul>
            <li>माप लेते समय हमेशा <strong>Ratchet Stop</strong> से ही घुमाएँ, Thimble से ज़ोर न लगाएँ।</li>
            <li>घूमते हुए जॉब पर कभी Micrometer न लगाएँ।</li>
            <li>25–50 mm या बड़े Micrometer को चेक करने के लिए <strong>Setting Piece / Test Piece</strong> का उपयोग होता है।</li>
          </ul>
        </div>
      `
    }
  ]
};
