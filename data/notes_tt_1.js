// Trade Theory Part 1: Detailed NIMI/NSQF Year 1 Study Notes (Chapters 1–5)
// Includes .non-exam-detail layers for deep study and .callout.exam / .callout.formula for Exam Mode highlights.

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_1_safety"] = {
  id: "tt_1_safety",
  subject: "Trade Theory (TT)",
  title: "1. Safety & Occupational Health (कार्यशाला सुरक्षा)",
  summary: "संपूर्ण Safety नोट्स: General/Personal/Machine Safety, PPE, Hazards & Hierarchy of Control, Fire Safety & PASS, Electric Shock & First Aid, Waste Bin Colour Code, ISO 7010 Safety Signs, 5S, LOTO व Material Handling।",
  sections: [
    {
      heading: "1.1 कार्यशाला सुरक्षा (Workshop Safety) के 3 वर्ग व नियम",
      html: `
<div class="non-exam-detail"><p><strong>Safety First:</strong> अधिकांश दुर्घटनाएँ जल्दबाज़ी, लापरवाही, अज्ञानता, गलत औज़ार या अव्यवस्थित कार्यस्थल से होती हैं। कार्यशाला सुरक्षा को तीन मुख्य वर्गों में बाँटा जाता है:</p><ul><li><strong>General Safety (सामान्य सुरक्षा):</strong> फर्श व गैंगवे साफ-सूखा रखना, तेल/ग्रीस गिरने पर <strong>Sawdust (लकड़ी का बुरादा) या सूखी रेत</strong> से साफ करना, पर्याप्त रोशनी व वेंटिलेशन, वर्कशॉप में न दौड़ना।</li><li><strong>Personal Safety (व्यक्तिगत सुरक्षा):</strong> फिट ओवरऑल/एप्रन पहनना, आस्तीन कोहनी से ऊपर मोड़ना, टाई/अंगूठी/घड़ी न पहनना, छोटे बाल, सही PPE व <strong>काम पर पूरा ध्यान (Concentration)</strong> रखना।</li><li><strong>Machine Safety (मशीन सुरक्षा):</strong> बिना अनुमति मशीन न चलाना, सभी घूमते भागों पर <strong>Safety Guard</strong>, सफाई/ऑयलिंग/माप से पहले मशीन बंद करना, चलती मशीन पर चक की (Chuck Key) न छोड़ना।</li></ul></div><div class="callout exam"><div class="callout-title">🎯 Exam Point: Personal vs General vs Machine Safety</div><strong>"अपने काम पर ध्यान केंद्रित रखना"</strong> = Personal Safety | <strong>"फर्श पर गिरे तेल पर Sawdust डालना व गैंगवे साफ रखना"</strong> = General Safety | <strong>"गार्ड लगाना व मेन स्विच/चक की जाँचना"</strong> = Machine Safety।</div>
      `
    },
    {
      heading: "1.2 व्यक्तिगत सुरक्षा उपकरण (PPE — Personal Protective Equipment)",
      html: `
<div class="table-wrap"><table><thead><tr><th>PPE उपकरण</th><th>सुरक्षा अंग</th><th>मुख्य उपयोग / महत्वपूर्ण परीक्षा मान</th></tr></thead><tbody><tr><td><strong>Safety Helmet</strong></td><td>सिर (Head)</td><td>HDPE/Fiberglass — ऊपर से गिरते औज़ार व टकराव से सुरक्षा</td></tr><tr><td><strong>Goggles / Welding Screen</strong></td><td>आँख व चेहरा</td><td>ग्राइंडिंग/चिपिंग में Clear Polycarbonate; आर्क वेल्डिंग में <strong>Dark Filter Glass</strong> (UV/IR से बचाव)</td></tr><tr><td><strong>Safety Gloves</strong></td><td>हाथ (Hands)</td><td>वेल्डिंग में <strong>Leather</strong>; इलेक्ट्रिकल/एसिड में <strong>Rubber</strong> (घूमती मशीन पर सख्त मना!)</td></tr><tr><td><strong>Safety Shoes / Boots</strong></td><td>पैर (Feet)</td><td>आगे <strong>Steel Toe Cap</strong> + Oil-resistant व Shock-proof सोल</td></tr><tr><td><strong>Ear Plugs / Ear Muffs</strong></td><td>कान (Ears)</td><td><strong>85 dB</strong> से अधिक शोर वाले क्षेत्र में अनिवार्य</td></tr><tr><td><strong>Respirator / Mask / SCBA</strong></td><td>फेफड़े (Lungs)</td><td>धूल, वेल्डिंग धुआँ (Fumes) व जहरीली गैस से बचाव (<em>Respiratory PPE</em>)</td></tr><tr><td><strong>Leather Apron &amp; Harness</strong></td><td>शरीर</td><td>वेल्डिंग चिंगारियों हेतु Apron; <strong>1.8 m (6 ft)</strong> से ऊँचे कार्य में Safety Harness</td></tr></tbody></table></div><div class="callout warn"><div class="callout-title">⚠️ ध्यान दें: घूमती मशीन पर Gloves मना हैं!</div><strong>Lathe, Drilling या Bench Grinder</strong> पर काम करते समय ढीले कपड़े या दस्ताने (Gloves) कभी न पहनें — घूमता स्पिंडल दस्ताने को फँसाकर हाथ खींच सकता है।</div>
      `
    },
    {
      heading: "1.3 खतरे (Hazards), जोखिम व Hierarchy of Control",
      html: `
<div class="non-exam-detail"><p><strong>Hazard:</strong> नुकसान पहुँचाने की क्षमता रखने वाला स्रोत | <strong>Risk:</strong> नुकसान की संभावना × गंभीरता | <strong>Near Miss:</strong> चोट लगते-लगते बाल-बाल बचना।<br/><strong>7 कार्यस्थल Hazards:</strong> Mechanical, Electrical, Chemical, Physical, Ergonomic, Biological, Psychosocial।</p></div><div class="callout exam"><div class="callout-title">🎯 Exam High-Yield: Hierarchy of Control (सबसे प्रभावी से अंतिम क्रम)</div><ol><li><strong>Elimination (हटाना):</strong> खतरे को जड़ से खत्म करना — <em>सबसे अधिक प्रभावी</em>।</li><li><strong>Substitution (बदलना):</strong> अधिक खतरनाक पदार्थ/प्रक्रिया को सुरक्षित विकल्प से बदलना।</li><li><strong>Engineering Control:</strong> मशीनों पर Guard, Interlock, Exhaust Hood लगाना।</li><li><strong>Administrative Control:</strong> SOP, ट्रेनिंग, शिफ्ट रोटेशन व साइन बोर्ड।</li><li><strong>PPE:</strong> सुरक्षा कवच पहनना — <em>सबसे अंतिम व कम प्रभावी उपाय</em>।</li></ol></div>
      `
    },
    {
      heading: "1.4 अग्नि सुरक्षा (Fire Safety), Extinguisher & PASS विधि",
      html: `
<div class="callout formula"><div class="callout-title">🔥 Fire Triangle &amp; Fire Tetrahedron + बुझाने के 3 सिद्धांत</div>आग के 3 तत्व: <strong>1. Heat (ऊष्मा) + 2. Fuel (ईंधन) + 3. Oxygen (O₂)</strong> | 4वाँ तत्व (Tetrahedron): <strong>Chemical Chain Reaction</strong>।<br/><strong>3 सिद्धांत:</strong> <em>Cooling</em> (Heat घटाना) | <em>Starving</em> (Fuel हटाना) | <em>Smothering</em> (O₂ रोकना)।</div><div class="table-wrap"><table><thead><tr><th>Fire Class</th><th>ईंधन का प्रकार</th><th>उपयुक्त Fire Extinguisher</th></tr></thead><tbody><tr><td><strong>Class A</strong></td><td>ठोस कार्बनिक पदार्थ (लकड़ी, कागज, कपड़ा, रबर)</td><td>Water (पानी), Foam, ABC Dry Powder</td></tr><tr><td><strong>Class B</strong></td><td>ज्वलनशील तरल (पेट्रोल, डीजल, तेल, ग्रीस, पेंट)</td><td>Foam, CO₂, Dry Chemical Powder (DCP) — पानी ❌</td></tr><tr><td><strong>Class C</strong></td><td>ज्वलनशील गैसें (LPG, प्रोपेन, मीथेन, एसिटिलीन)</td><td>Dry Chemical Powder (DCP), CO₂</td></tr><tr><td><strong>Class D</strong></td><td>ज्वलनशील धातुएँ (मैग्नीशियम, सोडियम, पोटैशियम)</td><td>Special Dry Powder (TEC Powder / सूखी रेत)</td></tr><tr><td><strong>Class F / K</strong></td><td>रसोई का तेल व वसा (Cooking Oil / Fat)</td><td>Wet Chemical Extinguisher</td></tr></tbody></table></div><div class="callout warn"><div class="callout-title">⚠️ Live Electrical Fire, BIS नोट व PASS विधि</div><ul><li>BIS मानक में <strong>Class E</strong> का अलग वर्ग नहीं होता; बिजली की आग पर हमेशा <strong>CO₂</strong>, <strong>Halon/CTC</strong> या <strong>DCP</strong> का प्रयोग करें — पानी या Foam कभी नहीं!</li><li><strong>PASS विधि:</strong> <strong>P</strong>ull (पिन खींचें) → <strong>A</strong>im (आधार पर निशाना) → <strong>S</strong>queeze (लीवर दबाएँ) → <strong>S</strong>weep (दाएँ-बाएँ घुमाएँ)।</li></ul></div>
      `
    },
    {
      heading: "1.5 प्राथमिक चिकित्सा (First Aid), Electric Shock व Waste Disposal",
      html: `
<div class="callout exam"><div class="callout-title">🎯 Golden Hour, 3P, ABC &amp; Waste Bin Colour Code</div><ul><li><strong>Golden Hour:</strong> गंभीर चोट के बाद पहले <strong>30–60 मिनट</strong> जान बचाने हेतु सबसे महत्वपूर्ण।</li><li><strong>3P of First Aid:</strong> <strong>P</strong>reserve life, <strong>P</strong>revent deterioration, <strong>P</strong>romote recovery | <strong>ABC:</strong> Airway, Breathing, Circulation।</li><li><strong>Electric Shock:</strong> मेन स्विच ऑफ करें या सूखी लकड़ी/रबर से अलग करें (नंगे हाथ ❌); साँस न चलने पर <strong>Schafer's / Silvester's / Mouth-to-Mouth</strong> कृत्रिम श्वसन व CPR दें।</li><li><strong>आपातकालीन नंबर:</strong> <strong>112</strong> (राष्ट्रीय), <strong>108</strong> (एम्बुलेंस), <strong>101</strong> (फायर), <strong>100</strong> (पुलिस)।</li><li><strong>Waste Bin Colour Code:</strong> <strong>Paper</strong> = Blue (नीला) | <strong>Plastic</strong> = Yellow (पीला) | <strong>Metal</strong> = Red (लाल) | <strong>Glass</strong> = Green (हरा) | <strong>Food/Organic</strong> = Black (काला)।</li></ul></div>
      `
    },
    {
      heading: "1.6 सुरक्षा संकेत (Safety Signs — ISO 7010 & IS 9457)",
      html: `
${window.ITI_DIAGRAMS.safety_signs}<div class="table-wrap"><table><thead><tr><th>संकेत प्रकार</th><th>आकार व रंग (% नियम)</th><th>Prefix</th><th>उदाहरण</th></tr></thead><tbody><tr><td><strong>1. Prohibition (निषेध)</strong></td><td>गोल, सफेद पृष्ठभूमि, लाल बॉर्डर व क्रॉस (Red ≥ 35%)</td><td><strong>P</strong></td><td>धूम्रपान निषेध, पानी से आग न बुझाएँ</td></tr><tr><td><strong>2. Warning (चेतावनी)</strong></td><td>त्रिभुज, पीली पृष्ठभूमि, काला बॉर्डर/प्रतीक (Yellow ≥ 50%)</td><td><strong>W</strong></td><td>बिजली का खतरा, आग/विस्फोट का खतरा</td></tr><tr><td><strong>3. Mandatory (अनिवार्य)</strong></td><td>गोल, नीली पृष्ठभूमि, सफेद प्रतीक (Blue ≥ 50%)</td><td><strong>M</strong></td><td>Goggles/Helmet/Gloves/Ear Protection पहनें</td></tr><tr><td><strong>4. Safe Condition</strong></td><td>वर्ग/आयत, हरी पृष्ठभूमि, सफेद प्रतीक (Green ≥ 50%)</td><td><strong>E</strong></td><td>Emergency Exit, First Aid (+)</td></tr><tr><td><strong>5. Fire Equipment</strong></td><td>वर्ग/आयत, लाल पृष्ठभूमि, सफेद प्रतीक (Red ≥ 50%)</td><td><strong>F</strong></td><td>Fire Extinguisher, Fire Alarm</td></tr></tbody></table></div>
      `
    },
    {
      heading: "1.7 5S सिद्धांत, LOTO, Hand Tool Safety व Material Handling",
      html: `
<div class="callout exam"><div class="callout-title">🎯 जापानी 5S क्रम (Housekeeping — हर परीक्षा में आता है!)</div><ol><li><strong>Seiri (Sort — छँटाई):</strong> अनावश्यक सामान हटाना (Red Tag)।</li><li><strong>Seiton (Set in Order — सुव्यवस्था):</strong> हर वस्तु का निश्चित स्थान (Shadow Board)।</li><li><strong>Seiso (Shine — सफाई):</strong> नियमित सफाई व निरीक्षण।</li><li><strong>Seiketsu (Standardize — मानकीकरण):</strong> चेकलिस्ट, नियम व रंग कोड।</li><li><strong>Shitsuke (Sustain — अनुशासन):</strong> नियमों को आदत बनाना।</li></ol></div><div class="non-exam-detail"><ul><li><strong>LOTO:</strong> Lockout Tagout — नियम: <strong>"One Person, One Lock"</strong> (Lockout Hasp में 6 छेद)।</li><li><strong>Hand Tool Safety:</strong> <strong>Mushroom Head Chisel</strong> ग्राइंड करें; बिना हैंडल <strong>File</strong> न चलाएँ (Tang चुभ सकता है); हथौड़े में <strong>Wedge</strong> कसी हो।</li><li><strong>Manual Lifting:</strong> पीठ/कमर सीधी रखें (Stoop lifting ❌), घुटने मोड़कर टाँगों की ताकत से वजन उठाएँ।</li></ul></div>
      `
    }
  ],
  subSections: [
    {
      id: "1.1",
      title: "1.1 कार्यशाला सुरक्षा (Workshop Safety) व प्रकार",
      summary: "दुर्घटना के 5 मुख्य कारण, General, Personal और Machine Safety के नियम, तेल सफाई व सही वर्कशॉप ड्रेस कोड।",
      sections: [
        {
          heading: "सुरक्षा (Safety) क्यों सबसे पहला अध्याय है और दुर्घटना के कारण",
          html: `
<p>एक फिटर को प्रतिदिन तेज़ धार वाले औज़ारों (File, Chisel, Hacksaw, Scriber), भारी धातु जॉब, तेज़ घूमती मशीनों (Drilling, Lathe, Bench Grinder) और बिजली/वेल्डिंग उपकरणों के बीच काम करना होता है। जरा-सी लापरवाही स्थायी शारीरिक चोट या मशीन की खराबी का कारण बन सकती है। इसलिए NIMI (NSQF 2022) पाठ्यक्रम में <strong>"Safety First"</strong> को सबसे पहले रखा गया है — क्योंकि अधिकांश दुर्घटनाएँ अचानक नहीं होतीं, बल्कि मानवीय भूल के कारण पैदा होती हैं (<em>"Accidents do not happen, they are caused"</em>)।</p><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_workshop_dress.png" alt="NIMI चित्र (Ex. 1.1.02): कार्यशाला में सुरक्षित पहनावा (Right & Safe) बनाम खतरनाक पहनावा (Wrong & Dangerous)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_workshop_dress.png', 'NIMI चित्र (Ex. 1.1.02): कार्यशाला में सुरक्षित पहनावा (Right & Safe) बनाम खतरनाक पहनावा (Wrong & Dangerous)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.02): कार्यशाला में सुरक्षित पहनावा (Right & Safe) बनाम खतरनाक पहनावा (Wrong & Dangerous)</div></div><div class="callout tip"><div class="callout-title">💡 दुर्घटना (Accident) के 5 सबसे बड़े कारण</div><ol><li><strong>अज्ञानता (Ignorance):</strong> बिना पूरी जानकारी व प्रशिक्षण के मशीन या नया औज़ार चलाना।</li><li><strong>जल्दबाज़ी व ओवरकॉन्फिडेंस:</strong> शॉर्टकट अपनाना या समय बचाने के लिए Safety Guard हटा देना।</li><li><strong>लापरवाही (Carelessness):</strong> काम पर ध्यान न लगाना या सहकर्मियों से हँसी-मज़ाक (Practical jokes) करना।</li><li><strong>गलत या खराब औज़ार:</strong> पेचकस को छेनी की तरह ठोकना, बिना हैंडल की फाइल या ढीले हेड का हथौड़ा चलाना।</li><li><strong>अव्यवस्थित कार्यस्थल:</strong> फर्श पर तेल/ग्रीस फैला होना, रास्ते (Gangway) में स्क्रैप बिखरा होना या कम रोशनी।</li></ol></div>
          `
        },
        {
          heading: "सुरक्षा के 3 प्रमुख वर्ग (General, Personal & Machine Safety)",
          html: `
<div class="table-wrap"><table><thead><tr><th>सुरक्षा वर्ग</th><th>मुख्य नियम (क्या करें / क्या न करें)</th><th>प्रैक्टिकल उदाहरण</th></tr></thead><tbody><tr><td><strong>1. General Safety<br/>(सामान्य सुरक्षा)</strong></td><td>फर्श व रास्ते (Gangways) साफ-सूखे रखें; वर्कशॉप में न दौड़ें; पर्याप्त रोशनी व वेंटिलेशन रखें; तेल/ग्रीस गिरने पर तुरंत <strong>Sawdust (बुरादा) या सूखी रेत</strong> डालकर साफ करें; कंप्रेस्ड एयर अपने या सहकर्मी की ओर न चलाएँ; लटके हुए भार (Suspended Load) के नीचे न चलें।</td><td>टूल्स को रैक में रखना, धातु के कतरन (Chips) को ब्रश से झाड़ना (नंगे हाथ से नहीं!)।</td></tr><tr><td><strong>2. Personal Safety<br/>(व्यक्तिगत सुरक्षा)</strong></td><td>एक पीस फिटिंग वाला बॉयलर सूट/ओवरऑल पहनें जिसके सभी बटन बंद हों; आस्तीन (Sleeves) कोहनी से ऊपर कसकर मोड़ें; टाई, मफलर, अंगूठी, घड़ी व खुले लंबे बाल न रखें; जेब में नुकीले औज़ार न रखें; <strong>काम पर पूरा ध्यान (Concentration)</strong> रखें।</td><td>ड्रिलिंग या लेथ मशीन पर आधी बाजू की फिट शर्ट और सेफ्टी शूज पहनना।</td></tr><tr><td><strong>3. Machine Safety<br/>(मशीन सुरक्षा)</strong></td><td>बिना अनुमति दूसरे की मशीन न चलाएँ; सभी बेल्ट, गियर व पुली पर <strong>Safety Guard</strong> लगे हों; <strong>सफाई, ऑयलिंग, क्लैम्प एडजस्ट या माप लेने से पहले मशीन बंद करें</strong>; मशीन चालू करने से पहले जाँच लें कि जॉब कसा है, फीड न्यूट्रल में है और चक की (Chuck Key) निकाल ली गई है; कूलैंट में हाथ न धोएँ।</td><td>चलती लेथ या ड्रिल पर कभी माइक्रोमीटर/कैलिपर से माप न लेना।</td></tr></tbody></table></div><div class="callout exam"><div class="callout-title">🎯 Exam &amp; Viva Quick Hits</div><ul><li><strong>"Concentrate on your work"</strong> किस श्रेणी की सुरक्षा है? → <strong>Personal Safety</strong>।</li><li>फर्श पर गिरे तेल/ग्रीस को किससे साफ करें? → <strong>Sawdust (लकड़ी का बुरादा) या सूखी रेत</strong> (पानी कभी न डालें!)।</li><li>लैथ मशीन चालू करने से पहले चक से क्या निकालना अनिवार्य है? → <strong>Chuck Key</strong>।</li></ul></div>
          `
        }
      ]
    },
    {
      id: "1.2",
      title: "1.2 व्यक्तिगत सुरक्षा उपकरण (PPE)",
      summary: "Respiratory vs Non-Respiratory PPE, सभी प्रमुख PPE के उपयोग, 85 dB व 1.8 m मानक, PYQ चित्र तथा घूमती मशीन पर Gloves नियम।",
      sections: [
        {
          heading: "PPE क्या है और इसके 2 मुख्य वर्ग",
          html: `
<p><strong>PPE (Personal Protective Equipment)</strong> वे सुरक्षा उपकरण व कवच हैं जो कर्मचारी को कार्यस्थल पर शारीरिक, रासायनिक, विद्युत, ध्वनि और यांत्रिक खतरों से बचाने के लिए पहने जाते हैं। NIMI के अनुसार PPE को दो वर्गों में बाँटा जाता है:</p><ul><li><strong>Non-Respiratory PPE (बाहरी अंग सुरक्षा):</strong> सिर (Helmet), आँख (Goggles/Face Shield), कान (Ear Muffs/Plugs), हाथ (Gloves), पैर (Safety Shoes/Boots), शरीर (Leather Apron, Leg Guards), ऊँचाई से बचाव (Safety Harness)।</li><li><strong>Respiratory PPE (श्वसन सुरक्षा):</strong> Dust Mask / Nose Respirator, Chemical Cartridge Respirator, Air-line Respirator और <strong>SCBA</strong> (Self-Contained Breathing Apparatus — जहरीली गैस या कम ऑक्सीजन वाले टैंक में)।</li></ul><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_ppe_helmet_shoes.png" alt="NIMI चित्र (Ex. 1.1.02): Head Protection (Helmet) और Foot Protection (Steel Toe Cap Safety Shoe व Boot)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_ppe_helmet_shoes.png', 'NIMI चित्र (Ex. 1.1.02): Head Protection (Helmet) और Foot Protection (Steel Toe Cap Safety Shoe व Boot)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.02): Head Protection (Helmet) और Foot Protection (Steel Toe Cap Safety Shoe व Boot)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_ppe_nose_gloves.png" alt="NIMI चित्र: Nose Protection (Respirator व Exhaust Hood) तथा Hand Protection (Gloves)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_ppe_nose_gloves.png', 'NIMI चित्र: Nose Protection (Respirator व Exhaust Hood) तथा Hand Protection (Gloves)')"><div class="diagram-caption">NIMI चित्र: Nose Protection (Respirator व Exhaust Hood) तथा Hand Protection (Gloves)</div></div>
          `
        },
        {
          heading: "आँख, चेहरा, कान व शरीर के PPE — उपयोग व महत्वपूर्ण मानक",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_ppe_eye_face_ear.png" alt="NIMI चित्र: Eye Protection (Goggles), Face Protection (Hand Screen & Welding Helmet) तथा Ear Protection (Ear Muffs & Ear Plug)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_ppe_eye_face_ear.png', 'NIMI चित्र: Eye Protection (Goggles), Face Protection (Hand Screen & Welding Helmet) तथा Ear Protection (Ear Muffs & Ear Plug)')"><div class="diagram-caption">NIMI चित्र: Eye Protection (Goggles), Face Protection (Hand Screen & Welding Helmet) तथा Ear Protection (Ear Muffs & Ear Plug)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_ppe_body_apron.png" alt="NIMI चित्र: Body Protection (Leather Apron, Sleeves, Gloves व Leg Guards)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_ppe_body_apron.png', 'NIMI चित्र: Body Protection (Leather Apron, Sleeves, Gloves व Leg Guards)')"><div class="diagram-caption">NIMI चित्र: Body Protection (Leather Apron, Sleeves, Gloves व Leg Guards)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q107.png" alt="NIMI CBT PYQ (Q107): चित्र में दिखाए गए PPE को पहचानें — उत्तर: Hand Screen (Welding Face Shield)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q107.png', 'NIMI CBT PYQ (Q107): चित्र में दिखाए गए PPE को पहचानें — उत्तर: Hand Screen (Welding Face Shield)')"><div class="diagram-caption">NIMI CBT PYQ (Q107): चित्र में दिखाए गए PPE को पहचानें — उत्तर: Hand Screen (Welding Face Shield)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q220.png" alt="NIMI CBT PYQ (Q220): वेल्डिंग धुआँ (Toxic Fumes) निकालने हेतु Local Exhaust Ducting का प्रयोग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q220.png', 'NIMI CBT PYQ (Q220): वेल्डिंग धुआँ (Toxic Fumes) निकालने हेतु Local Exhaust Ducting का प्रयोग')"><div class="diagram-caption">NIMI CBT PYQ (Q220): वेल्डिंग धुआँ (Toxic Fumes) निकालने हेतु Local Exhaust Ducting का प्रयोग</div></div><div class="table-wrap"><table><thead><tr><th>PPE उपकरण</th><th>सुरक्षा अंग</th><th>सामग्री, नियम व Exam Key Point</th></tr></thead><tbody><tr><td><strong>Safety Helmet</strong></td><td>सिर</td><td>HDPE / Fiberglass; ऊपर से गिरते सामान (Falling objects) व टकराव से बचाव।</td></tr><tr><td><strong>Safety Goggles / Hand Screen</strong></td><td>आँख व चेहरा</td><td>ग्राइंडिंग व चिपिंग में Clear Polycarbonate चश्मा; आर्क वेल्डिंग में <strong>Dark Filter Glass</strong> (UV/IR किरणों से बचाव)।</td></tr><tr><td><strong>Safety Gloves</strong></td><td>हाथ</td><td><strong>Leather Gloves</strong> (गर्म धातु/वेल्डिंग); <strong>Rubber/Insulated Gloves</strong> (इलेक्ट्रिकल व एसिड); <strong>Canvas/Cotton</strong> (सामान्य हैंडलिंग)।</td></tr><tr><td><strong>Safety Shoes / Gum Boots</strong></td><td>पैर</td><td>आगे <strong>Steel Toe Cap</strong> (भारी वस्तु गिरने से उंगलियों की रक्षा) + High-slip, Oil-resistant व Shock-proof सोल; गीले कार्य हेतु Gum Boots।</td></tr><tr><td><strong>Ear Plugs / Ear Muffs</strong></td><td>कान</td><td><strong>85 dB</strong> से अधिक शोर वाले क्षेत्र में अनिवार्य (Plug कान की नली के अंदर; Muff पूरे कान को ढँकता है)।</td></tr><tr><td><strong>Safety Belt / Harness</strong></td><td>पूरा शरीर</td><td><strong>1.8 मीटर (6 फीट)</strong> से अधिक ऊँचाई पर काम करते समय गिरने से बचाव हेतु।</td></tr></tbody></table></div><div class="callout warn"><div class="callout-title">⚠️ Practical Golden Rule: घूमती मशीन पर Gloves मना हैं!</div><strong>Drilling Machine, Lathe Machine या Bench Grinder</strong> पर काम करते समय कभी भी कपड़े या चमड़े के दस्ताने (Gloves) न पहनें। घूमता स्पिंडल या ड्रिल बिट दस्ताने को पकड़कर हाथ को मशीन के अंदर खींच सकता है।</div>
          `
        }
      ]
    },
    {
      id: "1.3",
      title: "1.3 खतरे (Hazards), जोखिम व नियंत्रण क्रम",
      summary: "Hazard vs Risk, Accident vs Near Miss, 7 प्रकार के कार्यस्थल Hazards और Hierarchy of Control पिरामिड।",
      sections: [
        {
          heading: "Hazard, Risk, Accident और Near Miss में अंतर",
          html: `
<ul><li><strong>Hazard (खतरा):</strong> कोई भी वस्तु, रसायन, ऊर्जा या परिस्थिति जिसमें चोट, बीमारी या नुकसान पहुँचाने की क्षमता हो — जैसे <em>फर्श पर फैला तेल, खुला बिजली का तार, बिना गार्ड का ग्राइंडर</em>।</li><li><strong>Risk (जोखिम):</strong> उस Hazard से वास्तव में नुकसान होने की संभावना (Probability) और उसकी गंभीरता (Severity) का मेल।</li><li><strong>Accident (दुर्घटना):</strong> अनियोजित घटना जिससे चोट, मृत्यु या संपत्ति का नुकसान हो।</li><li><strong>Near Miss (बाल-बाल बचना):</strong> ऐसी अनियोजित घटना जिसमें चोट या नुकसान होते-होते बच गया हो (जैसे ऊपर से पाना गिरा पर पास से निकल गया) — इसे तुरंत रिपोर्ट करना चाहिए ताकि बड़ा हादसा रोका जा सके।</li></ul>
          `
        },
        {
          heading: "कार्यशाला के 7 मुख्य Hazards व Hierarchy of Control",
          html: `
${window.ITI_DIAGRAMS.hierarchy_of_control}<div class="table-wrap"><table><thead><tr><th>Hazard प्रकार</th><th>वर्कशॉप में उदाहरण</th></tr></thead><tbody><tr><td><strong>1. Mechanical</strong></td><td>घूमते गियर, बेल्ट, पुली, तेज धार वाले कटिंग टूल, उड़ते धातु के कण (Flying Chips)।</td></tr><tr><td><strong>2. Electrical</strong></td><td>कटा हुआ तार, खराब अर्थिंग, गीले हाथ, ओवरलोड सॉकेट।</td></tr><tr><td><strong>3. Chemical</strong></td><td>एसिड (HCl/H₂SO₄), पेंट, सॉल्वेंट, सड़ा कूलैंट, वेल्डिंग धुआँ (Toxic Fumes)।</td></tr><tr><td><strong>4. Physical</strong></td><td>अत्यधिक शोर (&gt;85 dB), कंपन, अत्यधिक गर्मी/ठंड, कम रोशनी, UV/IR रेडिएशन।</td></tr><tr><td><strong>5. Ergonomic</strong></td><td>बेंच वाइस की गलत ऊँचाई (कोहनी से ऊपर या बहुत नीचे), बार-बार गलत मुद्रा में वजन उठाना।</td></tr><tr><td><strong>6. Biological</strong></td><td>सड़े हुए कूलैंट या गंदे पानी में बैक्टीरिया, फंगस, वायरस।</td></tr><tr><td><strong>7. Psychosocial</strong></td><td>मानसिक तनाव, थकान, काम का अत्यधिक दबाव, नाइट शिफ्ट।</td></tr></tbody></table></div><div class="callout exam"><div class="callout-title">🎯 Exam Guarantee: Hierarchy of Control का सही क्रम</div><strong>1. Elimination</strong> (सबसे प्रभावी — खतरा हटाना) → <strong>2. Substitution</strong> (सुरक्षित विकल्प) → <strong>3. Engineering Control</strong> (Guard/Exhaust) → <strong>4. Administrative Control</strong> (SOP/Training/Signs) → <strong>5. PPE</strong> (सबसे अंतिम व कम प्रभावी)।</div>
          `
        }
      ]
    },
    {
      id: "1.4",
      title: "1.4 अग्नि सुरक्षा (Fire Safety) व Extinguishers",
      summary: "Fire Triangle & Tetrahedron, Cooling/Starving/Smothering, Class A/B/C/D/F, Live Electrical Fire व PASS विधि।",
      sections: [
        {
          heading: "आग का विज्ञान: Fire Triangle, Tetrahedron व बुझाने के 3 सिद्धांत",
          html: `
<p>आग एक तीव्र ऑक्सीकरण (दहन / Combustion) रासायनिक प्रक्रिया है जो ऊष्मा व प्रकाश पैदा करती है। आग लगने के लिए 3 तत्वों का एक साथ होना जरूरी है — जिसे <strong>Fire Triangle (अग्नि त्रिकोण)</strong> कहते हैं: <strong>1. Fuel (ईंधन) + 2. Heat (ऊष्मा/प्रज्वलन तापमान) + 3. Oxygen (ऑक्सीजन)</strong>। आधुनिक अग्नि विज्ञान में चौथा तत्व <strong>Chemical Chain Reaction</strong> जोड़कर इसे <strong>Fire Tetrahedron</strong> कहा जाता है।</p>${window.ITI_DIAGRAMS.fire_triangle_extinguisher}<div class="callout formula"><div class="callout-title">🔥 आग बुझाने के 3 मुख्य सिद्धांत (इनमें से कोई भी 1 तत्व तोड़ें)</div><ul><li><strong>1. Cooling (ठंडा करना — Heat हटाना):</strong> पानी की बौछार से ईंधन का तापमान उसके इग्निशन पॉइंट से नीचे लाना।</li><li><strong>2. Starving (भूखा मारना — Fuel हटाना):</strong> आग के पास से ज्वलनशील सामान हटा देना या गैस सिलेंडर का वाल्व बंद कर देना।</li><li><strong>3. Smothering (दम घोंटना — Oxygen रोकना):</strong> झाग (Foam), CO₂ गैस, सूखी रेत या फायर ब्लैंकेट से आग को ढँककर ऑक्सीजन की सप्लाई काट देना।</li></ul></div>
          `
        },
        {
          heading: "Fire Classes (A, B, C, D, F), Extinguisher चयन व PASS विधि",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_fire_equipment.png" alt="NIMI चित्र (Ex. 1.4.56): वर्कशॉप/वेल्डिंग क्षेत्र में Fire Extinguishers व रेत/पानी की बाल्टियाँ हमेशा तैयार रखना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_fire_equipment.png', 'NIMI चित्र (Ex. 1.4.56): वर्कशॉप/वेल्डिंग क्षेत्र में Fire Extinguishers व रेत/पानी की बाल्टियाँ हमेशा तैयार रखना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.56): वर्कशॉप/वेल्डिंग क्षेत्र में Fire Extinguishers व रेत/पानी की बाल्टियाँ हमेशा तैयार रखना</div></div><div class="table-wrap"><table><thead><tr><th>Fire Class</th><th>ईंधन (Fuel) के उदाहरण</th><th>सही Extinguisher व चेतावनी</th></tr></thead><tbody><tr><td><strong>Class A</strong></td><td>सामान्य ठोस पदार्थ: लकड़ी, कागज, कपड़ा, जूट, रबर</td><td><strong>Water-filled (Cooling)</strong>, Foam, ABC Dry Powder।</td></tr><tr><td><strong>Class B</strong></td><td>ज्वलनशील तरल व पिघलने वाले ठोस: पेट्रोल, डीजल, तेल, ग्रीस, पेंट</td><td><strong>Foam</strong> (Smothering), CO₂, DCP — <em>पानी कभी न डालें, तेल पानी के ऊपर तैरकर आग फैलाएगा!</em></td></tr><tr><td><strong>Class C</strong></td><td>ज्वलनशील गैसें: LPG, CNG, प्रोपेन, मीथेन, एसिटिलीन</td><td><strong>Dry Chemical Powder (DCP)</strong>, CO₂ (सबसे पहले गैस सप्लाई वाल्व बंद करें — Starving!)।</td></tr><tr><td><strong>Class D</strong></td><td>ज्वलनशील धातुएँ: मैग्नीशियम, सोडियम, पोटैशियम, एल्युमीनियम चूर्ण</td><td><strong>Special Dry Powder (TEC Powder)</strong> या सूखी रेत — <em>पानी या CO₂ से विस्फोट हो सकता है!</em></td></tr><tr><td><strong>Class F / K</strong></td><td>खाना पकाने के तेल व वसा (Kitchen Oil / Fat)</td><td><strong>Wet Chemical Extinguisher</strong>।</td></tr></tbody></table></div><div class="callout warn"><div class="callout-title">⚠️ Live Electrical Fire, BIS नोट व PASS विधि</div><ul><li><strong>BIS मानक नोट:</strong> भारतीय मानक (IS 15683) में <strong>Class E</strong> का कोई अलग वर्ग नहीं होता।</li><li><strong>बिजली से लगी आग (Live Electrical Fire):</strong> कभी भी Water या Foam न डालें (करंट का झटका लगेगा!) — पहले मेन स्विच काटें और <strong>CO₂ (Carbon Dioxide)</strong>, <strong>Halon / CTC (Carbon Tetrachloride)</strong> या Non-conductive <strong>DCP</strong> का उपयोग करें।</li><li><strong>PASS विधि (अग्निशामक चलाने के 4 कदम):</strong> <strong>P</strong>ull (सेफ्टी पिन खींचें) → <strong>A</strong>im (नोजल से आग की जड़/आधार पर निशाना) → <strong>S</strong>queeze (हैंडल/लीवर दबाएँ) → <strong>S</strong>weep (दाएँ-बाएँ झाड़ू की तरह घुमाएँ)।</li></ul></div>
          `
        }
      ]
    },
    {
      id: "1.5",
      title: "1.5 प्राथमिक चिकित्सा (First Aid), Shock व कचरा पृथक्करण",
      summary: "Golden Hour, 3P & ABC, Electric Shock पर कदम-दर-कदम कार्यवाही, कृत्रिम श्वसन (Schafer's/Silvester's), Electrical Mains व Waste Bin Colour Code।",
      sections: [
        {
          heading: "First Aid के नियम, Golden Hour व कृत्रिम श्वसन (Artificial Respiration)",
          html: `
<p><strong>First Aid (प्राथमिक चिकित्सा):</strong> दुर्घटना होने पर डॉक्टर या एम्बुलेंस पहुँचने से पहले मौके पर दी जाने वाली प्रारंभिक सहायता। दुर्घटना के बाद पहले <strong>30 से 60 मिनट</strong> को <strong>Golden Hour</strong> कहा जाता है क्योंकि इस समय दी गई सही मदद जान बचा सकती है।</p><ul><li><strong>3P of First Aid:</strong> <strong>P</strong>reserve life (जान बचाना) | <strong>P</strong>revent deterioration (हालत बिगड़ने से रोकना) | <strong>P</strong>romote recovery (जल्दी सुधार)।</li><li><strong>ABC नियम:</strong> <strong>A</strong>irway (ठोड़ी ऊपर उठाकर श्वसन मार्ग खोलना) → <strong>B</strong>reathing (छाती हिलना/साँस देखना) → <strong>C</strong>irculation (गर्दन की Carotid या कलाई की नाड़ी जाँचना)।</li></ul><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_firstaid_airway.png" alt="NIMI चित्र (Ex. 1.1.03): ठोड़ी ऊपर उठाकर (Head Tilt–Chin Lift) पीड़ित का श्वसन मार्ग (Airway) खोलना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_firstaid_airway.png', 'NIMI चित्र (Ex. 1.1.03): ठोड़ी ऊपर उठाकर (Head Tilt–Chin Lift) पीड़ित का श्वसन मार्ग (Airway) खोलना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.03): ठोड़ी ऊपर उठाकर (Head Tilt–Chin Lift) पीड़ित का श्वसन मार्ग (Airway) खोलना</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_firstaid_recovery.png" alt="NIMI चित्र: यदि घायल बेहोश है पर साँस चल रही है, तो उसे करवट लिटाकर Recovery Position में रखें" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_firstaid_recovery.png', 'NIMI चित्र: यदि घायल बेहोश है पर साँस चल रही है, तो उसे करवट लिटाकर Recovery Position में रखें')"><div class="diagram-caption">NIMI चित्र: यदि घायल बेहोश है पर साँस चल रही है, तो उसे करवट लिटाकर Recovery Position में रखें</div></div><div class="table-wrap"><table><thead><tr><th>कृत्रिम श्वसन विधि</th><th>पीड़ित की स्थिति व मुख्य उपयोग</th></tr></thead><tbody><tr><td><strong>1. Schafer's Method</strong></td><td>पीड़ित को <strong>पेट के बल (Prone)</strong> लिटाकर पीठ/कमर के निचले हिस्से पर दबाव डाला जाता है (यदि पीठ पर चोट या जलन न हो)।</td></tr><tr><td><strong>2. Silvester's Method</strong></td><td>पीड़ित को <strong>पीठ के बल (Supine)</strong> लिटाकर उसकी बाहों को छाती से ऊपर-नीचे लाया जाता है (जब छाती/पीठ के बजाय अन्य चोट या डूबने के बाद हो)।</td></tr><tr><td><strong>3. Mouth-to-Mouth &amp; CPR</strong></td><td>सबसे तेज व प्रभावी आधुनिक विधि — नाक बंद करके मुँह से हवा फूँकें; दिल की धड़कन न होने पर छाती के बीच <strong>30 बार Compression + 2 बार साँस</strong> (CPR) दें।</td></tr></tbody></table></div>
          `
        },
        {
          heading: "Electric Shock पर कार्यवाही, Electrical Mains व Waste Segregation",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_elec_mains.png" alt="NIMI चित्र (Ex. 1.1.03): Iron Clad Switch Fuse Unit व MCB (ON ऊपर / OFF नीचे) द्वारा आपातकाल में पावर काटना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_elec_mains.png', 'NIMI चित्र (Ex. 1.1.03): Iron Clad Switch Fuse Unit व MCB (ON ऊपर / OFF नीचे) द्वारा आपातकाल में पावर काटना')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.03): Iron Clad Switch Fuse Unit व MCB (ON ऊपर / OFF नीचे) द्वारा आपातकाल में पावर काटना</div></div><div class="callout warn"><div class="callout-title">⚡ बिजली का झटका (Electric Shock) लगने पर तुरंत क्या करें?</div><ol><li><strong>पीड़ित को नंगे हाथ से कभी न छुएँ!</strong></li><li>तुरंत मुख्य पावर स्विच (Main Switch / Sub-Main / MCB को नीचे <strong>OFF</strong>) बंद करें।</li><li>यदि स्विच दूर हो, तो सूखे रबर मैट या सूखी लकड़ी पर खड़े होकर सूखी लकड़ी के डंडे या सूखे कपड़े से पीड़ित को तार से अलग करें।</li><li>बेहोश व्यक्ति को पानी या खाने को कुछ न दें; गले के पास कपड़े ढीले करें; साँस न होने पर तुरंत कृत्रिम श्वसन/CPR शुरू करें और <strong>108 / 112</strong> पर कॉल करें।</li></ol></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_waste_hierarchy.png" alt="NIMI चित्र (Ex. 1.1.04): कचरा प्रबंधन का क्रम (Waste Minimisation सबसे टिकाऊ → Reuse → Recycle → Energy Recovery → Disposal)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_waste_hierarchy.png', 'NIMI चित्र (Ex. 1.1.04): कचरा प्रबंधन का क्रम (Waste Minimisation सबसे टिकाऊ → Reuse → Recycle → Energy Recovery → Disposal)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.04): कचरा प्रबंधन का क्रम (Waste Minimisation सबसे टिकाऊ → Reuse → Recycle → Energy Recovery → Disposal)</div></div><ul><li><strong>Waste Disposal (कचरा निपटान विधियाँ):</strong> Recycling (रीसाइकिलिंग), Composting (जैविक खाद), Landfills (जमीन में दबाना), Incineration (नियंत्रित उच्च तापमान पर जलाना — जिससे कचरे की मात्रा <strong>90%</strong> तक कम हो जाती है)।</li><li><strong>Waste Bin Colour Code (परीक्षा में बहुत पूछा जाता है):</strong> <strong>नीला (Blue)</strong> = कागज (Paper) | <strong>पीला (Yellow)</strong> = प्लास्टिक | <strong>लाल (Red)</strong> = धातु के टुकड़े (Metal Scrap/Chips) | <strong>हरा (Green)</strong> = काँच (Glass) | <strong>काला (Black)</strong> = खाद्य/जैविक कचरा।</li><li><strong>First Aid Box:</strong> Sterile Gauze, पट्टियाँ, Antiseptic (Dettol/Savlon), Burn Gel, कैंची, सेफ्टी पिन, कॉटन, ORS। <em>(बिना डॉक्टर की सलाह वाली खाने की गोलियाँ बॉक्स में नहीं रखनी चाहिए।)</em></li></ul>
          `
        }
      ]
    },
    {
      id: "1.6",
      title: "1.6 सुरक्षा संकेत (Safety Signs — ISO 7010 & IS 9457)",
      summary: "4 मूल श्रेणियाँ बनाम ISO 7010 की 5 श्रेणियाँ, आकार-रंग-% नियम, Prefix कोड (P, W, M, E, F) व NIMI CBT चिह्न पहचान।",
      sections: [
        {
          heading: "सभी मानक सुरक्षा संकेतों की पहचान, आकार, रंग व Prefix नियम",
          html: `
${window.ITI_DIAGRAMS.safety_signs}<p>सुरक्षा संकेत बिना किसी भाषा की बाधा के तुरंत खतरा, मनाही, जरूरी नियम या आपातकालीन रास्ता बता देते हैं। हर वर्ग का निश्चित आकार, पृष्ठभूमि रंग और प्रतिशत नियम होता है:</p><div class="table-wrap"><table><thead><tr><th>संकेत वर्ग</th><th>आकार (Shape)</th><th>रंग व न्यूनतम क्षेत्र नियम</th><th>Prefix</th><th>उदाहरण</th></tr></thead><tbody><tr><td><strong>1. Prohibition (निषेध)</strong></td><td>गोलाकार (Circular)</td><td>सफेद पृष्ठभूमि, लाल बॉर्डर व 45° तिरछी लाल क्रॉस पट्टी, काला प्रतीक (<strong>Red ≥ 35%</strong>)</td><td><strong>P</strong></td><td>No Smoking (P002), पानी से न बुझाएँ, प्रवेश वर्जित</td></tr><tr><td><strong>2. Warning (चेतावनी)</strong></td><td>समबाहु त्रिभुज (Triangular)</td><td>पीली पृष्ठभूमि, काला बॉर्डर व काला प्रतीक (<strong>Yellow ≥ 50%</strong>)</td><td><strong>W</strong></td><td>बिजली का झटका (W012), आग, जहर, ओवरहेड लोड</td></tr><tr><td><strong>3. Mandatory (अनिवार्य)</strong></td><td>गोलाकार (Circular)</td><td>ठोस नीली पृष्ठभूमि पर सफेद प्रतीक (<strong>Blue ≥ 50%</strong>)</td><td><strong>M</strong></td><td>हेलमेट, चश्मा (M004), दस्ताने, ईयर मफ, मास्क पहनें</td></tr><tr><td><strong>4. Safe Condition / Information</strong></td><td>वर्गाकार / आयताकार</td><td>हरी पृष्ठभूमि पर सफेद प्रतीक (<strong>Green ≥ 50%</strong>)</td><td><strong>E</strong></td><td>Emergency Exit (E001), First Aid (E003), Eye Wash</td></tr><tr><td><strong>5. Fire Equipment (ISO 7010)</strong></td><td>वर्गाकार / आयताकार</td><td>लाल पृष्ठभूमि पर सफेद प्रतीक (<strong>Red ≥ 50%</strong>)</td><td><strong>F</strong></td><td>Fire Extinguisher (F001), Fire Hose, Alarm</td></tr></tbody></table></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_signs_prohibition.png" alt="NIMI चित्र (Ex. 1.1.06): प्रमुख Prohibition Signs (धूम्रपान निषेध, पानी से आग न बुझाएँ, पैदल चलना मना)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_signs_prohibition.png', 'NIMI चित्र (Ex. 1.1.06): प्रमुख Prohibition Signs (धूम्रपान निषेध, पानी से आग न बुझाएँ, पैदल चलना मना)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.06): प्रमुख Prohibition Signs (धूम्रपान निषेध, पानी से आग न बुझाएँ, पैदल चलना मना)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_signs_mandatory.png" alt="NIMI चित्र: 9 प्रमुख Mandatory Signs (Head, Eye, Hearing, Foot, Hand, Respirator, Harness, Guard, Wash Hand)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_signs_mandatory.png', 'NIMI चित्र: 9 प्रमुख Mandatory Signs (Head, Eye, Hearing, Foot, Hand, Respirator, Harness, Guard, Wash Hand)')"><div class="diagram-caption">NIMI चित्र: 9 प्रमुख Mandatory Signs (Head, Eye, Hearing, Foot, Hand, Respirator, Harness, Guard, Wash Hand)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_signs_warning.png" alt="NIMI चित्र: 12 प्रमुख Warning Signs (Fire, Electric Shock, Toxic, Corrosive, Radiation, Laser, Explosion, Overhead Load आदि)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_signs_warning.png', 'NIMI चित्र: 12 प्रमुख Warning Signs (Fire, Electric Shock, Toxic, Corrosive, Radiation, Laser, Explosion, Overhead Load आदि)')"><div class="diagram-caption">NIMI चित्र: 12 प्रमुख Warning Signs (Fire, Electric Shock, Toxic, Corrosive, Radiation, Laser, Explosion, Overhead Load आदि)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q87.png" alt="NIMI CBT PYQ (Q87): इस त्रिभुजाकार Warning Sign को पहचानें — उत्तर: Risk of Fire (आग का खतरा)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q87.png', 'NIMI CBT PYQ (Q87): इस त्रिभुजाकार Warning Sign को पहचानें — उत्तर: Risk of Fire (आग का खतरा)')"><div class="diagram-caption">NIMI CBT PYQ (Q87): इस त्रिभुजाकार Warning Sign को पहचानें — उत्तर: Risk of Fire (आग का खतरा)</div></div><div class="callout exam"><div class="callout-title">🎯 NIMI CBT ट्रिक व 4 बनाम 5 श्रेणियाँ</div><strong>गोल + लाल क्रॉस</strong> = मना है | <strong>त्रिभुज + पीला</strong> = खतरा | <strong>गोल + नीला</strong> = जरूर पहनें | <strong>चौकोर + हरा</strong> = बचाव/फर्स्ट एड | <strong>चौकोर + लाल</strong> = आग का सामान।<br/><strong>परीक्षा सावधानी:</strong> NIMI टेक्स्टबुक (Ex. 1.1.06) में बुनियादी सुरक्षा संकेतों की <strong>4 श्रेणियाँ</strong> (Prohibition, Mandatory, Warning, Information) पढ़ाई जाती हैं, जबकि अंतर्राष्ट्रीय ISO 7010 मानक में <strong>Fire Equipment (5वीं श्रेणी)</strong> अलग है।</div>
          `
        }
      ]
    },
    {
      id: "1.7",
      title: "1.7 5S सिद्धांत, LOTO, Hand Tool Safety व Material Handling",
      summary: "जापानी 5S (Seiri→Shitsuke), LOTO ('One Person, One Lock'), Mushroom Chisel / File Tang सुरक्षा और सही वजन उठाने की तकनीक।",
      sections: [
        {
          heading: "जापानी 5S कार्यस्थल प्रबंधन (Housekeeping) व LOTO",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_5s_cycle.png" alt="NIMI चित्र (Ex. 1.1.08): जापानी 5S चक्र — Sort, Set in Order, Shine, Standardize, Sustain" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_5s_cycle.png', 'NIMI चित्र (Ex. 1.1.08): जापानी 5S चक्र — Sort, Set in Order, Shine, Standardize, Sustain')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.08): जापानी 5S चक्र — Sort, Set in Order, Shine, Standardize, Sustain</div></div><div class="table-wrap"><table><thead><tr><th>क्रम</th><th>जापानी शब्द</th><th>अंग्रेजी नाम</th><th>अर्थ व वर्कशॉप अभ्यास</th></tr></thead><tbody><tr><td><strong>1S</strong></td><td><strong>Seiri (सेइरी)</strong></td><td>Sort (छँटाई)</td><td>जरूरी और बेकार वस्तुओं को अलग करें; अनावश्यक सामान पर <strong>Red Tag</strong> लगाकर हटाएँ।</td></tr><tr><td><strong>2S</strong></td><td><strong>Seiton (सेइतोन)</strong></td><td>Set in Order (सुव्यवस्था)</td><td><em>"हर वस्तु के लिए एक स्थान और हर वस्तु अपने स्थान पर"</em> — टूल्स के लिए <strong>Shadow Board</strong> व लेबल।</td></tr><tr><td><strong>3S</strong></td><td><strong>Seiso (सेइसो)</strong></td><td>Shine (सफाई)</td><td>मशीन, बेंच व फर्श की रोज़ सफाई और साथ ही लीकेज या खराबी की जाँच।</td></tr><tr><td><strong>4S</strong></td><td><strong>Seiketsu (सेइकेत्सु)</strong></td><td>Standardize (मानकीकरण)</td><td>पहले तीन S को नियमित रखने हेतु चेकलिस्ट, रंग कोड व SOP नियम बनाना।</td></tr><tr><td><strong>5S</strong></td><td><strong>Shitsuke (शित्सुके)</strong></td><td>Sustain (अनुशासन)</td><td>बिना कहे रोज़ाना इन नियमों का पालन करने की आदत और ऑडिट।</td></tr></tbody></table></div><p><strong>LOTO (Lockout / Tagout):</strong> किसी मशीन की मरम्मत या मेंटेनेंस के दौरान उसके मुख्य पावर स्विच/वाल्व को बंद करके उस पर व्यक्तिगत ताला (Lock) और नाम व चेतावनी वाला टैग (Tag) लगाना ताकि कोई अनजाने में मशीन चालू न कर दे। नियम: <strong>"One Person, One Lock"</strong> (एक Lockout Hasp में 6 ताले लगाने के छेद होते हैं)।</p>
          `
        },
        {
          heading: "Hand Tool Safety व सही तरीके से वजन उठाना (Manual Lifting)",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_lifting_wrong.png" alt="NIMI चित्र (Ex. 1.1.09): गलत तरीका (Stoop Lifting) — कमर गोल मोड़कर उठाने से रीढ़ (Spine) पर 6 गुना अधिक तनाव!" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_lifting_wrong.png', 'NIMI चित्र (Ex. 1.1.09): गलत तरीका (Stoop Lifting) — कमर गोल मोड़कर उठाने से रीढ़ (Spine) पर 6 गुना अधिक तनाव!')"><div class="diagram-caption">NIMI चित्र (Ex. 1.1.09): गलत तरीका (Stoop Lifting) — कमर गोल मोड़कर उठाने से रीढ़ (Spine) पर 6 गुना अधिक तनाव!</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_safe_lifting_correct.png" alt="NIMI चित्र: सही तरीका — घुटने मोड़ें, पीठ सीधी रखें, वजन शरीर के पास रखकर टाँगों से उठें" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_safe_lifting_correct.png', 'NIMI चित्र: सही तरीका — घुटने मोड़ें, पीठ सीधी रखें, वजन शरीर के पास रखकर टाँगों से उठें')"><div class="diagram-caption">NIMI चित्र: सही तरीका — घुटने मोड़ें, पीठ सीधी रखें, वजन शरीर के पास रखकर टाँगों से उठें</div></div><ul><li><strong>Mushroom Head Chisel:</strong> बार-बार हथौड़े की चोट से छेनी का ऊपरी सिरा छतरी जैसा (Mushroom) फैल जाता है — इसे उपयोग से पहले ग्राइंड करके चम्फर करें, वरना चोट मारने पर धातु का टुकड़ा टूटकर आँख या हाथ में लग सकता है।</li><li><strong>बिना हैंडल की File न चलाएँ:</strong> फाइल अटकने या फिसलने पर उसका नुकीला <strong>Tang</strong> हथेली में घुस सकता है।</li><li><strong>Hammer Wedge:</strong> हथौड़े के आई-होल में लोहे की <strong>Wedge (फन्नी)</strong> कसी हो और हैंडल तेल-ग्रीस से मुक्त हो।</li><li><strong>Manual Material Handling:</strong> भारी वजन उठाते समय कभी कमर (Back) न झुकाएँ — पैरों के बीच उचित दूरी रखें, <strong>घुटने मोड़कर नीचे बैठें, पीठ सीधी रखें</strong>, सामान को शरीर के करीब पकड़ें और टाँगों की मजबूत मांसपेशियों के सहारे ऊपर उठें।</li><li><strong>Heavy Equipment Moving:</strong> क्रेन/स्लिंग का प्रयोग करते समय स्लिंग में कट/घिसन जाँचें, भार केंद्र (Centre of Gravity) के ऊपर हुक लगाएँ, और रोलर पर लोड ले जाते समय उँगलियाँ नीचे न रखें।</li></ul>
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
  summary: "फिटर के 5 Tool Families, प्रत्येक टूल की धातु (HCS, HSS, Cr-V Steel, Cast Iron), Direct vs Indirect Measuring Tools, Vices, Spanners, Pliers, Screwdrivers, Tap Wrenches व देखभाल नियम।",
  sections: [
    {
      heading: "2.1 Fitter Tools परिचय व मुख्य धातुएँ (Materials)",
      html: `
<div class="callout exam"><div class="callout-title">🎯 Exam Capsule: किस औज़ार की कौन-सी धातु?</div><ul><li><strong>Cutting &amp; Marking Tools (File, Chisel, Hacksaw Blade, Scriber, Punch):</strong> <strong>High Carbon Steel (HCS)</strong> / Tool Steel (H&amp;T)</li><li><strong>Twist Drill, Reamer, Lathe Bit:</strong> <strong>High Speed Steel (HSS 18-4-1)</strong> — 600°C गर्मी में भी धार बनी रहती है</li><li><strong>Spanners, Wrenches, Allen Key, Hammer Head:</strong> <strong>Chrome Vanadium Steel / Drop-forged Carbon Steel</strong></li><li><strong>Bench Vice Body, Surface Plate, Angle Plate:</strong> <strong>Close-grained Cast Iron (ढलवाँ लोहा)</strong> — कंपन सोखता है</li></ul></div><div class="callout tip"><strong>3-Step Workflow:</strong> 1. Measure &amp; Mark → 2. Hold &amp; Cut → 3. Check &amp; Assemble। कटिंग टूल्स को <strong>Hardening</strong> के बाद <strong>Tempering</strong> इसलिए करते हैं ताकि भंगुरता (Brittleness) कम हो।</div>
      `
    },
    {
      heading: "2.2 कार्य के आधार पर फिटर औज़ारों की 5 श्रेणियाँ",
      html: `
<div class="table-wrap"><table><thead><tr><th>श्रेणी (Tool Family)</th><th>मुख्य कार्य</th><th>प्रमुख उदाहरण</th></tr></thead><tbody><tr><td><strong>1. Measuring &amp; Marking</strong></td><td>माप लेना (Direct/Indirect), 90° जाँचना, निशान लगाना</td><td>Steel Rule, Calipers, Jenny Caliper, Try Square, Scriber, Punch (30°/60°/90°)</td></tr><tr><td><strong>2. Holding &amp; Supporting</strong></td><td>जॉब को मज़बूती से पकड़ना व सहारा देना</td><td>Bench Vice, Pipe Vice, Hand Vice, Pin Vice, Toolmaker's Vice, C-Clamp, V-Block</td></tr><tr><td><strong>3. Cutting &amp; Finishing</strong></td><td>धातु काटना, छीलना, छेद करना, थ्रेड व सतह चिकनी करना</td><td>Hacksaw, File, Chisel, Drill, Reamer, Tap &amp; Die, Scraper</td></tr><tr><td><strong>4. Striking &amp; Fastening</strong></td><td>चोट मारना व नट-बोल्ट/स्क्रू कसना-खोलना</td><td>Ball/Cross/Straight Peen Hammer, Mallet, Spanners, Allen Key, Pliers, Screwdriver</td></tr><tr><td><strong>5. Precision Instruments</strong></td><td>0.02 mm से 0.001 mm तक सूक्ष्म माप व जाँच</td><td>Vernier Caliper, Micrometer, Bevel Protractor, Dial Test Indicator</td></tr></tbody></table></div>
      `
    },
    {
      heading: "2.3 Holding, Spanners, Pliers व Screwdrivers Quick-ID",
      html: `
${window.ITI_DIAGRAMS.spanners_pliers_guide}<div class="table-wrap"><table><thead><tr><th>टूल का नाम</th><th>मुख्य पहचान / मानक / विशेष नियम</th></tr></thead><tbody><tr><td><strong>Bench Vice</strong></td><td>साइज = <strong>जबड़ों की चौड़ाई (Width of Jaws)</strong>; फिनिश जॉब हेतु <strong>Aluminium Soft Jaws</strong>।</td></tr><tr><td><strong>Pin / Hand / Pipe Vice</strong></td><td><strong>Pin Vice:</strong> Collet चक (पतले तार/पिन) | <strong>Hand Vice:</strong> Wing Nut (छोटे स्क्रू/रिवेट) | <strong>Pipe Vice:</strong> 4-बिंदु V-जबड़े।</td></tr><tr><td><strong>Open-Ended Spanner</strong></td><td>सिरे अक्ष से <strong>15° कोण</strong> पर झुके; हमेशा <strong>अपनी ओर खींचें (Pull)</strong>।</td></tr><tr><td><strong>Ring Spanner</strong></td><td><strong>12-Point (Bi-Hex)</strong> ग्रिप — नट फिसलता नहीं व कोने सुरक्षित रहते हैं।</td></tr><tr><td><strong>Adjustable Spanner</strong></td><td>बल हमेशा <strong>Fixed Jaw (स्थिर जबड़े)</strong> की दिशा में लगाएँ।</td></tr><tr><td><strong>Allen Key &amp; Tap Wrench</strong></td><td>Allen Key = 6-कोना L-रेंच (Socket Head Screw) | Tap Wrench = Bar, T-Handle, Solid।</td></tr><tr><td><strong>Pliers &amp; Screwdriver</strong></td><td>Circlip Plier (Internal/External लॉक रिंग) | Screwdriver साइज = <strong>Blade की लंबाई व Tip की चौड़ाई</strong>।</td></tr></tbody></table></div>
      `
    },
    {
      heading: "2.4 औजारों की देखभाल, 5S भंडारण और सुरक्षा नियम",
      html: `
<div class="callout warn"><div class="callout-title">⚠️ 5 सुनहरे रखरखाव नियम (Exam Top Points)</div><ol><li><strong>अलग भंडारण:</strong> Precision Tools (Vernier, Micrometer) को File/Hammer के साथ न रखें; लंबे समय तक रखने में <strong>Acid-free Oil / Vaseline</strong> लगाएँ।</li><li><strong>No Cheater Bar:</strong> Spanner या Allen Key के पीछे पाइप फँसाकर टॉर्क न बढ़ाएँ।</li><li><strong>Hammer Wedge:</strong> हथौड़े में तिरछी <strong>Wedge</strong> कसी हो और हैंडल तेल-मुक्त हो।</li><li><strong>Grinding में Quenching:</strong> HCS छेनी/स्क्राइबर को ग्राइंड करते समय नीला होने से बचाने हेतु बार-बार पानी में ठंडा करें (वरना Temper उड़ जाएगा)।</li><li><strong>File Card:</strong> रेती के दाँतों से चिप्स साफ करने हेतु <strong>File Card</strong> प्रयोग करें; बिना हैंडल फाइल न चलाएँ।</li></ol></div>
      `
    }
  ],
  subSections: [
    {
      id: "2.1",
      title: "2.1 Fitter Tools परिचय व धातु (Materials & Heat Treatment)",
      summary: "फिटर वर्कशॉप में Hand Tools का महत्व, सही टूल चयन, Hardening/Tempering तथा सभी प्रमुख टूल्स की धातु तालिका।",
      sections: [
        {
          heading: "फिटर वर्कशॉप में Hand Tools का महत्व व 3-चरणीय कार्यप्रणाली",
          html: `
<p><strong>Fitter (फ़िटर)</strong> का मुख्य कार्य धातु के पुर्जों को ड्राइंग के अनुसार मापकर, निशान लगाकर, काटकर, घिसकर (Filing), ड्रिल व टैपिंग करके आपस में सटीकता से जोड़ना (Fit करना) है। आधुनिक CNC मशीनों के दौर में भी मार्किंग, असेंबली, ट्रायल फिटिंग और मशीन मेंटेनेंस के लगभग <strong>75% कार्य</strong> हस्त औज़ारों (Hand Tools) से ही पूरे होते हैं।</p><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/basic_fitting_tools.jpg" alt="चित्र: फिटर के प्रमुख बुनियादी औज़ार — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer के भाग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/basic_fitting_tools.jpg', 'चित्र: फिटर के प्रमुख बुनियादी औज़ार — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer के भाग')"><div class="diagram-caption">चित्र: फिटर के प्रमुख बुनियादी औज़ार — Metal File, Hacksaw Frame, Cold Chisel Tips व Ball Peen Hammer के भाग</div></div><ul><li><strong>फिटर का 3-चरणीय Workflow:</strong> <strong>1. Measure &amp; Mark</strong> (मापो और निशान लगाओ) → <strong>2. Hold &amp; Cut/File</strong> (मज़बूती से पकड़ो और काटो/घिसो) → <strong>3. Check &amp; Assemble</strong> (दुबारा जाँचो और फिट करो)।</li><li><strong>Hardening व Tempering क्यों जरूरी है?</strong> कोई भी कटिंग टूल (File, Chisel, Drill) धातु को तभी काट सकता है जब वह जॉब से अधिक कठोर हो। स्टील को <strong>Hardening</strong> (गर्म करके अचानक ठंडा करना) करने से वह बहुत कठोर तो हो जाता है, पर काँच जैसा भंगुर (Brittle) बन जाता है। इसलिए झटके से टूटने से बचाने हेतु तुरंत बाद <strong>Tempering</strong> की जाती है (भंगुरता कम करने और Toughness बढ़ाने हेतु)।</li></ul>
          `
        },
        {
          heading: "किस औज़ार की कौन-सी धातु? (CBT Exam Guarantee Table)",
          html: `
<div class="table-wrap"><table><thead><tr><th>औज़ार (Tool)</th><th>धातु (Material)</th><th>तकनीकी कारण (क्यों यही धातु?)</th></tr></thead><tbody><tr><td><strong>File, Cold Chisel, Hacksaw Blade, Scriber, Punch</strong></td><td><strong>High Carbon Steel (HCS)</strong> / Tool Steel</td><td>0.7%–1.5% कार्बन होने से आसानी से Harden व Temper होकर तेज धार बनाए रखता है।</td></tr><tr><td><strong>Twist Drill, Reamer, Milling Cutter, Lathe Bit</strong></td><td><strong>High Speed Steel (HSS 18-4-1)</strong></td><td>तेज़ रफ्तार कटिंग से उत्पन्न <strong>600°C</strong> तापमान पर भी अपनी कठोरता (Red Hardness) नहीं खोता।</td></tr><tr><td><strong>Spanners, Ring Wrenches, Allen Key</strong></td><td><strong>Chrome Vanadium Steel</strong> (Drop-forged)</td><td>अत्यधिक Torque व शॉक लोड झेलती है; आसानी से मुड़ती या चटकती नहीं।</td></tr><tr><td><strong>Bench Vice Body, Surface Plate, Angle Plate</strong></td><td><strong>Close-grained Cast Iron</strong></td><td>कंपन (Vibration) सोखती है, घिसावट कम होती है और भारी दबाव में आकार नहीं बदलता।</td></tr><tr><td><strong>Hammer Head / Mallet</strong></td><td>Drop-forged Carbon Steel / Wood-Rawhide</td><td>हैमर का Face व Pein Case-hardened, बीच का Cheek नरम (Soft) ताकि झटका सह सके; Mallet (शीट मेटल हेतु) लकड़ी/रॉहाइड का।</td></tr></tbody></table></div><div class="callout warn"><div class="callout-title">⚠️ Grinding सावधानी (Quenching)</div><p>जब भी <strong>High Carbon Steel (HCS)</strong> की छेनी, स्क्राइबर या पंच को ग्राइंडिंग व्हील पर तेज करें, तो उसे बार-बार पानी में डुबोकर (Quench) ठंडा करते रहें। यदि टिप नीली पड़ गई, तो उसका <strong>Temper उड़ जाता है</strong> और धातु नरम होकर तुरंत कुंद (Blunt) हो जाएगी।</p></div>
          `
        }
      ]
    },
    {
      id: "2.2",
      title: "2.2 कार्य के आधार पर 5 मुख्य श्रेणियाँ व Direct/Indirect अंतर",
      summary: "Measuring/Marking, Holding, Cutting, Striking/Fastening और Precision Tools की पहचान, Calipers (Firm vs Spring), Jenny Caliper व Punches।",
      sections: [
        {
          heading: "फिटर औज़ारों के 5 मुख्य परिवार (5 Tool Families)",
          html: `
<div class="table-wrap"><table><thead><tr><th>श्रेणी (Family)</th><th>मुख्य काम</th><th>प्रमुख उदाहरण</th></tr></thead><tbody><tr><td><strong>1. Measuring &amp; Marking</strong></td><td>लंबाई मापना, 90° जाँचना, जॉब पर लेआउट लाइन व केंद्र बिंदु बनाना</td><td>Steel Rule, Inside/Outside Calipers, Jenny Caliper, Divider, Try Square, Scriber (12°–15°), Punches (30°/60°/90°)</td></tr><tr><td><strong>2. Holding &amp; Supporting</strong></td><td>फाइलिंग, चिपिंग, ड्रिलिंग या हैक्सॉइंग के समय जॉब को पकड़ना</td><td>Bench Vice, Quick Release Vice, Pipe Vice, Hand Vice, Pin Vice, Toolmaker's Vice, C-Clamp, V-Block</td></tr><tr><td><strong>3. Cutting &amp; Finishing</strong></td><td>अतिरिक्त धातु हटाना, काटना, छेद बनाना, थ्रेड काटना व सतह स्क्रैप करना</td><td>Hacksaw, File, Cold Chisel, Twist Drill, Reamer, Tap &amp; Die, Scraper</td></tr><tr><td><strong>4. Striking &amp; Fastening</strong></td><td>चोट मारना व नट-बोल्ट/स्क्रू कसना-खोलना</td><td>Ball/Cross/Straight Peen Hammer, Mallet, Open/Ring/Adjustable Spanner, Allen Key, Pliers, Screwdriver</td></tr><tr><td><strong>5. Precision Instruments</strong></td><td>0.02 mm से 0.001 mm तक सूक्ष्म व सटीक मापन</td><td>Vernier Caliper, Outside/Depth/Inside Micrometer, Vernier Bevel Protractor, Dial Test Indicator</td></tr></tbody></table></div>
          `
        },
        {
          heading: "Direct vs Indirect Measuring Tools, Calipers व Punches",
          html: `
<ul><li><strong>Direct Measuring Tools (प्रत्यक्ष मापी):</strong> जिन पर खुद स्केल (Graduations) अंकित होता है और माप सीधे पढ़ी जाती है — जैसे <em>Steel Rule, Vernier Caliper, Micrometer, Bevel Protractor</em>।</li><li><strong>Indirect Measuring Tools (अप्रत्यक्ष मापी):</strong> जिन पर कोई स्केल नहीं होता — पहले ये अपनी टाँगों (Legs) से जॉब का माप उठाते हैं, फिर Steel Rule पर रखकर पढ़ा जाता है — जैसे <em>Outside Caliper, Inside Caliper, Jenny (Odd-leg) Caliper</em> (सामान्य सटीकता ≈ <strong>0.5 mm</strong>)।</li><li><strong>Firm Joint vs Spring Joint Caliper:</strong> Firm Joint में टाँगें केवल Rivet के घर्षण से टिकती हैं (लकड़ी की सतह पर हल्का ठोककर सेट करते हैं); <strong>Spring Joint Caliper</strong> में ऊपर स्प्रिंग व Adjusting Nut लगा होता है जिससे बारीक व तेज सेटिंग होती है।</li><li><strong>Jenny / Odd-leg / Hermaphrodite Caliper:</strong> इसकी एक टाँग सीधी व नोंकदार और दूसरी अंदर की ओर मुड़ी (Bent/Heel) होती है — उपयोग: <strong>गोल छड़ का केंद्र (Centre) निकालने</strong> और किनारों के समानांतर रेखाएँ खींचने हेतु।</li><li><strong>Marking Punches (HCS):</strong> <strong>Prick Punch (30°)</strong> = डिवाइडर की नोक बैठाने हेतु हल्के निशान | <strong>Dot Punch (60°)</strong> = गवाह निशान (Witness Marks) हेतु | <strong>Centre Punch (90°)</strong> = ड्रिल बिट को केंद्र में बैठाने हेतु चौड़ा निशान।</li></ul><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_calipers_firm_spring.png" alt="NIMI चित्र (Ex. 1.2.13): (a) Firm Joint Caliper व (b) Spring Joint Caliper (Size Pivot से Tip तक मापा जाता है)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_calipers_firm_spring.png', 'NIMI चित्र (Ex. 1.2.13): (a) Firm Joint Caliper व (b) Spring Joint Caliper (Size Pivot से Tip तक मापा जाता है)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.13): (a) Firm Joint Caliper व (b) Spring Joint Caliper (Size Pivot से Tip तक मापा जाता है)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_calipers_inside_outside.png" alt="NIMI चित्र: Inside Caliper (आंतरिक स्लॉट/बोर मापन) व Outside Caliper (बाहरी व्यास/मोटाई मापन)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_calipers_inside_outside.png', 'NIMI चित्र: Inside Caliper (आंतरिक स्लॉट/बोर मापन) व Outside Caliper (बाहरी व्यास/मोटाई मापन)')"><div class="diagram-caption">NIMI चित्र: Inside Caliper (आंतरिक स्लॉट/बोर मापन) व Outside Caliper (बाहरी व्यास/मोटाई मापन)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_jenny_caliper.png" alt="NIMI चित्र: Jenny / Odd-leg Caliper द्वारा गोल छड़ का केंद्र (Centre) निकालना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_jenny_caliper.png', 'NIMI चित्र: Jenny / Odd-leg Caliper द्वारा गोल छड़ का केंद्र (Centre) निकालना')"><div class="diagram-caption">NIMI चित्र: Jenny / Odd-leg Caliper द्वारा गोल छड़ का केंद्र (Centre) निकालना</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_punches_marking.png" alt="NIMI चित्र (Ex. 1.2.14): Centre Punch (90°), Prick Punch (30°) व Dot Punch (60°)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_punches_marking.png', 'NIMI चित्र (Ex. 1.2.14): Centre Punch (90°), Prick Punch (30°) व Dot Punch (60°)')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.14): Centre Punch (90°), Prick Punch (30°) व Dot Punch (60°)</div></div>
          `
        }
      ]
    },
    {
      id: "2.3",
      title: "2.3 Holding (Vices), Spanners, Allen Key, Pliers & Screwdrivers",
      summary: "Bench/Pin/Hand/Pipe Vice, Soft Jaws, Open-end (15°) vs Ring (12-pt) vs Adjustable Spanner, Allen Key, Tap Wrenches, Pliers व Screwdriver।",
      sections: [
        {
          heading: "वर्कशॉप के प्रमुख Vices व Soft Jaws (Vice Clamps)",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_bench_vice_parts.png" alt="NIMI चित्र (Ex. 1.2.15): Bench Vice के मुख्य भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Spindle, Handle, Box-Nut" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_bench_vice_parts.png', 'NIMI चित्र (Ex. 1.2.15): Bench Vice के मुख्य भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Spindle, Handle, Box-Nut')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.15): Bench Vice के मुख्य भाग — Fixed Jaw, Movable Jaw, Hard Jaws, Spindle, Handle, Box-Nut</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_vice_soft_jaws.png" alt="NIMI चित्र: Vice Clamps / Aluminium Soft Jaws — फिनिश जॉब को खरोंच से बचाने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_vice_soft_jaws.png', 'NIMI चित्र: Vice Clamps / Aluminium Soft Jaws — फिनिश जॉब को खरोंच से बचाने हेतु')"><div class="diagram-caption">NIMI चित्र: Vice Clamps / Aluminium Soft Jaws — फिनिश जॉब को खरोंच से बचाने हेतु</div></div><ul><li><strong>Bench Vice (Engineer's Vice):</strong> Cast Iron या Cast Steel की बॉडी; साइज <strong>जबड़ों की चौड़ाई (Width of Jaws, जैसे 150 mm)</strong> से बताया जाता है। फिनिश की हुई सतह को दाँतों के निशान से बचाने हेतु जबड़ों पर <strong>Aluminium / Copper के Soft Jaws (Vice Clamps)</strong> चढ़ाते हैं।</li><li><strong>Quick Releasing Vice:</strong> मूवेबल जबड़े के सामने लगे Trigger को दबाते ही नट स्क्रू से अलग हो जाता है और जबड़ा तुरंत खुल/बंद हो जाता है (समय की बचत)।</li><li><strong>Pipe Vice:</strong> गोल पाइप व छड़ काटने/थ्रेडिंग हेतु — इसके V-आकार के दाँतेदार जबड़े पाइप को <strong>4 बिंदुओं (Four Points)</strong> पर कसते हैं।</li><li><strong>Hand Vice:</strong> छोटे स्क्रू, रिवेट, चाबी आदि पकड़ने हेतु (Wing Nut से कसता है; लंबाई 125–150 mm)।</li><li><strong>Pin Vice:</strong> पेंसिल जैसा छोटा वाइस जिसके आगे <strong>Collet Chuck</strong> होता है — अत्यधिक पतले तार, पिन या छोटे ड्रिल पकड़ने हेतु।</li><li><strong>Toolmaker's Vice &amp; Leg Vice:</strong> Toolmaker's Vice (Mild Steel) सरफेस प्लेट पर छोटे सटीक जॉब की मार्किंग/ड्रिलिंग हेतु; Leg Vice (Mild Steel) फोर्ज शॉप में भारी हैमरिंग सहने हेतु।</li></ul><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_vice_pipe.png" alt="NIMI चित्र (Ex. 1.2.16): Pipe Vice — गोल पाइप को 4 बिंदुओं पर जकड़ने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_vice_pipe.png', 'NIMI चित्र (Ex. 1.2.16): Pipe Vice — गोल पाइप को 4 बिंदुओं पर जकड़ने हेतु')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.16): Pipe Vice — गोल पाइप को 4 बिंदुओं पर जकड़ने हेतु</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q40.png" alt="NIMI CBT PYQ (Q40): Wing Nut वाले इस वाइस को पहचानें — उत्तर: Hand Vice (हैण्ड वाइस)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q40.png', 'NIMI CBT PYQ (Q40): Wing Nut वाले इस वाइस को पहचानें — उत्तर: Hand Vice (हैण्ड वाइस)')"><div class="diagram-caption">NIMI CBT PYQ (Q40): Wing Nut वाले इस वाइस को पहचानें — उत्तर: Hand Vice (हैण्ड वाइस)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q216.png" alt="NIMI CBT PYQ (Q216): Collet चक वाले इस पतले वाइस को पहचानें — उत्तर: Pin Vice (पिन वाइस)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q216.png', 'NIMI CBT PYQ (Q216): Collet चक वाले इस पतले वाइस को पहचानें — उत्तर: Pin Vice (पिन वाइस)')"><div class="diagram-caption">NIMI CBT PYQ (Q216): Collet चक वाले इस पतले वाइस को पहचानें — उत्तर: Pin Vice (पिन वाइस)</div></div>
          `
        },
        {
          heading: "Spanners, Allen Key, Tap Wrenches, Pliers, Tongs व Screwdriver",
          html: `
${window.ITI_DIAGRAMS.spanners_pliers_guide}<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_spanner_double_end.png" alt="NIMI चित्र (Ex. 1.4.57): Double-Ended Spanner व नट के अनुसार सही साइज के पाने का प्रयोग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_spanner_double_end.png', 'NIMI चित्र (Ex. 1.4.57): Double-Ended Spanner व नट के अनुसार सही साइज के पाने का प्रयोग')"><div class="diagram-caption">NIMI चित्र (Ex. 1.4.57): Double-Ended Spanner व नट के अनुसार सही साइज के पाने का प्रयोग</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_tap_wrench_t.png" alt="NIMI चित्र (Ex. 1.5.70): (Fig 2) T-Handle Tap Wrench व (Fig 3) Solid Type Tap Wrench" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_tap_wrench_t.png', 'NIMI चित्र (Ex. 1.5.70): (Fig 2) T-Handle Tap Wrench व (Fig 3) Solid Type Tap Wrench')"><div class="diagram-caption">NIMI चित्र (Ex. 1.5.70): (Fig 2) T-Handle Tap Wrench व (Fig 3) Solid Type Tap Wrench</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_tongs.png" alt="NIMI चित्र: Tongs (सँड़सी) — गर्म या तेज किनारों वाले जॉब पकड़ने हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_tongs.png', 'NIMI चित्र: Tongs (सँड़सी) — गर्म या तेज किनारों वाले जॉब पकड़ने हेतु')"><div class="diagram-caption">NIMI चित्र: Tongs (सँड़सी) — गर्म या तेज किनारों वाले जॉब पकड़ने हेतु</div></div><div class="table-wrap"><table><thead><tr><th>औज़ार</th><th>बनावट व सही उपयोग का नियम</th></tr></thead><tbody><tr><td><strong>Open-Ended Spanner</strong></td><td>Chrome Vanadium Steel; जबड़ों का अक्ष से झुकाव <strong>15°</strong> होता है ताकि तंग जगह में पाना पलटकर (Flip) घुमाया जा सके। हमेशा <strong>अपनी ओर खींचें (Pull, Don't Push)</strong>।</td></tr><tr><td><strong>Ring Spanner</strong></td><td>नट के 6 सिरों को <strong>12 बिंदुओं (Bi-Hexagonal)</strong> से पूरी तरह घेरता है — सबसे कम फिसलता है, नट के कोने गोल नहीं होते और अधिकतम टॉर्क मिलता है।</td></tr><tr><td><strong>Adjustable Spanner</strong></td><td>Knurled Worm Screw से जबड़े का खुलना बदलता है; जोर हमेशा <strong>Fixed Jaw (स्थिर जबड़े)</strong> की दिशा में लगाएँ वरना मूवेबल जबड़ा टूट या ढीला हो सकता है!</td></tr><tr><td><strong>Pipe Wrench (Stillson)</strong></td><td>गोल पाइप व फिटिंग घुमाने हेतु (इसके दाँतेदार जबड़े कसते समय पाइप को खुद काटकर पकड़ बनाते हैं — फिनिश नट-बोल्ट पर कभी न लगाएँ!)।</td></tr><tr><td><strong>Allen Key (Hex Wrench)</strong></td><td>L-आकार की षट्कोणीय (Hexagonal) छड़ (Chrome Vanadium Steel) — <strong>Socket Head Cap Screws / Grub Screws</strong> कसने-खोलने हेतु।</td></tr><tr><td><strong>Tap Wrenches</strong></td><td>थ्रेडिंग के लिए Tap को घुमाने हेतु — <strong>Bar Type</strong> (खुली जगह), <strong>T-Handle</strong> (सँकरी व गहरी जगह), <strong>Solid Type</strong> (निश्चित साइज, ज्यादा टॉर्क से टैप टूटने से बचाता है)।</td></tr><tr><td><strong>Pliers (प्लायर)</strong></td><td><strong>Combination Plier:</strong> तार पकड़ने व काटने; <strong>Long Nose Plier:</strong> संकरी जगह व छोटे तार; <strong>Circlip Plier:</strong> Internal/External लॉक रिंग निकालने व लगाने हेतु।</td></tr><tr><td><strong>Screwdriver (पेचकस)</strong></td><td>साइज <strong>Blade की लंबाई (L) और Tip की चौड़ाई (W)</strong> से निर्दिष्ट होता है। Flat (−) व Phillips (+) मुख्य प्रकार हैं; इलेक्ट्रिकल कार्य में PVC Insulated हैंडल प्रयोग करें।</td></tr></tbody></table></div>
          `
        }
      ]
    },
    {
      id: "2.4",
      title: "2.4 औजारों की देखभाल, रखरखाव व Hammer/File सुरक्षा",
      summary: "Precision vs Cutting Tools भंडारण, Acid-free Oil/Vaseline, Cheater Bar से बचाव, Hammer Wedge नियम व Pein अनुप्रयोग।",
      sections: [
        {
          heading: "हथौड़े (Hammers) के भाग, Wedge नियम व Pein अनुप्रयोग",
          html: `
<div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hammer_parts.png" alt="NIMI चित्र (Ex. 1.2.14): Engineer's Ball Peen Hammer के भाग (Face, Cheek, Eye-hole, Pein, Wedge, Handle)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hammer_parts.png', 'NIMI चित्र (Ex. 1.2.14): Engineer')"><div class="diagram-caption">NIMI चित्र (Ex. 1.2.14): Engineer's Ball Peen Hammer के भाग (Face, Cheek, Eye-hole, Pein, Wedge, Handle)</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_hammer_wedge.png" alt="NIMI चित्र: Hammer के Eye-Hole में Wedge (फन्नी) की सही स्थिति ताकि हेड बाहर न निकले" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_hammer_wedge.png', 'NIMI चित्र: Hammer के Eye-Hole में Wedge (फन्नी) की सही स्थिति ताकि हेड बाहर न निकले')"><div class="diagram-caption">NIMI चित्र: Hammer के Eye-Hole में Wedge (फन्नी) की सही स्थिति ताकि हेड बाहर न निकले</div></div><div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_tool_hammer_applications.png" alt="NIMI चित्र: Hammer Peins का उपयोग — (Fig 5) Ball Pein रिवेटिंग, (Fig 6) Cross Pein धातु फैलाने, (Fig 7) Straight Pein कोनों हेतु" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_tool_hammer_applications.png', 'NIMI चित्र: Hammer Peins का उपयोग — (Fig 5) Ball Pein रिवेटिंग, (Fig 6) Cross Pein धातु फैलाने, (Fig 7) Straight Pein कोनों हेतु')"><div class="diagram-caption">NIMI चित्र: Hammer Peins का उपयोग — (Fig 5) Ball Pein रिवेटिंग, (Fig 6) Cross Pein धातु फैलाने, (Fig 7) Straight Pein कोनों हेतु</div></div><ul><li><strong>Hammer Specification:</strong> वजन (125 g से 750 g; मार्किंग के लिए मानक <strong>250 g</strong>) और <strong>Pein के आकार</strong> (Ball, Cross, Straight Pein) से बताया जाता है।</li><li><strong>Wedge नियम:</strong> हैंडल आई-होल में कसकर बैठे और लकड़ी/लोहे की तिरछी <strong>Wedge (फन्नी)</strong> लगी हो; फेस व हैंडल पर तेल या ग्रीस न लगा हो।</li></ul>
          `
        },
        {
          heading: "औज़ारों के रखरखाव व भंडारण के 5 सुनहरे नियम",
          html: `
<div class="table-wrap"><table><thead><tr><th>गलत अभ्यास (Don't)</th><th>क्या नुकसान होता है?</th><th>सही तरीका (Do)</th></tr></thead><tbody><tr><td><strong>Measuring व Cutting Tools एक साथ रखना</strong></td><td>फाइल/हथौड़े की खरोंच से Steel Rule, Vernier व Micrometer की शुद्धता नष्ट होती है</td><td>Precision Tools को हमेशा अलग मखमली केस/बॉक्स में रखें</td></tr><tr><td><strong>Micrometer / Vernier के जबड़े कसकर बंद करना</strong></td><td>थर्मल विस्तार व धूल से Zero Error व तनाव पैदा होता है</td><td>जबड़ों के बीच 1–2 mm का हल्का गैप छोड़कर स्टोर करें</td></tr><tr><td><strong>Grease लगाकर या बिना साफ किए रखना</strong></td><td>हाथ के पसीने (नमक) से जंग लगता है और ग्रीस धूल चिपकाती है</td><td>सूखे कपड़े से पोंछकर <strong>Acid-free Oil या Petroleum Jelly (Vaseline)</strong> लगाएँ</td></tr><tr><td><strong>Spanner/Allen Key पर Cheater Bar (पाइप) लगाना</strong></td><td>अतिरिक्त लीवर से पाना टूट सकता है या बोल्ट हेड कट सकता है</td><td>सही लंबाई व प्रकार का Spanner/Ring/Socket प्रयोग करें</td></tr><tr><td><strong>File बिना हैंडल चलाना व बिना File Card रखना</strong></td><td>नुकीला Tang हथेली में घुस सकता है; दाँतों में धातु (Pinning) जॉब खुरचती है</td><td>हमेशा मजबूत लकड़ी का हैंडल लगाएँ और <strong>File Card</strong> से साफ करें</td></tr></tbody></table></div><div class="callout exam"><div class="callout-title">🎯 Exam Recap: Vice व Tool Care</div><ul><li>काम न होने पर Bench Vice के जबड़ों में हल्का गैप रखकर हैंडल को <strong>सीधा नीचे (Vertical)</strong> लटकाकर छोड़ें — वाइस के हैंडल पर कभी हथौड़े से चोट न मारें।</li><li>Precision Tools पर लंबे भंडारण हेतु <strong>Acid-free Oil / Vaseline</strong> लगाते हैं, ग्रीस नहीं।</li></ul></div>
          `
        }
      ]
    }
  ]
};

window.ITI_NOTES["tt_3_steel_rule"] = {
  id: "tt_3_steel_rule",
  subject: "Trade Theory (TT)",
  title: "3. Measuring Tools: Steel Rule (स्टील रूल व रेखीय मापन)",
  summary: "सीधा (Direct / Line Measuring) औज़ार: SI/British इकाइयाँ व कन्वर्ज़न, धातु, साइज, Metric (0.5 mm) व British (1/64\") Least Count, 7 प्रमुख प्रकार, Parallax Error और देखभाल।",
  sections: [
    {
      heading: "3.1 परिचय, SI/British इकाइयाँ, धातु व Least Count",
      html: `

        <div class="non-exam-detail">
          <p><strong>Steel Rule</strong> एक <strong>Direct Line Measuring Tool</strong> (सीधा लंबाई मापने का औज़ार) है, जिसका उपयोग साधारण (Non-precision) माप लेने तथा ड्राइंग से जॉब पर सीधे निशान लगाने के लिए किया जाता है।</p>
          <ul>
            <li><strong>SI मूल इकाई व वर्कशॉप इकाई:</strong> अंतर्राष्ट्रीय प्रणाली (SI) में लंबाई की मूल इकाई <strong>Metre (m)</strong> है, लेकिन इंजीनियरिंग व फ़िटर ड्रॉइंग में सभी छोटे-बड़े आयाम हमेशा <strong>Millimetre (mm)</strong> में लिखे जाते हैं (<code>1 m = 1000 mm</code>, <code>1 mm = 1000 µm</code>, <code>1 µm = 0.001 mm</code>)। British प्रणाली में आधार इकाई <strong>Imperial Standard Yard</strong> है (<code>1 inch = 25.4 mm</code>)।</li>
            <li><strong>धातु व फिनिश:</strong> <strong>Spring Steel</strong> (लचीलापन) या <strong>Stainless Steel</strong> (जंग-रोधक); सतह पर <strong>Satin Chrome Finish</strong> ताकि लाइट चमककर आँखों में न लगे (No Glare)।</li>
            <li><strong>मानक साइज:</strong> मुख्यतः <strong>150 mm (6"), 300 mm (12"), 600 mm (24")</strong> व <strong>1000 mm</strong> (NIMI रेंज में 500 mm भी शामिल)।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Steel Rule Least Count व ज़रूरी रूपांतरण (Exam Guarantee!)</div>
          <ul>
            <li><strong>Metric LC:</strong> <strong>0.5 mm</strong> &nbsp;|&nbsp; <strong>British (Inch) LC:</strong> <strong>1/64 inch</strong> (<code>0.015625"</code>)</li>
            <li><strong>त्वरित रूपांतरण:</strong> <code>1" = 25.4 mm</code> | <code>1 mm = 0.03937"</code> | <code>1 m = 39.37"</code> | <code>1° = 60' (मिनट)</code>, <code>1' = 60" (सेकंड)</code></li>
          </ul>
        </div>
        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_steel_rule.png" alt="NIMI चित्र (Ex. 1.2.11): Engineer&#39;s Steel Rule — ऊपर Metric (cm/mm/0.5 mm) व नीचे British (1/64 inch)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_steel_rule.png', 'NIMI चित्र (Ex. 1.2.11): Engineer&#39;s Steel Rule — ऊपर Metric (cm/mm/0.5 mm) व नीचे British (1/64 inch)')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.11): Engineer's Steel Rule — ऊपर Metric (cm/mm/0.5 mm) व नीचे British (1/64 inch)</div></div>
      
      `
    },
    {
      heading: "3.2 Steel Rule के प्रमुख प्रकार (Quick Revision Table)",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>प्रकार</th><th>विशेष बनावट व पहचान</th><th>मुख्य उपयोग (Exam Key Point)</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Standard Engineer's Rule</strong></td><td>Spring / Stainless Steel (150–600 mm)</td><td>सीधी लंबाई मापने व Caliper / Divider पर माप सेट करने हेतु।</td></tr>
              <tr><td><strong>2. Flexible / Full Flexible</strong></td><td>पतली लचीली पत्ती (Tapered end सहित)</td><td>घुमावदार, बेलनाकार या वक्र (Curved) सतहों पर मोड़कर माप हेतु।</td></tr>
              <tr><td><strong>3. Narrow Steel Rule</strong></td><td>चौड़ाई ~<strong>5 mm</strong>, मोटाई <strong>2 mm</strong></td><td>संकरी नालियों (Keyways) व छोटे ब्लाइंड होल की गहराई हेतु।</td></tr>
              <tr><td><strong>4. Short Steel Rule Set</strong></td><td><strong>5 ब्लेड</strong> (1/4", 3/8", 1/2", 3/4", 1") + होल्डर</td><td>Shaper/Miller/Die कार्य में संकरे खाँचे व Shoulder (32nds व 64ths अंकन)।</td></tr>
              <tr><td><strong>5. Tapered End Rule</strong></td><td>2" निशान पर 1/2" चौड़ा → सिरे पर <strong>1/8"</strong></td><td>छोटे छेद, सँकरे स्लॉट व अंदरूनी खाँचों में घुसकर मापने हेतु।</td></tr>
              <tr><td><strong>6. Hook Rule</strong></td><td>0 सिरे पर 90° मुड़ा हुआ हुक</td><td>छिपे किनारे, पाइप के अंदरूनी सिरे व कंधे (Shoulder) से सटीक 0 माप हेतु।</td></tr>
              <tr><td><strong>7. Shrink Rule</strong></td><td>निशान वास्तविक mm/inch से 1%–2% बड़े</td><td><strong>Foundry / Pattern Making</strong> — धातु ठंडी होकर सिकुड़ने के बाद सही साइज मिले।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    },
    {
      heading: "3.3 सही रीडिंग (Parallax Error), Datum Shift व देखभाल",
      html: `

        <div class="non-exam-detail">
          <ul>
            <li><strong>Parallax Error (लंबन त्रुटि):</strong> आँख को निशान के ठीक ऊपर <strong>90° लंबवत (Perpendicular)</strong> न रखकर तिरछा देखने पर 0.5 mm तक की त्रुटि आती है।</li>
            <li><strong>Edgewise &amp; Datum Shift:</strong> रूल को किनारा खड़ा करके (Edgewise) जॉब से सटाकर रखें; यदि 0 सिरा घिस गया हो, तो <code>10 mm (1 cm)</code> से माप शुरू कर अंत में <code>10 mm</code> घटाएँ।</li>
          </ul>
        </div>
        <div class="callout warn">
          <div class="callout-title">⚠️ NIMI सुरक्षा व रखरखाव नियम</div>
          Steel Rule को कभी भी कटिंग टूल्स (File, Chisel, Hacksaw) के साथ मिलाकर न रखें; स्क्रूड्राइवर/स्क्राइबर की तरह प्रयोग न करें; प्रयोग के बाद पोंछकर <strong>पतले तेल की परत (Thin layer of oil)</strong> लगाकर रखें।
        </div>
      
      `
    },
    {
      heading: "3.4 संबद्ध रेखीय औज़ार व Exam Recap",
      html: `

        <div class="non-exam-detail">
          <ul>
            <li><strong>Keyway Seat Rule (Box Section):</strong> 90° L-सेक्शन — गोल शाफ्ट की लंबाई के समानांतर (Parallel) सीधी रेखा खींचने हेतु।</li>
            <li><strong>Steel Tape &amp; Circumference Rule:</strong> लंबी माप (2–5 m) हेतु Floating Hook वाला Steel Tape; शीट मेटल में व्यास से सीधे परिधि (πD) पढ़ने हेतु Circumference Rule।</li>
          </ul>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Recap: Chapter 3 के 5 पक्के प्रश्न</div>
          1. Metric LC = <strong>0.5 mm</strong> | 2. British LC = <strong>1/64"</strong> | 3. Narrow Rule = <strong>5 mm × 2 mm</strong> | 4. Pattern Making = <strong>Shrink Rule</strong> | 5. Parallax से बचाव = <strong>90° सीधा देखना</strong>।
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "3.1",
      title: "3.1 परिचय, SI/British इकाइयाँ, धातु व Graduations (0.5 mm व 1/64\")",
      summary: "SI मूल इकाई (Metre), इंजीनियरिंग इकाई (mm), Metric-British रूपांतरण, Spring/Stainless Steel व स्केल पढ़ने का अभ्यास।",
      sections: [
        {
          heading: "Direct Line Measuring Tool व लंबाई की इकाइयाँ (NIMI 1.2.11)",
          html: `

            ${window.ITI_DIAGRAMS.tt_steel_rule}
            <p>जब हम किसी वस्तु को मापते हैं, तो वास्तव में उसकी तुलना एक ज्ञात मानक (Known Standard) से करते हैं। <strong>Steel Rule</strong> फिटर के हाथ का सबसे बुनियादी <strong>Direct Line Measuring Tool</strong> है — क्योंकि इस पर बिना किसी सहायक औज़ार के सीधे आँखों से लंबाई पढ़ी जा सकती है।</p>
            <ul>
              <li><strong>SI प्रणाली (Metric System):</strong> अंतर्राष्ट्रीय प्रणाली (SI) में लंबाई की मूल इकाई <strong>METRE (m)</strong> है। लेकिन इंजीनियरिंग ड्रॉइंग और फ़िटर वर्कशॉप में छोटे और बड़े दोनों आयाम केवल <strong>Millimetre (mm)</strong> में लिखे जाते हैं (जैसे कार की लंबाई <code>3860 mm</code> व ऊँचाई <code>1760 mm</code>) — ताकि दशमलव की गलती न हो और सटीकता बनी रहे।</li>
              <li><strong>British प्रणाली (Imperial System):</strong> इसमें लंबाई की मूल इकाई <strong>Imperial Standard Yard</strong> है, और उप-विभाजन Inch (1/8", 1/16", 1/32", 1/64", 0.001") में होते हैं।</li>
            </ul>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Metric इकाइयाँ व मान</th><th>British इकाइयाँ व मान</th><th>तुरंत रूपांतरण (Conversion Factors)</th></tr></thead>
                <tbody>
                  <tr><td><code>1 Micron (1 µm) = 0.001 mm</code></td><td><code>1 Thou = 0.001 inch</code> (≈ 25 µm)</td><td><code>1 inch = 25.4 mm = 2.54 cm</code></td></tr>
                  <tr><td><code>1 Millimetre (mm) = 1000 µm</code></td><td><code>1 Foot (ft) = 12 inches</code></td><td><code>1 mm = 0.03937 inch</code></td></tr>
                  <tr><td><code>1 Centimetre (cm) = 10 mm</code></td><td><code>1 Yard (yd) = 3 ft = 36 inches</code></td><td><code>1 Yard = 0.9144 m</code></td></tr>
                  <tr><td><code>1 Decimetre (dm) = 10 cm = 100 mm</code></td><td><code>1 Furlong = 220 yards</code></td><td><code>1 Metre = 1000 mm = 39.37 inches</code></td></tr>
                  <tr><td><code>1 Metre (m) = 10 dm = 1000 mm</code></td><td><code>1 Mile = 8 furlongs = 1760 yds = 5280 ft</code></td><td><code>1° = 60' (मिनट)</code> | <code>1' = 60" (सेकंड)</code></td></tr>
                </tbody>
              </table>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_mm_reading.png" alt="NIMI चित्र: इंजीनियरिंग में मिलीमीटर (1 mm) ही मानक माप इकाई है — Magnifying Glass से स्केल का सूक्ष्म दृश्य" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_mm_reading.png', 'NIMI चित्र: इंजीनियरिंग में मिलीमीटर (1 mm) ही मानक माप इकाई है — Magnifying Glass से स्केल का सूक्ष्म दृश्य')" /><div class="diagram-caption">NIMI चित्र: इंजीनियरिंग में मिलीमीटर (1 mm) ही मानक माप इकाई है — Magnifying Glass से स्केल का सूक्ष्म दृश्य</div></div>
          
          `
        },
        {
          heading: "धातु, Satin Chrome Finish, मानक साइज व Graduations",
          html: `

            <ul>
              <li><strong>धातु (Material):</strong> Engineer's Steel Rule को <strong>Spring Steel</strong> या <strong>Stainless Steel</strong> से बनाया जाता है। Spring Steel में उच्च लचीलापन (Elasticity) होता है जिससे हल्का मुड़ने पर यह वापस सीधा हो जाता है और टूटता नहीं; वहीं Stainless Steel नमी व हाथ के पसीने से जंग (Corrosion) नहीं पकड़ता।</li>
              <li><strong>Satin Chrome Finish:</strong> इसकी सतह को हल्का मैट (चमक-रहित) बनाया जाता है ताकि वर्कशॉप के बल्ब/ट्यूबलाइट की रोशनी आँखों में न चमके (No Glare) और बारीक निशान आसानी से पढ़े जा सकें।</li>
              <li><strong>मानक साइज (Standard Lengths):</strong> NIMI के अनुसार मानक लंबाइयाँ <strong>150 mm (6"), 300 mm (12"), 500 mm, 600 mm (24")</strong> और <strong>1000 mm</strong> हैं (जेब में रखने हेतु 150 mm और वर्कबेंच हेतु 300 mm सर्वाधिक प्रचलित हैं; सामान्य चौड़ाई 18–25 mm व मोटाई ~0.5–1 mm)।</li>
              <li><strong>दोनों किनारों पर Graduations:</strong>
                <ul>
                  <li><em>Metric Side:</em> ऊपर <strong>1 mm</strong> के निशान (<code>1, 2, 3...</code> cm में लिखा होता है जहाँ <code>1 cm = 10 mm</code>) तथा कुछ दूरी तक (प्रायः पहले 50 mm या 100 mm में) प्रत्येक mm के बीच <strong>0.5 mm</strong> का आधा निशान होता है ⇒ <strong>Metric Least Count = 0.5 mm</strong>।</li>
                  <li><em>British (Inch) Side:</em> 1 इंच को 8, 16, 32 तथा सबसे सूक्ष्म <strong>64 बराबर भागों</strong> में बाँटा जाता है ⇒ <strong>British Least Count = 1/64 inch (0.015625")</strong>।</li>
                </ul>
              </li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_steel_rule.png" alt="NIMI चित्र: 150 mm (6&quot;) Engineer&#39;s Steel Rule — ऊपर 1 mm / 0.5 mm व नीचे 1/64&quot; इंच अंकन" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_steel_rule.png', 'NIMI चित्र: 150 mm (6&quot;) Engineer&#39;s Steel Rule — ऊपर 1 mm / 0.5 mm व नीचे 1/64&quot; इंच अंकन')" /><div class="diagram-caption">NIMI चित्र: 150 mm (6") Engineer's Steel Rule — ऊपर 1 mm / 0.5 mm व नीचे 1/64" इंच अंकन</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_english_metric.png" alt="NIMI चित्र: Metric (cm/mm) व English (Inch) Graduations का नजदीकी तुलनात्मक दृश्य" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_english_metric.png', 'NIMI चित्र: Metric (cm/mm) व English (Inch) Graduations का नजदीकी तुलनात्मक दृश्य')" /><div class="diagram-caption">NIMI चित्र: Metric (cm/mm) व English (Inch) Graduations का नजदीकी तुलनात्मक दृश्य</div></div>
            <div class="callout tip">
              <div class="callout-title">🧮 फ्रैक्शन से दशमलव व रीडिंग अभ्यास (NIMI Cheat Values)</div>
              <p><strong>इंच फ्रैक्शन मान:</strong> <code>1/64" = 0.015625"</code> | <code>1/32" = 0.03125"</code> | <code>1/16" = 0.0625"</code> | <code>1/8" = 0.125"</code> | <code>1/4" = 0.25"</code> | <code>1/2" = 0.50"</code></p>
              <p><strong>उदाहरण 1 (Reading):</strong> यदि स्केल पर <code>4 cm</code> के बाद <code>7</code> छोटे mm खाने और एक आधा (0.5 mm) निशान दिखे:<br/>
              ⇒ <code>(4 × 10) + 7 + 0.5 = <strong>47.5 mm</strong></code></p>
              <p><strong>उदाहरण 2 (Unit Conversion):</strong> <code>3/4 inch</code> को mm में बदलें ⇒ <code>0.75 × 25.4 = <strong>19.05 mm</strong></code> | <code>38.1 mm</code> को inch में बदलें ⇒ <code>38.1 ÷ 25.4 = <strong>1.5 inch</strong></code>।</p>
            </div>
            <div class="callout warn">
              <div class="callout-title">⚠️ शुरुआती गलती: cm को mm समझ लेना</div>
              <p>Steel Rule पर बड़े अंक <code>1, 2, 3...</code> <strong>सेंटीमीटर (cm)</strong> दर्शाते हैं, जबकि फिटर की इंजीनियरिंग ड्रॉइंग में <code>50</code> का अर्थ <strong>50 mm (यानी स्केल पर '5' का निशान)</strong> होता है — 50 cm नहीं!</p>
            </div>
          
          `
        }
      ]
    },
    {
      id: "3.2",
      title: "3.2 Steel Rule के 7 प्रमुख प्रकार व विशेष उपयोग",
      summary: "Standard, Flexible, Narrow (5 mm), Short Rule Set (5 blades), Tapered End (1/2\" से 1/8\"), Hook Rule और Shrink Rule (Foundry)।",
      sections: [
        {
          heading: "काम के अनुसार अलग-अलग Steel Rules की आवश्यकता",
          html: `

            <p>सीधी समतल प्लेट मापने के लिए Standard Engineer's Steel Rule पर्याप्त है, लेकिन जब बात किसी संकरी चाबी-नाली (Keyway), छोटे ब्लाइंड होल, गोल पाइप की वक्र सतह, छिपे हुए कंधे (Hidden Shoulder) या ढलाई (Foundry) के पैटर्न की आती है — तो साधारण रूल अंदर नहीं जा पाता या गलत माप देता है। इसलिए कार्यशाला में <strong>7 विशेष प्रकार के Steel Rule</strong> उपयोग किए जाते हैं:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>मुख्य आयाम व बनावट</th><th>उपयोग व परीक्षा बिंदु</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Standard Engineer's Rule</strong></td><td>150, 300, 500, 600, 1000 mm; Spring/SS</td><td>सामान्य फ्लैट जॉब मापने व Caliper/Divider पर साइज सेट करने हेतु।</td></tr>
                  <tr><td><strong>2. Narrow Steel Rule</strong></td><td>चौड़ाई ~<strong>5 mm</strong>, मोटाई <strong>2 mm</strong></td><td>संकरी Keyways, पतले स्लॉट व छोटे व्यास वाले Blind Holes की गहराई मापने हेतु।</td></tr>
                  <tr><td><strong>3. Short Steel Rule Set</strong></td><td>होल्डर + <strong>5 ब्लेड</strong>: <code>1/4", 3/8", 1/2", 3/4", 1"</code></td><td>Shaper, Milling और Tool &amp; Die कार्य में बहुत तंग खाँचे/रेसेस मापने हेतु। एक तरफ <strong>32nds</strong> और पीछे <strong>64ths</strong> अंकित।</td></tr>
                  <tr><td><strong>4. Steel Rule with Tapered End</strong></td><td><code>2"</code> निशान पर <code>1/2"</code> चौड़ा से घटकर सिरे पर <code>1/8"</code> चौड़ा</td><td>छोटे छेद के अंदरूनी साइज, सँकरे स्लॉट, ग्रूव व रेसेस मापने हेतु मैकेनिक्स का पसंदीदा रूल।</td></tr>
                  <tr><td><strong>5. Full Flexible Rule (Tapered)</strong></td><td>अति-पतली लचीली Spring Steel पट्टी</td><td>गोल पाइप, सिलेंडर या घुमावदार (Curved) सतह पर लपेटकर मापने हेतु।</td></tr>
                  <tr><td><strong>6. Hook Rule</strong></td><td>0 सिरे पर 90° मुड़ा हुआ हुक</td><td>पाइप के अंदरूनी सिरे, फ्लैंज के पीछे छिपे किनारे से 0 सटाने व Inside Caliper सेट करने हेतु।</td></tr>
                  <tr><td><strong>7. Shrink Rule</strong></td><td>निशान वास्तविक माप से 1%–2% बड़े</td><td><strong>Foundry / Pattern Making</strong> में — ताकि पिघली धातु ठंडी होकर सिकुड़ने (Shrinkage) के बाद सही अंतिम साइज दे।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_narrow.png" alt="NIMI चित्र (Ex. 1.2.11 Fig 6): Narrow Steel Rule — चौड़ाई ~5 mm व मोटाई 2 mm (Keyways व छोटे छेद हेतु)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_narrow.png', 'NIMI चित्र (Ex. 1.2.11 Fig 6): Narrow Steel Rule — चौड़ाई ~5 mm व मोटाई 2 mm (Keyways व छोटे छेद हेतु)')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.11 Fig 6): Narrow Steel Rule — चौड़ाई ~5 mm व मोटाई 2 mm (Keyways व छोटे छेद हेतु)</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_short_set.png" alt="NIMI चित्र (Ex. 1.2.11 Fig 7): Short Steel Rule Set — Knurled Nut होल्डर व 5 ब्लेड (1/4&quot; से 1&quot;)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_short_set.png', 'NIMI चित्र (Ex. 1.2.11 Fig 7): Short Steel Rule Set — Knurled Nut होल्डर व 5 ब्लेड (1/4&quot; से 1&quot;)')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.11 Fig 7): Short Steel Rule Set — Knurled Nut होल्डर व 5 ब्लेड (1/4" से 1")</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_tapered.png" alt="NIMI चित्र (Ex. 1.2.11 Fig 8): Tapered End Steel Rule — 2&quot; पर 1/2&quot; चौड़ाई से सिरे पर 1/8&quot; चौड़ाई तक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_tapered.png', 'NIMI चित्र (Ex. 1.2.11 Fig 8): Tapered End Steel Rule — 2&quot; पर 1/2&quot; चौड़ाई से सिरे पर 1/8&quot; चौड़ाई तक')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.11 Fig 8): Tapered End Steel Rule — 2" पर 1/2" चौड़ाई से सिरे पर 1/8" चौड़ाई तक</div></div>
            ${window.ITI_DIAGRAMS.tt_steel_rule_special_types}
          
          `
        },
        {
          heading: "Shrink Rule का विज्ञान व सही रूल चुनने की गाइड",
          html: `

            <p><strong>Shrink Rule कैसे काम करता है?</strong> जब पिघला हुआ लोहा (Cast Iron), पीतल (Brass) या एल्युमिनियम साँचे में ठंडा होता है, तो वह सिकुड़ता है। यदि हमें <code>100 mm</code> का तैयार कास्ट आयरन पुर्जा चाहिए, तो लकड़ी का पैटर्न ~<code>101 mm</code> का बनाना पड़ता है। Shrink Rule में <code>100 mm</code> का निशान ही वास्तविक <code>101 mm</code> (या धातु के अनुसार 1–2% बड़े) पर बना होता है — जिससे पैटर्न मेकर सीधे <code>100 mm</code> पढ़कर पैटर्न बना लेता है और बिना गणना की गलती के ढलाई के बाद ठीक <code>100 mm</code> का जॉब मिलता है!</p>
            <ul>
              <li><em>विभिन्न धातुओं का Shrinkage Allowance:</em> Cast Iron के लिए ~<code>10 mm/m</code> (1%), Brass के लिए ~<code>15 mm/m</code>, Aluminium के लिए ~<code>13 mm/m</code>, Steel के लिए ~<code>20 mm/m</code>।</li>
              <li><strong>Short Steel Rule होल्डर की विशेषता:</strong> होल्डर के स्लॉटेड सिरे में छोटे ब्लेड को सीधा या किसी कोण (30°, 45°, 60°, 90°) पर फँसाकर पीछे की <em>Knurled Nut</em> से कस दिया जाता है, जिससे मशीन वाइस में लगे जॉब के भीतर भी आसानी से माप ली जाती है।</li>
            </ul>
            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा में पूछे जाने वाले मुख्य तथ्य</div>
              <strong>1.</strong> Narrow Rule की चौड़ाई ≈ <strong>5 mm</strong> और मोटाई ≈ <strong>2 mm</strong>। &nbsp;|&nbsp;
              <strong>2.</strong> Short Rule Set में कुल <strong>5 ब्लेड</strong> होते हैं (1/4" से 1")। &nbsp;|&nbsp;
              <strong>3.</strong> Tapered End Rule सिरे पर <strong>1/8 inch</strong> चौड़ा होता है। &nbsp;|&nbsp;
              <strong>4.</strong> Foundry/Pattern Making में <strong>Shrink Rule</strong> प्रयोग होता है।
            </div>
          
          `
        }
      ]
    },
    {
      id: "3.3",
      title: "3.3 सही माप लेने की विधि, Parallax Error व देखभाल",
      summary: "Parallax Error (लंबन त्रुटि), 90° View Point, Edgewise रखने का नियम, घिसे 0 सिरे का Datum Shift उपाय व NIMI रखरखाव नियम।",
      sections: [
        {
          heading: "सटीक रीडिंग लेने के 3 तकनीकी नियम (Zero Mistake Technique)",
          html: `

            <p>एक ही Steel Rule से दो कारीगरों की रीडिंग में <code>0.5 mm</code> से <code>1 mm</code> का अंतर आ सकता है यदि रूल रखने और देखने का तरीका गलत हो:</p>
            <ul>
              <li><strong>1. Parallax Error (लंबन त्रुटि) से बचाव:</strong> यदि आप स्केल के निशान को ठीक ऊपर से न देखकर दाएँ या बाएँ से तिरछा देखते हैं, तो स्केल की मोटाई के कारण निशान अपनी असली स्थिति से खिसका हुआ प्रतीत होता है — इसे <strong>Parallax Error</strong> कहते हैं। इससे बचने के लिए आँख हमेशा मापे जाने वाले निशान के <strong>ठीक ऊपर 90° लंबवत (Perpendicular View Point)</strong> होनी चाहिए।</li>
              <li><strong>2. Edgewise (किनारे पर खड़ा) रखें:</strong> स्केल को जॉब पर चपटा (Flat) रखने से स्केल की मोटाई का अंतर आ जाता है और छाया बनती है। रूल को <strong>किनारे पर खड़ा (Edgewise)</strong> रखने से ग्रेजुएशन के निशान सीधे जॉब की सतह को छूते हैं।</li>
              <li><strong>3. Datum Shift Method (घिसे हुए '0' सिरे का इलाज):</strong> लगातार उपयोग या गिरने से रूल का <code>0</code> सिरा घिसकर छोटा हो सकता है। ऐसे में <code>0</code> के बजाय <code>10 mm (1 cm)</code> के स्पष्ट निशान को संदर्भ किनारे (Stock/Datum) से मिलाएँ और कुल रीडिंग से <code>10 mm</code> घटा दें।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_rule_parallax.png" alt="NIMI चित्र (Ex. 1.2.11 Fig 4): Parallax Error से बचने हेतु 90° लंबवत View Point व Edgewise मापन" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_rule_parallax.png', 'NIMI चित्र (Ex. 1.2.11 Fig 4): Parallax Error से बचने हेतु 90° लंबवत View Point व Edgewise मापन')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.11 Fig 4): Parallax Error से बचने हेतु 90° लंबवत View Point व Edgewise मापन</div></div>
            <div class="callout tip">
              <div class="callout-title">🧮 Datum Shift हल उदाहरण</div>
              <p>यदि किसी जॉब का बायाँ किनारा Steel Rule के <code>10 mm (1 cm)</code> निशान पर रखा जाए और दायाँ किनारा <code>68.5 mm</code> पर मिले, तो जॉब की वास्तविक लंबाई = <code>68.5 − 10.0 = <strong>58.5 mm</strong></code>।</p>
            </div>
          
          `
        },
        {
          heading: "NIMI Care & Maintenance (सावधानियाँ व Do's / Don'ts)",
          html: `

            <div class="callout warn">
              <div class="callout-title">⚠️ ये गलतियाँ Steel Rule की सटीकता खत्म कर देती हैं</div>
              <ul>
                <li><strong>कटिंग टूल्स से अलग रखें:</strong> NIMI के अनुसार <em>"Do not place a steel rule with other cutting tools"</em> — कभी भी इसे File, Chisel, Hacksaw या Hammer के साथ एक ही ढेर में न रखें, वरना निशान व किनारे कुंद हो जाएँगे।</li>
                <li><strong>जंग से सुरक्षा:</strong> उपयोग के बाद पसीना व धूल साफ कपड़े से पोंछकर <strong>तेल की पतली परत (Thin layer of oil)</strong> लगाकर रखें।</li>
                <li><strong>गलत उपयोग निषेध:</strong> कभी भी इससे पेच (Screw) न खोलें, चिप्स न खुरचें और न ही इसे Straight-edge की तरह ठोकने-पीटने में प्रयोग करें।</li>
                <li><strong>चलती मशीन पर माप न लें:</strong> घूमती Lathe Chuck या Drill के पास Steel Rule कभी न लगाएँ।</li>
              </ul>
            </div>
          
          `
        }
      ]
    },
    {
      id: "3.4",
      title: "3.4 संबद्ध रेखीय औज़ार (Keyway Seat Rule, Steel Tape) व Viva Check",
      summary: "Keyway Seat Rule (Box Section), Steel Tape का Floating Hook Secret, Circumference Rule व पूरे अध्याय का CBT/Viva Recap।",
      sections: [
        {
          heading: "विशेष रेखीय मापन औज़ार (Allied Linear Tools)",
          html: `

            <ul>
              <li><strong>Keyway Seat Rule (Box Section Rule):</strong> यह 90° पर जुड़े दो समतल किनारों (L-क्रॉस-सेक्शन) वाला विशेष रूल है। जब किसी गोल बेलनाकार शाफ्ट (Cylindrical Shaft) पर चाबी का खाँचा (Keyway) बनाने के लिए उसके अक्ष के समानांतर (Parallel) सीधी रेखा खींचनी होती है, तो यह रूल शाफ्ट पर बिना हिले बैठ जाता है और Scriber से बिल्कुल सीधी लाइन खिंचती है।</li>
              <li><strong>Steel Measuring Tape (2 m, 3 m, 5 m):</strong> बड़ी शीट, फ्रेम या पाइपलाइन की लंबाई मापने हेतु स्प्रिंग-कॉइल रिट्रैक्टेबल टेप।</li>
              <li><strong>Circumference Rule:</strong> इसके एक किनारे पर सामान्य इंच/mm और दूसरे किनारे पर सीधे व्यास (Diameter) के संगत परिधि (<code>πD</code>) अंकित होती है — शीट मेटल के बेलनाकार पाइप बनाते समय तुरंत शीट की लंबाई निकालने में काम आता है।</li>
              <li><strong>Four-Fold Rule:</strong> लकड़ी/प्लास्टिक के 4 मुड़ने वाले हिस्सों का 600 mm या 2 ft स्केल (बढ़ईगीरी व पैटर्न शॉप में प्रयुक्त)।</li>
            </ul>
            <div class="callout tip">
              <div class="callout-title">💡 वर्कशॉप का Secret: Steel Tape का आगे वाला हुक ढीला क्यों होता है?</div>
              <p>कई छात्र सोचते हैं कि टेप के सिरे का L-हुक ढीला होकर खराब हो गया है — जबकि यह <strong>Floating Zero Hook</strong> जानबूझकर हुक की मोटाई (~1 mm) जितना आगे-पीछे खिसकने के लिए रिवेट किया जाता है! बाहरी माप में <em>खींचने (Pull)</em> पर हुक आगे खिसककर अपनी मोटाई जोड़ता है और अंदरूनी माप में दीवार से <em>दबाने (Push)</em> पर पीछे खिसककर अपनी मोटाई घटा देता है — जिससे दोनों ही माप एकदम सटीक आती हैं!</p>
            </div>
          
          `
        },
        {
          heading: "Chapter 3 Viva & CBT Exam Quick Recap",
          html: `

            <div class="callout exam">
              <div class="callout-title">🎯 परीक्षा व Viva के 6 पक्के प्रश्न</div>
              <ul>
                <li><strong>1.</strong> SI मूल इकाई क्या है और इंजीनियरिंग ड्रॉइंग की मानक इकाई क्या है? → मूल इकाई <strong>Metre</strong>, वर्कशॉप इकाई <strong>Millimetre (mm)</strong>।</li>
                <li><strong>2.</strong> Steel Rule किस धातु का बनता है और फिनिश कौन-सी होती है? → <strong>Spring Steel / Stainless Steel</strong>, <strong>Satin Chrome Finish</strong>।</li>
                <li><strong>3.</strong> Metric व British Least Count कितना है? → <strong>0.5 mm</strong> व <strong>1/64 inch</strong>।</li>
                <li><strong>4.</strong> 5 mm चौड़ाई वाला रूल कौन-सा है? → <strong>Narrow Steel Rule</strong>।</li>
                <li><strong>5.</strong> गोल शाफ्ट पर अक्ष के समानांतर लाइन किससे खींचते हैं? → <strong>Keyway Seat Rule (Box Section)</strong>।</li>
                <li><strong>6.</strong> Pattern Making (Foundry) में कौन-सा रूल उपयोग होता है? → <strong>Shrink Rule</strong>।</li>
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
  title: "4. Measuring Tools: Calipers (साधारण, वर्नियर, डायल व डिजिटल)",
  summary: "विस्तृत Calipers नोट्स: Ordinary Calipers (Firm/Spring, Outside/Inside/Jenny — 45° & Heel), Vernier Caliper (Metric 0.02 mm, British 0.001\", Zero Error), Dial Caliper (Rack & Pinion) व Digital Caliper (0.01 mm)।",
  sections: [
    {
      heading: "4.1 साधारण कैलीपर (Ordinary Calipers — Indirect Measuring Tools)",
      html: `

        <div class="non-exam-detail">
          <p><strong>परिचय:</strong> साधारण कैलीपर <strong>Indirect / Transfer Measuring Instruments</strong> हैं — इन पर कोई स्केल नहीं होता, बल्कि माप को जॉब से लेकर <strong>Steel Rule</strong> पर स्थानांतरित करके पढ़ा जाता है (सटीकता ≈ <strong>0.5 mm</strong>; कुशल कारीगर के 'Sensitive Feel' से अधिक सटीक तुलना संभव)।</p>
          <ul>
            <li><strong>धातु व साइज:</strong> <strong>High Carbon Steel</strong> या <strong>Mild Steel (सिरे Case Hardened)</strong>। साइज = <strong>Pivot / Rivet के केंद्र से टाँग की नोक (Point of Leg)</strong> तक की दूरी (100, 150, 200, 300 mm)।</li>
          </ul>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>वर्गीकरण</th><th>प्रकार</th><th>विशेषता व परीक्षा बिंदु</th></tr></thead>
            <tbody>
              <tr><td rowspan="2"><strong>जोड़ (Joint)</strong></td><td>Firm Joint Caliper</td><td>रिवेट-वॉशर से जुड़ा; सेट करने हेतु लकड़ी की सतह पर हल्की चोट (Tap) लगाते हैं।</td></tr>
              <tr><td>Spring Joint Caliper</td><td>ऊपर स्प्रिंग + पिवट + Adjusting Nut; त्वरित व स्थिर सेटिंग।</td></tr>
              <tr><td rowspan="3"><strong>टाँगें (Legs)</strong></td><td>Outside Caliper</td><td>टाँगें अंदर मुड़ी; बाहरी व्यास/मोटाई। Rule के 0 पर उँगली के सहारे पढ़ें।</td></tr>
              <tr><td>Inside Caliper</td><td>टाँगें बाहर मुड़ी; छेद/स्लॉट का अंदरूनी व्यास। Rule को Surface Plate से सटाकर पढ़ें।</td></tr>
              <tr><td><strong>Jenny / Odd-Leg / Hermaphrodite</strong></td><td>एक टाँग एडजस्टेबल डिवाइडर पॉइंट, दूसरी मुड़ी (Bent / Heel Type)। किनारे के समानांतर लाइन खींचने व गोल छड़ का केंद्र ज्ञात करने हेतु (<strong>150–300 mm</strong>, मुख्यतः Marking Tool)।</td></tr>
            </tbody>
          </table>
        </div>
      
      `
    },
    {
      heading: "4.2 वर्नियर कैलीपर (Vernier Caliper — Pierre Vernier)",
      html: `

        <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/vernier_caliper.jpg" alt="चित्र: Metric Vernier Caliper के सभी मुख्य भाग (150–600 mm, LC = 0.02 mm)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/vernier_caliper.jpg', 'चित्र: Metric Vernier Caliper के सभी मुख्य भाग (150–600 mm, LC = 0.02 mm)')" /><div class="diagram-caption">चित्र: Metric Vernier Caliper के सभी मुख्य भाग (150–600 mm, LC = 0.02 mm)</div></div>
        ${window.ITI_DIAGRAMS.vernier_caliper}
        <div class="non-exam-detail">
          <p><strong>आविष्कारक:</strong> फ्रांसीसी गणितज्ञ <strong>Pierre Vernier</strong> (1631)। <strong>कार्य सिद्धांत:</strong> Main Scale (1 MSD) और Vernier Scale (1 VSD) के एक डिवीज़न के सूक्ष्म अंतर पर आधारित।</p>
          <ul>
            <li><strong>9 भाग व साइज:</strong> Fixed Jaws (External &amp; Internal), Movable Jaws (External &amp; Internal), Vernier Slide, Beam, Depth Bar, Thumb Lever, Vernier Scale। मानक साइज: <strong>150, 200, 250, 300, 600 mm</strong> (Types A, B, C)।</li>
          </ul>
        </div>
        <div class="callout formula">
          <div class="callout-title">📐 Vernier Caliper के सूत्र (Metric &amp; British)</div>
          <ul>
            <li><strong>Least Count:</strong> <code>LC = 1 MSD − 1 VSD</code></li>
            <li><strong>Metric LC:</strong> <code>49 MSD = 50 VSD ⇒ LC = 1 − 49/50 = <strong>0.02 mm</strong></code> (अन्य: <code>9/10 ⇒ 0.1 mm</code>, <code>19/20 ⇒ 0.05 mm</code>)।</li>
            <li><strong>British (Inch) LC:</strong> 25-div (<code>49 × 0.025" = 25 VSD</code>) व 50-div (<code>49 × 0.05" = 50 VSD</code>) दोनों का <code>LC = <strong>0.001 inch</strong></code>।</li>
            <li><strong>Total Reading:</strong> <code>Reading = MSR + (VSR × LC)</code> &nbsp;|&nbsp; उदा.: <code>60 + (28 × 0.02) = <strong>60.56 mm</strong></code>।</li>
          </ul>
        </div>
        <div id="vernierSimMount"></div>
      
      `
    },
    {
      heading: "4.3 Zero Error (P− / N+) व कार्यशाला सावधानियाँ",
      html: `

        <div class="non-exam-detail">
          <ul>
            <li><strong>Positive Zero Error (+):</strong> Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>दाईं ओर (आगे)</strong> ⇒ अंतिम रीडिंग से <strong>घटाएँ (−)</strong>।</li>
            <li><strong>Negative Zero Error (−):</strong> Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>बाईं ओर (पीछे)</strong> ⇒ अंतिम रीडिंग में <strong>जोड़ें (+)</strong> [<code>−(50 − VSR) × 0.02</code>]।</li>
            <li><strong>सावधानियाँ:</strong> केवल मशीन्ड या फाइल की हुई सतह मापें; अन्य टूल्स के साथ न मिलाएँ; घूमते जॉब पर न मापें; साफ कर बॉक्स में रखें।</li>
          </ul>
        </div>
      
      `
    },
    {
      heading: "4.4 Vernier vs Dial vs Digital Caliper तुलना",
      html: `

        <div class="table-wrap">
          <table>
            <thead><tr><th>विशेषता</th><th>Vernier Caliper</th><th>Dial Caliper</th><th>Digital Caliper</th></tr></thead>
            <tbody>
              <tr><td>माप प्रणाली</td><td>Main + Vernier Scale</td><td>Beam Scale + गोलाकार Dial</td><td>LCD / LED स्क्रीन (mm / inch बटन)</td></tr>
              <tr><td>प्रमुख तकनीक</td><td>Vernier Principle</td><td><strong>Rack and Pinion</strong></td><td>Capacitive Electronic Sensor</td></tr>
              <tr><td>सामान्य LC / सटीकता</td><td>0.02 mm (या 0.001")</td><td><strong>0.05 mm</strong> (100 भाग = 5 mm) / 0.02 mm</td><td><strong>0.01 mm</strong></td></tr>
              <tr><td>बैटरी व Zero</td><td>बैटरी नहीं | Zero Error जाँच</td><td>बैटरी नहीं | Bezel घुमाकर Zero</td><td>बैटरी आवश्यक | प्रथम बार ON पर Zero बटन</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 Exam Points: Chapter 4</div>
          1. Jenny Caliper = <strong>Odd-leg / Hermaphrodite</strong> (Marking tool) | 2. Dial Caliper = <strong>Rack &amp; Pinion</strong> (100 div = 5 mm ⇒ 0.05 mm) | 3. Metric Vernier LC = <strong>0.02 mm</strong> | 4. British Vernier LC = <strong>0.001"</strong> | 5. Digital LC = <strong>0.01 mm</strong>।
        </div>
      
      `
    }
  ],
  subSections: [
    {
      id: "4.1",
      title: "4.1 साधारण कैलीपर (Ordinary Calipers — Firm/Spring, Outside/Inside व Jenny)",
      summary: "Indirect Measuring Tool का सिद्धांत, धातु व साइज (Pivot से Tip), Firm vs Spring Joint, Rule पर Transfer विधि व Jenny (Heel vs Bent) Caliper।",
      sections: [
        {
          heading: "Indirect Measuring Instruments — सिद्धांत, धातु व साइज (NIMI 1.2.13)",
          html: `

            <p><strong>साधारण कैलीपर (Ordinary Calipers)</strong> ऐसे <strong>Indirect Measuring Instruments (अप्रत्यक्ष मापी औज़ार)</strong> हैं जिनका उपयोग जॉब से माप को <strong>Steel Rule</strong> पर और Steel Rule से जॉब पर <strong>स्थानांतरित (Transfer)</strong> करने के लिए किया जाता है। इन पर स्वयं कोई अंक या स्केल नहीं होता।</p>
            <p><em>प्रश्न: Vernier Caliper होते हुए भी साधारण कैलीपर क्यों आवश्यक हैं?</em> → रफ फ़ाइलिंग, फोर्जिंग के गर्म जॉब, या लेथ टर्निंग के दौरान मोटाई की बार-बार तुलना (Comparison) में साधारण कैलीपर तेज़, टिकाऊ और सस्ता रहता है — इससे महंगे Vernier का नुकसान नहीं होता। Steel Rule के साथ इसकी मानक सटीकता <strong>0.5 mm</strong> होती है, लेकिन अनुभवी कारीगर हाथ के हल्के स्पर्श (<strong>Sensitive Feel</strong>) से जॉब की समानांतरता (Parallelism) और व्यास की इससे भी सूक्ष्म तुलना कर सकता है।</p>
            <ul>
              <li><strong>धातु (Material):</strong> यह <strong>High Carbon Steel</strong> या <strong>Mild Steel</strong> से बनाए जाते हैं। Mild Steel के कैलीपरों की मापने वाली नोकों को घिसने से बचाने के लिए <strong>Case Hardened</strong> किया जाता है।</li>
              <li><strong>साइज (Specification):</strong> कैलीपर का साइज उसके <strong>रिवेट या पिवट (Fulcrum) के केंद्र से टाँग की नोक (Point of Leg)</strong> तक की सीधी दूरी से व्यक्त किया जाता है (मानक साइज: <code>100, 150, 200, 300 mm</code>)।</li>
              <li><strong>जोड़ के आधार पर 2 प्रकार:</strong>
                <ul>
                  <li><strong>1. Firm Joint Caliper:</strong> दोनों टाँगें ऊपर एक रिवेट व वॉशर से घर्षण द्वारा जुड़ी होती हैं। इसे सेट करने के लिए <em>लकड़ी की सतह पर हल्की चोट (Tap lightly on a wooden surface)</em> लगाई जाती है। झटका लगने पर माप खिसक सकती है।</li>
                  <li><strong>2. Spring Joint Caliper:</strong> ऊपर एक वृत्ताकार स्प्रिंग, पिवट और मध्य में स्क्रू-नट (Adjusting Nut) लगा होता है। इससे माप <strong>जल्दी और सटीक</strong> सेट होती है तथा नट के कारण माप लॉक रहती है।</li>
                </ul>
              </li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_firm_spring.png" alt="NIMI चित्र (Ex. 1.2.13 Fig 1): (a) Firm Joint Caliper व (b) Spring Joint Caliper — Size = Pivot केंद्र से नोक तक" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_firm_spring.png', 'NIMI चित्र (Ex. 1.2.13 Fig 1): (a) Firm Joint Caliper व (b) Spring Joint Caliper — Size = Pivot केंद्र से नोक तक')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.13 Fig 1): (a) Firm Joint Caliper व (b) Spring Joint Caliper — Size = Pivot केंद्र से नोक तक</div></div>
          
          `
        },
        {
          heading: "Outside, Inside व Jenny (Hermaphrodite) Caliper और Transfer विधि",
          html: `

            <div class="table-wrap">
              <table>
                <thead><tr><th>प्रकार</th><th>टाँगों की आकृति</th><th>उपयोग व Steel Rule पर माप पढ़ने की सही विधि</th></tr></thead>
                <tbody>
                  <tr><td><strong>Outside Caliper</strong></td><td>दोनों टाँगें अंदर (Inward) की ओर मुड़ी</td><td>गोल छड़ का बाहरी व्यास, प्लेट की मोटाई व समानांतरता जाँच। Steel Rule के <code>0</code> किनारे पर एक टाँग को <strong>उँगली के सहारे</strong> टिकाकर दूसरी टाँग से माप पढ़ें।</td></tr>
                  <tr><td><strong>Inside Caliper</strong></td><td>दोनों टाँगें बाहर (Outward) की ओर मुड़ी</td><td>सुराख (Hole) का भीतरी व्यास, स्लॉट व की-वे की चौड़ाई। Steel Rule का <code>0</code> सिरा समतल <strong>Surface Plate या Angle Plate</strong> से सटाकर अंदरूनी माप पढ़ें।</td></tr>
                  <tr><td><strong>Jenny / Odd-Leg / Hermaphrodite Caliper</strong></td><td>एक टाँग में एडजस्टेबल डिवाइडर पॉइंट, दूसरी टाँग 45° पर अंदर मुड़ी या Heel युक्त</td><td>मुख्यतः <strong>Marking Tool</strong>! उपलब्ध साइज: <strong>150, 200, 250, 300 mm</strong>। (1) बाहरी/भीतरी किनारों के समानांतर रेखा खींचना, (2) गोल छड़ (Round Bar) का केंद्र निकालना।</td></tr>
                </tbody>
              </table>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_inside.png" alt="NIMI चित्र (Ex. 1.2.13 Fig 2): स्लॉट की चौड़ाई मापते हुए Spring Joint Inside Caliper" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_inside.png', 'NIMI चित्र (Ex. 1.2.13 Fig 2): स्लॉट की चौड़ाई मापते हुए Spring Joint Inside Caliper')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.13 Fig 2): स्लॉट की चौड़ाई मापते हुए Spring Joint Inside Caliper</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_outside.png" alt="NIMI चित्र (Ex. 1.2.13 Fig 3): बाहरी व्यास/मोटाई मापते हुए Firm Joint Outside Caliper" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_outside.png', 'NIMI चित्र (Ex. 1.2.13 Fig 3): बाहरी व्यास/मोटाई मापते हुए Firm Joint Outside Caliper')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.13 Fig 3): बाहरी व्यास/मोटाई मापते हुए Firm Joint Outside Caliper</div></div>
            <p><strong>Jenny Caliper के दोनों प्रकार (NIMI Exam Point!):</strong></p>
            <ul>
              <li><strong>(A) Heel Type Jenny Caliper:</strong> इसकी मुड़ी टाँग पर एक छोटा कदम या 'Heel' बना होता है — इसका उपयोग जॉब के <strong>बाहरी किनारे (Outer Edges)</strong> के समानांतर रेखा खींचने में होता है।</li>
              <li><strong>(B) Usual Bent Leg Jenny Caliper:</strong> इसकी टाँग सामान्य रूप से अंदर मुड़ी होती है — इसका उपयोग <strong>भीतरी किनारे (Inside Edges / Step)</strong> के समानांतर रेखा खींचने में होता है।</li>
              <li><strong>अन्य नाम (All 4 Names Exam-Important):</strong> Jenny Caliper, <strong>Hermaphrodite Caliper</strong>, <strong>Odd-leg Caliper</strong> और <strong>Leg-and-Point Caliper</strong>।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_jenny_setting.png" alt="NIMI चित्र: Steel Rule की सहायता से Jenny Caliper पर माप सेट करना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_jenny_setting.png', 'NIMI चित्र: Steel Rule की सहायता से Jenny Caliper पर माप सेट करना')" /><div class="diagram-caption">NIMI चित्र: Steel Rule की सहायता से Jenny Caliper पर माप सेट करना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_jenny_parallel.png" alt="NIMI चित्र: Jenny Caliper द्वारा समानांतर मार्किंग — (A) Heel Type बाहरी किनारा, (B) Bent Leg भीतरी किनारा" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_jenny_parallel.png', 'NIMI चित्र: Jenny Caliper द्वारा समानांतर मार्किंग — (A) Heel Type बाहरी किनारा, (B) Bent Leg भीतरी किनारा')" /><div class="diagram-caption">NIMI चित्र: Jenny Caliper द्वारा समानांतर मार्किंग — (A) Heel Type बाहरी किनारा, (B) Bent Leg भीतरी किनारा</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_jenny_center.png" alt="NIMI चित्र: वाइस में बंधी गोल छड़ (Round Bar) का केंद्र निकालते हुए Jenny Caliper (4 आर्क काटकर)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_jenny_center.png', 'NIMI चित्र: वाइस में बंधी गोल छड़ (Round Bar) का केंद्र निकालते हुए Jenny Caliper (4 आर्क काटकर)')" /><div class="diagram-caption">NIMI चित्र: वाइस में बंधी गोल छड़ (Round Bar) का केंद्र निकालते हुए Jenny Caliper (4 आर्क काटकर)</div></div>
            ${window.ITI_DIAGRAMS.tt_calipers_comparison}
          
          `
        }
      ]
    },
    {
      id: "4.2",
      title: "4.2 वर्नियर कैलीपर — सिद्धांत, 9 भाग, Metric (0.02 mm) व British (0.001\") रीडिंग",
      summary: "Pierre Vernier सिद्धांत, LC = 1 MSD − 1 VSD, 9 NIMI भाग, Types A/B/C, 4 उपयोग, Metric व Inch रीडिंग उदाहरण व इंटरैक्टिव सिम्युलेटर।",
      sections: [
        {
          heading: "Vernier Caliper के 9 भाग, मानक साइज व 4 प्रमुख उपयोग",
          html: `

            <p>फ्रांसीसी गणितज्ञ <strong>Pierre Vernier</strong> द्वारा आविष्कार किया गया <strong>Vernier Caliper</strong> एक प्रिसिजन मापी यंत्र है जो सामान्यतः <strong>0.02 mm</strong> (तथा विशेष मॉडलों में <code>0.05 mm</code> या <code>0.1 mm</code>) की सटीकता तक बाहरी, आंतरिक और गहराई की माप ले सकता है।</p>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/vernier_caliper.jpg" alt="चित्र: Metric Vernier Caliper के मुख्य भाग व संरचना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/vernier_caliper.jpg', 'चित्र: Metric Vernier Caliper के मुख्य भाग व संरचना')" /><div class="diagram-caption">चित्र: Metric Vernier Caliper के मुख्य भाग व संरचना</div></div>
            ${window.ITI_DIAGRAMS.vernier_caliper}
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_parts.png" alt="NIMI चित्र (Ex. 1.2.35 Fig 1): Vernier Caliper के 9 अंकित भाग (1–9)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_parts.png', 'NIMI चित्र (Ex. 1.2.35 Fig 1): Vernier Caliper के 9 अंकित भाग (1–9)')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.35 Fig 1): Vernier Caliper के 9 अंकित भाग (1–9)</div></div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>NIMI क्रमांक</th><th>भाग का नाम</th><th>कार्य व विवरण</th></tr></thead>
                <tbody>
                  <tr><td><strong>1 व 2</strong></td><td>Fixed Jaws (External &amp; Internal)</td><td>मुख्य बीम का अभिन्न स्थिर हिस्सा — (1) बाहरी माप व (2) आंतरिक माप के लिए।</td></tr>
                  <tr><td><strong>3 व 4</strong></td><td>Movable Jaws (Internal &amp; External)</td><td>Vernier Slide के साथ चलने वाले जबड़े — (3) आंतरिक व (4) बाहरी माप के लिए।</td></tr>
                  <tr><td><strong>5</strong></td><td>Vernier Slide</td><td>बीम के ऊपर खिसकने वाली असेंबली जिसे Thumb Lever से लॉक/रिलीज़ किया जाता है।</td></tr>
                  <tr><td><strong>6</strong></td><td>Beam (बीम)</td><td>मुख्य स्टील पट्टी जिस पर Main Scale Graduations अंकित होते हैं।</td></tr>
                  <tr><td><strong>7</strong></td><td>Depth Bar (डेप्थ बार / प्रोब)</td><td>स्लाइड से जुड़ी पतली पत्ती जो ब्लाइंड होल, स्टेप व स्लॉट की गहराई मापती है।</td></tr>
                  <tr><td><strong>8</strong></td><td>Thumb Lever (थंब लीवर)</td><td>स्प्रिंग-लोडेड लीवर — दबाने पर स्लाइड सरकती है, छोड़ने पर स्थिति लॉक होती है।</td></tr>
                  <tr><td><strong>9</strong></td><td>Vernier Scale</td><td>Vernier Slide पर खुदा हुआ उप-स्केल (0 से 50 भाग)।</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>मानक साइज (NIMI):</strong> <code>150 mm, 200 mm, 250 mm, 300 mm</code> और <code>600 mm</code>।</li>
              <li><strong>3 प्रकार (IS Standard):</strong> <strong>Type A</strong> (बाहरी + भीतरी जबड़े व Depth Bar), <strong>Type B</strong> (केवल एक तरफ के जबड़ों से बाहरी/आंतरिक माप), <strong>Type C</strong> (दोनों ओर Knife-edge जबड़े, बड़ी रेंज)।</li>
              <li><strong>आंतरिक जबड़ों की मोटाई (Nib Width):</strong> आंतरिक माप लेते समय दोनों Inside Jaws के सिरों की संयुक्त चौड़ाई (जैसे 10 mm) या तो स्केल में पहले से समायोजित (Zero-referenced) होती है, या कुछ बड़े Type B कैलीपरों में रीडिंग में जोड़नी पड़ती है।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_external.png" alt="NIMI चित्र (Fig 2): Outside Jaws द्वारा आयताकार ब्लॉक की बाहरी चौड़ाई मापना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_external.png', 'NIMI चित्र (Fig 2): Outside Jaws द्वारा आयताकार ब्लॉक की बाहरी चौड़ाई मापना')" /><div class="diagram-caption">NIMI चित्र (Fig 2): Outside Jaws द्वारा आयताकार ब्लॉक की बाहरी चौड़ाई मापना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_internal.png" alt="NIMI चित्र (Fig 3): Inside Jaws द्वारा खोखले बेलन का आंतरिक व्यास मापना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_internal.png', 'NIMI चित्र (Fig 3): Inside Jaws द्वारा खोखले बेलन का आंतरिक व्यास मापना')" /><div class="diagram-caption">NIMI चित्र (Fig 3): Inside Jaws द्वारा खोखले बेलन का आंतरिक व्यास मापना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_depth.png" alt="NIMI चित्र (Fig 4): Depth Bar द्वारा स्लॉट/ब्लाइंड होल की गहराई मापना" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_depth.png', 'NIMI चित्र (Fig 4): Depth Bar द्वारा स्लॉट/ब्लाइंड होल की गहराई मापना')" /><div class="diagram-caption">NIMI चित्र (Fig 4): Depth Bar द्वारा स्लॉट/ब्लाइंड होल की गहराई मापना</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q35.png" alt="CBT PYQ प्रश्न (TT Q.35): चित्र में &#39;X&#39; से चिह्नित भाग का नाम — Depth Bar (डेप्थ बार)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q35.png', 'CBT PYQ प्रश्न (TT Q.35): चित्र में &#39;X&#39; से चिह्नित भाग का नाम — Depth Bar (डेप्थ बार)')" /><div class="diagram-caption">CBT PYQ प्रश्न (TT Q.35): चित्र में 'X' से चिह्नित भाग का नाम — Depth Bar (डेप्थ बार)</div></div>
          
          `
        },
        {
          heading: "Vernier Principle, Metric Least Count (0.02 mm) व Solved Examples",
          html: `

            <p><strong>Vernier Principle (वर्नियर सिद्धांत):</strong> एक ही ज्ञात लंबाई पर दो अलग-अलग पैमाने (Main Scale व Vernier Scale) बनाए जाते हैं और उनके एक-एक भाग के सूक्ष्म अंतर से सूक्ष्म माप पढ़ी जाती है।</p>
            <div class="callout formula">
              <div class="callout-title">📐 Least Count सूत्र व तीनों सामान्य केस</div>
              <ul>
                <li><strong>मूल सूत्र:</strong> <code>Least Count (LC) = 1 MSD − 1 VSD</code></li>
                <li><strong>केस 1 (0.1 mm):</strong> <code>9 mm (9 MSD) = 10 VSD</code> ⇒ <code>1 VSD = 0.9 mm</code> ⇒ <code>LC = 1 − 0.9 = <strong>0.1 mm</strong></code></li>
                <li><strong>केस 2 (0.05 mm):</strong> <code>19 mm (19 MSD) = 20 VSD</code> ⇒ <code>1 VSD = 0.95 mm</code> ⇒ <code>LC = 1 − 0.95 = <strong>0.05 mm</strong></code></li>
                <li><strong>केस 3 (0.02 mm — सर्वाधिक प्रचलित!):</strong> <code>49 mm (49 MSD) = 50 VSD</code> ⇒ <code>1 VSD = 49/50 = 0.98 mm</code> ⇒ <code>LC = 1 − 0.98 = 1/50 = <strong>0.02 mm</strong></code></li>
              </ul>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_principle.png" alt="NIMI चित्र (Fig 1): Vernier सिद्धांत का ग्राफिक प्रमाण — 1 MSD (1 mm) − 1 VSD (0.9 mm) = 0.1 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_principle.png', 'NIMI चित्र (Fig 1): Vernier सिद्धांत का ग्राफिक प्रमाण — 1 MSD (1 mm) − 1 VSD (0.9 mm) = 0.1 mm')" /><div class="diagram-caption">NIMI चित्र (Fig 1): Vernier सिद्धांत का ग्राफिक प्रमाण — 1 MSD (1 mm) − 1 VSD (0.9 mm) = 0.1 mm</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_lc02.png" alt="NIMI चित्र (Fig 2): मानक 0.02 mm Vernier स्केल — 49 MSD बराबर 50 VSD" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_lc02.png', 'NIMI चित्र (Fig 2): मानक 0.02 mm Vernier स्केल — 49 MSD बराबर 50 VSD')" /><div class="diagram-caption">NIMI चित्र (Fig 2): मानक 0.02 mm Vernier स्केल — 49 MSD बराबर 50 VSD</div></div>
            <div class="callout tip">
              <div class="callout-title">📌 Metric Vernier रीडिंग कैसे पढ़ें? (NIMI उदाहरण सहित)</div>
              <ol>
                <li><strong>NIMI Fig 3 उदाहरण:</strong> Vernier का <code>0</code> निशान Main Scale के <code>60 mm (6 cm)</code> को पार कर चुका है ⇒ <code>MSR = 60 mm</code>। Vernier की <strong>28वीं लाइन</strong> Main Scale की किसी लाइन के ठीक सीध में है (6 के पीछे 2 डिवीज़न यानी 5×5+3 = 28) ⇒ <code>VSR = 28 × 0.02 = 0.56 mm</code>।<br/>
                ⇒ <code>Total Reading = 60 + 0.56 = <strong>60.56 mm</strong></code></li>
                <li><strong>उदाहरण 2:</strong> यदि MSR = <code>24 mm</code> और <code>15वीं</code> लाइन सीध में हो ⇒ <code>24 + (15 × 0.02) = <strong>24.30 mm</strong></code></li>
                <li><strong>उदाहरण 3:</strong> यदि MSR = <code>37 mm</code> और <code>42वीं</code> लाइन सीध में हो ⇒ <code>37 + (42 × 0.02) = <strong>37.84 mm</strong></code></li>
              </ol>
            </div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_reading60.png" alt="NIMI चित्र (Fig 3): 60 mm (MSR) + 28 × 0.02 mm = 60.56 mm रीडिंग पढ़ने की विधि" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_reading60.png', 'NIMI चित्र (Fig 3): 60 mm (MSR) + 28 × 0.02 mm = 60.56 mm रीडिंग पढ़ने की विधि')" /><div class="diagram-caption">NIMI चित्र (Fig 3): 60 mm (MSR) + 28 × 0.02 mm = 60.56 mm रीडिंग पढ़ने की विधि</div></div>
          
          `
        },
        {
          heading: "British / Inch Vernier Caliper (LC = 0.001 inch) — दोनों प्रकार व PYQ",
          html: `

            <p>यूनिवर्सल वर्नियर कैलीपर में अक्सर ऊपर <strong>British (Inch)</strong> और नीचे <strong>Metric (mm)</strong> दोनों स्केल होते हैं। इंच वर्नियर में दो मानक डिज़ाइन मिलते हैं, और <strong>दोनों का Least Count = 0.001 inch</strong> होता है:</p>
            <ul>
              <li><strong>1. 25-Division Inch Vernier (Fig 2):</strong> Main Scale पर <code>1 inch</code> को 10 बड़े भागों (<code>0.1"</code>) में और प्रत्येक को 4 उप-भागों (<code>0.025"</code>) में बाँटते हैं। Main Scale के <code>49</code> छोटे भाग (<code>49 × 0.025" = 1.225"</code>) को 25 Vernier भागों में बाँटा जाता है ⇒ <code>1 VSD = 1.225" ÷ 25 = 0.049"</code>। इसे Main Scale के 2 भागों (<code>0.050"</code>) से तुलना करते हैं ⇒ <code>LC = 0.050" − 0.049" = <strong>0.001"</strong></code>।<br/>
              <em>NIMI Fig 2 उदाहरण:</em> Vernier का '0' <code>1"</code> के बाद <code>2</code> बड़े भाग (<code>0.200"</code>) और <code>1</code> उप-भाग (<code>0.025"</code>) पार कर चुका है, तथा <code>13वाँ</code> डिवीज़न सीध में है ⇒ <code>1.000 + 0.200 + 0.025 + 0.013 = <strong>1.238"</strong></code>।</li>
              <li><strong>2. 50-Division Inch Vernier (PYQ TT Q.109!):</strong> Main Scale पर <code>1 inch</code> को 10 बड़े भाग (<code>0.1"</code>) व प्रत्येक को 2 उप-भाग (<code>0.050"</code>) में बाँटते हैं। Main Scale के <code>49</code> उप-भाग (<code>49 × 0.050" = 2.450"</code>) को 50 Vernier भागों में बाँटते हैं ⇒ <code>1 VSD = 2.450" ÷ 50 = 0.049"</code> ⇒ <code>LC = 0.050" − 0.049" = <strong>0.001"</strong></code>।<br/>
              <em>NIMI / PYQ उदाहरण:</em> Vernier का '0' <code>1"</code> के बाद <code>4</code> बड़े भाग (<code>0.400"</code>) और <code>1</code> उप-भाग (<code>0.050"</code>) पार कर चुका है, तथा <code>9वाँ</code> डिवीज़न सीध में है ⇒ <code>1.000 + 0.400 + 0.050 + 0.009 = <strong>1.459"</strong></code>।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_vernier_inch.png" alt="NIMI चित्र (1.2.35 British Fig 2): 25-Division Inch Vernier Caliper — 1.238&quot; रीडिंग" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_vernier_inch.png', 'NIMI चित्र (1.2.35 British Fig 2): 25-Division Inch Vernier Caliper — 1.238&quot; रीडिंग')" /><div class="diagram-caption">NIMI चित्र (1.2.35 British Fig 2): 25-Division Inch Vernier Caliper — 1.238" रीडिंग</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/pyq/pyq_tt_q109.png" alt="CBT PYQ प्रश्न (TT Q.109): 50-Division Inch Vernier Caliper रीडिंग — 1.400&quot; + 0.050&quot; + 0.009&quot; = 1.459&quot;" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/pyq/pyq_tt_q109.png', 'CBT PYQ प्रश्न (TT Q.109): 50-Division Inch Vernier Caliper रीडिंग — 1.400&quot; + 0.050&quot; + 0.009&quot; = 1.459&quot;')" /><div class="diagram-caption">CBT PYQ प्रश्न (TT Q.109): 50-Division Inch Vernier Caliper रीडिंग — 1.400" + 0.050" + 0.009" = 1.459"</div></div>
            <div id="vernierSimMount"></div>
          
          `
        }
      ]
    },
    {
      id: "4.3",
      title: "4.3 Zero Error (शून्य त्रुटि), सुधार गणित व कार्यशाला सावधानियाँ",
      summary: "Positive vs Negative Zero Error पहचानना, मान निकालना (P− / N+ ट्रिक), त्रुटि के कारण व NIMI रखरखाव नियम।",
      sections: [
        {
          heading: "Zero Error क्या है? पहचान और गणितीय सुधार (P− / N+)",
          html: `

            ${window.ITI_DIAGRAMS.tt_vernier_zero_error}
            <p>माप लेने से पहले जबड़े साफ कर उन्हें धीरे से मिलाना चाहिए। आदर्श अवस्था में Main Scale का <code>0</code> और Vernier Scale का <code>0</code> ठीक एक सीध में होने चाहिए। यदि जबड़े सटाने पर भी दोनों शून्य सीध में न हों (गिरने, जबड़ों के घिसने या बीच में कण फँसने से), तो उपकरण में <strong>Zero Error (शून्य त्रुटि)</strong> होती है:</p>
            <ul>
              <li><strong>Positive Zero Error (+ve):</strong> जब दोनों बाहरी जबड़े मिलाने पर Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>दाईं ओर (आगे)</strong> हो। अर्थात कैलीपर पहले से कुछ 'खुला' दिखा रहा है ⇒ <strong>अंतिम Reading में से घटाते (−) हैं</strong>।<br/>
              <em>हल उदाहरण:</em> यदि जबड़े सटाने पर Vernier का 0 दाएँ है और <strong>3री रेखा</strong> Main Scale से मिलती है, तो Zero Error = <code>+3 × 0.02 = +0.06 mm</code>। यदि किसी शाफ्ट की Observed Reading = <code>25.40 mm</code> आई, तो:<br/>
              <code>True Reading = 25.40 − (+0.06) = <strong>25.34 mm</strong></code>।</li>
              <li><strong>Negative Zero Error (−ve):</strong> जब दोनों बाहरी जबड़े मिलाने पर Vernier का <code>0</code>, Main Scale के <code>0</code> से <strong>बाईं ओर (पीछे)</strong> रह जाए। अर्थात कैलीपर वास्तविक से कम पढ़ रहा है ⇒ <strong>अंतिम Reading में जोड़ते (+) हैं</strong>।<br/>
              <em>हल उदाहरण:</em> यदि Vernier का 0 बाएँ है और 50-भाग स्केल पर <strong>48वीं रेखा</strong> सीध में है, तो Error = <code>−(50 − 48) × 0.02 = −0.04 mm</code>। यदि Observed Reading = <code>25.40 mm</code> आई, तो:<br/>
              <code>True Reading = 25.40 − (−0.04) = 25.40 + 0.04 = <strong>25.44 mm</strong></code>।</li>
            </ul>
            <div class="callout formula">
              <div class="callout-title">🧠 1-सेकंड परीक्षा सूत्र व ट्रिक</div>
              <code>True Reading = Observed Reading − (Zero Error चिह्न सहित)</code> &nbsp;|&nbsp; ट्रिक: <strong>P− / N+</strong> (Positive घटाओ, Negative जोड़ो)।
            </div>
          
          `
        },
        {
          heading: "मापन त्रुटियाँ व NIMI Care and Maintenance",
          html: `

            <div class="callout warn">
              <div class="callout-title">⚠️ ये गलतियाँ Vernier की सटीकता खत्म कर देती हैं</div>
              <ul>
                <li><strong>केवल फिनिश सतह मापें (NIMI नियम):</strong> <em>"Vernier calipers should be used only to measure machined or filed surfaces"</em> — रफ कास्टिंग या स्केल वाली सतह पर जबड़े तुरंत घिस जाते हैं।</li>
                <li><strong>अधिक दबाव (Excessive Pressure):</strong> जबड़ों को जॉब पर ज़ोर से दबाने से स्लाइड मुड़ती है और रीडिंग 0.05–0.10 mm कम आती है; हमेशा हल्का स्पर्श (Gentle Touch) रखें।</li>
                <li><strong>तिरछा रखना (Tilting) व Parallax:</strong> जबड़ों को जॉब के समानांतर रखें और Vernier की मिलती हुई लाइन को ठीक ऊपर 90° से देखें।</li>
                <li><strong>चलती मशीन पर निषेध:</strong> घूमती Lathe Chuck या Milling Cutter के पास माप कभी न लें।</li>
                <li><strong>भंडारण व मिश्रण निषेध:</strong> कभी भी इसे अन्य टूल्स (File/Hammer) के साथ न मिलाएँ; उपयोग के बाद साफ कर हल्का तेल लगाएँ और जबड़ों के बीच <strong>1–2 mm का गैप</strong> छोड़कर केस/बॉक्स में रखें।</li>
              </ul>
            </div>
          
          `
        }
      ]
    },
    {
      id: "4.4",
      title: "4.4 Dial Caliper (Rack & Pinion) व Digital Caliper (0.01 mm)",
      summary: "Dial Caliper की बनावट (100 भाग = 5 mm = 0.05 mm व 0.02 mm), Digital Caliper के 9 भाग, Zero Setting सावधानी व तीनों की तुलना।",
      sections: [
        {
          heading: "Dial Caliper — बनावट, Rack & Pinion मैकेनिज्म व रीडिंग (NIMI 1.2.37)",
          html: `

            <p><strong>Dial Caliper</strong> एक <strong>Direct Reading Instrument</strong> है जो साधारण Vernier Caliper से तेज़ और पढ़ने में आसान होता है। इसमें Vernier Scale के बजाय स्लाइड पर एक गोलाकार डायल गेज और सुई (Dial Hand) लगी होती है।</p>
            <ul>
              <li><strong>कार्य मैकेनिज्म:</strong> बीम के ऊपर एक दाँतेदार पट्टी — <strong>Rack (रैक)</strong> — कटी होती है, जिसमें डायल के पीछे लगा छोटा गियर — <strong>Pinion (पिनियन)</strong> — फँसा होता है। जैसे ही स्लाइड आगे-पीछे चलती है, पिनियन घूमकर डायल की सुई को घुमाता है।</li>
              <li><strong>ग्रेजुएशन व Least Count:</strong>
                <ul>
                  <li><em>0.05 mm मॉडल (NIMI मुख्य चित्र):</em> बीम स्केल पर <strong>5 mm</strong> के निशान होते हैं। डायल को <strong>100 बराबर भागों</strong> में बाँटा जाता है और सुई 1 पूरे चक्कर में <code>5 mm</code> चलती है ⇒ <code>LC = 5 ÷ 100 = <strong>0.05 mm</strong></code>।</li>
                  <li><em>0.02 mm मॉडल:</em> कुछ डायल कैलीपरों में 1 चक्कर = <code>2 mm</code> (100 भाग) होता है ⇒ <code>LC = 2 ÷ 100 = <strong>0.02 mm</strong></code>।</li>
                </ul>
              </li>
              <li><strong>NIMI रीडिंग उदाहरण (Fig 2):</strong> बीम स्केल रीडिंग = <code>25 mm</code> और डायल की सुई <code>24वें</code> निशान पर है (LC = 0.05 mm):<br/>
              ⇒ <code>Total Reading = 25 + (24 × 0.05) = 25 + 1.20 = <strong>26.2 mm</strong></code>।</li>
              <li><strong>देखभाल (Care &amp; Maintenance):</strong> उपयोग से पहले मुलायम कपड़े से साफ करें; बीम, रैक और पिनियन पर <strong>तेल की एक छोटी बूँद</strong> डालें (ताकि फ्री चले); रैक के दाँतों में लोहे के बुरादे (Chips) न जाने दें; Bezel घुमाकर सुई 0 पर सेट करके लॉक करें।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_dial_parts.png" alt="NIMI चित्र (Ex. 1.2.37 Fig 1): Dial Caliper — Dial Hand, Caliper Dial (0.05 mm), Rack & Pinion व Beam Scale" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_dial_parts.png', 'NIMI चित्र (Ex. 1.2.37 Fig 1): Dial Caliper — Dial Hand, Caliper Dial (0.05 mm), Rack & Pinion व Beam Scale')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.37 Fig 1): Dial Caliper — Dial Hand, Caliper Dial (0.05 mm), Rack & Pinion व Beam Scale</div></div>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_dial_reading.png" alt="NIMI चित्र (Ex. 1.2.37 Fig 2): Dial Caliper रीडिंग — 25 mm + (24 × 0.05) = 26.2 mm" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_dial_reading.png', 'NIMI चित्र (Ex. 1.2.37 Fig 2): Dial Caliper रीडिंग — 25 mm + (24 × 0.05) = 26.2 mm')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.37 Fig 2): Dial Caliper रीडिंग — 25 mm + (24 × 0.05) = 26.2 mm</div></div>
          
          `
        },
        {
          heading: "Digital Caliper — 9 भाग, 0.01 mm सटीकता व Zero Setting नियम",
          html: `

            <p><strong>Digital Caliper</strong> (जिसे कभी-कभी बोलचाल में Digital Vernier Caliper कहा जाता है) एक आधुनिक इलेक्ट्रॉनिक प्रिसिजन यंत्र है जो <strong>0.01 mm</strong> की सटीकता तक माप को सीधे <strong>LCD/LED स्क्रीन</strong> पर दिखाता है। यह बीम के अंदर लगे <strong>Capacitive Electronic Sensor</strong> पर कार्य करता है।</p>
            <ul>
              <li><strong>NIMI चित्र के 9 भाग:</strong> (1) Internal Jaws, (2) External Jaws, (3) Power ON/OFF Button, (4) Zero Setting Button, (5) Depth Measuring Blade, (6) Beam Scale, (7) LCD/LED Display, (8) Locking Screw, (9) Metric/Inch (mm/in) Button।</li>
              <li><strong>Zero Setting की सही विधि व सावधानी:</strong> ON/OFF बटन से डिस्प्ले चालू करें; दोनों External Jaws को साफ करके हल्के से आपस में सटाएँ और फिर <strong>ZERO बटन</strong> दबाएँ।<br/>
              <strong>NIMI Caution:</strong> <em>"Always set zero position when turning on the display for the first time."</em> — पहली बार चालू करने पर हमेशा शून्य सेट अवश्य करें!</li>
              <li><strong>बैटरी व कूलैंट सावधानी:</strong> इसमें छोटा बटन सेल (CR2032 / LR44) लगता है; कूलैंट या पानी से बचाने हेतु केवल IP54/IP67 रेटेड मॉडल ही गीले वातावरण में प्रयोग करें।</li>
            </ul>
            <div class="diagram-card"><img class="diagram-img" src="./images/diagrams/nimi_cal_digital_parts.png" alt="NIMI चित्र (Ex. 1.2.37 Digital Fig 1): Digital Caliper के 9 भाग (LCD 20.14 mm, ON/OFF, ZERO, mm/in, Depth Blade)" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('./images/diagrams/nimi_cal_digital_parts.png', 'NIMI चित्र (Ex. 1.2.37 Digital Fig 1): Digital Caliper के 9 भाग (LCD 20.14 mm, ON/OFF, ZERO, mm/in, Depth Blade)')" /><div class="diagram-caption">NIMI चित्र (Ex. 1.2.37 Digital Fig 1): Digital Caliper के 9 भाग (LCD 20.14 mm, ON/OFF, ZERO, mm/in, Depth Blade)</div></div>
          
          `
        },
        {
          heading: "Vernier vs Dial vs Digital तुलना व Chapter 4 Exam Recap",
          html: `

            <div class="table-wrap">
              <table>
                <thead><tr><th>विशेषता</th><th>Vernier Caliper</th><th>Dial Caliper</th><th>Digital Caliper</th></tr></thead>
                <tbody>
                  <tr><td>प्रदर्शन</td><td>Main + Vernier Scale</td><td>Dial + सुई</td><td>LCD / LED स्क्रीन</td></tr>
                  <tr><td>प्रमुख सिद्धांत/मैकेनिज्म</td><td>Vernier Principle</td><td><strong>Rack and Pinion</strong></td><td>Capacitive Sensor</td></tr>
                  <tr><td>सामान्य सटीकता (LC)</td><td>0.02 mm (या 0.001")</td><td>0.05 mm / 0.02 mm</td><td><strong>0.01 mm</strong></td></tr>
                  <tr><td>बैटरी</td><td>नहीं</td><td>नहीं</td><td>हाँ (CR2032 / LR44)</td></tr>
                  <tr><td>मुख्य फायदा / सीमा</td><td>सबसे मजबूत व कूलैंट-रोधी; पढ़ने में समय</td><td>तेज़ रीडिंग; रैक में चिप्स फँसने का डर</td><td>तुरंत mm↔inch व किसी भी जगह Zero; बैटरी/नमी सावधानी</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout exam">
              <div class="callout-title">🎯 Chapter 4 Exam &amp; Viva के 6 पक्के प्रश्न</div>
              <ul>
                <li><strong>1.</strong> साधारण कैलीपर का साइज कहाँ से कहाँ तक नापा जाता है? → <strong>Pivot/Rivet केंद्र से टाँग की नोक</strong> तक।</li>
                <li><strong>2.</strong> Jenny Caliper के अन्य नाम व उपयोग? → <strong>Odd-leg / Hermaphrodite / Leg &amp; Point Caliper</strong> — समानांतर मार्किंग व गोल छड़ का केंद्र ज्ञात करना।</li>
                <li><strong>3.</strong> सामान्य Metric Vernier Caliper का LC व संबंध? → <strong>0.02 mm</strong> (49 MSD = 50 VSD)।</li>
                <li><strong>4.</strong> British Vernier Caliper का LC क्या है? → <strong>0.001 inch</strong>।</li>
                <li><strong>5.</strong> Dial Caliper किस मैकेनिज्म पर चलता है? → <strong>Rack and Pinion</strong> (100 भाग = 5 mm ⇒ 0.05 mm)।</li>
                <li><strong>6.</strong> Positive व Negative Zero Error का सुधार? → <strong>Positive घटाएँ (−)</strong>, <strong>Negative जोड़ें (+)</strong>।</li>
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
