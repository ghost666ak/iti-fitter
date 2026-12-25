// Official NIMI & NCVT CBT Pattern Question Bank (96 Bilingual Questions)
// Every question includes: examTag, examYear, hint, exp (detailed explanation), and wrongReasons (option-wise reasoning).

window.ITI_QUIZZES = [
  // ==================== TRADE THEORY (TT: 50 Questions) ====================
  {
    id: "tt1", subject: "TT", topic: "Safety",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "बिजली के उपकरणों में लगी आग बुझाने के लिए किस प्रकार के अग्निशामक (Fire Extinguisher) का उपयोग किया जाता है?",
    options: ["Foam Type", "Water Type", "CO₂ (Carbon Dioxide) Type", "Soda Acid Type"],
    ans: 2,
    hint: "बिजली की आग पर ऐसा माध्यम चुनें जो करंट का चालक (Conductor) न हो।",
    exp: "बिजली की आग पर पानी या फोम कभी प्रयोग नहीं करते क्योंकि वे बिजली के सुचालक हैं। CO₂ या Halon/DCP (Non-conductive) का उपयोग किया जाता है।",
    wrongReasons: [
      "Foam में पानी व झाग होता है जो बिजली का सुचालक है, इससे करंट लग सकता है।",
      "Water बिजली का सुचालक है और शॉर्ट सर्किट व करंट का खतरा बढ़ाता है।",
      "सही: CO₂ गैस गैर-चालक (Non-conductive) है और ऑक्सीजन रोककर आग बुझाती है।",
      "Soda Acid में जलीय घोल होता है, जो केवल Class A (लकड़ी/कागज) के लिए है।"
    ]
  },
  {
    id: "tt2", subject: "TT", topic: "Safety",
    examTag: "NCVT CBT Pattern • ISO 7010", examYear: "2024 CBT",
    q: "अनिवार्य सुरक्षा संकेत (Mandatory Sign) का आकार और पृष्ठभूमि का रंग क्या होता है?",
    options: ["त्रिभुजाकार, पीली पृष्ठभूमि", "गोल, नीली पृष्ठभूमि पर सफेद प्रतीक", "गोल, लाल बॉर्डर व क्रॉस", "वर्गाकार, हरी पृष्ठभूमि"],
    ans: 1,
    hint: "Mandatory का पहला अक्षर 'M' है और यह बताता है कि क्या पहनना या करना ज़रूरी है (जैसे Wear Helmet)।",
    exp: "Mandatory Sign गोल आकार का होता है जिसमें ठोस नीली पृष्ठभूमि (कम से कम 50%) पर सफेद प्रतीक बना होता है।",
    wrongReasons: [
      "त्रिभुजाकार व पीली पृष्ठभूमि Warning Sign (चेतावनी संकेत) की होती है।",
      "सही: Mandatory Sign हमेशा गोल आकार, नीले बैकग्राउंड व सफेद चिह्न में होता है।",
      "गोल, लाल बॉर्डर व तिरछी क्रॉस रेखा Prohibition Sign (निषेध संकेत) की पहचान है।",
      "वर्गाकार व हरी पृष्ठभूमि Safe Condition Sign (जैसे First Aid/Exit) के लिए होती है।"
    ]
  },
  {
    id: "tt3", subject: "TT", topic: "Safety",
    examTag: "NIMI QB • NCVT CBT", examYear: "2023 CBT",
    q: "जापानी 5S प्रणाली में 'Seiton' (सेइतोन) का क्या अर्थ है?",
    options: ["Sort (छँटाई)", "Set in Order (सुव्यवस्था)", "Shine (सफाई)", "Sustain (अनुशासन)"],
    ans: 1,
    hint: "5S के दूसरे चरण में हर औज़ार के लिए एक तय जगह बनाई जाती है।",
    exp: "5S का क्रम: 1. Seiri (Sort), 2. Seiton (Set in Order — सुव्यवस्था), 3. Seiso (Shine), 4. Seiketsu (Standardize), 5. Shitsuke (Sustain)।",
    wrongReasons: [
      "Sort पहले चरण 'Seiri' (छँटाई) का अर्थ है, Seiton का नहीं।",
      "सही: Seiton दूसरा S है जिसका अर्थ 'हर वस्तु को सही व तय स्थान पर रखना' है।",
      "Shine तीसरे चरण 'Seiso' (नियमित सफाई) का अर्थ है।",
      "Sustain पाँचवें चरण 'Shitsuke' (नियमों का पालन व अनुशासन) का अर्थ है।"
    ]
  },
  {
    id: "tt4", subject: "TT", topic: "Safety",
    examTag: "NIMI Official QB", examYear: "NIMI QB",
    q: "खतरे को नियंत्रित करने के क्रम (Hierarchy of Control) में सबसे अंतिम और कम प्रभावी उपाय कौन-सा है?",
    options: ["Elimination", "Engineering Control", "Substitution", "PPE (Personal Protective Equipment)"],
    ans: 3,
    hint: "खतरे को हटाने के बाद भी जब जोखिम बचे, तब शरीर की सुरक्षा के लिए जो पहना जाता है वह अंतिम उपाय है।",
    exp: "सबसे प्रभावी उपाय Elimination (खतरे को जड़ से हटाना) है और सबसे अंतिम उपाय PPE पहनना है।",
    wrongReasons: [
      "Elimination (खतरे को पूरी तरह हटाना) सबसे पहला और सबसे प्रभावी उपाय है।",
      "Engineering Control (मशीन गार्ड लगाना) तीसरे स्थान पर आता है, अंतिम नहीं।",
      "Substitution (कम खतरनाक विकल्प चुनना) दूसरा उपाय है।",
      "सही: PPE केवल कर्मचारी को ढकता है, खतरा बना रहता है — इसलिए यह सबसे अंतिम स्तर है।"
    ]
  },
  {
    id: "tt5", subject: "TT", topic: "Safety",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2022 CBT",
    q: "आग लगने के लिए आवश्यक तीन तत्व (Fire Triangle) कौन-से हैं?",
    options: ["Fuel, Heat, Nitrogen", "Fuel, Heat, Oxygen", "Fuel, CO₂, Heat", "Oxygen, Water, Fuel"],
    ans: 1,
    hint: "हवा की वह गैस जो जलने में मदद करती है, ईंधन और गर्मी के साथ जुड़ती है।",
    exp: "Fire Triangle के तीन तत्व: Heat (ऊष्मा), Fuel (ईंधन) और Oxygen (ऑक्सीजन)। इनमें से एक भी हटाने पर आग बुझ जाती है।",
    wrongReasons: [
      "Nitrogen आग जलने में मदद नहीं करती बल्कि आग को दबाती है।",
      "सही: Fuel + Heat + Oxygen मिलकर Fire Triangle बनाते हैं।",
      "CO₂ आग बुझाने वाली गैस है, आग लगाने वाला तत्व नहीं।",
      "Water आग को ठंडा करके बुझाता है, Fire Triangle का हिस्सा नहीं है।"
    ]
  },
  {
    id: "tt6", subject: "TT", topic: "Safety",
    examTag: "NIMI Official QB", examYear: "2024 CBT",
    q: "प्राथमिक चिकित्सा (First Aid) के '3P' क्या हैं?",
    options: ["Pull, Aim, Squeeze", "Preserve life, Prevent deterioration, Promote recovery", "Plan, Prepare, Perform", "Protect, Pass, Prevent"],
    ans: 1,
    hint: "तीनों P का अर्थ जान बचाना, हालत बिगड़ने से रोकना और जल्दी ठीक होने में मदद करना है।",
    exp: "First Aid के 3 उद्देश्य (3P): Preserve life, Prevent deterioration और Promote recovery।",
    wrongReasons: [
      "Pull, Aim, Squeeze (+ Sweep = PASS) अग्निशामक चलाने की विधि है, First Aid नहीं।",
      "सही: यही प्राथमिक चिकित्सा के तीन मूल उद्देश्य (3Ps) हैं।",
      "Plan, Prepare, Perform कार्य योजना के शब्द हैं, First Aid के 3P नहीं।",
      "Protect, Pass, Prevent कोई मानक First Aid नियम नहीं है।"
    ]
  },
  {
    id: "tt7", subject: "TT", topic: "Safety",
    examTag: "NIMI Safety Module", examYear: "NIMI QB",
    q: "LOTO (Lockout Tagout) का मुख्य नियम क्या है?",
    options: ["One Lock, Many Persons", "One Person, One Lock", "No Lock Needed", "Only Supervisor Locks"],
    ans: 1,
    hint: "जिस व्यक्ति ने मशीन बंद करके ताला लगाया है, चाबी भी उसी के पास होनी चाहिए।",
    exp: "'One Person, One Lock' — सुरक्षा नियम के अनुसार जिसने ताला लगाया है, केवल वही उसे खोल सकता है।",
    wrongReasons: [
      "एक ताले पर कई लोगों की निर्भरता खतरनाक है क्योंकि कोई दूसरा गलती से चालू कर सकता है।",
      "सही: प्रत्येक कर्मचारी अपना अलग ताला लगाता है और वही खोलता है।",
      "मरम्मत के समय बिना ताले के मशीन अचानक चालू होने से गंभीर दुर्घटना हो सकती है।",
      "हर काम करने वाले तकनीशियन को स्वयं का लॉक लगाना आवश्यक है, सिर्फ सुपरवाइज़र नहीं।"
    ]
  },
  {
    id: "tt8", subject: "TT", topic: "Safety",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "मशरूम हेड (Mushroom Head) वाली छेनी का उपयोग क्यों नहीं करना चाहिए?",
    options: ["यह कटती नहीं है", "चोट मारने पर धातु के टुकड़े छिटककर चोट पहुंचा सकते हैं", "इसका वजन कम होता है", "यह नरम होती है"],
    ans: 1,
    hint: "हथौड़े से बार-बार चोट लगने से छेनी का ऊपरी सिरा फैलकर मुड़ जाता है।",
    exp: "मशरूम हेड पर हथौड़ा मारने से धातु के छोटे तेज कण टूटकर आँख या शरीर में लग सकते हैं; इसलिए पहले इसे ग्राइंड करके ठीक करें।",
    wrongReasons: [
      "कटिंग सिरा ठीक होने पर भी ऊपरी सिरे के फटने का खतरा रहता है।",
      "सही: ऊपरी सिरे के मुड़े हुए धातु के कण छिटककर गंभीर चोट दे सकते हैं।",
      "मशरूम हेड से वजन कम नहीं होता।",
      "समस्या नरमी की नहीं, ऊपरी सिरे के टूटकर उड़ने की है।"
    ]
  },
  {
    id: "tt9", subject: "TT", topic: "Safety",
    examTag: "NCVT CBT • Fire Safety", examYear: "2022 CBT",
    q: "Class 'D' की आग किस प्रकार के पदार्थों में लगती है?",
    options: ["लकड़ी और कागज", "पेट्रोल और डीजल", "ज्वलनशील गैसें (LPG)", "ज्वलनशील धातुएँ (मैग्नीशियम, सोडियम)"],
    ans: 3,
    hint: "A = ठोस, B = तरल, C = गैस — तो D किसके लिए बचा?",
    exp: "Class D की आग ज्वलनशील धातुओं (Magnesium, Sodium, Potassium, Titanium) में लगती है, जिसे Special Dry Powder (TEC) से बुझाते हैं।",
    wrongReasons: [
      "लकड़ी, कागज व कपड़ा Class 'A' आग की श्रेणी में आते हैं।",
      "पेट्रोल, डीजल व पेंट जैसे तरल पदार्थ Class 'B' आग में आते हैं।",
      "LPG या एसिटिलीन जैसी गैसें Class 'C' आग की श्रेणी में आती हैं।",
      "सही: ज्वलनशील धातुओं की आग को Class 'D' कहा जाता है।"
    ]
  },
  {
    id: "tt10", subject: "TT", topic: "Safety",
    examTag: "NIMI Machine Safety QB", examYear: "NIMI QB",
    q: "लेथ या ड्रिल मशीन चालू करने से पहले चक से किसे बाहर निकालना अनिवार्य है?",
    options: ["Tool Post", "Chuck Key (चक की)", "Tailstock", "Job"],
    ans: 1,
    hint: "जॉब कसने के बाद जो चाबी चक में लगी रह जाती है, मशीन घूमते ही बाहर छिटकती है।",
    exp: "Chuck Key लगे रहने पर मशीन चालू करते ही वह तेज़ रफ्तार से गोली की तरह छिटककर ऑपरेटर को गंभीर चोट पहुंचा सकती है।",
    wrongReasons: [
      "Tool Post मशीन का स्थायी हिस्सा है जिस पर कटिंग टूल बंधा रहता है।",
      "सही: जॉब कसने के तुरंत बाद Chuck Key निकाल लेना अनिवार्य सुरक्षा नियम है।",
      "Tailstock लेथ के बेड पर लगा सहारा देने वाला भाग है।",
      "Job को तो मशीनिंग के लिए चक में पकड़ा ही जाता है।"
    ]
  },
  {
    id: "tt11", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "मीट्रिक प्रणाली में Steel Rule का अल्पतमांक (Least Count) कितना होता है?",
    options: ["0.02 mm", "0.01 mm", "0.5 mm", "1.0 mm"],
    ans: 2,
    hint: "स्टील रूल पर 1 mm के आधे भाग तक सबसे छोटे निशान बने होते हैं।",
    exp: "Steel Rule का Metric Least Count = 0.5 mm और British Least Count = 1/64 inch होता है।",
    wrongReasons: [
      "0.02 mm Vernier Caliper का अल्पतमांक है, Steel Rule का नहीं।",
      "0.01 mm Outside Micrometer का अल्पतमांक है।",
      "सही: स्टील रूल न्यूनतम 0.5 mm (आधा मिलीमीटर) तक पढ़ सकता है।",
      "1.0 mm से भी छोटे (आधे mm के) निशान स्टील रूल के एक किनारे पर होते हैं।"
    ]
  },
  {
    id: "tt12", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NIMI QB • NCVT CBT", examYear: "2023 CBT",
    q: "पैटर्न मेकिंग (Foundry / Moulding) कार्य में किस Steel Rule का उपयोग किया जाता है?",
    options: ["Narrow Rule", "Hook Rule", "Flexible Rule", "Shrink Rule"],
    ans: 3,
    hint: "पिघली धातु ठंडी होने पर सिकुड़ती है — उस सिकुड़न (Shrinkage) के नाम से जुड़ा रूल चुनें।",
    exp: "Shrink Rule में धातु के ठंडा होकर सिकुड़ने (Shrinkage allowance) के हिसाब से निशान थोड़े बड़े बने होते हैं।",
    wrongReasons: [
      "Narrow Rule (लगभग 5 mm चौड़ा) संकरी जगहों व स्लॉट की गहराई मापने हेतु है।",
      "Hook Rule पाइप या किनारे के अंदर से टिकाकर माप लेने के लिए है।",
      "Flexible Rule घुमावदार (Curved) सतहों को मापने के लिए पतला व लचीला होता है।",
      "सही: Foundry/Pattern making में Shrinkage allowance के कारण Shrink Rule उपयोग होता है।"
    ]
  },
  {
    id: "tt13", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "गोल छड़ का केंद्र (Centre) ज्ञात करने और किनारे के समानांतर रेखा खींचने के लिए किस कैलीपर का उपयोग होता है?",
    options: ["Outside Caliper", "Inside Caliper", "Odd-Leg / Jenny Caliper", "Vernier Caliper"],
    ans: 2,
    hint: "इसकी एक टाँग सीधी व नुकीली और दूसरी 45° पर मुड़ी होती है; इसे Hermaphrodite भी कहते हैं।",
    exp: "Odd-Leg / Jenny / Hermaphrodite Caliper की एक टाँग 45° पर अंदर मुड़ी होती है और यह मुख्यतः Marking Tool के रूप में प्रसिद्ध है।",
    wrongReasons: [
      "Outside Caliper केवल बाहरी व्यास व मोटाई ट्रांसफर करके मापने हेतु है।",
      "Inside Caliper छेद या स्लॉट की भीतरी चौड़ाई मापने हेतु है।",
      "सही: Jenny / Odd-Leg Caliper से किनारे के समानांतर लाइन व गोल छड़ का केंद्र निकालते हैं।",
      "Vernier Caliper एक सूक्ष्ममापी यंत्र है, मार्किंग कर केंद्र खोजने वाला कैलीपर नहीं।"
    ]
  },
  {
    id: "tt14", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NIMI Measuring Module", examYear: "2022 CBT",
    q: "साधारण कैलीपर (Ordinary Caliper) का साइज कैसे लिया जाता है?",
    options: ["दोनों टाँगों की चौड़ाई से", "पूरी लंबाई से", "रिवेट/पिवट के केंद्र से टाँग की नोक तक", "हैंडल की लंबाई से"],
    ans: 2,
    hint: "जहाँ दोनों टाँगें घूमती हैं वहाँ से मापने वाले नुकीले सिरे तक की दूरी देखें।",
    exp: "साधारण कैलीपर का साइज उसके Center of Rivet/Pivot से Point of Leg तक की दूरी से लिया जाता है (जैसे 100, 150, 200, 300 mm)।",
    wrongReasons: [
      "टाँगों की चौड़ाई तो जॉब के अनुसार खुलती-बंद होती रहती है।",
      "पिवट के ऊपर स्प्रिंग या सिरे की अतिरिक्त लंबाई साइज में नहीं गिनी जाती।",
      "सही: पिवट/रिवेट के केंद्र से टाँग की नोक तक की दूरी ही कैलीपर का साइज है।",
      "साधारण कैलीपर में अलग से हैंडल नहीं होता।"
    ]
  },
  {
    id: "tt15", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "एक सामान्य मीट्रिक वर्नियर कैलीपर का Least Count कितना होता है?",
    options: ["0.5 mm", "0.01 mm", "0.02 mm", "0.001 mm"],
    ans: 2,
    hint: "49 MSD = 50 VSD मानकर 1 − 49/50 की गणना करें।",
    exp: "LC = 1 MSD − 1 VSD = 1 mm − 49/50 mm = 1/50 mm = 0.02 mm।",
    wrongReasons: [
      "0.5 mm Steel Rule का अल्पतमांक है।",
      "0.01 mm सामान्य Outside Micrometer का अल्पतमांक है।",
      "सही: 49 मुख्य पैमाने के भाग = 50 वर्नियर भाग होने पर LC = 0.02 mm मिलता है।",
      "0.001 mm Vernier Micrometer का अल्पतमांक है।"
    ]
  },
  {
    id: "tt16", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NIMI Precision Module", examYear: "NIMI QB",
    q: "Dial Caliper में स्लाइड की सीधी गति को डायल की सुई की घूर्णन गति में किस मैकेनिज्म से बदला जाता है?",
    options: ["Screw and Nut", "Rack and Pinion", "Cam and Follower", "Ratchet and Pawl"],
    ans: 1,
    hint: "बीम पर दाँतेदार पट्टी (Rack) होती है जिस पर छोटा गियर (Pinion) घूमता है।",
    exp: "Dial Caliper में Rack and Pinion mechanism का उपयोग होता है, इसलिए इसमें बैटरी की आवश्यकता नहीं पड़ती।",
    wrongReasons: [
      "Screw and Nut सिद्धांत Micrometer में उपयोग होता है, Dial Caliper में नहीं।",
      "सही: बीम पर बने Rack के दाँतों से जुड़ा Pinion डायल की सुई को घुमाता है।",
      "Cam and Follower इंजन वाल्व या ऑटोमेशन में उपयोग होता है।",
      "Ratchet and Pawl घड़ी या रैचेट रिंच में एक-दिशा गति के लिए होता है।"
    ]
  },
  {
    id: "tt17", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NIMI Calculation Pattern", examYear: "2023 CBT",
    q: "0.02 mm LC वाले Vernier Caliper में MSR = 24 mm और VSR = 15 है, तो कुल रीडिंग क्या होगी?",
    options: ["24.15 mm", "24.30 mm", "25.50 mm", "24.02 mm"],
    ans: 1,
    hint: "सूत्र लगाएँ: Reading = MSR + (VSR × LC)।",
    exp: "Reading = MSR + (VSR × LC) = 24 + (15 × 0.02) = 24 + 0.30 = 24.30 mm।",
    wrongReasons: [
      "आपने 15 को 0.02 से गुणा किए बिना सीधे 0.15 जोड़ दिया (15 × 0.02 = 0.30 होता है)।",
      "सही: 24 + (15 × 0.02) = 24.30 mm।",
      "25.50 mm गलत जोड़ है; वर्नियर हिस्सा 1 mm से हमेशा कम रहता है।",
      "0.02 को 15 से गुणा करना भूल गए, केवल LC जोड़ दिया।"
    ]
  },
  {
    id: "tt18", subject: "TT", topic: "Steel Rule & Calipers",
    examTag: "NCVT CBT 2023/2024 • NIMI QB", examYear: "2024 CBT",
    q: "निम्न में से कौन-सा यंत्र बाहरी व्यास, आंतरिक व्यास/खाँचों (Grooves) और गहराई — तीनों की सटीक माप एक साथ ले सकता है?",
    options: ["Vernier Caliper", "Outside Micrometer", "Inside Caliper", "Surface Gauge"],
    ans: 0,
    hint: "इसमें Outside jaws, Inside jaws और पीछे एक Depth rod भी होती है।",
    exp: "Vernier Caliper में बाहरी जबड़े, आंतरिक जबड़े और गहराई मापने की छड़ (Depth bar) तीनों होते हैं।",
    wrongReasons: [
      "सही: Vernier Caliper एक बहुउद्देशीय सूक्ष्ममापी यंत्र है जो तीनों माप लेता है।",
      "Outside Micrometer केवल बाहरी माप (व्यास/मोटाई) ले सकता है।",
      "Inside Caliper सिर्फ भीतरी माप के लिए है और वह अप्रत्यक्ष (Indirect) टूल है।",
      "Surface Gauge मुख्यतः मार्किंग व सेंटरिंग टूल है।"
    ]
  },
  {
    id: "tt19", subject: "TT", topic: "Micrometer",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "Outside Micrometer किस कार्य सिद्धांत (Working Principle) पर कार्य करता है?",
    options: ["Rack and Pinion", "Vernier Principle", "Screw and Nut (Lead & Pitch)", "Hydraulic Pressure"],
    ans: 2,
    hint: "इसके अंदर स्पिंडल पर 0.5 mm पिच की बारीक थ्रेड और स्लीव में नट होता है।",
    exp: "माइक्रोमीटर Screw and Nut (पेंच और ढिबरी) के सिद्धांत पर काम करता है — एक चक्कर में स्पिंडल 1 पिच (0.5 mm) आगे बढ़ता है।",
    wrongReasons: [
      "Rack and Pinion सिद्धांत Dial Caliper व Dial Test Indicator में होता है।",
      "Vernier Principle दो स्केल के अंतर पर Vernier Caliper में लागू होता है।",
      "सही: माइक्रोमीटर Screw and Nut (Lead & Pitch) सिद्धांत पर काम करता है।",
      "Hydraulic Pressure तरल दबाव नियम (Pascal's law) पर आधारित है।"
    ]
  },
  {
    id: "tt20", subject: "TT", topic: "Micrometer",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "एक मेट्रिक आउटसाइड माइक्रोमीटर का अल्पतमांक (Least Count) कितना होता है?",
    options: ["0.02 mm", "0.01 mm", "0.05 mm", "0.1 mm"],
    ans: 1,
    hint: "Pitch (0.5 mm) को Thimble के 50 भागों से भाग दें।",
    exp: "Spindle Pitch = 0.5 mm, Thimble Divisions = 50 ⇒ LC = 0.5 / 50 = 0.01 mm।",
    wrongReasons: [
      "0.02 mm Vernier Caliper का Least Count है।",
      "सही: 0.5 mm / 50 = 0.01 mm (जबकि ब्रिटिश में 0.001 inch)।",
      "0.05 mm कुछ विशेष Vernier Calipers में मिलता है।",
      "0.1 mm मोटे वर्नियर स्केल में होता है, माइक्रोमीटर इससे 10 गुना अधिक सटीक है।"
    ]
  },
  {
    id: "tt21", subject: "TT", topic: "Micrometer",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2022 CBT",
    q: "माइक्रोमीटर में Ratchet Stop (रैचेट स्टॉप) का मुख्य कार्य क्या है?",
    options: ["स्पिंडल को लॉक करना", "जॉब पर एकसमान (Uniform) दबाव सुनिश्चित करना", "Zero error ठीक करना", "रीडिंग पढ़ना"],
    ans: 1,
    hint: "जब जॉब छू जाता है तो यह 'टिक-टिक' की आवाज़ करके अतिरिक्त दबाव रोकता है।",
    exp: "Ratchet Stop सभी मापों में जॉब पर एकसमान और सीमित दबाव बनाए रखता है ताकि थ्रेड या फ्रेम पर जोर न पड़े।",
    wrongReasons: [
      "स्पिंडल को लॉक करने का काम Lock Nut करता है, Ratchet Stop नहीं।",
      "सही: एकसमान दबाव (Uniform measuring pressure) बनाए रखना इसका मुख्य कार्य है।",
      "Zero error को स्लीव घुमाने वाले C-Spanner से ठीक किया जाता है।",
      "रीडिंग Sleeve और Thimble से पढ़ी जाती है।"
    ]
  },
  {
    id: "tt22", subject: "TT", topic: "Micrometer",
    examTag: "NIMI QB • NCVT CBT", examYear: "2023 CBT",
    q: "0–25 mm Micrometer में यदि Sleeve Reading = 12.5 mm और Thimble का 16वाँ निशान Datum line से मिलता है, तो सही रीडिंग क्या होगी?",
    options: ["12.16 mm", "12.66 mm", "13.16 mm", "12.56 mm"],
    ans: 1,
    hint: "12.50 mm में (16 × 0.01 mm) जोड़ें।",
    exp: "Total Reading = Sleeve Reading + (Thimble × 0.01) = 12.50 + 0.16 = 12.66 mm।",
    wrongReasons: [
      "आपने Sleeve का 0.50 mm वाला आधा निशान जोड़ना छोड़ दिया (12 + 0.16 लिखा)।",
      "सही: 12.50 + 0.16 = 12.66 mm।",
      "13.16 mm तब होता जब Sleeve 13.0 पर होती।",
      "गणना में 0.50 + 0.16 = 0.66 होता है, 0.56 नहीं।"
    ]
  },
  {
    id: "tt23", subject: "TT", topic: "Micrometer",
    examTag: "NIMI Micrometer Module", examYear: "NIMI QB",
    q: "यदि किसी माइक्रोमीटर में Positive Zero Error (+0.02 mm) है, तो सही माप पाने के लिए क्या करेंगे?",
    options: ["रीडिंग में 0.02 mm जोड़ेंगे", "रीडिंग से 0.02 mm घटाएंगे", "0.02 mm से गुणा करेंगे", "कोई बदलाव नहीं करेंगे"],
    ans: 1,
    hint: "Positive error होने पर यंत्र पहले से ही 0.02 अधिक दिखा रहा है — असली माप के लिए अतिरिक्त हटाना होगा।",
    exp: "सूत्र: Actual Reading = Observed Reading − Zero Error। इसलिए Positive error घटाते (-) हैं और Negative error जोड़ते (+) हैं।",
    wrongReasons: [
      "जोड़ने का नियम Negative Zero Error में लागू होता है, Positive में नहीं।",
      "सही: पहले से बढ़ी हुई त्रुटि को हटाने के लिए 0.02 mm घटाया जाता है।",
      "Zero error कभी गुणा या भाग नहीं की जाती।",
      "त्रुटि न घटाने पर हर माप 0.02 mm गलत आएगी।"
    ]
  },
  {
    id: "tt24", subject: "TT", topic: "Micrometer",
    examTag: "NCVT CBT • NIMI QB", examYear: "2024 CBT",
    q: "Vernier Micrometer का Least Count कितना होता है?",
    options: ["0.01 mm", "0.02 mm", "0.001 mm", "0.005 mm"],
    ans: 2,
    hint: "इसमें Sleeve पर 10 वर्नियर भाग होते हैं जो 0.01 mm को भी 10 हिस्सों में बाँटते हैं।",
    exp: "Vernier Micrometer का LC = 0.01 mm / 10 = 0.001 mm (1 माइक्रोन) होता है।",
    wrongReasons: [
      "0.01 mm साधारण Outside Micrometer का अल्पतमांक है।",
      "0.02 mm Vernier Caliper का अल्पतमांक है।",
      "सही: Vernier scale जुड़े होने से यह 0.001 mm तक सटीक माप लेता है।",
      "0.005 mm मानक Vernier Micrometer का अल्पतमांक नहीं है।"
    ]
  },
  {
    id: "tt25", subject: "TT", topic: "Marking Tools",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "ड्रिलिंग से पहले ड्रिल बिट को बैठाने के लिए किस पंच का प्रयोग होता है और उसका कोण क्या होता है?",
    options: ["Prick Punch (30°)", "Dot Punch (60°)", "Centre Punch (90°)", "Pin Punch"],
    ans: 2,
    hint: "ड्रिल के पॉइंट को फिसलने से रोकने के लिए चौड़ा व गहरा निशान चाहिए।",
    exp: "Centre Punch का कोण 90° होता है, जिससे बना चौड़ा निशान ड्रिल पॉइंट को सही केंद्र पर बैठने में मदद करता है।",
    wrongReasons: [
      "Prick Punch (30°) हल्के निशान या Divider की नोक बैठाने हेतु होता है।",
      "Dot Punch (60°) मार्किंग लाइनों को स्थायी (Witness marks) करने हेतु है।",
      "सही: Centre Punch (90°) ड्रिल होल का केंद्र चिह्नित करने हेतु उपयोग होता है।",
      "Pin Punch चपटा होता है, यह पिन/डॉवेल निकालने के लिए है, पंचिंग के लिए नहीं।"
    ]
  },
  {
    id: "tt26", subject: "TT", topic: "Marking Tools",
    examTag: "NCVT CBT 2023/2024 • NIMI QB", examYear: "2023 CBT",
    q: "ट्राई स्क्वायर (Try Square) का मुख्य उपयोग क्या है?",
    options: ["केवल लंबाई मापना", "90° समकोणता (Squareness) व समतलता जाँचना", "60° पर रेखा खींचना", "अधिक कोण नापना"],
    ans: 1,
    hint: "इसके Stock और Blade आपस में ठीक 90° पर जुड़े होते हैं।",
    exp: "Try Square का उपयोग मशीनिंग या फाइलिंग की गई सतहों की समतलता (Flatness) और 90° समकोणता (Squareness) जाँचने के लिए होता है।",
    wrongReasons: [
      "लंबाई मापने का मुख्य कार्य Steel Rule करता है (कुछ Try square ब्लेड पर केवल सहायक निशान होते हैं)।",
      "सही: 90° समकोणता और समतलता जाँचना Try Square का मुख्य कार्य है।",
      "60° की रेखा खींचने के लिए Bevel Protractor या सेट स्क्वायर उपयोग होता है।",
      "अधिक कोण (Obtuse angle) मापने का यंत्र Try Square नहीं है।"
    ]
  },
  {
    id: "tt27", subject: "TT", topic: "Marking Tools",
    examTag: "NCVT CBT Pattern • NIMI QB", examYear: "2024 CBT",
    q: "V-Block के दोनों किनारों (Sides) पर बने खाँचों (Grooves) का क्या उपयोग है?",
    options: ["सुंदर दिखने के लिए", "वजन कम करने के लिए", "U-Clamp को फँसाकर जॉब को जकड़ने के लिए", "कूलैंट बहाने के लिए"],
    ans: 2,
    hint: "गोल छड़ को बिना हिले पकड़ने के लिए ऊपर से क्लैम्प कैसे फँसेगा?",
    exp: "V-Block के दोनों तरफ बने स्लॉट U-Clamp की भुजाओं को फँसाने के लिए होते हैं ताकि गोल जॉब को मजबूती से कसा जा सके।",
    wrongReasons: [
      "इंजीनियरिंग टूल्स में खाँचे दिखावे के लिए नहीं, कार्यात्मक उपयोग के लिए होते हैं।",
      "इन छोटे स्लॉट का उद्देश्य वजन घटाना नहीं है।",
      "सही: ये साइड स्लॉट U-Clamp को फिट करने के लिए बनाए जाते हैं।",
      "V-Block मुख्यतः मार्किंग व सेटअप टूल है, कूलैंट नाली नहीं।"
    ]
  },
  {
    id: "tt28", subject: "TT", topic: "Marking Tools",
    examTag: "NIMI Angular Module", examYear: "NIMI QB",
    q: "Vernier Bevel Protractor का Least Count कितना होता है?",
    options: ["1°", "5 मिनट (5')", "1 मिनट (1')", "0.02 mm"],
    ans: 1,
    hint: "1 डिग्री = 60 मिनट, और इसका वर्नियर 23° को 12 भागों में बाँटता है।",
    exp: "Vernier Bevel Protractor का अल्पतमांक 5 मिनट (5') होता है।",
    wrongReasons: [
      "1° साधारण Bevel Protractor का अल्पतमांक होता है, Vernier का नहीं।",
      "सही: Vernier Bevel Protractor 5 मिनट (1° का 12वाँ भाग) तक माप सकता है।",
      "1 मिनट तक की सटीकता Sine Bar व Slip Gauges से मिलती है।",
      "0.02 mm रैखिक (Linear) माप है, कोणीय नहीं।"
    ]
  },
  {
    id: "tt29", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2022 CBT",
    q: "बेंच वाइस (Bench Vice) का साइज किसके द्वारा व्यक्त किया जाता है?",
    options: ["कुल वजन से", "स्पिंडल की लंबाई से", "जबड़ों की चौड़ाई (Width of Jaws) से", "बेस प्लेट से"],
    ans: 2,
    hint: "वाइस के उस हिस्से की चौड़ाई देखें जो जॉब को पकड़ता है (जैसे 100 mm, 125 mm, 150 mm)।",
    exp: "Bench Vice का साइज उसके जबड़ों की चौड़ाई (Width of Jaws) से लिया जाता है।",
    wrongReasons: [
      "वाइस का साइज वजन (kg) से नहीं बल्कि जबड़ों की चौड़ाई (mm) से बताते हैं।",
      "स्पिंडल की लंबाई साइज मानक नहीं है।",
      "सही: Width of Jaws (जैसे 100/125/150 mm) ही बेंच वाइस का साइज है।",
      "बेस प्लेट सिर्फ बेंच पर बोल्ट से कसने के लिए होती है।"
    ]
  },
  {
    id: "tt30", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT 2023/2024 • NIMI QB", examYear: "2023 CBT",
    q: "90° कोने के पास फाइलिंग करते समय बगल की तैयार सतह को कटने से बचाने के लिए कौन-सी फाइल प्रयोग करते हैं?",
    options: ["Round File", "Triangular File", "Hand File (Safe Edge File)", "Rasp Cut File"],
    ans: 2,
    hint: "इस फाइल के एक पतले किनारे पर दाँते नहीं कटे होते।",
    exp: "Hand File (Safe Edge File) के एक किनारे पर दाँते नहीं होते, जिससे 90° कंधे (Shoulder) के पास बिना नुकसान पहुँचाए फाइलिंग होती है।",
    wrongReasons: [
      "Round File गोल छिद्रों या आंतरिक वक्रों को बड़ा करने हेतु होती है।",
      "Triangular File 60° या तीव्र कोणीय खाँचों के लिए होती है।",
      "सही: Hand File के बिना-दाँते वाले किनारे (Safe Edge) के कारण बगल की सतह सुरक्षित रहती है।",
      "Rasp Cut File लकड़ी, चमड़े या रबर जैसी नरम वस्तुओं के लिए होती है।"
    ]
  },
  {
    id: "tt31", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT • NIMI QB", examYear: "2024 CBT",
    q: "लकड़ी, चमड़ा या एल्युमिनियम जैसी नरम धातुओं को फाइल करने के लिए कौन-सी फाइल प्रयोग की जाती है जो जल्दी चोक न हो?",
    options: ["Pillar File", "Dreadnought File", "Swiss Pattern File", "Warding File"],
    ans: 1,
    hint: "इसके दाँते घुमावदार (Curved) और गहरे होते हैं ताकि कचरा आसानी से बाहर निकल जाए।",
    exp: "Dreadnought File (Curved cut) के दाँतों के बीच अधिक स्थान होता है जिससे नरम धातु/लकड़ी फाइल करते समय कण फँसते नहीं।",
    wrongReasons: [
      "Pillar File संकरे स्लॉट व की-वे के लिए समानांतर डबल-कट फाइल है।",
      "सही: Dreadnought File में गहरे व घुमावदार दाँते होते हैं जो चोक नहीं होते।",
      "Swiss Pattern File बहुत बारीक घड़ी/ज्वैलरी या टूलमेकिंग कार्य हेतु होती है।",
      "Warding File पतली होती है, ताले/चाबी के खाँचों (Ward) के लिए।"
    ]
  },
  {
    id: "tt32", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "फाइलिंग के दौरान फाइल के दाँतों में धातु के कण फँस जाने (Pinning of File) को किससे साफ करते हैं?",
    options: ["Steel Rule", "File Card", "Chisel", "Emery Paper"],
    ans: 1,
    hint: "लकड़ी के हैंडल पर छोटे-छोटे स्टील वायर ब्रिस्टल्स लगे होते हैं।",
    exp: "File Card (फाइल कार्ड / वायर ब्रश) से फाइल की पिनिंग साफ की जाती है; अधिक फँसे कण पीतल की पट्टी से निकालते हैं।",
    wrongReasons: [
      "Steel Rule मापने का यंत्र है; इससे साफ करने पर स्केल व दाँते दोनों खराब होंगे।",
      "सही: File Card विशेष रूप से फाइल के दाँतों की सफाई के लिए बना वायर ब्रश है।",
      "Chisel कठोर होती है, इससे फाइल के दाँते टूट सकते हैं।",
      "Emery Paper से फाइल के दाँतों के अंदर फँसी चिप्स नहीं निकलतीं बल्कि दाँते कुंद होते हैं।"
    ]
  },
  {
    id: "tt33", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT • Hacksaw Module", examYear: "2022 CBT",
    q: "पतली चादर (Sheet metal) या पतली ट्यूब काटने के लिए कौन-से पिच का Hacksaw Blade उपयुक्त है?",
    options: ["1.8 mm (Coarse)", "1.4 mm (Medium)", "0.8 mm (Very Fine)", "2.5 mm"],
    ans: 2,
    hint: "नियम है कि काटते समय कम से कम 2 से 3 दाँते धातु पर एक साथ टिके रहें।",
    exp: "पतली शीट व ट्यूब के लिए Very Fine (0.8 mm / 32 TPI) ब्लेड उपयोग होता है ताकि दाँते पतले किनारे में फँसकर टूटें नहीं।",
    wrongReasons: [
      "1.8 mm (Coarse) मोटी व नरम धातु (एल्युमिनियम/पीतल ब्लॉक) के लिए है; पतली शीट में इसके दाँते टूट जाएँगे।",
      "1.4 mm (Medium) सामान्य टूल स्टील व मध्यम मोटाई के लिए है।",
      "सही: 0.8 mm (32 TPI) बारीक दाँतों से पतली शीट आसानी से बिना झटके कटती है।",
      "2.5 mm सामान्य हैंड हैक्सॉ ब्लेड की मानक पिच नहीं है।"
    ]
  },
  {
    id: "tt34", subject: "TT", topic: "Basic Fitting",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2023 CBT",
    q: "Mild Steel को काटने के लिए Cold Chisel का Point Angle कितना रखा जाता है?",
    options: ["30°", "45°", "55°", "75°"],
    ans: 2,
    hint: "एल्युमिनियम 30° और कास्ट आयरन 60° के ठीक बीच-पास (55°) देखें।",
    exp: "चिज़ल/छेनी के Point Angles: Aluminium = 30°, Brass/Copper = 45°–50°, Mild Steel = 55°, Cast Iron = 60°, HCS = 65°।",
    wrongReasons: [
      "30° बहुत तीखा कोण है — यह केवल Aluminium जैसी बहुत नरम धातु के लिए है।",
      "45° पीतल (Brass) या ताँबे के लिए उपयुक्त होता है।",
      "सही: Mild Steel के लिए मानक Chisel Point Angle 55° होता है।",
      "75° बहुत कुंद कोण है, इससे छेनी धातु में धँसने की बजाय फिसलेगी।"
    ]
  },
  {
    id: "tt35", subject: "TT", topic: "Basic Fitting",
    examTag: "NIMI Chisel QB", examYear: "NIMI QB",
    q: "तेल की नाली (Oil Grooves) काटने के लिए किस छेनी (Chisel) का उपयोग किया जाता है?",
    options: ["Flat Chisel", "Diamond Point Chisel", "Half-Round Nose Chisel", "Cross-Cut Chisel"],
    ans: 2,
    hint: "तेल की नाली आधी गोल आकार की होती है।",
    exp: "Half-Round Nose Chisel का प्रयोग बेयरिंग बुश में घुमावदार तेल की नालियाँ काटने में होता है।",
    wrongReasons: [
      "Flat Chisel समतल सतह से अतिरिक्त धातु छीलने (Chipping) हेतु होती है।",
      "Diamond Point Chisel चौकोर कोनों और V-ग्रूव साफ करने हेतु होती है।",
      "सही: Half-Round Nose Chisel से घुमावदार ऑयल ग्रूव काटे जाते हैं।",
      "Cross-Cut (Cape) Chisel की-वे व आयताकार खाँचे काटने हेतु होती है।"
    ]
  },
  {
    id: "tt36", subject: "TT", topic: "Materials",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "High Speed Steel (HSS) में '18-4-1' में 18% क्या होता है?",
    options: ["Chromium", "Tungsten", "Vanadium", "Carbon"],
    ans: 1,
    hint: "यही भारी धातु HSS को लाल गर्म होने पर भी कठोर बनाए रखती है।",
    exp: "18-4-1 HSS में 18% Tungsten, 4% Chromium और 1% Vanadium होता है।",
    wrongReasons: [
      "Chromium इसमें 4% होता है, 18% नहीं।",
      "सही: 18% Tungsten (जिससे Red Hardness मिलती है)।",
      "Vanadium इसमें 1% होता है।",
      "Carbon इसमें लगभग 0.7% के आसपास होता है, 18% नहीं।"
    ]
  },
  {
    id: "tt37", subject: "TT", topic: "Materials",
    examTag: "NCVT CBT • NIMI QB", examYear: "2023 CBT",
    q: "निम्न में से लोहे का सबसे शुद्ध रूप कौन-सा है?",
    options: ["Pig Iron", "Cast Iron", "Wrought Iron (पिटवाँ लोहा)", "High Carbon Steel"],
    ans: 2,
    hint: "इसमें लगभग 99.8% लोहा और 0.1% से भी कम कार्बन होता है।",
    exp: "Wrought Iron (पिटवाँ लोहा) सबसे शुद्ध व्यावसायिक लोहा है; यह बहुत तन्य व जंगरोधी होता है।",
    wrongReasons: [
      "Pig Iron सबसे अशुद्ध कच्चा लोहा है (3–4% कार्बन + अशुद्धियाँ)।",
      "Cast Iron में 2–4.5% कार्बन होता है, इसलिए यह भंगुर होता है।",
      "सही: Wrought Iron लगभग 99.8% शुद्ध लोहा होता है।",
      "High Carbon Steel में 0.7–1.5% कार्बन मिला होता है।"
    ]
  },
  {
    id: "tt38", subject: "TT", topic: "Materials",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2022 CBT",
    q: "Brass (पीतल) किन दो धातुओं का मिश्रण (Alloy) है?",
    options: ["Copper + Tin", "Copper + Zinc", "Copper + Lead", "Zinc + Aluminium"],
    ans: 1,
    hint: "याद रखने की ट्रिक: Bra'ss' में 'Z' नहीं है फिर भी Zinc आता है, जबकि Bron'ze' में 'Z' होने पर भी Zinc नहीं बल्कि Tin (Sn) आता है।",
    exp: "Brass (पीतल) = Copper + Zinc (Cu + Zn), जबकि Bronze (काँसा) = Copper + Tin (Cu + Sn)।",
    wrongReasons: [
      "Copper + Tin मिलकर Bronze (काँसा) बनाते हैं, Brass नहीं।",
      "सही: पीतल (Brass) ताँबा और जस्ता (Cu + Zn) का मिश्रण है।",
      "Copper + Lead मुख्यतः बेयरिंग अलॉय में मिलता है।",
      "Zinc + Aluminium डाई-कास्टिंग अलॉय (Zamak) बनाते हैं।"
    ]
  },
  {
    id: "tt39", subject: "TT", topic: "Materials",
    examTag: "NCVT CBT 2023/2024 • NIMI QB", examYear: "2024 CBT",
    q: "कार्बन स्टील में 'Annealing' ऊष्मा उपचार (Heat Treatment) प्रक्रिया का मुख्य उद्देश्य क्या है?",
    options: ["कठोरता बहुत अधिक बढ़ाना", "आंतरिक तनाव दूर कर स्टील को नरम व मशीनिंग योग्य बनाना", "स्टील को अत्यधिक भंगुर बनाना", "केवल ऊपरी सतह सख्त करना"],
    ans: 1,
    hint: "इसमें स्टील को गर्म करके भट्टी के अंदर बहुत धीरे-धीरे ठंडा होने दिया जाता है।",
    exp: "Annealing से स्टील के आंतरिक तनाव (Internal stresses) दूर होते हैं, दाने (Grain) सुधरते हैं और स्टील नरम होकर आसानी से मशीन होने योग्य बन जाता है।",
    wrongReasons: [
      "कठोरता बढ़ाने के लिए Hardening (तेज ठंडा/Quenching) की जाती है।",
      "सही: नरम करना, डक्टिलिटी बढ़ाना व तनाव हटाना Annealing का उद्देश्य है।",
      "भंगुरता बढ़ाने के बजाय Annealing धातु को नम्य/नरम बनाती है।",
      "केवल ऊपरी सतह सख्त करना Case Hardening कहलाता है।"
    ]
  },
  {
    id: "tt40", subject: "TT", topic: "Materials",
    examTag: "NCVT CBT • Heat Treatment", examYear: "2023 CBT",
    q: "हार्डनिंग के बाद स्टील की भंगुरता (Brittleness) कम करने और Toughness बढ़ाने की प्रक्रिया क्या कहलाती है?",
    options: ["Annealing", "Normalizing", "Tempering", "Case Hardening"],
    ans: 2,
    hint: "औजारों में कठोरता के साथ मजबूती लाने के लिए यह हमेशा Hardening के तुरंत बाद की जाती है।",
    exp: "Tempering हमेशा Hardening के बाद की जाती है ताकि भंगुरता कम हो और टूल काम करते समय टूटे नहीं।",
    wrongReasons: [
      "Annealing से स्टील पूरी तरह नरम हो जाता है, टूल की धार नहीं टिकेगी।",
      "Normalizing शांत हवा में ठंडा कर सामान्य स्थिति लाने की क्रिया है।",
      "सही: Tempering से भंगुरता घटती है और Toughness बढ़ती है।",
      "Case Hardening लो-कार्बन स्टील की बाहरी सतह कठोर करने हेतु है।"
    ]
  },
  {
    id: "tt41", subject: "TT", topic: "Sheet Metal",
    examTag: "NCVT CBT • NIMI QB", examYear: "2022 CBT",
    q: "शीट मेटल में SWG (Standard Wire Gauge) नंबर बढ़ने पर शीट की मोटाई पर क्या प्रभाव पड़ता है?",
    options: ["मोटाई बढ़ती है", "मोटाई कम होती है (पतली होती है)", "कोई बदलाव नहीं", "दोगुनी हो जाती है"],
    ans: 1,
    hint: "20 SWG की शीट 10 SWG की तुलना में पतली होती है।",
    exp: "SWG नंबर जितना बड़ा होगा, शीट या तार उतना ही पतला होगा।",
    wrongReasons: [
      "उल्टा नियम है — नंबर बढ़ने पर मोटाई घटती है, बढ़ती नहीं।",
      "सही: अधिक SWG संख्या का अर्थ पतली चादर होता है।",
      "प्रत्येक SWG नंबर का एक निश्चित mm मान होता है।",
      "मोटाई दोगुनी नहीं बल्कि लगातार घटती है।"
    ]
  },
  {
    id: "tt42", subject: "TT", topic: "Sheet Metal",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "Brazing में किस Filler Metal (Spelter) और Flux का उपयोग किया जाता है?",
    options: ["Lead+Tin व Zinc Chloride", "Copper+Zinc व Borax (सुहागा)", "Aluminium व Rosin", "Silver व Water"],
    ans: 1,
    hint: "यह 450°C से अधिक तापमान पर होता है और इसमें पीतल जैसा Spelter व सुहागा लगता है।",
    exp: "Brazing (>450°C) में Spelter (Copper + Zinc) और Borax (सुहागा) फ्लक्स का प्रयोग होता है।",
    wrongReasons: [
      "Lead+Tin व Zinc Chloride का उपयोग Soft Soldering (<450°C) में होता है।",
      "सही: Brazing में Spelter (Cu+Zn) और Borax फ्लक्स प्रयोग होता है।",
      "Rosin मुख्यतः इलेक्ट्रिकल सोल्डरिंग के लिए फ्लक्स है।",
      "पानी का प्रयोग वेल्डिंग/ब्रेज़िंग फ्लक्स के रूप में नहीं होता।"
    ]
  },
  {
    id: "tt43", subject: "TT", topic: "Welding",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "Oxy-Acetylene गैस वेल्डिंग में Acetylene सिलेंडर का रंग और वाल्व थ्रेड कैसा होता है?",
    options: ["काला, Right-hand", "मैरून (Maroon), Left-hand", "नीला, Right-hand", "हरा, Left-hand"],
    ans: 1,
    hint: "ज्वलनशील गैस होने से इसके नट पर कट बना होता है ताकि गलती से ऑक्सीजन होज न लगे।",
    exp: "Acetylene सिलेंडर का रंग Maroon और वाल्व थ्रेड Left-hand होता है (जबकि Oxygen काला व Right-hand होता है)।",
    wrongReasons: [
      "काला रंग और Right-hand थ्रेड Oxygen सिलेंडर की पहचान है।",
      "सही: Acetylene सिलेंडर Maroon रंग का और Left-hand थ्रेड वाला होता है।",
      "नीला और हरा रंग मानक एसिटिलीन सिलेंडर के नहीं हैं।",
      "हरा रंग एसिटिलीन के लिए नहीं है।"
    ]
  },
  {
    id: "tt44", subject: "TT", topic: "Welding",
    examTag: "NCVT CBT • Gas Welding", examYear: "2023 CBT",
    q: "Brass और Bronze की गैस वेल्डिंग के लिए किस ज्वाला (Flame) का प्रयोग किया जाता है?",
    options: ["Neutral Flame", "Carburizing Flame", "Oxidizing Flame", "Reducing Flame"],
    ans: 2,
    hint: "पीतल में मौजूद जिंक को उड़ने (वाष्पीकरण) से रोकने के लिए अतिरिक्त ऑक्सीजन वाली ज्वाला चाहिए।",
    exp: "Brass/Bronze के लिए Oxidizing Flame (अधिक ऑक्सीजन) का उपयोग होता है ताकि ऑक्साइड फिल्म बनकर जिंक का वाष्पीकरण रुक सके।",
    wrongReasons: [
      "Neutral Flame Mild Steel, Cast Iron और Stainless Steel के लिए होती है।",
      "Carburizing (Reducing) Flame High Carbon Steel व Hard facing के लिए होती है।",
      "सही: अधिक ऑक्सीजन वाली Oxidizing Flame Brass/Bronze वेल्डिंग हेतु सर्वोत्तम है।",
      "Reducing Flame (Carburizing का दूसरा नाम) में एसिटिलीन अधिक होती है।"
    ]
  },
  {
    id: "tt45", subject: "TT", topic: "Drilling & Threads",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "सामान्य कार्य (Mild Steel) के लिए Twist Drill का मानक Point Angle कितना होता है?",
    options: ["90°", "118°", "135°", "60°"],
    ans: 1,
    hint: "120° से ठीक 2 डिग्री कम — सबसे प्रसिद्ध ड्रिल एंगल!",
    exp: "Standard Twist Drill का Point Angle 118° और Lip Clearance Angle 8° से 12° होता है।",
    wrongReasons: [
      "90° Centre Punch या नरम प्लास्टिक/शीट के ड्रिल के लिए उपयोग होता है।",
      "सही: सामान्य Mild Steel ड्रिलिंग के लिए मानक Point Angle 118° है।",
      "135° कठोर व टफ अलॉय स्टील (Stainless Steel) ड्रिलिंग के लिए उपयोग होता है।",
      "60° Dot Punch या Metric thread का कोण है, ड्रिल पॉइंट नहीं।"
    ]
  },
  {
    id: "tt46", subject: "TT", topic: "Drilling & Threads",
    examTag: "NCVT CBT • Tap Calculation", examYear: "2023 CBT",
    q: "M12 × 1.75 मीट्रिक थ्रेड काटने के लिए Tap Drill Size (TDS) कितना होगा?",
    options: ["12.0 mm", "10.25 mm", "13.75 mm", "9.5 mm"],
    ans: 1,
    hint: "सूत्र लगाएँ: TDS = Major Diameter (D) − Pitch (P)।",
    exp: "सटीक मीट्रिक सूत्र: TDS = D − P = 12 − 1.75 = 10.25 mm।",
    wrongReasons: [
      "12.0 mm पूरा Major व्यास है; इतना बड़ा छेद करने पर थ्रेड बन ही नहीं पाएगी।",
      "सही: 12 − 1.75 = 10.25 mm।",
      "आपने Pitch को घटाने के बजाय जोड़ दिया (12 + 1.75)।",
      "9.5 mm बहुत छोटा है, इससे टैप टूट सकता है (0.8 × 12 भी 9.6 होता है, सटीक 10.25 mm है)।"
    ]
  },
  {
    id: "tt47", subject: "TT", topic: "Drilling & Threads",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2022 CBT",
    q: "लेथ मशीन के Lead Screw और भारी पावर ट्रांसमिशन (स्क्रू जैक) में क्रमशः कौन-सी थ्रेड प्रयुक्त होती है?",
    options: ["Metric V-Thread", "Acme (29°) व Square (90°)", "BA Thread", "BSP Thread"],
    ans: 1,
    hint: "एक का कोण 29° और दूसरे का 90° चौकोर होता है।",
    exp: "Lead Screw में Acme Thread (29°) (ताकि Half-nut आसानी से जुड़े/छूटे) और स्क्रू जैक में Square Thread (90°) उपयोग होती है।",
    wrongReasons: [
      "Metric V-Thread (60°) नट-बोल्ट फास्टनिंग के लिए है, पावर ट्रांसमिशन के लिए नहीं।",
      "सही: Acme (29°) और Square (90°) पावर ट्रांसमिशन थ्रेड हैं।",
      "BA Thread (47.5°) छोटे इलेक्ट्रिकल व घड़ी के स्क्रू में होती है।",
      "BSP Thread (55°) पाइप फिटिंग के लिए होती है।"
    ]
  },
  {
    id: "tt48", subject: "TT", topic: "Fits & Gauges",
    examTag: "NCVT CBT • NIMI QB", examYear: "2023 CBT",
    q: "दो मिलने वाले पुर्जों के बीच के बहुत छोटे गैप (Clearance) को जाँचने के लिए किस गेज का उपयोग होता है?",
    options: ["Radius Gauge", "Feeler Gauge", "Screw Pitch Gauge", "Plug Gauge"],
    ans: 1,
    hint: "इसमें 0.03 mm से 1.00 mm तक की पतली स्टील की पत्तियाँ (Blades) होती हैं।",
    exp: "Feeler Gauge का उपयोग दो मैटिंग पार्ट्स (जैसे टैपेट, बेयरिंग) के बीच संकीर्ण गैप मापने के लिए होता है।",
    wrongReasons: [
      "Radius Gauge किनारों की आंतरिक या बाहरी गोलाई (Fillet) जाँचता है।",
      "सही: Feeler Gauge से बारीक क्लीयरेंस/गैप मापा जाता है।",
      "Screw Pitch Gauge थ्रेड की पिच जाँचने हेतु होता है।",
      "Plug Gauge किसी होल के Go / No-Go व्यास की जाँच करता है।"
    ]
  },
  {
    id: "tt49", subject: "TT", topic: "Lathe",
    examTag: "NCVT CBT Repeated • NIMI QB", examYear: "2024 CBT",
    q: "अनियमित आकार (Square/Irregular) के जॉब को पकड़ने के लिए लेथ पर कौन-सा चक प्रयोग होता है?",
    options: ["3-Jaw Self-Centering Chuck", "4-Jaw Independent Chuck", "Collet Chuck", "Magnetic Chuck"],
    ans: 1,
    hint: "इसमें प्रत्येक जबड़े को अलग-अलग चाबी से घुमाकर सेट किया जा सकता है।",
    exp: "4-Jaw Independent Chuck के चारों जबड़े स्वतंत्र चलते हैं, इसलिए चौकोर, अष्टकोणीय और अनियमित जॉब आसानी से बंधते हैं।",
    wrongReasons: [
      "3-Jaw Chuck के तीनों जबड़े एक साथ चलते हैं, इसलिए वह केवल गोल/षट्कोणीय नियमित जॉब के लिए है।",
      "सही: 4-Jaw Independent Chuck अनियमित आकार के जॉब पकड़ने हेतु सर्वोत्तम है।",
      "Collet Chuck छोटे गोल बार को तेज़ी से पकड़ने हेतु होता है।",
      "Magnetic Chuck मुख्यतः सरफेस ग्राइंडर पर चपटे लौह जॉब पकड़ने हेतु होता है।"
    ]
  },
  {
    id: "tt50", subject: "TT", topic: "Fits & Gauges",
    examTag: "NIMI Precision Module", examYear: "NIMI QB",
    q: "Slip Gauges (Johansson Gauges) को एक के ऊपर एक जोड़कर ब्लॉक बनाने की प्रक्रिया क्या कहलाती है?",
    options: ["Lapping", "Wringing (रिंगिंग)", "Scraping", "Honing"],
    ans: 1,
    hint: "दो अत्यंत समतल सतहों को दबाकर घुमाने से वे हवा निकलने के कारण चिपक जाती हैं।",
    exp: "Slip Gauges को बिना किसी गोंद के आपस में जोड़ने की क्रिया को Wringing कहते हैं।",
    wrongReasons: [
      "Lapping सतह को अति-चिकना बनाने की फिनिशिंग प्रक्रिया है।",
      "सही: दबाकर व हल्का मोड़कर स्लिप गेज जोड़ना Wringing कहलाता है।",
      "Scraping सरफेस प्लेट/मशीन वे से ऊँचे बिंदु खुरचने की क्रिया है।",
      "Honing सिलेंडर बोर को फिनिश करने की प्रक्रिया है।"
    ]
  },

  // ==================== EMPLOYABILITY SKILLS (ES: 26 Questions) ====================
  {
    id: "es1", subject: "ES", topic: "Intro to ES",
    examTag: "NIMI ES QB • NCVT CBT", examYear: "2024 CBT",
    q: "अच्छे करियर विकास (Career Growth) के लिए किन दो मुख्य कौशलों की आवश्यकता होती है?",
    options: ["TV देखना और दोस्त बनाना", "यात्रा और खरीदारी", "वीडियो गेम और कुकिंग", "Technical Skills व Employability Skills"],
    ans: 3,
    hint: "ट्रेड का तकनीकी ज्ञान + काम करने व संवाद करने का कौशल दोनों चाहिए।",
    exp: "सफल करियर के लिए अपने ट्रेड के Technical Skills के साथ Communication, Digital व Workplace (Employability) Skills जरूरी हैं।",
    wrongReasons: [
      "मनोरंजन की आदतें पेशेवर करियर कौशल नहीं हैं।",
      "यात्रा व खरीदारी रोजगार योग्यता नहीं बढ़ातीं।",
      "Fitter ट्रेड के औद्योगिक करियर के लिए ये संबंधित कौशल नहीं हैं।",
      "सही: Technical Skills + Employability Skills दोनों मिलकर करियर बढ़ाते हैं।"
    ]
  },
  {
    id: "es2", subject: "ES", topic: "Self-Management",
    examTag: "NIMI ES QB • NCVT CBT", examYear: "2023 CBT",
    q: "Growth Mindset वाला व्यक्ति हमेशा किसके लिए तैयार रहता है?",
    options: ["आराम करने के लिए", "सीखने, बदलने और आगे बढ़ने के लिए", "चुप रहने के लिए", "अमीर बनने के लिए"],
    ans: 1,
    hint: "Growth का अर्थ ही लगातार सीखना और खुद को सुधारना है।",
    exp: "Growth Mindset वाले लोग गलतियों से सीखते हैं, बदलाव स्वीकार करते हैं और कौशल निखारते रहते हैं।",
    wrongReasons: [
      "केवल आराम करने की प्रवृत्ति Fixed/Lazy सोच दर्शाती है।",
      "सही: Grow, change and learn ही Growth Mindset की पहचान है।",
      "बिना पहल किए चुप रहना सीखने में बाधा है।",
      "बिना कौशल सीखे सिर्फ धन की चाह Growth Mindset नहीं है।"
    ]
  },
  {
    id: "es3", subject: "ES", topic: "Communication",
    examTag: "NIMI ES QB", examYear: "2024 CBT",
    q: "प्रभावी संचार (Effective Communication) के '7Cs' में कौन शामिल नहीं है?",
    options: ["Clear", "Concise", "Confusing", "Courteous"],
    ans: 2,
    hint: "संचार स्पष्ट होना चाहिए, भ्रमित करने वाला नहीं!",
    exp: "7Cs हैं: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous — Confusing इसका उल्टा है।",
    wrongReasons: [
      "Clear (स्पष्ट) 7Cs का पहला महत्वपूर्ण नियम है।",
      "Concise (संक्षिप्त) 7Cs का हिस्सा है।",
      "सही: Confusing (भ्रमित करने वाला) संचार की बुराई है, 7Cs में शामिल नहीं।",
      "Courteous (विनम्र) 7Cs का हिस्सा है।"
    ]
  },
  {
    id: "es4", subject: "ES", topic: "Communication",
    examTag: "NCVT CBT • ES", examYear: "2023 CBT",
    q: "बिना शब्दों का उपयोग किए बॉडी लैंग्वेज, हाव-भाव और आँखों के संपर्क से संवाद करना क्या कहलाता है?",
    options: ["Written Communication", "Non-Verbal Communication", "Oral Communication", "Formal Letter"],
    ans: 1,
    hint: "जहाँ शब्दों (Words) का प्रयोग न हो उसे क्या कहते हैं?",
    exp: "बिना बोले या लिखे, केवल इशारों, चेहरे के भाव और बॉडी लैंग्वेज से संवाद Non-Verbal Communication है।",
    wrongReasons: [
      "Written में शब्दों को लिखकर संवाद होता है।",
      "सही: बिना शब्दों के शारीरिक हाव-भाव से संवाद Non-Verbal Communication है।",
      "Oral में मुँह से बोलकर शब्दों का उपयोग होता है।",
      "Formal Letter लिखित संचार का रूप है।"
    ]
  },
  {
    id: "es5", subject: "ES", topic: "Career & Resume",
    examTag: "NIMI ES QB • NCVT CBT", examYear: "2024 CBT",
    q: "नौकरी में किए जाने वाले कर्तव्यों और जिम्मेदारियों का लिखित विवरण क्या कहलाता है?",
    options: ["CV", "Job Description", "Resume", "Job Application"],
    ans: 1,
    hint: "कंपनी बताती है कि इस नौकरी (Job) में क्या-क्या काम (Description) करना होगा।",
    exp: "कंपनी द्वारा दी गई नौकरी की भूमिका, कर्तव्यों और जिम्मेदारियों की सूची को Job Description (JD) कहते हैं।",
    wrongReasons: [
      "CV उम्मीदवार की अपनी योग्यता का विवरण है, कंपनी के कर्तव्यों का नहीं।",
      "सही: Job Description नौकरी के कर्तव्यों व जिम्मेदारियों का लिखित विवरण है।",
      "Resume आवेदक द्वारा अपनी शिक्षा व कौशल बताने हेतु बनता है।",
      "Job Application नौकरी माँगने का आवेदन पत्र है।"
    ]
  },
  {
    id: "es6", subject: "ES", topic: "Self-Management",
    examTag: "NCVT CBT Repeated • ES", examYear: "2022 CBT",
    q: "SMART Goal में 'M' का क्या अर्थ है?",
    options: ["Money", "Measurable (मापने योग्य)", "Machine", "Modern"],
    ans: 1,
    hint: "लक्ष्य ऐसा होना चाहिए जिसे संख्या या प्रगति से मापा जा सके।",
    exp: "SMART = Specific, Measurable, Achievable, Relevant, Time-bound।",
    wrongReasons: [
      "Money SMART लक्ष्य का अक्षर नहीं है।",
      "सही: M = Measurable (मापने योग्य)।",
      "Machine कोई लक्ष्य-निर्धारण मानदंड नहीं है।",
      "Modern SMART का हिस्सा नहीं है।"
    ]
  },
  {
    id: "es7", subject: "ES", topic: "Self-Management",
    examTag: "NIMI ES QB", examYear: "NIMI QB",
    q: "SWOT Analysis में 'O' और 'T' किसका प्रतीक हैं?",
    options: ["Order & Time", "Opportunities & Threats", "Output & Target", "Office & Training"],
    ans: 1,
    hint: "ताकत (S) और कमज़ोरी (W) के बाद बाहरी अवसर और चुनौतियाँ/खतरे देखे जाते हैं।",
    exp: "SWOT = Strengths (ताकत), Weaknesses (कमज़ोरी), Opportunities (अवसर), Threats (खतरे)।",
    wrongReasons: [
      "Order & Time SWOT के शब्द नहीं हैं।",
      "सही: Opportunities (अवसर) और Threats (खतरे)।",
      "Output & Target उत्पादन की शब्दावली है।",
      "Office & Training SWOT का अर्थ नहीं है।"
    ]
  },
  {
    id: "es8", subject: "ES", topic: "Workplace Ethics",
    examTag: "NCVT CBT • NIMI ES QB", examYear: "2024 CBT",
    q: "कार्यस्थल पर महिलाओं को यौन उत्पीड़न से सुरक्षा देने के लिए कौन-सा अधिनियम बना है?",
    options: ["Factories Act", "POSH Act (2013)", "Minimum Wages Act", "Motor Vehicles Act"],
    ans: 1,
    hint: "इसका पूरा नाम 'Prevention of Sexual Harassment' से जुड़ा है।",
    exp: "POSH Act (2013) कार्यस्थल पर महिलाओं के विरुद्ध यौन उत्पीड़न की रोकथाम व निवारण के लिए बनाया गया है।",
    wrongReasons: [
      "Factories Act कारखाने के काम के घंटे व सुरक्षा नियमों से जुड़ा है।",
      "सही: POSH Act (2013) कार्यस्थल सुरक्षा व सम्मान सुनिश्चित करता है।",
      "Minimum Wages Act न्यूनतम वेतन तय करने से संबंधित है।",
      "Motor Vehicles Act सड़क व वाहनों के नियमों से जुड़ा है।"
    ]
  },
  {
    id: "es9", subject: "ES", topic: "Workplace Ethics",
    examTag: "NIMI ES QB", examYear: "NIMI QB",
    q: "एक अच्छा टीम सदस्य (Team Player) बनने के लिए क्या आवश्यक है?",
    options: ["केवल अपनी बात मनवाना", "दूसरों की बात सुनना व सहयोग करना", "काम टालना", "अकेले रहना"],
    ans: 1,
    hint: "टीम का अर्थ ही आपसी तालमेल व एक-दूसरे की मदद करना है।",
    exp: "टीमवर्क में सक्रिय श्रवण (Active Listening), सहयोग और साझा लक्ष्य के लिए काम करना आवश्यक है।",
    wrongReasons: [
      "ज़िद करने से टीम में विवाद बढ़ता है।",
      "सही: दूसरों को सुनना व सहयोग करना अच्छे टीम प्लेयर की पहचान है।",
      "काम टालने से पूरी टीम का प्रोजेक्ट पिछड़ता है।",
      "अकेले रहने से टीम भावना नहीं बनती।"
    ]
  },
  {
    id: "es10", subject: "ES", topic: "Basic English",
    examTag: "NIMI ES QB", examYear: "2023 CBT",
    q: "'Which' या 'Where' जैसे प्रश्न किस श्रेणी में आते हैं?",
    options: ["Yes/No Questions", "WH-Questions", "Exclamatory", "Statements"],
    ans: 1,
    hint: "इनकी शुरुआत किन दो अंग्रेज़ी अक्षरों से होती है?",
    exp: "What, Where, When, Who, Why, Which, How आदि विस्तृत जानकारी वाले WH-Questions कहलाते हैं।",
    wrongReasons: [
      "Yes/No प्रश्न सहायक क्रिया (Is, Do, Can) से शुरू होते हैं।",
      "सही: ये WH से शुरू होने वाले सूचनात्मक प्रश्न (WH-Questions) हैं।",
      "Exclamatory वाक्य आश्चर्य या भावना व्यक्त करते हैं।",
      "Statements सामान्य कथन होते हैं, प्रश्न नहीं।"
    ]
  },
  {
    id: "es11", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT Repeated • ES", examYear: "2024 CBT",
    q: "RAM का पूरा नाम (Full Form) क्या है?",
    options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Real Action Memory"],
    ans: 1,
    hint: "यह अस्थायी मेमोरी है जिसमें डेटा किसी भी क्रम में एक्सेस हो सकता है।",
    exp: "RAM = Random Access Memory (Volatile मेमोरी — बिजली जाने पर डेटा हट जाता है)।",
    wrongReasons: [
      "Read Only Memory (ROM) होता है, Read Access Memory नहीं।",
      "सही: RAM का पूरा नाम Random Access Memory है।",
      "Rapid Access Memory कोई मानक कंप्यूटर शब्द नहीं है।",
      "Real Action Memory गलत विस्तार है।"
    ]
  },
  {
    id: "es12", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT • ES", examYear: "2023 CBT",
    q: "निम्न में से कौन-सा एक Output Device है?",
    options: ["Keyboard", "Mouse", "Scanner", "Printer"],
    ans: 3,
    hint: "जो डिवाइस कंप्यूटर के अंदर से डेटा को बाहर कागज या स्क्रीन पर दिखाता है।",
    exp: "Printer कागज पर परिणाम (Hard Copy Output) देता है, जबकि Keyboard, Mouse और Scanner Input devices हैं।",
    wrongReasons: [
      "Keyboard से टाइप करके कंप्यूटर को डेटा (Input) दिया जाता है।",
      "Mouse से पॉइंट व क्लिक करके निर्देश (Input) दिए जाते हैं।",
      "Scanner कागज की फोटो स्कैन करके कंप्यूटर के अंदर (Input) भेजता है।",
      "सही: Printer कंप्यूटर का आउटपुट कागज पर प्रिंट करता है।"
    ]
  },
  {
    id: "es13", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT Repeated • ES", examYear: "2024 CBT",
    q: "MS Word या कंप्यूटर में किसी टेक्स्ट या फाइल को Paste करने की Shortcut Key क्या है?",
    options: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"],
    ans: 2,
    hint: "C से Copy, X से कैंची (Cut), तो V से क्या होता है?",
    exp: "Ctrl+C = Copy, Ctrl+X = Cut, Ctrl+V = Paste, Ctrl+Z = Undo।",
    wrongReasons: [
      "Ctrl + C से कॉपी (Copy) होता है, पेस्ट नहीं।",
      "Ctrl + X से कट (Cut / Move) होता है।",
      "सही: Ctrl + V से कॉपी/कट किया गया डेटा Paste होता है।",
      "Ctrl + Z से अंतिम काम वापस (Undo) होता है।"
    ]
  },
  {
    id: "es14", subject: "ES", topic: "ICT & Digital",
    examTag: "NIMI ES QB", examYear: "2022 CBT",
    q: "1 Byte में कितने Bits होते हैं?",
    options: ["4 Bits", "8 Bits", "16 Bits", "1024 Bits"],
    ans: 1,
    hint: "दो Nibble मिलकर 1 Byte बनाते हैं (1 Nibble = 4 Bits)।",
    exp: "कंप्यूटर मेमोरी की बुनियादी इकाई: 1 Byte = 8 Bits।",
    wrongReasons: [
      "4 Bits मिलकर 1 Nibble बनाते हैं, 1 Byte नहीं।",
      "सही: 1 Byte हमेशा 8 Bits के बराबर होता है।",
      "16 Bits = 2 Bytes होते हैं।",
      "1024 Bytes मिलकर 1 Kilobyte (KB) बनाते हैं।"
    ]
  },
  {
    id: "es15", subject: "ES", topic: "ICT & Digital",
    examTag: "NIMI ES QB", examYear: "NIMI QB",
    q: "Email भेजते समय किस विकल्प में डाले गए पते अन्य प्राप्तकर्ताओं को दिखाई नहीं देते?",
    options: ["To", "CC", "BCC", "Subject"],
    ans: 2,
    hint: "इसमें 'B' का अर्थ Blind (गुप्त) है।",
    exp: "BCC (Blind Carbon Copy) में रखे गए ईमेल पते अन्य प्राप्तकर्ताओं से छिपे रहते हैं।",
    wrongReasons: [
      "'To' मुख्य प्राप्तकर्ता का बॉक्स है जो सबको दिखता है।",
      "CC (Carbon Copy) में डाले गए ईमेल पते सभी को दिखाई देते हैं।",
      "सही: BCC (Blind Carbon Copy) गोपनीयता बनाए रखता है।",
      "Subject में ईमेल का विषय लिखा जाता है, पता नहीं।"
    ]
  },
  {
    id: "es16", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT • Cyber Security", examYear: "2024 CBT",
    q: "नकली लिंक या ईमेल भेजकर बैंक OTP या पासवर्ड चुराने की साइबर धोखाधड़ी क्या कहलाती है?",
    options: ["Cloud Storage", "Phishing", "Browsing", "Formatting"],
    ans: 1,
    hint: "जैसे जाल डालकर मछली (Fish) फँसाते हैं, वैसे ही नकली लिंक से जानकारी फँसाते हैं।",
    exp: "नकली वेबसाइट/मैसेज के ज़रिए संवेदनशील डेटा चुराने को Phishing कहते हैं।",
    wrongReasons: [
      "Cloud Storage ऑनलाइन फाइलें सुरक्षित रखने की वैध सेवा है।",
      "सही: Phishing एक साइबर फ्रॉड है जिसमें झांसा देकर OTP/पासवर्ड चुराते हैं।",
      "Browsing इंटरनेट पर वेबसाइट देखने की सामान्य क्रिया है।",
      "Formatting डिस्क साफ करने या टेक्स्ट सजाने की क्रिया है।"
    ]
  },
  {
    id: "es17", subject: "ES", topic: "ICT & AI",
    examTag: "NIMI Revised ES QB", examYear: "2024 CBT",
    q: "AI (Artificial Intelligence) का मुख्य उद्देश्य क्या है?",
    options: ["केवल बिजली बचाना", "मशीनों को मानव जैसी सीखने व निर्णय लेने की क्षमता देना", "कागज बनाना", "मोबाइल चार्ज करना"],
    ans: 1,
    hint: "Artificial = कृत्रिम, Intelligence = बुद्धिमत्ता।",
    exp: "AI मशीनों/सॉफ्टवेयर को डेटा से सीखने, पैटर्न समझने और बुद्धिमान निर्णय लेने में सक्षम बनाता है।",
    wrongReasons: [
      "AI ऊर्जा प्रबंधन में मदद कर सकता है पर इसका मुख्य उद्देश्य बुद्धिमान प्रणाली बनाना है।",
      "सही: मशीनों को सीखने, समझने व समस्या सुलझाने की क्षमता देना AI है।",
      "कागज निर्माण का AI की परिभाषा से संबंध नहीं है।",
      "चार्जिंग एक इलेक्ट्रिकल प्रक्रिया है, AI नहीं।"
    ]
  },
  {
    id: "es18", subject: "ES", topic: "ICT & Digital",
    examTag: "NIMI ES QB", examYear: "2023 CBT",
    q: "कंप्यूटर में अंतिम गलती सुधारने (Undo) की शॉर्टकट कुंजी क्या है?",
    options: ["Ctrl + S", "Ctrl + Y", "Ctrl + Z", "Ctrl + P"],
    ans: 2,
    hint: "अंग्रेज़ी वर्णमाला का सबसे आखिरी अक्षर ज़ेड (Z) याद रखें।",
    exp: "Ctrl + Z से Undo (पिछला कदम वापस) होता है और Ctrl + Y से Redo।",
    wrongReasons: [
      "Ctrl + S से फाइल Save होती है।",
      "Ctrl + Y से Redo (Undo को वापस करना) होता है।",
      "सही: Ctrl + Z से तुरंत Undo होता है।",
      "Ctrl + P से Print डायलॉग खुलता है।"
    ]
  },
  {
    id: "es19", subject: "ES", topic: "Financial Literacy",
    examTag: "NCVT CBT Repeated • ES", examYear: "2024 CBT",
    q: "बैंक खाता खोलते समय ग्राहक की पहचान व पता सत्यापित करने की प्रक्रिया को क्या कहते हैं?",
    options: ["PIN", "KYC (Know Your Customer)", "EMI", "OTP"],
    ans: 1,
    hint: "इसका अर्थ 'अपने ग्राहक को जानिए' होता है।",
    exp: "KYC = Know Your Customer (आधार, पैन आदि से पहचान व पते का सत्यापन)।",
    wrongReasons: [
      "PIN (Personal Identification Number) ATM/लॉगिन गुप्त कोड होता है।",
      "सही: KYC ग्राहक सत्यापन की अनिवार्य बैंकिंग प्रक्रिया है।",
      "EMI (Equated Monthly Installment) लोन की मासिक किस्त है।",
      "OTP (One Time Password) लेन-देन सुरक्षा कोड है।"
    ]
  },
  {
    id: "es20", subject: "ES", topic: "Financial Literacy",
    examTag: "NIMI ES QB", examYear: "2023 CBT",
    q: "UPI का पूरा नाम क्या है?",
    options: ["Unified Payments Interface", "Universal Phone Internet", "User Pay India", "Unique Pin Identity"],
    ans: 0,
    hint: "NPCI द्वारा बनाया गया तुरंत डिजिटल पेमेंट सिस्टम।",
    exp: "UPI = Unified Payments Interface, जिससे बैंक खातों के बीच 24×7 तुरंत भुगतान होता है।",
    wrongReasons: [
      "सही: Unified Payments Interface इसका आधिकारिक पूरा नाम है।",
      "Universal Phone Internet गलत विस्तार है।",
      "User Pay India कोई बैंकिंग प्रणाली नहीं है।",
      "Unique Pin Identity गलत नाम है।"
    ]
  },
  {
    id: "es21", subject: "ES", topic: "Financial Literacy",
    examTag: "NIMI ES QB", examYear: "NIMI QB",
    q: "व्यक्तिगत बजट में 'Needs' (जरूरत) का सही उदाहरण कौन-सा है?",
    options: ["महंगा गेमिंग फोन", "भोजन, पानी और आवास", "ब्रांडेड घड़ी", "पार्टी खर्च"],
    ans: 1,
    hint: "वे चीजें जिनके बिना जीवन जीना कठिन हो जाए।",
    exp: "भोजन, पानी, कपड़ा, स्वास्थ्य व आवास मूलभूत Needs हैं; बाकी लग्जरी या शौक Wants होते हैं।",
    wrongReasons: [
      "महंगा गेमिंग फोन एक इच्छा (Want) है, अनिवार्य जरूरत नहीं।",
      "सही: भोजन, पानी और आवास बुनियादी Needs हैं।",
      "ब्रांडेड घड़ी Want (शौक) की श्रेणी में आती है।",
      "पार्टी खर्च गैर-अनिवार्य Want है।"
    ]
  },
  {
    id: "es22", subject: "ES", topic: "Legal Literacy",
    examTag: "NCVT CBT • ES", examYear: "2023 CBT",
    q: "ITI छात्रों को इंडस्ट्री में ऑन-द-जॉब ट्रेनिंग व स्टाइपेंड किस कानून के तहत मिलता है?",
    options: ["Apprentices Act, 1961", "Income Tax Act", "Copyright Act", "Wildlife Act"],
    ans: 0,
    hint: "NAPS पोर्टल भी इसी अप्रेंटिस शब्द से जुड़ा है।",
    exp: "Apprentices Act, 1961 के तहत ITI छात्रों को उद्योगों में अप्रेंटिसशिप ट्रेनिंग व मासिक स्टाइपेंड मिलता है।",
    wrongReasons: [
      "सही: Apprentices Act, 1961 औद्योगिक प्रशिक्षण व स्टाइपेंड का कानून है।",
      "Income Tax Act आय पर कर लगाने का कानून है।",
      "Copyright Act रचनात्मक कार्यों के बौद्धिक अधिकारों से जुड़ा है।",
      "Wildlife Act वन्यजीव संरक्षण के लिए है।"
    ]
  },
  {
    id: "es23", subject: "ES", topic: "Legal Literacy",
    examTag: "NIMI ES QB", examYear: "2022 CBT",
    q: "Factories Act, 1948 के अनुसार एक वयस्क श्रमिक के लिए सप्ताह में सामान्य कार्य घंटे कितने निर्धारित हैं?",
    options: ["30 घंटे", "48 घंटे", "72 घंटे", "60 घंटे"],
    ans: 1,
    hint: "प्रतिदिन 8 घंटे × सप्ताह में 6 कार्यदिवस = ?",
    exp: "Factories Act के अनुसार एक वयस्क कर्मचारी से सप्ताह में अधिकतम 48 घंटे (8 घंटे × 6 दिन) सामान्य कार्य लिया जा सकता है।",
    wrongReasons: [
      "30 घंटे मानक साप्ताहिक सीमा से कम हैं।",
      "सही: 8 × 6 = 48 घंटे प्रति सप्ताह वैधानिक सीमा है।",
      "72 घंटे बिना ओवरटाइम के अवैध और अत्यधिक थकानपूर्ण हैं।",
      "60 घंटे केवल विशेष ओवरटाइम परिस्थितियों की ऊपरी सीमा होती है, सामान्य नहीं।"
    ]
  },
  {
    id: "es24", subject: "ES", topic: "Entrepreneurship",
    examTag: "NIMI ES QB", examYear: "NIMI QB",
    q: "किसी व्यवसाय के '4Ms' संसाधनों में कौन-सा शामिल है?",
    options: ["Manpower, Machine, Material, Money", "Market, Mobile, Mail, Map", "Month, Minute, Meter, Mile", "Menu, Media, Metal, Mode"],
    ans: 0,
    hint: "फैक्ट्री चलाने के लिए आदमी, मशीन, कच्चा माल और पैसा चाहिए।",
    exp: "किसी भी उद्यम के 4Ms: Manpower (मानव श्रम), Machine (मशीनें), Material (कच्चा माल) और Money (पूंजी)।",
    wrongReasons: [
      "सही: यही उद्योग प्रबंधन के मानक 4Ms हैं।",
      "ये रोजमर्रा/मार्केटिंग के शब्द हैं, 4Ms नहीं।",
      "ये समय और दूरी की इकाइयाँ हैं।",
      "इनका उद्यम संसाधन 4Ms से संबंध नहीं है।"
    ]
  },
  {
    id: "es25", subject: "ES", topic: "Career & Interview",
    examTag: "NIMI ES QB", examYear: "2024 CBT",
    q: "नौकरी के साक्षात्कार (Interview) में कैसा व्यवहार होना चाहिए?",
    options: ["देर से पहुँचना", "साफ औपचारिक पोशाक, आत्मविश्वास व विनम्रता", "फोन चलाते रहना", "झूठे अनुभव बताना"],
    ans: 1,
    hint: "Professionalism और समय की पाबंदी पर ध्यान दें।",
    exp: "समय से पहले पहुँचना, साफ फॉर्मल ड्रेस, ईमानदारी, आत्मविश्वास व विनम्र संवाद इंटरव्यू में सफलता दिलाता है।",
    wrongReasons: [
      "देर से पहुँचना गैर-जिम्मेदारी दर्शाता है।",
      "सही: औपचारिक पोशाक, आत्मविश्वास व विनम्रता पेशेवर व्यवहार है।",
      "इंटरव्यू के दौरान फोन चलाना अनुशासनहीनता है।",
      "झूठा अनुभव बताने और जाँच में पकड़े जाने पर नौकरी रद्द हो सकती है।"
    ]
  },
  {
    id: "es26", subject: "ES", topic: "Environment",
    examTag: "NCVT CBT • ES", examYear: "2023 CBT",
    q: "पर्यावरण संरक्षण के '3Rs' क्या हैं?",
    options: ["Read, Write, Remember", "Reduce, Reuse, Recycle", "Run, Rest, Repeat", "Repair, Remove, Replace"],
    ans: 1,
    hint: "कचरा कम करें, दोबारा इस्तेमाल करें और नया उत्पाद बनाएँ।",
    exp: "3Rs: Reduce (कम उपयोग), Reuse (पुनः उपयोग) और Recycle (पुनर्चक्रण)।",
    wrongReasons: [
      "यह पढ़ाई का तरीका है, पर्यावरण नियम नहीं।",
      "सही: Reduce, Reuse, Recycle पर्यावरण बचाने के 3Rs हैं।",
      "यह व्यायाम/दिनचर्या के शब्द हैं।",
      "यह मेंटेनेंस के शब्द हैं, पर्यावरण 3Rs नहीं।"
    ]
  },

  // ==================== WORKSHOP CALCULATION & SCIENCE (WCS: 10 Questions) ====================
  {
    id: "wcs1", subject: "WCS", topic: "Units",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2024 CBT",
    q: "1 इंच (Inch) कितने मिलीमीटर (mm) के बराबर होता है?",
    options: ["2.54 mm", "25.4 mm", "12.7 mm", "30.48 mm"],
    ans: 1,
    hint: "1 inch = 2.54 cm होता है, और 1 cm = 10 mm।",
    exp: "1 Inch = 2.54 cm = 25.4 mm होता है।",
    wrongReasons: [
      "2.54 तो सेंटीमीटर (cm) में मान होता है, mm में 10 से गुणा कर 25.4 mm होगा।",
      "सही: 1 Inch = 25.4 mm।",
      "12.7 mm आधा इंच (1/2 inch) होता है।",
      "30.48 cm में 1 Foot होता है।"
    ]
  },
  {
    id: "wcs2", subject: "WCS", topic: "Units",
    examTag: "NIMI WCS QB • NCVT CBT", examYear: "2023 CBT",
    q: "MKS प्रणाली में अक्षर 'M' किसका प्रतीक है?",
    options: ["Mile", "Metre (मीटर)", "Millimetre", "Mass"],
    ans: 1,
    hint: "लंबाई, द्रव्यमान और समय की तीन मूल इकाइयों (M-K-S) पर ध्यान दें।",
    exp: "MKS का पूरा नाम Metre - Kilogram - Second है, जहाँ M = Metre (मीटर) होता है।",
    wrongReasons: [
      "Mile ब्रिटिश दूरी की इकाई है, MKS की नहीं।",
      "सही: M = Metre (लंबाई), K = Kilogram (द्रव्यमान), S = Second (समय)।",
      "Millimetre मीटर का 1/1000वाँ भाग है, MKS का मुख्य अक्षर Metre है।",
      "Mass भौतिक राशि है, इकाई नहीं (द्रव्यमान के लिए K = Kilogram आता है)।"
    ]
  },
  {
    id: "wcs3", subject: "WCS", topic: "Power",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2024 CBT",
    q: "1 Metric Horsepower (HP) में कितने Watt होते हैं?",
    options: ["746 Watts", "735.5 Watts", "1000 Watts", "550 Watts"],
    ans: 1,
    hint: "British HP 746 W होता है; Metric HP उससे थोड़ा कम होता है।",
    exp: "1 Metric HP = 735.5 Watts (जबकि 1 British HP = 746 Watts)।",
    wrongReasons: [
      "746 Watts 1 British HP का मान है, Metric HP का नहीं (यह सबसे आम गलती है!)।",
      "सही: 1 Metric HP = 735.5 Watts।",
      "1000 Watts 1 Kilowatt (kW) के बराबर होता है।",
      "550 ft-lb/sec ब्रिटिश HP की परिभाषा है, Watt में नहीं।"
    ]
  },
  {
    id: "wcs4", subject: "WCS", topic: "Heat",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2022 CBT",
    q: "किस तापमान पर सेल्सियस (°C) और फारेनहाइट (°F) पैमाने समान रीडिंग दिखाते हैं?",
    options: ["0°", "−40°", "100°", "−273°"],
    ans: 1,
    hint: "सूत्र C/5 = (F − 32)/9 में ऋण संख्या रखकर जाँचें।",
    exp: "C/5 = (F−32)/9 में C = F = −40 रखने पर −40/5 = −8 और (−40−32)/9 = −72/9 = −8 मिलता है।",
    wrongReasons: [
      "0°C पानी का हिमांक है जो 32°F के बराबर होता है, समान नहीं।",
      "सही: −40°C और −40°F ठीक एक ही तापमान है।",
      "100°C पानी का क्वथनांक है जो 212°F के बराबर है।",
      "−273.15°C परम शून्य (0 Kelvin) है।"
    ]
  },
  {
    id: "wcs5", subject: "WCS", topic: "Electricity",
    examTag: "NCVT CBT • WCS", examYear: "2023 CBT",
    q: "ओम के नियम (Ohm's Law) का सही सूत्र क्या है? (V = वोल्टेज, I = करंट, R = प्रतिरोध)",
    options: ["V = I / R", "V = I × R", "I = V × R", "R = V × I"],
    ans: 1,
    hint: "वोल्टेज बढ़ने पर करंट बढ़ता है (V ∝ I)।",
    exp: "Ohm's Law के अनुसार V = I × R (या I = V/R, R = V/I)।",
    wrongReasons: [
      "I / R सही नहीं है; करंट I = V / R होता है।",
      "सही: V = I × R ओम का मूल सूत्र है।",
      "I = V / R होता है, V × R नहीं।",
      "R = V / I होता है, V × I नहीं।"
    ]
  },
  {
    id: "wcs6", subject: "WCS", topic: "Density",
    examTag: "NIMI WCS QB", examYear: "NIMI QB",
    q: "किस भौतिक राशि की कोई इकाई (Unit) नहीं होती (Unitless)?",
    options: ["Density (घनत्व)", "Force (बल)", "Specific Gravity (आपेक्षिक घनत्व)", "Power (शक्ति)"],
    ans: 2,
    hint: "जब ऊपर और नीचे एक ही प्रकार की इकाई हो तो वे कट जाती हैं।",
    exp: "Specific Gravity = पदार्थ का घनत्व / पानी का घनत्व। दोनों की इकाई कट जाने से यह मात्रकहीन (Unitless) होता है।",
    wrongReasons: [
      "Density की इकाई kg/m³ या g/cm³ होती है।",
      "Force की SI इकाई Newton (N) होती है।",
      "सही: दो घनत्वों का अनुपात होने के कारण Specific Gravity की कोई इकाई नहीं होती।",
      "Power की SI इकाई Watt (W) होती है।"
    ]
  },
  {
    id: "wcs7", subject: "WCS", topic: "Square Root",
    examTag: "NIMI WCS QB • NCVT CBT", examYear: "2023 CBT",
    q: "√0.0169 का मान (Square Root) कितना होगा?",
    options: ["0.013", "0.13", "1.3", "0.0013"],
    ans: 1,
    hint: "169 का वर्गमूल 13 है; दशमलव के बाद 4 अंक हैं तो वर्गमूल में आधे (2 अंक) रहेंगे।",
    exp: "13 × 13 = 169 ⇒ 0.13 × 0.13 = 0.0169।",
    wrongReasons: [
      "0.013 × 0.013 = 0.000169 होगा (6 दशमलव अंक)।",
      "सही: 0.13² = 0.0169।",
      "1.3 × 1.3 = 1.69 होगा।",
      "दशमलव के बाद बहुत अधिक शून्य ले लिए गए हैं।"
    ]
  },
  {
    id: "wcs8", subject: "WCS", topic: "Pythagoras",
    examTag: "NIMI WCS QB", examYear: "2022 CBT",
    q: "एक समकोण त्रिभुज का आधार 3 cm और ऊँचाई 4 cm है, तो कर्ण (Hypotenuse) कितना होगा?",
    options: ["7 cm", "5 cm", "6 cm", "12 cm"],
    ans: 1,
    hint: "Pythagoras सूत्र: H = √(3² + 4²)।",
    exp: "H = √(3² + 4²) = √(9 + 16) = √25 = 5 cm।",
    wrongReasons: [
      "सीधे 3 + 4 = 7 नहीं जोड़ते, वर्ग करके वर्गमूल निकालते हैं।",
      "सही: 3-4-5 एक मानक पायथागोरस त्रिक है।",
      "√(9+16) = √25 = 5 होता है, 6 नहीं।",
      "3 × 4 = 12 नहीं करते।"
    ]
  },
  {
    id: "wcs9", subject: "WCS", topic: "Levers",
    examTag: "NIMI WCS QB", examYear: "NIMI QB",
    q: "चिमटा (Forceps) और मानव हाथ किस श्रेणी (Class) के लीवर का उदाहरण हैं?",
    options: ["Class 1 Lever", "Class 2 Lever", "Class 3 Lever", "Inclined Plane"],
    ans: 2,
    hint: "चिमटे को पकड़ने का बल (Effort) बीच में लगाया जाता है (FLE नियम से E बीच में = Class 3)।",
    exp: "Class 3 Lever में Effort बीच में होता है (Fulcrum एक सिरे पर और Load दूसरे सिरे पर) — जैसे चिमटा।",
    wrongReasons: [
      "Class 1 में Fulcrum बीच में होता है (जैसे कैंची, प्लायर)।",
      "Class 2 में Load बीच में होता है (जैसे सरौता, ठेला गाड़ी)।",
      "सही: Effort बीच में होने के कारण चिमटा Class 3 Lever है।",
      "Inclined Plane (आनत तल) लीवर नहीं, अलग सरल मशीन है।"
    ]
  },
  {
    id: "wcs10", subject: "WCS", topic: "Mensuration",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "यदि एक वर्ग (Square) की भुजा 10 cm है, तो उसका क्षेत्रफल (Area) क्या होगा?",
    options: ["40 cm²", "20 cm²", "100 cm²", "50 cm²"],
    ans: 2,
    hint: "वर्ग का क्षेत्रफल = भुजा × भुजा।",
    exp: "वर्ग का क्षेत्रफल = a² = 10 × 10 = 100 cm²।",
    wrongReasons: [
      "40 cm तो वर्ग का परिमाप (4 × 10) होता है, क्षेत्रफल नहीं।",
      "क्षेत्रफल में 2 × 10 नहीं बल्कि 10 × 10 करते हैं।",
      "सही: 10² = 100 cm²।",
      "50 cm² त्रिभुज (½ × 10 × 10) का क्षेत्रफल होता, वर्ग का नहीं।"
    ]
  },

  // ==================== ENGINEERING DRAWING (ED: 10 Questions) ====================
  {
    id: "ed1", subject: "ED", topic: "Sheets",
    examTag: "NCVT CBT Repeated • ED", examYear: "2024 CBT",
    q: "सभी मानक ड्राइंग शीट्स (A0 से A4) की चौड़ाई और लंबाई का अनुपात क्या होता है?",
    options: ["1 : 2", "1 : √2", "3 : 4", "2 : 3"],
    ans: 1,
    hint: "शीट को आधा मोड़ने पर भी यही अनुपात बना रहता है (1 : 1.414)।",
    exp: "ISO/BIS मानक के अनुसार सभी ड्राइंग शीट की भुजाओं का अनुपात 1 : √2 होता है।",
    wrongReasons: [
      "1 : 2 अनुपात रखने पर आधा करने से 1 : 1 वर्ग बन जाएगा, समान अनुपात नहीं रहेगा।",
      "सही: 1 : √2 अनुपात के कारण हर आधी शीट का आकार समानुपाती रहता है।",
      "3 : 4 मानक ड्राइंग शीट का अनुपात नहीं है।",
      "2 : 3 मानक शीट अनुपात नहीं है।"
    ]
  },
  {
    id: "ed2", subject: "ED", topic: "Sheets",
    examTag: "NCVT CBT Repeated • ED", examYear: "2023 CBT",
    q: "A4 ड्राइंग शीट का मानक ट्रिम्ड साइज (mm में) क्या होता है?",
    options: ["297 × 420 mm", "210 × 297 mm", "420 × 594 mm", "841 × 1189 mm"],
    ans: 1,
    hint: "A0 = 841×1189 से चार बार आधा करते आएँ।",
    exp: "A4 = 210 × 297 mm (A3 = 297 × 420, A2 = 420 × 594, A1 = 594 × 841, A0 = 841 × 1189 mm)।",
    wrongReasons: [
      "297 × 420 mm A3 शीट का साइज है।",
      "सही: A4 शीट का मानक साइज 210 × 297 mm होता है।",
      "420 × 594 mm A2 शीट का साइज है।",
      "841 × 1189 mm सबसे बड़ी A0 शीट का साइज है।"
    ]
  },
  {
    id: "ed3", subject: "ED", topic: "Title Block",
    examTag: "NCVT CBT • NIMI ED QB", examYear: "2024 CBT",
    q: "इंजीनियरिंग ड्राइंग शीट में Title Block हमेशा किस कोने में बनाया जाता है?",
    options: ["ऊपर बाएँ (Top-Left)", "ऊपर दाएँ (Top-Right)", "नीचे बाएँ (Bottom-Left)", "नीचे दाएँ (Bottom-Right)"],
    ans: 3,
    hint: "शीट मोड़कर फाइल करने पर यही कोना सबसे ऊपर और आसानी से दिखाई देता है।",
    exp: "BIS मानक के अनुसार Title Block हमेशा ड्राइंग शीट के नीचे दाएँ कोने (Bottom-Right Corner, 185 × 65 mm) में बनता है।",
    wrongReasons: [
      "ऊपर बाएँ कोने में मार्जिन छोड़ा जाता है, Title Block नहीं।",
      "ऊपर दाएँ कोने में Title Block नहीं बनता।",
      "नीचे बाएँ कोने से फाइलिंग बाइंडिंग होती है।",
      "सही: Bottom-Right Corner Title Block की मानक स्थिति है।"
    ]
  },
  {
    id: "ed4", subject: "ED", topic: "Lines",
    examTag: "NCVT CBT Repeated • ED", examYear: "2023 CBT",
    q: "ड्राइंग में छुपे हुए किनारों (Hidden / Invisible Edges) को दर्शाने के लिए किस रेखा का प्रयोग होता है?",
    options: ["Continuous Thick Line", "Dashed Thin Line", "Chain Thin Line", "Hatching Line"],
    ans: 1,
    hint: "अंदर छिपे हुए छेद या किनारे को छोटी-छोटी टूटी रेखाओं से दिखाते हैं।",
    exp: "छुपे किनारों (Hidden outlines) को दिखाने के लिए Dashed Thin (टूटी पतली) लाइन प्रयोग की जाती है।",
    wrongReasons: [
      "Continuous Thick Line सामने दिखने वाले (Visible) किनारों के लिए है।",
      "सही: Dashed Thin Line छिपे हुए भागों (Hidden edges) को दर्शाती है।",
      "Chain Thin Line (लंबी-छोटी डैश) Center Line व Axis दिखाती है।",
      "Hatching Line 45° पर काटे गए सेक्शन भाग को दिखाने हेतु होती है।"
    ]
  },
  {
    id: "ed5", subject: "ED", topic: "Projections",
    examTag: "NCVT CBT Repeated • ED", examYear: "2024 CBT",
    q: "First Angle Projection (भारत/BIS मानक) में Top View (Plan) कहाँ बनाया जाता है?",
    options: ["Front View के ऊपर", "Front View के नीचे", "Front View के बाएँ", "Front View के दाएँ"],
    ans: 1,
    hint: "वस्तु पहले चतुर्थांश (HP के ऊपर) होती है — ऊपर से देखने पर छवि नीचे क्षैतिज तल (HP) पर बनती है जो नीचे खुलता है।",
    exp: "First Angle Projection में Top View हमेशा Front View के नीचे बनता है (जबकि Third Angle में ऊपर बनता है)।",
    wrongReasons: [
      "Front View के ऊपर Top View Third Angle Projection (USA) में बनता है।",
      "सही: 1st Angle Projection में Top View Front View के नीचे बनता है।",
      "बाएँ या दाएँ Side Views बनते हैं, Top View नहीं।",
      "दाएँ तरफ Left Side View बनता है, Top View नहीं।"
    ]
  },
  {
    id: "ed6", subject: "ED", topic: "Dimensioning",
    examTag: "NIMI ED QB", examYear: "2022 CBT",
    q: "मानक Arrowhead (तीर के सिरे) की लंबाई और चौड़ाई का अनुपात क्या होता है?",
    options: ["1 : 1", "2 : 1", "3 : 1", "5 : 1"],
    ans: 2,
    hint: "तीर पतला व नुकीला होता है — लंबाई चौड़ाई की तीन गुनी।",
    exp: "इंजीनियरिंग ड्राइंग में बंद व भरे हुए Arrowhead की लंबाई : चौड़ाई का अनुपात 3 : 1 होता है।",
    wrongReasons: [
      "1 : 1 अनुपात से तीर बहुत छोटा व मोटा त्रिकोण बन जाएगा।",
      "2 : 1 मानक BIS अनुपात नहीं है।",
      "सही: मानक Arrowhead का अनुपात 3 : 1 (Length : Width) होता है।",
      "5 : 1 तीर बहुत लंबा व सुई जैसा हो जाएगा।"
    ]
  },
  {
    id: "ed7", subject: "ED", topic: "Isometric",
    examTag: "NCVT CBT • ED", examYear: "2023 CBT",
    q: "Isometric Drawing में तीनों मुख्य अक्षों के बीच कितने डिग्री का कोण होता है?",
    options: ["90°", "120°", "45°", "60°"],
    ans: 1,
    hint: "360° के पूरे वृत्त को 3 बराबर हिस्सों में बाँटें।",
    exp: "Isometric अक्ष क्षैतिज रेखा से 30° पर होते हैं और तीनों अक्षों के आपस में 120° (360°/3) का कोण होता है।",
    wrongReasons: [
      "90° Orthographic प्रोजेक्शन के अक्षों में होता है, Isometric में नहीं।",
      "सही: 360° / 3 = 120° (और क्षैतिज से 30° कोण)।",
      "45° Oblique प्रोजेक्शन की गहराई वाली रेखा का सामान्य कोण है।",
      "60° समबाहु त्रिभुज का कोण है।"
    ]
  },
  {
    id: "ed8", subject: "ED", topic: "Instruments",
    examTag: "NIMI ED QB", examYear: "NIMI QB",
    q: "निम्न में से कौन-सा पेंसिल ग्रेड सबसे कठोर (Hardest) है?",
    options: ["2B", "HB", "H", "4H"],
    ans: 3,
    hint: "H = Hard और B = Black/Soft; H के आगे संख्या बढ़ने से कठोरता बढ़ती है।",
    exp: "H ग्रेड बढ़ने से पेंसिल अधिक Hard (हल्की/बारीक लाइन के लिए) होती है, इसलिए 4H यहाँ सबसे कठोर है।",
    wrongReasons: [
      "2B नरम (Soft) व गहरी पेंसिल है, कठोर नहीं।",
      "HB मध्यम (Medium) ग्रेड की पेंसिल है।",
      "H कठोर है, लेकिन 4H उससे चार स्तर अधिक कठोर है।",
      "सही: दिए गए विकल्पों में 4H सबसे कठोर ग्रेड है।"
    ]
  },
  {
    id: "ed9", subject: "ED", topic: "Lines",
    examTag: "NIMI ED QB", examYear: "NIMI QB",
    q: "केंद्र रेखा (Center Line) और अक्ष रेखा दर्शाने के लिए किस प्रकार की रेखा प्रयोग होती है?",
    options: ["Continuous Thick", "Chain Thin (Long-dash dotted)", "Dashed Thick", "Freehand Wavy"],
    ans: 1,
    hint: "इसमें एक लंबी डैश और एक छोटी डैश/बिंदु बारी-बारी आते हैं।",
    exp: "Center Line के लिए Chain Thin Line (एक लंबी व एक छोटी डैश) उपयोग होती है।",
    wrongReasons: [
      "Continuous Thick दृश्य किनारे (Visible outlines) दिखाती है।",
      "सही: Chain Thin Line केंद्र रेखा और अक्ष दिखाने का मानक है।",
      "Dashed लाइनें छुपे किनारों (Hidden edges) के लिए होती हैं।",
      "Freehand Wavy (Short break line) छोटे टूटे सिरे दिखाने के लिए होती है।"
    ]
  },
  {
    id: "ed10", subject: "ED", topic: "Polygons",
    examTag: "NIMI ED QB", examYear: "2023 CBT",
    q: "एक समषट्भुज (Regular Hexagon — 6 भुजाएँ) का प्रत्येक आंतरिक कोण कितना होता है?",
    options: ["90°", "108°", "120°", "135°"],
    ans: 2,
    hint: "सूत्र: [(n − 2) × 180°] / n में n = 6 रखें।",
    exp: "[(6 − 2) × 180°] / 6 = (4 × 180) / 6 = 720 / 6 = 120°।",
    wrongReasons: [
      "90° वर्ग (4 भुजाओं) का आंतरिक कोण है।",
      "108° पंचभुज (Pentagon — 5 भुजाओं) का आंतरिक कोण है।",
      "सही: Hexagon का प्रत्येक आंतरिक कोण 120° होता है।",
      "135° अष्टभुज (Octagon — 8 भुजाओं) का आंतरिक कोण है।"
    ]
  }
];
