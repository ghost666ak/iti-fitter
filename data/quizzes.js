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
  {
    id: "tt51", subject: "TT", topic: "Sheet Metal",
    examTag: "NIMI Sheet Metal • CBT", examYear: "2024 CBT",
    q: "यदि रिवेट का व्यास 'd' है, तो दो रिवेटों के बीच न्यूनतम पिच (Pitch) और किनारे से दूरी (Margin) क्रमशः क्या होती है?",
    options: ["1.5d और 3d", "3d और 1.5d", "2d और 4d", "6d और 2d"],
    ans: 1,
    hint: "किनारे पर प्लेट फटने से बचाने के लिए Margin = 1.5d रखते हैं।",
    exp: "मानक रिवेटिंग नियम: Minimum Pitch = 3 × d तथा Edge Margin = 1.5 × d।",
    wrongReasons: [
      "मान उल्टे लिखे हैं — Pitch 3d और Margin 1.5d होता है।",
      "सही: Pitch = 3d और Margin = 1.5d।",
      "2d और 4d मानक रिवेटिंग सूत्र नहीं हैं।",
      "6d बहुत अधिक पिच है जिससे जोड़ ढीला/लीक हो सकता है।"
    ]
  },
  {
    id: "tt52", subject: "TT", topic: "Sheet Metal",
    examTag: "NIMI Sheet Metal • CBT", examYear: "2024 CBT",
    q: "शंक्वाकार (Conical / Funnel) आकार की शीट मेटल वस्तुओं का पैटर्न विकास (Pattern Development) किस विधि से किया जाता है?",
    options: ["Parallel Line Method", "Radial Line Method", "Geometrical Method", "Projection Method"],
    ans: 1,
    hint: "Cone और Pyramid का शीर्ष एक केंद्र बिंदु (Apex) पर मिलता है।",
    exp: "Cone, Funnel और Pyramid जैसी वस्तुओं के लिए Radial Line Method तथा Cylinder/Prism के लिए Parallel Line Method उपयोग होता है।",
    wrongReasons: [
      "Parallel Line Method बेलन (Cylinder) और प्रिज्म के लिए उपयोग होती है।",
      "सही: Cone/Funnel के लिए Radial Line Method उपयोग होता है।",
      "Geometrical Method मानक विकास विधि का नाम नहीं है।",
      "Projection Method सामान्य दृश्य बनाने की विधि है।"
    ]
  },
  {
    id: "tt53", subject: "TT", topic: "Materials",
    examTag: "NIMI Metallurgy • CBT", examYear: "2024 CBT",
    q: "स्टेनलेस स्टील (Stainless Steel) को जंग-रोधी (Corrosion Resistant) बनाने वाला मुख्य मिश्र धातु तत्व कौन-सा है?",
    options: ["टंगस्टन (Tungsten)", "क्रोमियम (Chromium)", "वैनेडियम (Vanadium)", "सल्फर (Sulphur)"],
    ans: 1,
    hint: "18-8 Stainless Steel में 18% यही तत्व होता है।",
    exp: "स्टेनलेस स्टील में मुख्यतः 18% Chromium और 8% Nickel होता है; क्रोमियम इसे जंग-रोधी बनाता है।",
    wrongReasons: [
      "टंगस्टन HSS में Red Hardness बढ़ाने हेतु होता है।",
      "सही: क्रोमियम स्टेनलेस स्टील को जंग-रोधी बनाता है।",
      "वैनेडियम ग्रेन रिफाइनमेंट और टफनेस बढ़ाता है।",
      "सल्फर स्टील में भंगुरता (Hot shortness) लाता है।"
    ]
  },
  {
    id: "tt54", subject: "TT", topic: "Materials",
    examTag: "NIMI Heat Treatment • CBT", examYear: "2024 CBT",
    q: "Mild Steel (कम कार्बन स्टील) की केवल बाहरी सतह को कठोर बनाने के लिए किस ऊष्मा उपचार प्रक्रिया का उपयोग होता है?",
    options: ["Annealing", "Normalizing", "Case Hardening (Carburizing)", "Tempering"],
    ans: 2,
    hint: "Mild Steel में कार्बन <0.3% होता है, इसलिए बाहरी सतह में कार्बन मिलाया जाता है।",
    exp: "Case Hardening (Carburizing, Nitriding आदि) से Mild Steel की बाहरी सतह को कठोर और अंदरूनी कोर को टफ रखा जाता है।",
    wrongReasons: [
      "Annealing से स्टील नरम (Soft) होता है, कठोर नहीं।",
      "Normalizing से आंतरिक तनाव दूर होता है।",
      "सही: Case Hardening द्वारा Mild Steel की बाहरी सतह कठोर की जाती है।",
      "Tempering हार्ड किए गए HCS की भंगुरता कम करने हेतु होता है।"
    ]
  },
  {
    id: "tt55", subject: "TT", topic: "Fits & Gauges",
    examTag: "NIMI Precision • CBT", examYear: "2024 CBT",
    q: "Grinding Wheel कोड '51 A 46 L 5 V 23' में अक्षर 'V' और 'A' क्रमशः क्या दर्शाते हैं?",
    options: [
      "V = Velocity, A = Alloy",
      "V = Vitrified Bond, A = Aluminium Oxide Abrasive",
      "V = Vanadium, A = Accuracy",
      "V = Very Hard, A = Coarse Grain"
    ],
    ans: 1,
    hint: "Abrasives: A = Al₂O₃, C = SiC; Bonds: V = Vitrified, B = Resinoid।",
    exp: "BIS मार्किंग में 'A' = Aluminium Oxide अपघर्षक और 'V' = Vitrified Bond (सबसे प्रचलित बॉन्ड) को दर्शाता है।",
    wrongReasons: [
      "V Velocity या A Alloy को नहीं दर्शाता।",
      "सही: A = Aluminium Oxide और V = Vitrified Bond।",
      "ये स्टील के तत्व हैं, ग्राइंडिंग व्हील कोड नहीं।",
      "Grade व Grain size क्रमशः L व 46 हैं।"
    ]
  },
  {
    id: "tt56", subject: "TT", topic: "Fits & Gauges",
    examTag: "NIMI Precision • CBT", examYear: "2024 CBT",
    q: "वर्कशॉप में सामान्य दैनिक उपयोग के लिए किस Grade का Slip Gauge प्रयोग किया जाता है?",
    options: ["Grade 00", "Grade 0", "Grade I", "Grade II"],
    ans: 3,
    hint: "सबसे सटीक 00 कैलिब्रेशन लैब में और सबसे आम II वर्कशॉप में होता है।",
    exp: "Slip Gauges में Grade II वर्कशॉप उपयोग हेतु, Grade I टूल रूम हेतु, Grade 0 इंस्पेक्शन हेतु और Grade 00 कैलिब्रेशन लैब हेतु होता है।",
    wrongReasons: [
      "Grade 00 अति-सटीक Reference/Calibration मानक के लिए होता है।",
      "Grade 0 मुख्यतः Inspection विभाग के लिए होता है।",
      "Grade I Tool Room और सटीक मापन के लिए होता है।",
      "सही: Grade II सामान्य वर्कशॉप उपयोग हेतु होता है।"
    ]
  },
  {
    id: "tt57", subject: "TT", topic: "Lathe",
    examTag: "NIMI Lathe • CBT", examYear: "2024 CBT",
    q: "लेथ मशीन पर Mild Steel की टर्निंग करते समय किस कूलैंट (Cutting Fluid) का उपयोग किया जाता है?",
    options: ["सूखा (Dry — कोई कूलैंट नहीं)", "Soluble Oil (तेल + पानी का घोल)", "केवल शुद्ध पानी", "तारपीन का तेल"],
    ans: 1,
    hint: "यह सफेद दूधिया रंग का कूलैंट होता है (1:20 अनुपात)।",
    exp: "Mild Steel की टर्निंग/ड्रिलिंग में Soluble Oil (1:20 पानी में घोल) प्रयोग होता है, जबकि Cast Iron व Brass को सूखा (Dry) काटते हैं।",
    wrongReasons: [
      "Cast Iron और Brass की मशीनिंग सूखी की जाती है, Mild Steel की नहीं।",
      "सही: Mild Steel के लिए Soluble Oil सबसे उपयुक्त कूलैंट है।",
      "शुद्ध पानी मशीन व जॉब पर तुरंत जंग लगा देगा।",
      "तारपीन का तेल लेथ कूलैंट नहीं है।"
    ]
  },
  {
    id: "tt58", subject: "TT", topic: "Lathe",
    examTag: "NIMI Maintenance • CBT", examYear: "2024 CBT",
    q: "मशीन मेंटेनेंस में BIS मानक के अनुसार रोज़ाना (Daily) ऑयलिंग दिखाने के लिए कौन-सा प्रतीक चिह्न प्रयोग होता है?",
    options: ["त्रिभुज (Triangle)", "वृत्त (Circle)", "वर्ग (Square)", "षट्भुज (Hexagon)"],
    ans: 1,
    hint: "Weekly के लिए त्रिभुज और Monthly के लिए वर्ग होता है।",
    exp: "BIS लुब्रिकेशन सिंबल: Daily = वृत्त (Circle), Weekly = त्रिभुज (Triangle), Monthly = वर्ग (Square)।",
    wrongReasons: [
      "त्रिभुज साप्ताहिक (Weekly) स्नेहन का प्रतीक है।",
      "सही: वृत्त (Circle) दैनिक (Daily) स्नेहन दर्शाता है।",
      "वर्ग मासिक (Monthly) स्नेहन का प्रतीक है।",
      "षट्भुज मानक स्नेहन प्रतीक नहीं है।"
    ]
  },
  {
    id: "tt59", subject: "TT", topic: "Year 2 Fitting & Keys",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "ऑटोमोबाइल के टेपर शाफ्ट में स्वतः संरेखित (Self-aligning) होने वाली अर्ध-वृत्ताकार चाबी (Key) कौन-सी है?",
    options: ["Gib-Head Key", "Feather Key", "Woodruff Key", "Hollow Saddle Key"],
    ans: 2,
    hint: "इसका आकार आधे चंद्रमा (Semi-circular disc) जैसा होता है।",
    exp: "Woodruff Key का आकार अर्ध-वृत्ताकार होता है, जिससे यह शाफ्ट के गोलाकार खाँचे में बैठकर स्वतः टेपर के अनुसार एडजस्ट हो जाती है।",
    wrongReasons: [
      "Gib-Head Key में आसानी से निकालने हेतु सिर बना होता है।",
      "Feather Key अक्षीय स्लाइडिंग की अनुमति देती है।",
      "सही: Woodruff Key अर्ध-वृत्ताकार व Self-aligning होती है।",
      "Saddle Key बिना खाँचे वाली हल्की ड्यूटी कुंजी है।"
    ]
  },
  {
    id: "tt60", subject: "TT", topic: "Year 2 Precision & Bearings",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "Lapping प्रक्रिया में Lap (लैप टूल) की धातु Workpiece (जॉब) की तुलना में कैसी होनी चाहिए?",
    options: ["अधिक कठोर (Harder)", "अधिक नरम (Softer)", "समान कठोरता वाली", "भंगुर (Brittle)"],
    ans: 1,
    hint: "ताकि अपघर्षक कण Lap की सतह में धँस (Charge) सकें।",
    exp: "Lap हमेशा Workpiece से नरम धातु (जैसे Cast Iron, Copper, Brass) का बनता है ताकि Abrasive कण Lap में चार्ज होकर जॉब की कटिंग करें।",
    wrongReasons: [
      "यदि Lap कठोर होगा तो जॉब ही Lap को घिस देगा और कण चार्ज नहीं होंगे।",
      "सही: Lap हमेशा Workpiece से नरम होता है।",
      "समान कठोरता होने पर दोनों बराबर घिसेंगे।",
      "भंगुर होने पर टूटने का खतरा रहेगा।"
    ]
  },
  {
    id: "tt61", subject: "TT", topic: "Year 2 Precision & Bearings",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "इंजन सिलेंडर बोर की Honing करने पर सतह पर बनने वाला 45° Cross-Hatch पैटर्न किस काम आता है?",
    options: ["दिखावे के लिए", "लुब्रिकेटिंग ऑयल (तेल की परत) को सतह पर रोके रखने हेतु", "बोर का व्यास बड़ा करने हेतु", "जंग लगाने हेतु"],
    ans: 1,
    hint: "पिस्टन रिंग के सुचारु चलने के लिए सतह पर सूक्ष्म तेल के खाँचे चाहिए।",
    exp: "Honing में बना 45° Cross-Hatch पैटर्न सूक्ष्म ऑयल-पॉकेट्स बनाता है जो पिस्टन रिंग्स के बीच लुब्रिकेशन बनाए रखता है।",
    wrongReasons: [
      "यह सजावट नहीं बल्कि कार्यात्मक इंजीनियरिंग पैटर्न है।",
      "सही: ऑयल फिल्म बनाए रखने व घिसाव रोकने हेतु Cross-Hatch बनता है।",
      "व्यास बड़ा करने के लिए बोरिंग होती है, Honing फिनिशिंग है।",
      "ऑयल परत तो जंग से बचाती है।"
    ]
  },
  {
    id: "tt62", subject: "TT", topic: "Year 2 Pipes & Jigs",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "दो जुड़े हुए पाइपों को बिना पाइप घुमाए बीच से आसानी से खोलने व जोड़ने के लिए किस फिटिंग का उपयोग होता है?",
    options: ["Elbow", "Socket", "Union (यूनियन)", "Reducer"],
    ans: 2,
    hint: "इसमें तीन भाग और एक बड़ा कॉलर नट होता है।",
    exp: "Union फिटिंग की मदद से किसी स्थापित पाइपलाइन के बीच के हिस्से को बिना पाइप मोड़े या घुमाए आसानी से खोला-जोड़ा जा सकता है।",
    wrongReasons: [
      "Elbow पाइप को 90° या 45° मोड़ने हेतु होती है।",
      "Socket सीधे जोड़ती है, पर खोलने के लिए पाइप घुमाना पड़ता है।",
      "सही: Union बिना पाइप घुमाए जोड़ खोलने-बंद करने हेतु प्रयुक्त होती है।",
      "Reducer अलग-अलग व्यास के पाइप जोड़ने हेतु होती है।"
    ]
  },
  {
    id: "tt63", subject: "TT", topic: "Year 2 Pipes & Jigs",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "प्रवाह को केवल एक दिशा में जाने देने और उल्टे प्रवाह (Backflow) को रोकने के लिए कौन-सा वाल्व लगाया जाता है?",
    options: ["Gate Valve", "Globe Valve", "Check / Non-Return Valve (NRV)", "Needle Valve"],
    ans: 2,
    hint: "नाम से ही स्पष्ट है — Return नहीं होने देता।",
    exp: "Check Valve (Non-Return Valve / NRV) तरल को केवल एक दिशा में बहने देता है और विपरीत दिशा में स्वतः बंद हो जाता है।",
    wrongReasons: [
      "Gate Valve पूरा On/Off करने के लिए होता है।",
      "Globe Valve प्रवाह की मात्रा नियंत्रित (Throttle) करने हेतु है।",
      "सही: Check / NRV एकदिशीय प्रवाह सुनिश्चित करता है।",
      "Needle Valve बहुत सूक्ष्म प्रवाह नियंत्रण हेतु होता है।"
    ]
  },
  {
    id: "tt64", subject: "TT", topic: "Year 2 Pipes & Jigs",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "Jig और Fixture में सबसे मुख्य अंतर क्या है?",
    options: [
      "Jig सिर्फ जॉब पकड़ता है, Fixture टूल गाइड करता है",
      "Jig जॉब को पकड़ने व लोकेट करने के साथ टूल को गाइड (Drill Bush) भी करता है",
      "दोनों बिल्कुल एक ही हैं",
      "Fixture हमेशा हाथ से पकड़ा जाता है"
    ],
    ans: 1,
    hint: "Drill Jig में Hardened Drill Bush लगी होती है।",
    exp: "Jig जॉब को Hold + Locate करने के साथ कटिंग टूल को गाइड भी करता है, जबकि Fixture केवल Hold व Locate करता है (टूल गाइड नहीं करता)।",
    wrongReasons: [
      "यह उल्टा लिखा हुआ है।",
      "सही: Jig टूल को गाइड करता है, Fixture नहीं।",
      "दोनों का कार्य अलग होता है।",
      "Fixture भारी मशीन टेबल पर बोल्ट से कसा जाता है।"
    ]
  },
  {
    id: "tt65", subject: "TT", topic: "Year 2 Power & Hydraulics",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "फ्लैट बेल्ट वाली पुल्ली के बीच के हिस्से को हल्का उभरा (Crowning) क्यों बनाया जाता है?",
    options: [
      "पुल्ली सुंदर दिखने के लिए",
      "ताकि चलते समय बेल्ट केंद्र (Centre) में टिकी रहे और उतरे नहीं",
      "बेल्ट की गति कम करने के लिए",
      "पुल्ली का वजन बढ़ाने के लिए"
    ],
    ans: 1,
    hint: "बेल्ट हमेशा सबसे बड़े व्यास (उभरे केंद्र) की ओर खिंचती है।",
    exp: "Pulley Crowning के कारण चलते समय फ्लैट बेल्ट स्वतः पुल्ली के बीच में केंद्रित रहती है और फिसलकर बाहर नहीं गिरती।",
    wrongReasons: [
      "यह सजावट नहीं बल्कि बेल्ट ट्रैकिंग का यांत्रिक सिद्धांत है।",
      "सही: बेल्ट को केंद्र में टिकाए रखने हेतु Crowning की जाती है।",
      "इससे गति कम नहीं होती।",
      "वजन बढ़ाने के लिए Crowning नहीं की जाती।"
    ]
  },
  {
    id: "tt66", subject: "TT", topic: "Year 2 Power & Hydraulics",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "यदि एक गियर का Pitch Circle Diameter (D) 120 mm और दाँतों की संख्या (T) 40 है, तो उसका Module (m) कितना होगा?",
    options: ["2 mm", "3 mm", "4 mm", "48 mm"],
    ans: 1,
    hint: "Module (m) = D / T।",
    exp: "Module m = Pitch Circle Diameter / Teeth = 120 / 40 = 3 mm।",
    wrongReasons: [
      "120 / 40 = 3 होता है, 2 नहीं।",
      "सही: m = 120 / 40 = 3 mm।",
      "4 mm के लिए दाँते 30 होने चाहिए।",
      "48 mm गणना गलत है।"
    ]
  },
  {
    id: "tt67", subject: "TT", topic: "Year 2 Power & Hydraulics",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "Pneumatic सिस्टम में FRL Unit का पूरा नाम क्या होता है?",
    options: [
      "Flow, Resistance, Load",
      "Filter, Regulator, Lubricator",
      "Force, Ratio, Lever",
      "Friction, Roller, Linear"
    ],
    ans: 1,
    hint: "हवा को साफ करना, दाब स्थिर रखना और तेल की धुंध मिलाना।",
    exp: "FRL Unit में Filter (धूल/नमी हटाना), Regulator (दाब नियंत्रित करना) और Lubricator (ऑयल मिस्ट मिलाना) शामिल होते हैं।",
    wrongReasons: [
      "यह FRL का सही विस्तार नहीं है।",
      "सही: Filter, Regulator, Lubricator।",
      "यह सरल मशीनों के शब्द हैं।",
      "यह घर्षण व बेयरिंग से जुड़े शब्द हैं।"
    ]
  },
  {
    id: "tt68", subject: "TT", topic: "Year 2 Maintenance & CNC",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "CNC मशीन प्रोग्रामिंग में 'G00' और 'M03' कोड क्रमशः क्या दर्शाते हैं?",
    options: [
      "G00 = Linear Cut, M03 = Coolant ON",
      "G00 = Rapid Positioning, M03 = Spindle ON (Clockwise)",
      "G00 = Program End, M03 = Tool Change",
      "G00 = Circular Cut, M03 = Spindle Stop"
    ],
    ans: 1,
    hint: "G00 बिना कटिंग के तेज गति से पोजिशनिंग है और M03 स्पिंडल को Clockwise घुमाता है।",
    exp: "CNC में G00 = Rapid Traverse Positioning और M03 = Spindle Start Clockwise होता है (M05 = Stop, M06 = Tool Change, M30 = Program End)।",
    wrongReasons: [
      "Linear Cut के लिए G01 और Coolant ON के लिए M08 होता है।",
      "सही: G00 = Rapid Positioning और M03 = Spindle ON (CW)।",
      "Program End = M30 और Tool Change = M06 होता है।",
      "Circular Cut = G02/G03 और Spindle Stop = M05 होता है।"
    ]
  },
  {
    id: "tt69", subject: "TT", topic: "Year 2 Fitting & Keys",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "दो सह-अक्षीय (Co-axial) छड़ों को जोड़ने के लिए प्रयुक्त Cotter Joint में Cotter का मानक टेपर कितना होता है?",
    options: ["1 : 100", "1 : 24 से 1 : 30", "1 : 16", "1 : 5"],
    ans: 1,
    hint: "Sunk Key में 1:100 और Pipe में 1:16 होता है।",
    exp: "Cotter में मानक टेपर 1 : 24 से 1 : 30 रखा जाता है ताकि यह कंपन में भी आसानी से न खुले और हटाना आसान रहे।",
    wrongReasons: [
      "1 : 100 Sunk Key का मानक टेपर होता है।",
      "सही: Cotter Joint में टेपर 1 : 24 से 1 : 30 होता है।",
      "1 : 16 BSP Pipe Thread का टेपर है।",
      "1 : 5 बहुत अधिक टेपर है जो फिसलकर खुल जाएगा।"
    ]
  },
  {
    id: "tt70", subject: "TT", topic: "Year 2 Fitting & Keys",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "बोल्ट कसते समय Torque Wrench द्वारा लागू होने वाले टॉर्क (Torque) का सही सूत्र व SI इकाई क्या है?",
    options: ["Force / Area (Pascal)", "Force × Perpendicular Distance (N·m)", "Mass × Velocity (kg·m/s)", "Work / Time (Watt)"],
    ans: 1,
    hint: "मरोड़ बल = बल × लंबवत दूरी।",
    exp: "Torque (τ) = Force (F) × Distance (r), जिसकी SI इकाई Newton-Metre (N·m) होती है।",
    wrongReasons: [
      "Force / Area दाब (Pressure) का सूत्र है।",
      "सही: Torque = Force × Distance (N·m)।",
      "Mass × Velocity संवेग (Momentum) है।",
      "Work / Time शक्ति (Power) है।"
    ]
  },
  {
    id: "tt71", subject: "TT", topic: "Year 2 Precision & Bearings",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "Sine Bar से किसी कोण को मापते समय सटीकता बनाए रखने हेतु इसे अधिकतम कितने डिग्री कोण तक प्रयोग करना चाहिए?",
    options: ["15° तक", "45° तक", "75° तक", "90° तक"],
    ans: 1,
    hint: "45° से ऊपर sin θ के बदलाव में त्रुटि बहुत तेजी से बढ़ती है।",
    exp: "Sine Bar (sin θ = h/L) को उच्च सटीकता के लिए अधिकतम 45° कोण तक ही प्रयोग किया जाता है।",
    wrongReasons: [
      "15° से काफी आगे तक यह सटीक रहता है।",
      "सही: Sine Bar को 45° से अधिक कोण पर प्रयोग नहीं करना चाहिए।",
      "75° पर छोटी ऊँचाई त्रुटि से बड़ा कोण अंतर आ जाता है।",
      "90° पर यह व्यावहारिक रूप से काम नहीं करता।"
    ]
  },
  {
    id: "tt72", subject: "TT", topic: "Year 2 Precision & Bearings",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "शाफ्ट से किसी घिसे या जाम हुए Ball Bearing को बिना नुकसान पहुँचाए बाहर निकालने के लिए किस टूल का प्रयोग करते हैं?",
    options: ["Cold Chisel और Hammer", "Bearing Puller", "Drift Punch", "Pipe Wrench"],
    ans: 1,
    hint: "खींचकर बाहर निकालने वाला विशेष 2/3 जबड़े वाला टूल।",
    exp: "Bearing को शाफ्ट से निकालने के लिए हमेशा 2-Jaw या 3-Jaw Bearing Puller का प्रयोग करते हैं, हथौड़े से सीधे कभी नहीं मारते।",
    wrongReasons: [
      "छेनी/हथौड़े से मारने पर बेयरिंग रेस और शाफ्ट खराब हो जाते हैं।",
      "सही: Bearing Puller सुरक्षित व मानक टूल है।",
      "Drift टेपर ड्रिल निकालने हेतु होता है।",
      "Pipe Wrench पाइप घुमाने हेतु होता है।"
    ]
  },
  {
    id: "tt73", subject: "TT", topic: "Year 2 Pipes & Jigs",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "Mass Production में किसी 3D जॉब को लोकेट करने के लिए प्रयुक्त '3-2-1 Locating Principle' में कुल कितने Locating Pins लगते हैं?",
    options: ["3 Pins", "5 Pins", "6 Pins", "12 Pins"],
    ans: 2,
    hint: "3 + 2 + 1 जोड़कर देखें।",
    exp: "3-2-1 सिद्धांत में आधार पर 3, लंबे किनारे पर 2 और छोटे किनारे पर 1 पिन — कुल 6 Locating Pins द्वारा 9 Degrees of Freedom रोकी जाती हैं।",
    wrongReasons: [
      "3 पिन केवल आधार तल को रोकती हैं।",
      "5 पिन से सभी 9 आवश्यक स्वतंत्रताएँ नहीं रुकतीं।",
      "सही: 3 + 2 + 1 = कुल 6 Locating Pins।",
      "12 कुल Degrees of Freedom होती हैं, पिनों की संख्या नहीं।"
    ]
  },
  {
    id: "tt74", subject: "TT", topic: "Year 2 Power & Hydraulics",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "दो 90° पर कटती (Intersecting) शाफ्ट्स के बीच शक्ति संचरण के लिए किस गियर का उपयोग किया जाता है?",
    options: ["Spur Gear", "Helical Gear", "Bevel Gear", "Rack & Pinion"],
    ans: 2,
    hint: "शंक्वाकार (Conical) आकार का गियर — यदि बराबर दाँते हों तो Mitre Gear।",
    exp: "Bevel Gear का उपयोग 90° या किसी कोण पर कटने वाली (Intersecting) शाफ्ट्स के बीच पावर ट्रांसमिट करने हेतु होता है।",
    wrongReasons: [
      "Spur Gear समानांतर (Parallel) शाफ्ट के लिए होता है।",
      "Helical Gear भी समानांतर शाफ्ट के लिए होता है।",
      "सही: Bevel Gear 90° पर कटती शाफ्ट्स को जोड़ता है।",
      "Rack & Pinion रोटरी गति को सीधी रेखा में बदलता है।"
    ]
  },
  {
    id: "tt75", subject: "TT", topic: "Year 2 Maintenance & CNC",
    examTag: "NIMI Year 2 • CBT", examYear: "2024 CBT",
    q: "नई मशीन की स्थापना (Erection) करते समय लेथ बेड की समतलता (Levelness) जाँचने के लिए कौन-सा यंत्र प्रयोग होता है?",
    options: ["Try Square", "Master Precision Spirit Level (0.02 mm/m)", "Feeler Gauge", "Vernier Caliper"],
    ans: 1,
    hint: "इसमें हवा का बुलबुला मध्य में लाकर क्षैतिज स्तर जाँचते हैं।",
    exp: "मशीन टूल के बेड को 0-0 क्षैतिज सेट करने हेतु Master Precision Spirit Level (Sensitivity 0.02–0.05 mm/m) उपयोग होता है।",
    wrongReasons: [
      "Try Square 90° समकोण जाँचने हेतु होता है।",
      "सही: Precision Spirit Level बेड लेवल जाँचता है।",
      "Feeler Gauge दो सतहों का गैप मापता है।",
      "Vernier Caliper लंबाई/व्यास मापता है।"
    ]
  },
  {
    id: "tt76", subject: "TT", topic: "Year 2 Pipes & Jigs",
    examTag: "NIMI Year 2 Practical • Viva", examYear: "2024 CBT",
    q: "Gate या Globe Valve की ओवरहॉलिंग करते समय Stuffing Box में नई Gland Packing किस प्रकार भरनी चाहिए?",
    options: [
      "सभी कट सिरे एक ही सीध में ऊपर रखें",
      "45° तिरछा काटकर जोड़ों को 180°/120° घुमाकर (Staggered) भरें",
      "बिना काटे ठूँस दें",
      "पैकिंग की जगह रेत भर दें"
    ],
    ans: 1,
    hint: "यदि सभी जोड़ एक सीध में होंगे तो वहां से पानी लीक हो जाएगा।",
    exp: "Gland Packing रिंग्स को 45° पर काटकर उनके जोड़ों को Staggered (अलग-अलग दिशाओं में) रखने से लीकेज पूरी तरह रुकती है।",
    wrongReasons: [
      "जोड़ एक सीध में रखने पर सीधा लीकेज रास्ता बन जाता है।",
      "सही: स्टैगर्ड जोड़ लगाने से सील एयर/वाटर-टाइट बनती है।",
      "बिना सही साइज काटे फिटिंग खराब होगी।",
      "रेत स्पिंडल को घिस देगी।"
    ]
  },
  {
    id: "tt77", subject: "TT", topic: "Basic Fitting",
    examTag: "NIMI Year 1 Practical • Viva", examYear: "2024 CBT",
    q: "फाइलिंग प्रैक्टिकल जॉब में समतलता (Flatness) और 90° समकोण (Squareness) की जाँच Try Square से किस विधि द्वारा की जाती है?",
    options: ["Spark Test", "Light Gap Method (रोशनी की झिरी देखना)", "Sound Test", "Acid Test"],
    ans: 1,
    hint: "जॉब के किनारे पर Try Square रखकर रोशनी की तरफ देखते हैं।",
    exp: "Try Square ब्लेड को जॉब सतह पर रखकर रोशनी की ओर देखने (Light Gap Method) से ऊँच-नीच व 90° त्रुटि तुरंत दिख जाती है।",
    wrongReasons: [
      "Spark Test धातु की पहचान करने हेतु ग्राइंडर पर होता है।",
      "सही: Light Gap Method मानक निरीक्षण विधि है।",
      "Sound Test ग्राइंडिंग व्हील की दरार जाँचने हेतु होता है।",
      "Acid Test यहां प्रयुक्त नहीं होता।"
    ]
  },
  {
    id: "tt78", subject: "TT", topic: "Drilling & Threads",
    examTag: "NIMI Year 1 Practical • Viva", examYear: "2024 CBT",
    q: "हैंड टैपिंग प्रैक्टिकल में चिप्स तोड़ने और टैप को टूटने से बचाने के लिए हर आधे चक्कर आगे घुमाने के बाद क्या करना चाहिए?",
    options: [
      "टैप को हथौड़े से ठोकना",
      "लगभग 1/4 चक्कर पीछे (Reverse) घुमाना",
      "तेजी से पूरा बाहर निकाल लेना",
      "Cast Iron में पानी डालना"
    ],
    ans: 1,
    hint: "Forward–Reverse गति से चिप्स टूटकर फ्लूट से बाहर गिरते हैं।",
    exp: "हैंड टैपिंग में हर 1/2 चक्कर Clockwise घुमाने पर ~1/4 चक्कर Anti-clockwise घुमाने से चिप्स टूट जाते हैं और टैप फँसकर नहीं टूटता।",
    wrongReasons: [
      "टैप अत्यंत भंगुर होता है, ठोकने पर तुरंत टूट जाएगा।",
      "सही: 1/4 चक्कर पीछे घुमाने से चिप्स आसानी से टूटते हैं।",
      "बार-बार बाहर निकालने से थ्रेड खराब हो सकती है।",
      "Cast Iron की टैपिंग सूखी (Dry) की जाती है।"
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
  {
    id: "es27", subject: "ES", topic: "Basic English",
    examTag: "NCVT CBT • ES", examYear: "2024 CBT",
    q: "अंग्रेजी व्याकरण में 'honest man' या 'ITI trainee' से पहले किस Article का प्रयोग सही होगा?",
    options: ["a", "an", "the", "कोई Article नहीं"],
    ans: 1,
    hint: "उच्चारण (Sound) स्वर (Vowel — अ/आ/इ/ए) से शुरू हो रहा है।",
    exp: "यहाँ 'honest' (ऑनेस्ट) और 'ITI' (आई-टी-आई) दोनों की पहली ध्वनि स्वर (Vowel sound) है, इसलिए 'an' प्रयोग होगा।",
    wrongReasons: [
      "'a' केवल व्यंजन ध्वनि (Consonant sound) से पहले आता है।",
      "सही: स्वर ध्वनि होने के कारण 'an' सही Article है।",
      "'the' किसी विशेष संज्ञा के लिए आता है।",
      "एकवचन गणनीय संज्ञा के साथ Article आवश्यक है।"
    ]
  },
  {
    id: "es28", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT Repeated • ES", examYear: "2024 CBT",
    q: "MS Excel में सभी फॉर्मूले (Formulas) किस चिह्न से शुरू होते हैं तथा PowerPoint में Slide Show शुरू करने की कुंजी क्या है?",
    options: ["+ और F2", "= और F5", "# और F1", "@ और F7"],
    ans: 1,
    hint: "Excel में गणना '=' से तथा Slide Show 'F5' से शुरू होता है।",
    exp: "MS Excel में हर फॉर्मूला '=' चिह्न से शुरू होता है (जैसे =SUM(A1:A5)) और PowerPoint में F5 से Slide Show चलता है।",
    wrongReasons: [
      "+ चिह्न मानक प्रारंभ नहीं है और F2 Edit सेल के लिए होता है।",
      "सही: '=' फॉर्मूले के लिए और F5 Slide Show के लिए।",
      "F1 Help के लिए होता है।",
      "F7 Spell Check के लिए होता है।"
    ]
  },
  {
    id: "es29", subject: "ES", topic: "ICT & Digital",
    examTag: "NCVT CBT • ES", examYear: "2024 CBT",
    q: "भारत सरकार का वह आधिकारिक ऐप कौन-सा है जहाँ ITI की डिजिटल मार्कशीट और NTC सर्टिफिकेट सुरक्षित रहते हैं?",
    options: ["Instagram", "DigiLocker", "Photoshop", "WinRAR"],
    ans: 1,
    hint: "यह डिजिटल दस्तावेज़ रखने का सरकारी लॉकर है।",
    exp: "DigiLocker भारत सरकार का आधिकारिक डिजिटल दस्तावेज़ प्लेटफॉर्म है जहाँ Aadhaar, PAN, और ITI प्रमाणपत्र वैध रूप में मिलते हैं।",
    wrongReasons: [
      "Instagram एक सोशल मीडिया ऐप है।",
      "सही: DigiLocker सरकारी डिजिटल दस्तावेज़ों के लिए है।",
      "Photoshop फोटो एडिटिंग सॉफ्टवेयर है।",
      "WinRAR फाइल कंप्रेस करने का टूल है।"
    ]
  },
  {
    id: "es30", subject: "ES", topic: "Financial Literacy",
    examTag: "NCVT CBT • ES", examYear: "2024 CBT",
    q: "बैंक द्वारा बड़े पैसों के तुरंत ट्रांसफर के लिए प्रयोग होने वाले RTGS की न्यूनतम सीमा कितनी होती है?",
    options: ["₹1,000", "₹10,000", "₹50,000", "₹2,00,000 (₹2 लाख)"],
    ans: 3,
    hint: "NEFT में कोई न्यूनतम सीमा नहीं है, पर RTGS बड़े लेनदेन के लिए है।",
    exp: "RTGS (Real Time Gross Settlement) का उपयोग ₹2 लाख या उससे अधिक राशि को तुरंत ट्रांसफर करने के लिए किया जाता है।",
    wrongReasons: [
      "छोटे लेनदेन के लिए UPI, IMPS या NEFT प्रयोग होता है।",
      "₹10,000 से RTGS नहीं होता।",
      "₹50,000 भी RTGS की न्यूनतम सीमा से कम है।",
      "सही: RTGS की न्यूनतम सीमा ₹2,00,000 है।"
    ]
  },
  {
    id: "es31", subject: "ES", topic: "Entrepreneurship",
    examTag: "NCVT CBT • ES", examYear: "2024 CBT",
    q: "MUDRA योजना के अंतर्गत ₹50,000 तक के छोटे व्यावसायिक ऋण किस श्रेणी में आते हैं?",
    options: ["शिशु (Shishu)", "किशोर (Kishor)", "तरुण (Tarun)", "मित्र (Mitra)"],
    ans: 0,
    hint: "सबसे शुरुआती/छोटी श्रेणी का नाम।",
    exp: "MUDRA योजना में Shishu (₹50,000 तक), Kishor (₹50,000 से ₹5 लाख) और Tarun (₹5 लाख से ₹10 लाख) तीन श्रेणियाँ हैं।",
    wrongReasons: [
      "सही: ₹50,000 तक का लोन 'शिशु' श्रेणी में आता है।",
      "किशोर श्रेणी ₹50,000 से ₹5 लाख तक के लिए है।",
      "तरुण श्रेणी ₹5 लाख से ₹10 लाख तक के लिए है।",
      "'मित्र' MUDRA लोन की कोई श्रेणी नहीं है।"
    ]
  },
  {
    id: "es32", subject: "ES", topic: "Legal Literacy",
    examTag: "NCVT CBT • ES", examYear: "2024 CBT",
    q: "EPF (Employees' Provident Fund) में कर्मचारी और नियोक्ता दोनों का मासिक मानक योगदान वेतन का कितने प्रतिशत होता है?",
    options: ["5% प्रत्येक", "10% प्रत्येक", "12% प्रत्येक", "20% प्रत्येक"],
    ans: 2,
    hint: "रिटायरमेंट बचत के लिए बराबर-बराबर योगदान।",
    exp: "EPF योजना में कर्मचारी के मूल वेतन का 12% और नियोक्ता (Employer) की ओर से भी 12% योगदान जमा किया जाता है।",
    wrongReasons: [
      "5% मानक EPF दर नहीं है।",
      "10% कुछ विशेष अपवादों में होता है, मानक दर नहीं।",
      "सही: EPF में 12% कर्मचारी + 12% नियोक्ता योगदान होता है।",
      "20% दर लागू नहीं होती।"
    ]
  },
  {
    id: "es33", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "NAPS अप्रेंटिसशिप पूरी करने के बाद परीक्षा पास करने पर कौन-सा राष्ट्रीय प्रमाणपत्र मिलता है?",
    options: ["NTC (National Trade Certificate)", "NAC (National Apprenticeship Certificate)", "PAN Certificate", "Udyam Certificate"],
    ans: 1,
    hint: "Apprenticeship शब्द से जुड़ा प्रमाणपत्र।",
    exp: "ITI पास करने पर NTC और Apprenticeship (NAPS) सफलतापूर्वक पूर्ण करने पर NAC (National Apprenticeship Certificate) मिलता है।",
    wrongReasons: [
      "NTC केवल ITI कोर्स पूरा करने पर मिलता है।",
      "सही: अप्रेंटिसशिप पूर्ण करने पर NAC मिलता है।",
      "PAN आयकर पहचान संख्या है।",
      "Udyam MSME व्यवसाय पंजीकरण के लिए होता है।"
    ]
  },
  {
    id: "es34", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "MS Excel में दी गई शर्त (जैसे पास या फेल) की जाँच करने के लिए किस फॉर्मूला फ़ंक्शन का उपयोग किया जाता है?",
    options: ["=SUM()", "=IF()", "=AVERAGE()", "=MAX()"],
    ans: 1,
    hint: "तार्किक शर्त (Logical Condition) लगाने वाला फ़ंक्शन।",
    exp: "Excel में शर्त के आधार पर परिणाम दिखाने हेतु =IF(condition, true_val, false_val) प्रयोग होता है।",
    wrongReasons: [
      "=SUM() संख्याओं को जोड़ने के लिए होता है।",
      "सही: =IF() शर्त जाँचने हेतु प्रयोग होता है।",
      "=AVERAGE() औसत निकालने के लिए होता है।",
      "=MAX() सबसे बड़ा मान खोजने के लिए होता है।"
    ]
  },
  {
    id: "es35", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "Industry 4.0 (चौथी औद्योगिक क्रांति) में निम्न में से कौन-सी तकनीक मुख्य रूप से शामिल है?",
    options: ["केवल भाप इंजन", "IoT, AI, Robotics, Cloud और 3D Printing", "केवल टाइपराइटर", "केवल हस्तलिखित बहीखाता"],
    ans: 1,
    hint: "स्मार्ट फैक्ट्री और डिजिटल ऑटोमेशन।",
    exp: "Industry 4.0 स्मार्ट फैक्ट्री युग है जिसमें IoT सेंसर, AI, Robotics, Cloud Computing व 3D Printing प्रमुख हैं।",
    wrongReasons: [
      "भाप इंजन पहली औद्योगिक क्रांति (Industry 1.0) थी।",
      "सही: IoT, AI, Robotics व Cloud Industry 4.0 के स्तंभ हैं।",
      "टाइपराइटर आधुनिक डिजिटल तकनीक नहीं है।",
      "हस्तलिखित बहीखाता पारंपरिक तरीका है।"
    ]
  },
  {
    id: "es36", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "Marketing Mix के '4Ps' में कौन-से 4 तत्व आते हैं?",
    options: [
      "People, Paper, Pen, Profit",
      "Product, Price, Place, Promotion",
      "Plan, Prepare, Perform, Pass",
      "Power, Pressure, Pitch, Pulley"
    ],
    ans: 1,
    hint: "उत्पाद, कीमत, स्थान और प्रचार।",
    exp: "Marketing के 4Ps: Product (उत्पाद), Price (कीमत), Place (स्थान/चैनल) और Promotion (प्रचार) होते हैं।",
    wrongReasons: [
      "ये 4Ps ऑफ मार्केटिंग नहीं हैं।",
      "सही: Product, Price, Place, Promotion।",
      "ये कार्य योजना के सामान्य शब्द हैं।",
      "ये मैकेनिकल ट्रेड के शब्द हैं।"
    ]
  },
  {
    id: "es37", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "सरकारी विभागों द्वारा सामान और सेवाएँ ऑनलाइन खरीदने के लिए भारत सरकार का आधिकारिक पोर्टल कौन-सा है?",
    options: ["GeM (Government e-Marketplace)", "OLX", "Snapchat", "Trello"],
    ans: 0,
    hint: "G से Government और M से Marketplace।",
    exp: "GeM (gem.gov.in) सरकारी खरीद का आधिकारिक ई-मार्केटप्लेस पोर्टल है जहाँ MSME उद्यमी भी उत्पाद बेच सकते हैं।",
    wrongReasons: [
      "सही: GeM भारत सरकार का आधिकारिक ई-कॉमर्स पोर्टल है।",
      "OLX निजी सेकंड-हैंड बिक्री मंच है।",
      "Snapchat सोशल मीडिया ऐप है।",
      "Trello प्रोजेक्ट टास्क बोर्ड ऐप है।"
    ]
  },
  {
    id: "es38", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "नौकरी के ऑफर लेटर में 'CTC' और 'In-Hand Salary' में क्या अंतर होता है?",
    options: [
      "दोनों हमेशा बिल्कुल बराबर होते हैं",
      "CTC कुल वार्षिक पैकेज (PF/Bonus सहित) है, जबकि कटौती के बाद मिलने वाला वेतन In-Hand है",
      "In-Hand हमेशा CTC से अधिक होता है",
      "CTC केवल यात्रा भत्ता है"
    ],
    ans: 1,
    hint: "CTC = Cost to Company।",
    exp: "CTC में बेसिक वेतन के साथ EPF, ग्रेच्युटी/बोनस आदि भी जुड़े होते हैं; कटौतियों के बाद बैंक में आने वाली राशि Net/In-Hand Salary है।",
    wrongReasons: [
      "PF व टैक्स कटौती के कारण दोनों बराबर नहीं होते।",
      "सही: CTC कुल पैकेज है और कटौती के बाद In-Hand वेतन मिलता है।",
      "In-Hand वेतन CTC से कम या बराबर ही होता है।",
      "CTC केवल भत्ता नहीं है।"
    ]
  },
  {
    id: "es39", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "शिफ्ट बदलते समय अगली शिफ्ट के ऑपरेटर को मशीन की स्थिति, पूरे काम और सुरक्षा सावधानी लिखित रूप में देना क्या कहलाता है?",
    options: ["Brainstorming", "Shift Handover Log", "Elevator Pitch", "SWOT Matrix"],
    ans: 1,
    hint: "एक शिफ्ट से दूसरी शिफ्ट को जिम्मेदारी सौंपना।",
    exp: "Shift Handover Logbook से काम में निरंतरता बनी रहती है और किसी खराबी या सुरक्षा खतरे की अनदेखी नहीं होती।",
    wrongReasons: [
      "Brainstorming नए विचार सोचने की समूह चर्चा है।",
      "सही: इसे Shift Handover Log कहते हैं।",
      "Elevator Pitch 1-2 मिनट का बिज़नेस परिचय होता है।",
      "SWOT स्व-विश्लेषण का तरीका है।"
    ]
  },
  {
    id: "es40", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "व्यवसाय की लागत में दुकान का किराया और मशीन की किस्त (जो काम कम-ज्यादा होने पर भी नहीं बदलती) किस श्रेणी में आती हैं?",
    options: ["Variable Cost", "Fixed Cost", "Selling Price", "Net Profit"],
    ans: 1,
    hint: "स्थायी / निश्चित लागत।",
    exp: "किराया, स्थायी वेतन आदि Fixed Cost हैं; कच्चा माल व बिजली उत्पादन के साथ घटते-बढ़ते हैं इसलिए वे Variable Cost हैं।",
    wrongReasons: [
      "Variable Cost उत्पादन की मात्रा के साथ बदलती है।",
      "सही: किराया और मशीन किस्त Fixed Cost होती हैं।",
      "Selling Price बिक्री मूल्य है, लागत नहीं।",
      "Net Profit शुद्ध लाभ है।"
    ]
  },
  {
    id: "es41", subject: "ES", topic: "Year 2 ES",
    examTag: "NIMI ES Year 2 • CBT", examYear: "2024 CBT",
    q: "इनमें से कौन-सा 'Green Job' (हरित रोजगार) का उदाहरण है?",
    options: ["कोयला खनन बढ़ाना", "Solar Panel और EV Maintenance टेक्नीशियन", "प्लास्टिक कचरा जलाना", "अवैध लकड़ी कटाई"],
    ans: 1,
    hint: "स्वच्छ ऊर्जा और पर्यावरण संरक्षण से जुड़ा कौशल।",
    exp: "Solar/Wind ऊर्जा, Electric Vehicle (EV) और Waste Recycling से जुड़े रोजगार Green Jobs कहलाते हैं।",
    wrongReasons: [
      "कोयला खनन पर्यावरण प्रदूषण बढ़ाता है।",
      "सही: Solar व EV टेक्नीशियन स्वच्छ ऊर्जा के Green Jobs हैं।",
      "प्लास्टिक जलाने से विषैली गैसें फैलती हैं।",
      "जंगल काटना पर्यावरण के विरुद्ध है।"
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
  {
    id: "wcs11", subject: "WCS", topic: "HCF & LCM",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "18, 24 और 36 का लघुत्तम समापवर्त्य (LCM) कितना होगा?",
    options: ["6", "36", "72", "144"],
    ans: 2,
    hint: "वह सबसे छोटी संख्या जो 18, 24 और 36 तीनों से कट जाए।",
    exp: "18 = 2×3², 24 = 2³×3, 36 = 2²×3² ⇒ LCM = 2³ × 3² = 8 × 9 = 72।",
    wrongReasons: [
      "6 तो 18, 24 व 36 का HCF (म.स.प.) है, LCM नहीं।",
      "36 संख्या 24 से विभाजित नहीं होती।",
      "सही: 72 तीनों संख्याओं से विभाजित होने वाला सबसे छोटा गुणज है।",
      "144 गुणज तो है पर सबसे छोटा (Lowest) नहीं है।"
    ]
  },
  {
    id: "wcs12", subject: "WCS", topic: "Ratio & Percentage",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "20 kg पीतल (Brass) में ताँबा और जस्ता 7 : 3 के अनुपात में है, तो ताँबे की मात्रा कितनी होगी?",
    options: ["6 kg", "10 kg", "14 kg", "17 kg"],
    ans: 2,
    hint: "कुल अनुपात भाग = 7 + 3 = 10।",
    exp: "ताँबा = (7 / 10) × 20 = 14 kg और जस्ता = 6 kg।",
    wrongReasons: [
      "6 kg तो जस्ते (Zinc) की मात्रा है।",
      "10 तो कुल अनुपात भागों का योग (7+3) है।",
      "सही: (7/10) × 20 = 14 kg।",
      "17 kg सही अनुपात गणना नहीं है।"
    ]
  },
  {
    id: "wcs13", subject: "WCS", topic: "Trigonometry",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2024 CBT",
    q: "यदि एक समकोण त्रिभुज में sin θ = 3/5 है, तो cos θ का मान क्या होगा?",
    options: ["5/3", "4/5", "3/4", "4/3"],
    ans: 1,
    hint: "Pythagoras से Base = √(H² − P²) = √(5² − 3²)।",
    exp: "P = 3, H = 5 ⇒ Base = √(25 − 9) = 4 ⇒ cos θ = B/H = 4/5।",
    wrongReasons: [
      "5/3 तो cosec θ (H/P) का मान होता है।",
      "सही: cos θ = Base / Hypotenuse = 4/5।",
      "3/4 तो tan θ (P/B) का मान होता है।",
      "4/3 तो cot θ (B/P) का मान होता है।"
    ]
  },
  {
    id: "wcs14", subject: "WCS", topic: "Mensuration",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "14 cm व्यास (Diameter) वाले वृत्त का क्षेत्रफल कितना होगा? (π = 22/7)",
    options: ["44 cm²", "88 cm²", "154 cm²", "616 cm²"],
    ans: 2,
    hint: "त्रिज्या r = व्यास/2 = 7 cm, क्षेत्रफल = πr²।",
    exp: "r = 14/2 = 7 cm ⇒ क्षेत्रफल = (22/7) × 7 × 7 = 154 cm²।",
    wrongReasons: [
      "44 cm तो इस वृत्त की परिधि (πd) होती है, क्षेत्रफल नहीं।",
      "88 cm² सही गणना नहीं है।",
      "सही: πr² = (22/7) × 49 = 154 cm²।",
      "616 cm² तब होता जब त्रिज्या (r) खुद 14 cm होती, न कि व्यास।"
    ]
  },
  {
    id: "wcs15", subject: "WCS", topic: "Speed & Velocity",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "54 km/h की चाल (Speed) को m/s में बदलने पर मान कितना होगा?",
    options: ["10 m/s", "15 m/s", "18 m/s", "27 m/s"],
    ans: 1,
    hint: "km/h को m/s में बदलने के लिए 5/18 से गुणा करते हैं।",
    exp: "54 × (5 / 18) = 3 × 5 = 15 m/s।",
    wrongReasons: [
      "10 m/s के लिए चाल 36 km/h होनी चाहिए।",
      "सही: 54 × 5/18 = 15 m/s।",
      "18 m/s नहीं, 18 से भाग देकर 5 से गुणा करते हैं।",
      "27 तो 54 का आधा है, m/s रूपांतरण नहीं।"
    ]
  },
  {
    id: "wcs16", subject: "WCS", topic: "Pressure & Friction",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "दाब (Pressure) की SI इकाई क्या होती है और 1 Bar में कितने Pascal होते हैं?",
    options: ["Newton ; 10³ Pa", "Pascal ; 10⁵ Pa", "Joule ; 10⁴ Pa", "Watt ; 10⁶ Pa"],
    ans: 1,
    hint: "Pressure = Force / Area (N/m²)।",
    exp: "दाब की SI इकाई Pascal (N/m²) है तथा 1 Bar = 10⁵ Pascal (100 kPa) होता है।",
    wrongReasons: [
      "Newton बल (Force) की इकाई है।",
      "सही: Pascal (N/m²) और 1 Bar = 10⁵ Pa।",
      "Joule कार्य और ऊष्मा की SI इकाई है।",
      "Watt शक्ति (Power) की इकाई है।"
    ]
  },
  {
    id: "wcs17", subject: "WCS", topic: "Pressure & Friction",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2024 CBT",
    q: "यदि 500 N भार वाले ब्लॉक को क्षैतिज सतह पर सरकाने के लिए 100 N बल की आवश्यकता हो, तो घर्षण गुणांक (μ) क्या होगा?",
    options: ["0.02", "0.2", "5.0", "400"],
    ans: 1,
    hint: "घर्षण गुणांक μ = F / R (घर्षण बल / अभिलंब प्रतिक्रिया)।",
    exp: "μ = F / R = 100 / 500 = 0.2 (यह एक इकाई-रहित राशि है)।",
    wrongReasons: [
      "100 / 500 = 0.2 होता है, 0.02 नहीं।",
      "सही: μ = 100 / 500 = 0.2।",
      "5.0 तो R / F का मान है, जो गलत है।",
      "400 N तो R − F का अंतर है।"
    ]
  },
  {
    id: "wcs18", subject: "WCS", topic: "Heat",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "उच्च तापमान (जैसे भट्टी का तापमान) मापने के लिए किस यंत्र का प्रयोग किया जाता है?",
    options: ["Hydrometer", "Barometer", "Pyrometer", "Ammeter"],
    ans: 2,
    hint: "साधारण थर्मामीटर बहुत उच्च तापमान पर काम नहीं कर पाता।",
    exp: "भट्टियों व 500°C से अधिक के उच्च तापमान मापने के लिए Pyrometer का उपयोग होता है।",
    wrongReasons: [
      "Hydrometer द्रव का आपेक्षिक घनत्व (Specific Gravity) मापता है।",
      "Barometer वायुमंडलीय दाब मापता है।",
      "सही: Pyrometer उच्च तापमान मापने हेतु प्रयोग होता है।",
      "Ammeter विद्युत धारा (Current) मापता है।"
    ]
  },
  {
    id: "wcs19", subject: "WCS", topic: "Electricity",
    examTag: "NCVT CBT Repeated • WCS", examYear: "2024 CBT",
    q: "4 Ω और 6 Ω के दो प्रतिरोधों को समानांतर (Parallel) क्रम में जोड़ने पर कुल समतुल्य प्रतिरोध कितना होगा?",
    options: ["10 Ω", "5 Ω", "2.4 Ω", "24 Ω"],
    ans: 2,
    hint: "Parallel में R = (R₁ × R₂) / (R₁ + R₂)।",
    exp: "1/R = 1/4 + 1/6 = (6+4)/24 ⇒ R = 24 / 10 = 2.4 Ω।",
    wrongReasons: [
      "10 Ω तो Series (श्रेणी) क्रम में जोड़ने पर प्राप्त होता है।",
      "5 Ω औसत मान है, समानांतर प्रतिरोध नहीं।",
      "सही: (4 × 6) / (4 + 6) = 2.4 Ω।",
      "24 Ω केवल R₁ × R₂ का गुणनफल है।"
    ]
  },
  {
    id: "wcs20", subject: "WCS", topic: "Power",
    examTag: "NCVT CBT • WCS", examYear: "2024 CBT",
    q: "1000 W का एक हीटर प्रतिदिन 5 घंटे चलता है, तो 10 दिनों में कुल कितनी Unit (kWh) बिजली खपत होगी?",
    options: ["5 Units", "50 Units", "500 Units", "100 Units"],
    ans: 1,
    hint: "Units (kWh) = (Watt × घंटे × दिन) / 1000।",
    exp: "खपत Units = (1000 × 5 × 10) / 1000 = 50 kWh (50 Units)।",
    wrongReasons: [
      "5 Units तो केवल 1 दिन की खपत है।",
      "सही: (1000 × 5 × 10) / 1000 = 50 Units।",
      "1000 से भाग देना भूलने पर 500 जैसी त्रुटि होती है।",
      "100 Units के लिए 10 घंटे प्रतिदिन चलाना होगा।"
    ]
  },
  {
    id: "wcs21", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "एक ठोस त्रिभुज (Triangle) जिसकी ऊँचाई 'h' है, उसका गुरुत्व केंद्र (Centre of Gravity) आधार से कितनी ऊँचाई पर होता है?",
    options: ["h / 2", "h / 3", "h / 4", "2h / 3"],
    ans: 1,
    hint: "शंकु (Cone) का h/4 और त्रिभुज का h/3 होता है।",
    exp: "किसी त्रिभुज का Centre of Gravity उसके आधार (Base) से h/3 ऊँचाई पर स्थित होता है (शीर्ष से 2h/3 पर)।",
    wrongReasons: [
      "h/2 आयत या वर्ग के लिए होता है, त्रिभुज के लिए नहीं।",
      "सही: त्रिभुज का CG आधार से h/3 पर होता है।",
      "h/4 ठोस शंकु (Solid Cone) के लिए होता है।",
      "2h/3 शीर्ष (Apex) से दूरी होती है, आधार से नहीं।"
    ]
  },
  {
    id: "wcs22", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "अर्धवृत्त (Semicircle — त्रिज्या r) का गुरुत्व केंद्र उसके व्यास आधार से कितनी दूरी पर होता है?",
    options: ["r / 2", "3r / 8", "4r / 3π", "2r / π"],
    ans: 2,
    hint: "यह लगभग 0.424 r होता है।",
    exp: "अर्धवृत्त (Semicircle) का गुरुत्व केंद्र व्यास आधार से 4r / (3π) दूरी पर होता है।",
    wrongReasons: [
      "r/2 अर्धवृत्त का CG नहीं है।",
      "3r/8 ठोस अर्धगोले (Solid Hemisphere) का CG होता है।",
      "सही: Semicircle का CG = 4r / 3π।",
      "2r/π अर्धवृत्तीय तार (Arc) के लिए होता है, प्लेट के लिए नहीं।"
    ]
  },
  {
    id: "wcs23", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "किस भौतिक राशि की कोई इकाई (Unitless) नहीं होती?",
    options: ["Stress (प्रतिबल)", "Young's Modulus (E)", "Strain (विकृति)", "Force (बल)"],
    ans: 2,
    hint: "यह लंबाई में परिवर्तन (ΔL) और मूल लंबाई (L) का अनुपात है।",
    exp: "Strain = ΔL / L — समान इकाइयों का अनुपात होने के कारण इसकी कोई इकाई नहीं होती।",
    wrongReasons: [
      "Stress की इकाई N/m² (Pascal) या N/mm² होती है।",
      "Young's Modulus की इकाई भी N/mm² (MPa) होती है।",
      "सही: Strain (ΔL/L) एक इकाई-रहित राशि है।",
      "Force की इकाई Newton होती है।"
    ]
  },
  {
    id: "wcs24", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "किसी धातु का Ultimate Stress 420 MPa और Working Stress 70 MPa है, तो Factor of Safety (FOS) कितना होगा?",
    options: ["0.16", "6", "350", "490"],
    ans: 1,
    hint: "FOS = Ultimate Stress / Working Stress।",
    exp: "Factor of Safety = 420 / 70 = 6 (यह हमेशा 1 से अधिक होता है)।",
    wrongReasons: [
      "70/420 उल्टा अनुपात है।",
      "सही: FOS = 420 / 70 = 6।",
      "350 तो दोनों Stress का अंतर है।",
      "490 दोनों का योग है।"
    ]
  },
  {
    id: "wcs25", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "रेखीय (α), क्षेत्रीय (β) और आयतन (γ) ऊष्मीय प्रसार गुणांकों के बीच सही अनुपात (α : β : γ) क्या होता है?",
    options: ["1 : 1 : 1", "1 : 2 : 3", "1 : 3 : 6", "3 : 2 : 1"],
    ans: 1,
    hint: "β = 2α और γ = 3α।",
    exp: "ऊष्मीय प्रसार में β = 2α तथा γ = 3α होता है, इसलिए α : β : γ = 1 : 2 : 3।",
    wrongReasons: [
      "तीन विमाओं के कारण तीनों बराबर नहीं होते।",
      "सही: α : β : γ = 1 : 2 : 3।",
      "1 : 3 : 6 गलत अनुपात है।",
      "क्रम उल्टा लिखा है।"
    ]
  },
  {
    id: "wcs26", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "यदि x + y = 10 और x − y = 4 है, तो x² − y² का मान कितना होगा?",
    options: ["14", "20", "40", "116"],
    ans: 2,
    hint: "बीजगणित सूत्र: a² − b² = (a + b)(a − b)।",
    exp: "x² − y² = (x + y)(x − y) = 10 × 4 = 40।",
    wrongReasons: [
      "14 केवल (10 + 4) का योग है।",
      "20 सही गुणनफल नहीं है।",
      "सही: 10 × 4 = 40।",
      "116 (10² + 4²) है, जो गलत सूत्र है।"
    ]
  },
  {
    id: "wcs27", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "यदि 1000 N भार वाली मशीन स्लाइड और टेबल के बीच घर्षण गुणांक (μ) 0.15 है, तो उसे चलाने हेतु न्यूनतम कितना बल लगेगा?",
    options: ["15 N", "150 N", "666 N", "1000 N"],
    ans: 1,
    hint: "F = μ × R जहाँ R = भार (1000 N)।",
    exp: "घर्षण बल F = μ × R = 0.15 × 1000 = 150 N।",
    wrongReasons: [
      "0.15 × 100 = 15 होता है, यहाँ भार 1000 N है।",
      "सही: 0.15 × 1000 = 150 N।",
      "1000 / 0.15 करना गलत सूत्र है।",
      "पूरा 1000 N उठाने हेतु लगेगा, सरकाने हेतु नहीं।"
    ]
  },
  {
    id: "wcs28", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "एक 200 mm² क्षेत्रफल वाली स्टील छड़ पर 10,000 N का खिंचाव बल लगा है, तो Tensile Stress कितना होगा?",
    options: ["20 N/mm²", "50 N/mm² (MPa)", "2000 N/mm²", "500 N/mm²"],
    ans: 1,
    hint: "Stress = Force / Area।",
    exp: "Stress σ = 10000 / 200 = 50 N/mm² (या 50 MPa)।",
    wrongReasons: [
      "10000 / 200 = 50 होता है, 20 नहीं।",
      "सही: 10000 / 200 = 50 N/mm²।",
      "2000 गलत भागफल है।",
      "500 में एक अतिरिक्त शून्य लग गया है।"
    ]
  },
  {
    id: "wcs29", subject: "WCS", topic: "Year 2 WCS",
    examTag: "NIMI WCS Year 2 • CBT", examYear: "2024 CBT",
    q: "100 × 80 mm आयताकार प्लेट से 28 mm व्यास (r = 14 mm) का वृत्ताकार छेद काटा गया है, तो शेष क्षेत्रफल (π = 22/7) कितना होगा?",
    options: ["8000 mm²", "7384 mm²", "616 mm²", "7000 mm²"],
    ans: 1,
    hint: "शेष क्षेत्रफल = आयत का क्षेत्रफल − वृत्त (πr²) का क्षेत्रफल।",
    exp: "आयत = 100×80 = 8000 mm²; छेद = (22/7)×14×14 = 616 mm² ⇒ शेष = 8000 − 616 = 7384 mm²।",
    wrongReasons: [
      "8000 mm² तो बिना छेद काटे पूरी प्लेट का क्षेत्रफल है।",
      "सही: 8000 − 616 = 7384 mm²।",
      "616 mm² केवल काटे गए छेद का क्षेत्रफल है।",
      "7000 mm² सही गणना नहीं है।"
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
  },
  {
    id: "ed11", subject: "ED", topic: "Instruments",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "ITI विद्यार्थियों के लिए मानक Drawing Board (D2) का आकार (mm में) कितना होता है?",
    options: ["1500 × 1000 mm", "1000 × 700 mm", "700 × 500 mm", "500 × 350 mm"],
    ans: 2,
    hint: "D0 सबसे बड़ा (1500×1000) और D2 मध्यम आकार होता है।",
    exp: "BIS के अनुसार D2 Drawing Board का मानक आकार 700 × 500 mm होता है, जो ITI में प्रयोग किया जाता है।",
    wrongReasons: [
      "1500 × 1000 mm सबसे बड़े D0 बोर्ड का साइज है।",
      "1000 × 700 mm D1 बोर्ड का साइज है।",
      "सही: D2 = 700 × 500 mm।",
      "500 × 350 mm सबसे छोटे D3 बोर्ड का साइज है।"
    ]
  },
  {
    id: "ed12", subject: "ED", topic: "Projections",
    examTag: "NCVT CBT Repeated • ED", examYear: "2024 CBT",
    q: "Isometric Projection बनाते समय वास्तविक लंबाई को Isometric Scale में बदलने के लिए किस मान से गुणा किया जाता है?",
    options: ["0.500", "0.707", "0.816", "1.414"],
    ans: 2,
    hint: "Isometric लंबाई वास्तविक लंबाई की लगभग 82% होती है (√2 / √3)।",
    exp: "Isometric Projection में वास्तविक लंबाई × 0.816 (√2/√3 ≈ 81.6%) करके Isometric Scale प्राप्त होता है।",
    wrongReasons: [
      "0.500 (50%) Isometric Scale नहीं है।",
      "0.707 (1/√2) sin 45° का मान है।",
      "सही: 0.816 से गुणा किया जाता है।",
      "1.414 (√2) ड्राइंग शीट के अनुपात (1:√2) में आता है।"
    ]
  },
  {
    id: "ed13", subject: "ED", topic: "Projections",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "Engineering Drawing में 2nd और 4th Quadrant में Orthographic Projection क्यों नहीं बनाए जाते?",
    options: [
      "इनमें वस्तु दिखाई नहीं देती",
      "HP को 90° घुमाने पर HP और VP एक-दूसरे पर Overlap हो जाते हैं",
      "इनमें स्केल छोटा हो जाता है",
      "इनमें केवल Isometric दृश्य बनते हैं"
    ],
    ans: 1,
    hint: "1st व 3rd Quadrant में HP घूमने पर VP से दूर खुलता है।",
    exp: "HP को 90° Clockwise घुमाने पर 2nd और 4th क्वाड्रेंट में Front View व Top View एक ही ओर आकर Overlap हो जाते हैं।",
    wrongReasons: [
      "दृश्यता की समस्या नहीं, बल्कि दोनों views के एक-दूसरे पर चढ़ जाने की समस्या है।",
      "सही: HP व VP एक-दूसरे के ऊपर (Overlap) आ जाते हैं।",
      "स्केल का कोई संबंध क्वाड्रेंट से नहीं है।",
      "Orthographic में Isometric दृश्य नहीं बनते।"
    ]
  },
  {
    id: "ed14", subject: "ED", topic: "Projections",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "यदि 5 मीटर की वास्तविक लंबाई को ड्राइंग पर 10 cm से दर्शाया जाए, तो Representative Fraction (RF) क्या होगा?",
    options: ["1 : 5", "1 : 50", "50 : 1", "1 : 500"],
    ans: 1,
    hint: "दोनों लंबाइयों को cm में बदलकर भाग दें: 5 m = 500 cm।",
    exp: "RF = 10 cm / 500 cm = 1 / 50 (या 1 : 50 — Reducing Scale)।",
    wrongReasons: [
      "इकाइयाँ बराबर किए बिना 10/5 लेने की गलती न करें।",
      "सही: 10 cm / 500 cm = 1 : 50।",
      "50 : 1 तो Enlarging Scale होता।",
      "1 : 500 में 1 cm के बराबर 5 m होगा, यहाँ 10 cm है।"
    ]
  },
  {
    id: "ed15", subject: "ED", topic: "Material Symbols",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "Sectional View में कटी हुई सतह दिखाने के लिए Section (Hatching) रेखाएँ क्षैतिज से कितने डिग्री कोण पर खींची जाती हैं?",
    options: ["30°", "45°", "60°", "90°"],
    ans: 1,
    hint: "ये पतली सतत रेखाएँ होती हैं।",
    exp: "मानक नियम के अनुसार Section Hatching रेखाएँ मुख्य अक्ष/क्षैतिज से 45° के कोण पर खींची जाती हैं।",
    wrongReasons: [
      "30° Isometric अक्ष का कोण होता है।",
      "सही: Section Hatching हमेशा 45° कोण पर खींचते हैं।",
      "60° Metric Thread का कोण होता है।",
      "90° लंबवत रेखा का कोण है।"
    ]
  },
  {
    id: "ed16", subject: "ED", year: 2, chapterId: "ed2_1_fasteners_joints", topic: "Year 2 ED",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "Hexagonal Nut की मानक ड्राइंग में शैंक व्यास 'd' के मुकाबले नट की मोटाई (Thickness) और Width Across Corners क्रमशः क्या होती है?",
    options: ["0.5d और 1.5d", "d और 2d", "2d और d", "1.5d और 3d"],
    ans: 1,
    hint: "Hex Bolt Head 0.8d होता है जबकि Nut पूरा d होता है।",
    exp: "मानक Hexagonal Nut की मोटाई = d तथा कोनों के बीच की दूरी (Width Across Corners) = 2d होती है।",
    wrongReasons: [
      "0.5d बहुत पतला है (केवल Lock Nut लगभग 0.5d–0.6d होता है)।",
      "सही: Nut की मोटाई = d और Across Corners = 2d।",
      "मान उल्टे लिखे गए हैं।",
      "3d बहुत अधिक मान है।"
    ]
  },
  {
    id: "ed17", subject: "ED", year: 2, chapterId: "ed2_2_pipes_assemblies", topic: "Year 2 ED",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "वेल्डिंग ड्राइंग में चारों ओर (All-Around) वेल्ड करने को दर्शाने के लिए Reference Line और Arrow Line के जोड़ पर कौन-सा प्रतीक चिह्न बनाते हैं?",
    options: ["त्रिभुज (Δ)", "छोटा गोला (○)", "क्रॉस (×)", "वर्ग (□)"],
    ans: 1,
    hint: "'चारों ओर' = गोल घेरा।",
    exp: "जब जोड़ के चारों ओर वेल्डिंग करनी हो, तो Arrow व Reference line के जोड़ पर एक छोटा वृत्त (○) बनाया जाता है।",
    wrongReasons: [
      "त्रिभुज (Δ) Fillet Weld का प्रतीक है।",
      "सही: छोटा गोला (○) Weld All-Around दर्शाता है।",
      "क्रॉस प्रतीक उपयोग नहीं होता।",
      "वर्ग Symbol All-Around के लिए नहीं है।"
    ]
  },
  {
    id: "ed18", subject: "ED", year: 2, chapterId: "ed2_1_fasteners_joints", topic: "Year 2 ED",
    examTag: "NCVT CBT • ED", examYear: "2024 CBT",
    q: "भारी मशीनों को कंक्रीट के फर्श में स्थायी रूप से कसने के लिए किस प्रकार के बोल्ट का प्रयोग किया जाता है?",
    options: ["Carriage Bolt", "Foundation Bolt (Rag/Lewis/Eye)", "T-Bolt", "Stud Bolt"],
    ans: 1,
    hint: "मशीन की नींव (Foundation) के लिए प्रयुक्त बोल्ट।",
    exp: "भारी मशीनों को कंक्रीट की नींव (Foundation) में जकड़ने के लिए Rag, Lewis, Eye व Cotter प्रकार के Foundation Bolts प्रयोग होते हैं।",
    wrongReasons: [
      "Carriage Bolt लकड़ी के कार्यों में उपयोग होता है।",
      "सही: Foundation Bolts नींव में कसे जाते हैं।",
      "T-Bolt मशीन टेबल के T-Slots में जॉब/वाइस कसने हेतु होता है।",
      "Stud Bolt बिना हेड वाला थ्रेडेड बोल्ट है जो सिलेंडर हेड आदि में लगता है।"
    ]
  },
  {
    id: "ed19", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "दो सह-अक्षीय (Co-axial) छड़ों के बीच हल्का कोणीय घुमाव (Angular Movement) देने के लिए किस जोड़ का प्रयोग होता है?",
    options: ["Cotter Joint", "Knuckle Joint", "Riveted Lap Joint", "Pipe Union"],
    ans: 1,
    hint: "इसमें Single Eye, Double Eye (Fork) और Knuckle Pin होती है।",
    exp: "Knuckle Joint का उपयोग उन छड़ों को जोड़ने में होता है जिनमें थोड़ा कोणीय झुकाव/गति आवश्यक हो (जैसे साइकिल ब्रेक रॉड, रेलवे कपलिंग)।",
    wrongReasons: [
      "Cotter Joint बिल्कुल सीधी बिना कोणीय घुमाव वाली छड़ों हेतु है।",
      "सही: Knuckle Joint कोणीय गति प्रदान करता है।",
      "Riveted Joint स्थायी शीट/प्लेट जोड़ है।",
      "Pipe Union पाइपलाइन जोड़ने की फिटिंग है।"
    ]
  },
  {
    id: "ed20", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "बल्ब कैप, काँच की बोतल और रेलवे वैगन कपलिंग में किस प्रकार का गोल थ्रेड (Thread Profile) प्रयोग होता है?",
    options: ["Square Thread", "Acme Thread", "Knuckle Thread", "Buttress Thread"],
    ans: 2,
    hint: "इसके शिखर और जड़ पूरे अर्धवृत्ताकार (Round) होते हैं।",
    exp: "Knuckle Thread के शिखर व जड़ गोल होते हैं जिससे यह धूल-मिट्टी या हल्की चोट से खराब नहीं होता (बल्ब, बोतल, कपलिंग)।",
    wrongReasons: [
      "Square Thread स्क्रू जैक और बेंच वाइस में होता है।",
      "Acme Thread लेथ के Lead Screw में होता है।",
      "सही: Knuckle Thread गोल प्रोफ़ाइल वाला थ्रेड है।",
      "Buttress Thread एक दिशा में भारी भार सहने हेतु होता है।"
    ]
  },
  {
    id: "ed21", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "पाइपिंग ड्राइंग में Gate Valve के प्रतीक (दो मिले त्रिभुजों — Bowtie) के ठीक बीच में एक भरा काला डॉट (●) लगा देने से वह किस वाल्व का प्रतीक बन जाता है?",
    options: ["Check Valve", "Globe Valve", "Safety Valve", "Needle Valve"],
    ans: 1,
    hint: "प्रवाह नियंत्रित (Throttle) करने वाला गोल बॉडी वाल्व।",
    exp: "पाइपिंग कन्वेंशन में खाली Bowtie = Gate Valve और बीच में भरे काले डॉट (●) वाला Bowtie = Globe Valve दर्शाता है।",
    wrongReasons: [
      "Check Valve को प्रवाह दिशा में तीर व खड़ी रेखा से दिखाते हैं।",
      "सही: बीच में भरा काला डॉट Globe Valve का प्रतीक है।",
      "Safety Valve में स्प्रिंग/एंगल सिंबल होता है।",
      "Needle Valve में सुई जैसा पॉइंटर सिंबल होता है।"
    ]
  },
  {
    id: "ed22", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "Surface Roughness प्रतीक चिह्न (Tick 'V') के अंदर यदि एक छोटा वृत्त (○) बना हो, तो उसका क्या अर्थ है?",
    options: [
      "मशीनिंग द्वारा धातु हटाना अनिवार्य है",
      "धातु हटाना (मशीनिंग) वर्जित है (As-cast / Forged अवस्था)",
      "सतह पर पेंट करना अनिवार्य है",
      "केवल ग्राइंडिंग करनी है"
    ],
    ans: 1,
    hint: "बंद त्रिभुज मशीनिंग अनिवार्य दिखाता है और गोला मशीनिंग मना होने का संकेत है।",
    exp: "Surface Roughness प्रतीक में Tick के अंदर वृत्त (○) का अर्थ है कि इस सतह से मशीनिंग द्वारा कोई धातु नहीं हटानी है (Removal Prohibited)।",
    wrongReasons: [
      "मशीनिंग अनिवार्य दिखाने के लिए बंद त्रिभुज (ऊपर सीधी रेखा) बनाते हैं।",
      "सही: अंदर वृत्त (○) का अर्थ मशीनिंग वर्जित है।",
      "यह पेंटिंग का प्रतीक नहीं है।",
      "ग्राइंडिंग के लिए प्रतीक के ऊपर Ra मान लिखा होता है।"
    ]
  },
  {
    id: "ed23", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "Double-Start Screw Thread में नट को एक पूरा चक्कर घुमाने पर वह कितनी दूरी (Lead) आगे बढ़ता है?",
    options: ["0.5 × Pitch", "1 × Pitch", "2 × Pitch", "4 × Pitch"],
    ans: 2,
    hint: "Lead = Starts की संख्या (n) × Pitch।",
    exp: "Multi-start thread में Lead = n × Pitch होता है, इसलिए Double-Start में Lead = 2 × Pitch होगा।",
    wrongReasons: [
      "0.5 × Pitch नहीं होता।",
      "1 × Pitch केवल Single-Start थ्रेड में होता है।",
      "सही: Double-Start में Lead = 2 × Pitch होता है।",
      "4 × Pitch Quadruple-Start में होता है।"
    ]
  },
  {
    id: "ed24", subject: "ED", topic: "Year 2 ED",
    examTag: "NIMI ED Year 2 • CBT", examYear: "2024 CBT",
    q: "Assembly Drawing में प्रत्येक पुर्जे का क्रमांक (Balloon No.), नाम, संख्या और सामग्री जिस तालिका में लिखी होती है, उसे क्या कहते हैं?",
    options: ["Index Chart", "Bill of Materials (BOM / Part List)", "Tolerance Table", "Flow Chart"],
    ans: 1,
    hint: "Title Block के ठीक ऊपर बनी पुर्जों की सूची।",
    exp: "Assembly Drawing में Title Block के ऊपर Bill of Materials (BOM / Part List) बनाई जाती है जिसमें हर पार्ट की जानकारी होती है।",
    wrongReasons: [
      "Index Chart मानक ड्राइंग टर्म नहीं है।",
      "सही: इसे Bill of Materials (BOM) कहते हैं।",
      "Tolerance Table केवल माप सीमाएँ दर्शाती है।",
      "Flow Chart प्रक्रिया चरण दिखाती है।"
    ]
  },

  // ==================== YEAR 1 TT CHAPTER-SPECIFIC ADDITIONS (Ch 2, Ch 3, Ch 7) ====================
  {
    id: "tt79", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "फ़िटर के कटिंग टूल्स (File, Chisel, Hacksaw, Punch) मुख्यतः किस धातु (Material) से बनाए जाते हैं?",
    options: ["Mild Steel", "High Carbon Steel (HCS)", "Cast Iron", "Brass"],
    ans: 1,
    hint: "जिस धातु को आसानी से Hardening और Tempering किया जा सके।",
    exp: "File, Chisel, Hacksaw Blade, Scriber और Punch जैसे कटिंग व मार्किंग टूल्स High Carbon Steel (HCS / Tool Steel) से बनते हैं ताकि धार तेज व कठोर रहे।",
    wrongReasons: [
      "Mild Steel बहुत नरम होता है और सीधे Harden नहीं होता।",
      "सही: High Carbon Steel (HCS) में 0.7%–1.5% कार्बन होने से धार तेज रहती है।",
      "Cast Iron भंगुर होने से कटिंग टूल नहीं, बल्कि Bench Vice Body व Surface Plate में प्रयोग होता है।",
      "Brass नरम अलौह मिश्र धातु है।"
    ]
  },
  {
    id: "tt80", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "Spanners, Wrenches और Allen Key अधिक Torque झेलने के लिए किस धातु (Drop-forged) से बनाए जाते हैं?",
    options: ["Cast Iron", "Chrome Vanadium Steel", "Wrought Iron", "High Speed Steel"],
    ans: 1,
    hint: "यह मिश्र धातु मुड़ती या चटकती नहीं है।",
    exp: "Spanners, Ring Wrenches और Allen Keys को Chrome Vanadium Steel से Drop-forge किया जाता है ताकि भारी टॉर्क लगाने पर भी न चटकें।",
    wrongReasons: [
      "Cast Iron झटका लगने पर टूट जाता है।",
      "सही: Chrome Vanadium Steel उच्च टॉर्क व शॉक सहती है।",
      "Wrought Iron क्रेन हुक/चेन हेतु बहुत तन्य होता है।",
      "HSS 18-4-1 कटिंग बिट व ड्रिल के लिए होता है।"
    ]
  },
  {
    id: "tt81", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "निम्न में से कौन-सा 'Indirect Measuring Tool' (अप्रत्यक्ष मापी औज़ार) है जिस पर खुद कोई स्केल नहीं छपा होता?",
    options: ["Steel Rule", "Vernier Caliper", "Outside Micrometer", "Spring Joint Outside Caliper"],
    ans: 3,
    hint: "इससे माप उठाकर पहले Steel Rule पर रखकर पढ़नी पड़ती है।",
    exp: "साधारण Outside/Inside Calipers पर कोई ग्रेजुएशन नहीं होता; ये केवल जॉब का साइज टाँगों में उठाकर Steel Rule पर ट्रांसफर करते हैं।",
    wrongReasons: [
      "Steel Rule एक Direct Measuring Tool है।",
      "Vernier Caliper पर खुद Main व Vernier Scale छपा होता है।",
      "Micrometer एक Direct Precision Tool है।",
      "सही: Outside Caliper एक Indirect / Transfer Measuring Tool है।"
    ]
  },
  {
    id: "tt82", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "कटिंग टूल्स को Hardening के तुरंत बाद Tempering क्यों किया जाता है?",
    options: [
      "वजन हल्का करने के लिए",
      "भंगुरता (Brittleness) कम करने ताकि झटके से टूटे नहीं",
      "जंग लगाने के लिए",
      "धातु को पूरी तरह मुलायम बनाने के लिए"
    ],
    ans: 1,
    hint: "सिर्फ Hardening करने से स्टील काँच जैसा नाजुक हो जाता है।",
    exp: "Hardening से कठोरता बढ़ती है पर टूल भंगुर हो जाता है; Tempering से भंगुरता घटती है और Toughness बढ़ती है।",
    wrongReasons: [
      "Tempering से वजन नहीं बदलता।",
      "सही: Tempering झटका सहने की क्षमता (Toughness) बढ़ाकर टूटने से बचाती है।",
      "इसका जंग से संबंध नहीं है।",
      "पूरी तरह मुलायम बनाना Annealing कहलाता है।"
    ]
  },
  {
    id: "tt83", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "फिटर वर्कशॉप में काम पूरा होने के बाद Micrometer और Precision Tools को लंबे समय तक सुरक्षित रखने के लिए उन पर क्या लगाना चाहिए?",
    options: ["काला भारी ग्रीस", "हल्का Acid-free Oil या Vaseline", "नमक का पानी", "केवल रेत/चॉक"],
    ans: 1,
    hint: "जो नमी व जंग से बचाए और धूल न चिपकाए।",
    exp: "Precision Measuring Tools को कपड़े से पोंछकर हल्का Acid-free Oil या Petroleum Jelly (Vaseline) लगाकर अलग केस में रखते हैं।",
    wrongReasons: [
      "भारी ग्रीस धूल-कण चिपकाती है जिससे स्क्रू/जबड़े जाम हो सकते हैं।",
      "सही: हल्का Acid-free Oil / Vaseline जंग से सुरक्षित रखता है।",
      "नमक पानी (Brine) तेजी से जंग लगाता है।",
      "रेत/चॉक खरोंच डाल सकते हैं।"
    ]
  },
  {
    id: "tt84", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "Spanner या Allen Key की ताकत बढ़ाने के लिए पीछे पाइप फँसाकर (Cheater Bar लगाकर) क्यों नहीं खींचना चाहिए?",
    options: [
      "स्पैनर बहुत भारी हो जाता है",
      "अतिरिक्त टॉर्क से टूल टूट सकता है या नट स्लिप होकर चोट लग सकती है",
      "नट और ज्यादा चमकने लगता है",
      "पाइप में जंग लग जाता है"
    ],
    ans: 1,
    hint: "हर स्पैनर अपने साइज के अनुसार ही सुरक्षित बल सहने हेतु बना है।",
    exp: "Spanner में पाइप (Cheater Bar) फँसाने से अत्यधिक टॉर्क पैदा होता है जिससे स्पैनर का मुँह फैलकर टूट सकता है या हाथ में चोट लग सकती है।",
    wrongReasons: [
      "वजन मुख्य समस्या नहीं है।",
      "सही: टूल टूटने व नट स्लिप होकर दुर्घटना होने का खतरा रहता है।",
      "यह गलत है।",
      "यह कारण नहीं है।"
    ]
  },
  {
    id: "tt85", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "फ़िटर कार्य के 5 Tool Families में Bench Vice, Pipe Vice, C-Clamp और V-Block किस श्रेणी में आते हैं?",
    options: ["Measuring & Marking", "Holding & Supporting", "Cutting & Finishing", "Striking & Fastening"],
    ans: 1,
    hint: "ये काम के दौरान जॉब को हिलने से रोकते और सहारा देते हैं।",
    exp: "Bench Vice, Pipe Vice, Hand Vice, Pin Vice, C-Clamp और V-Block 'Holding & Supporting Tools' श्रेणी में आते हैं।",
    wrongReasons: [
      "Measuring & Marking में Steel Rule, Try Square, Scriber आदि आते हैं।",
      "सही: ये सभी Holding & Supporting Tools हैं।",
      "Cutting & Finishing में File, Hacksaw, Chisel, Drill आते हैं।",
      "Striking & Fastening में Hammer, Mallet, Spanner आते हैं।"
    ]
  },
  {
    id: "tt86", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "हथौड़े का उपयोग करने से पहले उसके हैंडल में क्या जांचना सबसे आवश्यक है?",
    options: [
      "हैंडल पर ग्रीस लगी हो",
      "हैंडल में लोहे की Wedge (फन्नी) कसी हो और तेल न लगा हो",
      "हैंडल बिल्कुल गोल चिकना लोहे का हो",
      "हेड हैंडल से थोड़ा ढीला घूमता रहे"
    ],
    ans: 1,
    hint: "स्विंग करते समय हैमर का हेड बाहर न निकल जाए।",
    exp: "हथौड़े के हैंडल में लोहे की Wedge हमेशा मजबूती से कसी होनी चाहिए और हैंडल पर तेल/ग्रीस नहीं होना चाहिए वरना हाथ से फिसल सकता है।",
    wrongReasons: [
      "ग्रीस होने से हथौड़ा हाथ से फिसलकर चोट मार सकता है।",
      "सही: Wedge कसी होनी चाहिए और हैंडल सूखा/साफ हो।",
      "लकड़ी (Hickory/Ash) का अंडाकार हैंडल झटका सोखने हेतु होता है।",
      "ढीला हेड बेहद खतरनाक दुर्घटना कर सकता है।"
    ]
  },
  {
    id: "tt87", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "Grinder पर High Carbon Steel (HCS) की छेनी या स्क्राइबर को तेज करते समय बार-बार पानी में क्यों डुबोते (Quench) हैं?",
    options: [
      "धार पर जंग लगाने के लिए",
      "अधिक गर्म होकर उसका Temper (कठोरता) उड़ने से बचाने के लिए",
      "व्हील को साफ करने के लिए",
      "उसका वजन बढ़ाने के लिए"
    ],
    ans: 1,
    hint: "ज्यादा गर्म होकर नीला पड़ते ही धार नरम (कुंद) हो जाती है।",
    exp: "HCS टूल को ग्राइंडिंग पर लगातार घिसने से नीला रंग आते ही उसका Temper खत्म हो जाता है, इसलिए बार-बार पानी में ठंडा करते हैं।",
    wrongReasons: [
      "पानी केवल कूलिंग के लिए होता है।",
      "सही: इससे कटिंग एज ओवरहीट होकर नरम नहीं पड़ती।",
      "यह व्हील ड्रेसिंग नहीं है।",
      "वजन पर कोई असर नहीं पड़ता।"
    ]
  },
  {
    id: "tt88", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "Measuring Tools (Steel Rule, Vernier, Micrometer) को कभी File और Hammer के साथ एक ही ढेर में क्यों नहीं रखना चाहिए?",
    options: [
      "वे भारी हो जाते हैं",
      "धातु की खरोंच व टकराव से स्केल मिट जाता है और शुद्धता (Accuracy) खत्म होती है",
      "फाइल पर तेल लग जाता है",
      "हथौड़ा नरम हो जाता है"
    ],
    ans: 1,
    hint: "Separate Storage नियम हमेशा याद रखें।",
    exp: "Cutting व Striking टूल्स के ढेर में रखने से Precision Measuring Tools के किनारों पर खरोंच/डेंट आता है और माप अशुद्ध हो जाती है।",
    wrongReasons: [
      "वजन नहीं बढ़ता।",
      "सही: खरोंच व चोट से Zero Error और स्केल खराब होता है।",
      "मुख्य नुकसान Measuring Tool का होता है।",
      "गलत विकल्प।"
    ]
  },
  {
    id: "tt89", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "एक फ़िटर के काम करने का सही 3-चरणीय क्रम (Workshop Workflow) क्या है?",
    options: [
      "Cut → Measure → Discard",
      "Measure & Mark → Hold & Cut → Check & Assemble",
      "Assemble → File → Mark",
      "Drill → Grind → Measure"
    ],
    ans: 1,
    hint: "पहले माप और निशान, फिर कटिंग, अंत में जाँच व फिटिंग।",
    exp: "फ़िटर कार्य 3 चरणों में चलता है: 1. Measure & Mark → 2. Hold & Cut/File → 3. Check & Assemble।",
    wrongReasons: [
      "बिना मापे काटने से जॉब स्क्रैप हो जाएगा।",
      "सही: Measure & Mark के बाद Hold & Cut और अंत में Check & Assemble होता है।",
      "असेंबली अंत में होती है, शुरुआत में नहीं।",
      "बिना मार्किंग के ड्रिलिंग गलत है।"
    ]
  },
  {
    id: "tt90", subject: "TT", topic: "Fitter Tools Overview", chapterId: "tt_2_tools_overview", year: 1,
    examTag: "NIMI Ch 2 • Tools Overview", examYear: "2024 CBT",
    q: "Bench Vice Body और Surface Plate किस धातु से बनाए जाते हैं ताकि वे कंपन (Vibration) सोख सकें और आकार न बदलें?",
    options: ["Aluminium", "Cast Iron (ढलवाँ लोहा)", "Copper", "Brass"],
    ans: 1,
    hint: "इसमें ग्रेफाइट फ्लेक्स होने से बेहतरीन Damping Capacity होती है।",
    exp: "Bench Vice Body, Surface Plate, Angle Plate और Lathe Bed अधिकतर Close-grained Cast Iron से बनाए जाते हैं।",
    wrongReasons: [
      "Aluminium हल्का और नरम होता है।",
      "सही: Cast Iron की Compressive Strength व Vibration Damping क्षमता उत्तम होती है।",
      "Copper अत्यधिक तन्य और महंगा है।",
      "Brass बुश व फिटिंग हेतु होता है।"
    ]
  },
  {
    id: "tt91", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "Steel Rule मुख्यतः किस धातु से बनाया जाता है?",
    options: ["Cast Iron", "Spring Steel या Stainless Steel", "Mild Steel", "Brass"],
    ans: 1,
    hint: "लचीलापन व जंग-रोधक क्षमता देने वाली धातुएँ।",
    exp: "Steel Rule को Spring Steel (लचीलेपन हेतु) या Stainless Steel (हाथ के पसीने से जंग बचाने हेतु) से बनाया जाता है।",
    wrongReasons: [
      "Cast Iron अत्यंत भंगुर होने से टूट जाएगा।",
      "सही: Spring Steel / Stainless Steel उपयोग होता है।",
      "Mild Steel पर जल्दी जंग लगता है और वह मुड़कर सीधा नहीं होता।",
      "Brass जल्दी घिस जाता है।"
    ]
  },
  {
    id: "tt92", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "British (Inch) प्रणाली में Steel Rule का अल्पतमांक (Least Count) कितना होता है?",
    options: ["1/16 inch", "1/32 inch", "1/64 inch", "0.001 inch"],
    ans: 2,
    hint: "एक इंच को अधिकतम कितने बराबर भागों में बाँटा जाता है?",
    exp: "British Steel Rule में 1 इंच को अधिकतम 64 बराबर भागों में विभाजित किया जाता है, इसलिए LC = 1/64 inch होता है।",
    wrongReasons: [
      "1/16 inch बड़े हिस्से होते हैं।",
      "1/32 से भी छोटा निशान 1/64 होता है।",
      "सही: British Steel Rule LC = 1/64 inch (Metric = 0.5 mm)।",
      "0.001 inch ब्रिटिश Vernier/Micrometer का LC है।"
    ]
  },
  {
    id: "tt93", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "संकरी नालियों, Keyways या छोटे खाँचों (Slots) के अंदर घुसकर मापने के लिए प्रयुक्त Narrow Rule की मानक चौड़ाई कितनी होती है?",
    options: ["20 mm", "15 mm", "5 mm", "25 mm"],
    ans: 2,
    hint: "यह पतली स्लॉट में घुसने के लिए बेहद संकरा होता है।",
    exp: "Narrow Rule लगभग 5 mm चौड़ा होता है ताकि संकरे Keyways व छिद्रों की गहराई आसानी से मापी जा सके।",
    wrongReasons: [
      "20–25 mm Standard Steel Rule की चौड़ाई के करीब है।",
      "15 mm संकरे स्लॉट के लिए चौड़ा है।",
      "सही: Narrow Rule की चौड़ाई ~5 mm होती है।",
      "गलत विकल्प।"
    ]
  },
  {
    id: "tt94", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "Steel Rule की सतह पर 'Satin Chrome Finish' क्यों की जाती है?",
    options: [
      "स्केल को मोटा बनाने के लिए",
      "वर्कशॉप की लाइट की चमक (Glare) रोकने व निशान साफ दिखाने के लिए",
      "मैग्नेटिक बनाने के लिए",
      "धातु काटने के लिए"
    ],
    ans: 1,
    hint: "मैट (चमक-रहित) सतह आंखों पर जोर नहीं पड़ने देती।",
    exp: "Satin Chrome Finish एक मैट कोटिंग है जो लाइट रिफ्लेक्शन (Glare) कम करती है जिससे बारीक ग्रेजुएशन साफ दिखते हैं।",
    wrongReasons: [
      "यह बहुत पतली कोटिंग है।",
      "सही: चमक रोककर रीडिंग स्पष्ट दिखाना मुख्य उद्देश्य है।",
      "यह चुंबकत्व के लिए नहीं है।",
      "Steel Rule काटने का औज़ार नहीं है।"
    ]
  },
  {
    id: "tt95", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "Steel Rule से माप पढ़ते समय आँख की स्थिति निशान के ठीक ऊपर 90° लंबवत न रखने से कौन-सी त्रुटि होती है?",
    options: ["Zero Error", "Parallax Error (लंबन त्रुटि)", "Backlash Error", "Pitch Error"],
    ans: 1,
    hint: "तिरछा देखने पर निशान दाएँ या बाएँ खिसका दिखाई देता है।",
    exp: "तिरछी नज़र से देखने पर रीडिंग अपनी वास्तविक स्थिति से हटकर दिखती है — इसे Parallax Error (लंबन त्रुटि) कहते हैं।",
    wrongReasons: [
      "Zero Error जबड़े/स्पिंडल न मिलने पर होती है।",
      "सही: तिरछा देखने से Parallax Error आती है।",
      "Backlash Error लीड स्क्रू या नट-बोल्ट के प्ले से होती है।",
      "Pitch Error थ्रेड के पिच अंतर से संबंधित है।"
    ]
  },
  {
    id: "tt96", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "यदि पुराने Steel Rule का '0' सिरा घिस गया हो, तो 10 mm के निशान को जॉब के बाएँ किनारे से मिलाकर दायाँ किनारा 56.5 mm पर आया — जॉब की सही लंबाई क्या होगी?",
    options: ["56.5 mm", "66.5 mm", "46.5 mm", "45.5 mm"],
    ans: 2,
    hint: "पढ़ी गई रीडिंग से शुरुआती Datum (10 mm) घटाएँ।",
    exp: "Datum Shift विधि से सही लंबाई = 56.5 − 10.0 = 46.5 mm होगी।",
    wrongReasons: [
      "इसमें शुरुआती 10 mm घटाया नहीं गया।",
      "जोड़ना गलत है, घटाना होगा।",
      "सही: 56.5 − 10.0 = 46.5 mm।",
      "गणना त्रुटि।"
    ]
  },
  {
    id: "tt97", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "गोल बेलनाकार शाफ्ट पर लंबाई के समानांतर (Keyway मार्किंग हेतु) सीधी रेखा खींचने के लिए किस विशेष रूल का प्रयोग होता है?",
    options: ["Shrink Rule", "Flexible Rule", "Keyway Seat Rule (Box Section Rule)", "Short Rule"],
    ans: 2,
    hint: "इसके L-आकार के दो 90° किनारे शाफ्ट पर खुद टिक जाते हैं।",
    exp: "Keyway Seat Rule के दो समकोण किनारे गोल शाफ्ट पर सीधे बैठकर अक्ष के समानांतर लाइन खींचने में मदद करते हैं।",
    wrongReasons: [
      "Shrink Rule पैटर्न मेकिंग (Foundry) के लिए है।",
      "Flexible Rule घुमावदार सतह मापने हेतु है।",
      "सही: Keyway Seat Rule गोल शाफ्ट पर समानांतर लाइन खींचता है।",
      "Short Rule संकरे स्लॉट के लिए है।"
    ]
  },
  {
    id: "tt98", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "Steel Rule पर '4 cm' के बाद '7 छोटे mm खाने' और 'एक 0.5 mm का निशान' दिखे, तो मिलीमीटर (mm) में कुल रीडिंग क्या होगी?",
    options: ["11.5 mm", "47.5 mm", "40.75 mm", "74.5 mm"],
    ans: 1,
    hint: "1 cm = 10 mm होता है, इसलिए 4 cm = 40 mm।",
    exp: "कुल रीडिंग = (4 × 10) + 7 + 0.5 = 47.5 mm।",
    wrongReasons: [
      "cm को mm में नहीं बदला गया।",
      "सही: 40 + 7 + 0.5 = 47.5 mm।",
      "दशमलव स्थान गलत है।",
      "अंक पलट गए हैं।"
    ]
  },
  {
    id: "tt99", subject: "TT", topic: "Steel Rule", chapterId: "tt_3_steel_rule", year: 1,
    examTag: "NIMI Ch 3 • Steel Rule", examYear: "2024 CBT",
    q: "अंदर छुपे किनारे या पाइप के अंदरूनी सिरे से 0 टिकाकर माप लेने के लिए किस Steel Rule का प्रयोग होता है?",
    options: ["Hook Rule", "Shrink Rule", "Flexible Rule", "Circumference Rule"],
    ans: 0,
    hint: "इसके 0 सिरे पर 90° मुड़ा हुआ हुक लगा होता है।",
    exp: "Hook Rule के शून्य सिरे पर 90° हुक होता है जो छुपे या अंदरूनी किनारे पर अटककर सटीक माप लेने देता है।",
    wrongReasons: [
      "सही: Hook Rule अंदरूनी या छुपे किनारे से मापने हेतु उपयुक्त है।",
      "Shrink Rule ढलाई के पैटर्न के लिए होता है।",
      "Flexible Rule गोलाई पर मोड़कर मापने हेतु है।",
      "Circumference Rule परिधि सीधे पढ़ने हेतु है।"
    ]
  },
  {
    id: "tt100", subject: "TT", topic: "Basic Fitting", chapterId: "tt_7_basic_fitting", year: 1,
    examTag: "NIMI Ch 7 • Basic Fitting", examYear: "2024 CBT",
    q: "फ़िटर वर्कशॉप में Bench Vice का Box Nut सामान्यतः किस धातु का बनाया जाता है ताकि महंगा स्पिंडल घिसने से बचा रहे?",
    options: ["High Speed Steel", "Phosphor Bronze", "Tungsten Carbide", "Mild Steel"],
    ans: 1,
    hint: "यह स्पिंडल से नरम और कम घर्षण वाली अलौह मिश्र धातु है।",
    exp: "Box Nut Phosphor Bronze (या Cast Iron) का बनता है जो स्पिंडल से नरम होता है — घिसाव सस्ते नट में होता है और घर्षण भी कम रहता है।",
    wrongReasons: [
      "HSS बहुत कठोर है और स्पिंडल की थ्रेड घिस देगा।",
      "सही: Phosphor Bronze कम घर्षण व स्पिंडल सुरक्षा के लिए प्रयुक्त होता है।",
      "Carbide भंगुर व अति महंगा है।",
      "Spindle खुद Mild Steel का बनता है।"
    ]
  },
  {
    id: "tt101", subject: "TT", topic: "Basic Fitting", chapterId: "tt_7_basic_fitting", year: 1,
    examTag: "NIMI Ch 7 • Basic Fitting", examYear: "2024 CBT",
    q: "फाइलिंग करने के बाद सतह को शीशे जैसी चिकनी (High Finish) बनाने के लिए दोनों हाथों से फाइल को 90° आड़ा पकड़कर चलाने की विधि क्या कहलाती है?",
    options: ["Cross Filing", "Draw Filing", "Straight Filing", "Convex Filing"],
    ans: 1,
    hint: "इसमें फाइल को जॉब पर आड़ा रखकर आगे-पीछे खींचते हैं।",
    exp: "Draw Filing में दोनों हाथों से फाइल को 90° पकड़कर धीरे-धीरे खींचते हैं जिससे बारीक और शीशे जैसी चिकनी फिनिश मिलती है।",
    wrongReasons: [
      "Cross Filing 45° तिरछी होती है और तेज धातु हटाती है।",
      "सही: Draw Filing अंतिम चिकनी फिनिश के लिए होती है।",
      "Straight Filing सीधी सामान्य फाइलिंग है।",
      "Convexity फाइल की बनावट का गुण है, विधि नहीं।"
    ]
  },
  {
    id: "tt102", subject: "TT", topic: "Basic Fitting", chapterId: "tt_7_basic_fitting", year: 1,
    examTag: "NIMI Ch 7 • Basic Fitting", examYear: "2024 CBT",
    q: "हैकसॉ ब्लेड टूटने पर पुराने अधूरे कट में नया ब्लेड सीधे क्यों नहीं चलाना चाहिए?",
    options: [
      "पुराने कट में जंग लग जाता है",
      "नया ब्लेड पुराने घिसे कट से थोड़ा मोटा होने के कारण कट में फँसकर टूट जाता है",
      "नए ब्लेड के दाँते उल्टे होते हैं",
      "फ्रेम हल्का हो जाता है"
    ],
    ans: 1,
    hint: "घिसे हुए पुराने ब्लेड का कट संकरा हो चुका होता है।",
    exp: "पुराने ब्लेड के दाँतों का सेट घिसने से कट संकरा होता है; नया ब्लेड मोटा होने से उसमें फँसकर तुरंत टूट जाता है।",
    wrongReasons: [
      "जंग तुरंत नहीं लगता।",
      "सही: नए ब्लेड का सेट चौड़ा होने से वह संकरे कट में फँसकर टूटता है।",
      "दाँते आगे की ओर ही लगाए जाते हैं।",
      "फ्रेम पर असर नहीं पड़ता।"
    ]
  },
  {
    id: "tt103", subject: "TT", topic: "Basic Fitting", chapterId: "tt_7_basic_fitting", year: 1,
    examTag: "NIMI Ch 7 • Basic Fitting", examYear: "2024 CBT",
    q: "हैंडल के अक्ष के 90° (आड़े) बने Peen वाले Hammer का उपयोग कहाँ होता है (Cross Peen Hammer)?",
    options: [
      "रिवेट हेड बनाने हेतु",
      "धातु को केवल एक दिशा में फैलाने व नालियों/चैनल में ठोकने हेतु",
      "शीट मेटल पर बिना निशान मोड़ने हेतु",
      "भारी लोहार फोर्जिंग में 10 kg वजन हेतु"
    ],
    ans: 1,
    hint: "Cross Peen धातु को लंबाई या चौड़ाई की एक दिशा में खींचता है।",
    exp: "Cross Peen Hammer का Peen हैंडल के 90° पर होता है और इसका उपयोग धातु को एक दिशा में फैलाने (Drawing out) व किनारों में ठोकने हेतु होता है।",
    wrongReasons: [
      "रिवेट हेड के लिए Ball Peen Hammer होता है।",
      "सही: Cross Peen धातु को एक दिशा में फैलाने के लिए प्रयुक्त होता है।",
      "शीट मेटल बिना निशान के लिए Mallet होता है।",
      "भारी फोर्जिंग हेतु Sledge Hammer होता है।"
    ]
  },
  // ==================== YEAR-1 ES CHAPTER-3 SYNC QUESTIONS ====================
  {
    id: "es_y1_ch3_q1", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Financial Literacy",
    examTag: "Chapter Sync • Financial Literacy", examYear: "DGT ES Module 9",
    q: "NEFT (National Electronic Funds Transfer) द्वारा पैसे भेजने के लिए बैंक खाते के साथ किस 11-अक्षरीय अल्फ़ान्यूमेरिक कोड की आवश्यकता होती है?",
    options: ["PIN Code", "IFSC Code", "CVV Code", "MICR Code"],
    ans: 1,
    hint: "प्रत्येक बैंक शाखा की विशिष्ट पहचान के लिए RBI द्वारा दिया गया 11-character कोड।",
    exp: "<b>IFSC (Indian Financial System Code)</b> 11 अक्षरों का कोड होता है (जैसे SBIN0001234) जिसमें पहले 4 अक्षर बैंक, 5वां '0' और अंतिम 6 शाखा दर्शाते हैं।",
    wrongReasons: [
      "PIN एटीएम या UPI सुरक्षा के लिए होता है।",
      "सही: NEFT/RTGS/IMPS ट्रांसफर के लिए IFSC अनिवार्य है।",
      "CVV कार्ड के पीछे 3 अंकों का सुरक्षा कोड है।",
      "MICR 9 अंकों का कोड चेक क्लियरिंग में प्रयोग होता है।"
    ]
  },
  {
    id: "es_y1_ch3_q2", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Financial Literacy",
    examTag: "Chapter Sync • Financial Literacy", examYear: "DGT ES Module 9",
    q: "IMPS (Immediate Payment Service) और RTGS में से तुरंत छोटे से मध्यम लेनदेन (24×7, ₹1 से ₹5 लाख तक) के लिए कौन-सी सेवा प्रयुक्त होती है?",
    options: ["केवल डिमांड ड्राफ्ट", "IMPS", "RTGS (केवल ₹2 लाख से अधिक)", "केवल पोस्टल ऑर्डर"],
    ans: 1,
    hint: "Mobile/Internet Banking से बिना ₹2 लाख की न्यूनतम सीमा के तुरंत पैसे भेजने वाली सेवा।",
    exp: "<b>IMPS</b> से 24×7 तुरंत ₹1 से ₹5 लाख तक भेजे जा सकते हैं, जबकि RTGS की न्यूनतम सीमा ₹2 लाख होती है।",
    wrongReasons: [
      "DD ऑफलाइन कागजी माध्यम है।",
      "सही: IMPS छोटे व तत्काल ट्रांसफर के लिए 24×7 उपलब्ध है।",
      "RTGS बड़े लेनदेन (₹2 लाख+) के लिए होता है।",
      "पोस्टल ऑर्डर डिजिटल बैंकिंग सेवा नहीं है।"
    ]
  },
  {
    id: "es_y1_ch3_q3", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Financial Literacy",
    examTag: "Chapter Sync • Tax & GST", examYear: "DGT ES Module 9",
    q: "भारत में 'One Nation, One Tax' के अंतर्गत वस्तुओं और सेवाओं पर लगने वाला अप्रत्यक्ष कर (Indirect Tax) कौन-सा है?",
    options: ["Income Tax", "GST (Goods and Services Tax)", "Wealth Tax", "Road Tax"],
    ans: 1,
    hint: "1 जुलाई 2017 को लागू 0%, 5%, 12%, 18%, 28% स्लैब वाला कर।",
    exp: "<b>GST (Goods and Services Tax)</b> एक व्यापक अप्रत्यक्ष कर है जिसने VAT, Service Tax और Excise जैसे कई करों की जगह ली है।",
    wrongReasons: [
      "Income Tax एक प्रत्यक्ष कर (Direct Tax) है।",
      "सही: GST 'One Nation, One Tax' अप्रत्यक्ष कर प्रणाली है।",
      "Wealth Tax भी प्रत्यक्ष कर की श्रेणी में था।",
      "Road Tax राज्य परिवहन कर है।"
    ]
  },
  {
    id: "es_y1_ch3_q4", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Financial Literacy",
    examTag: "Chapter Sync • Credit & Savings", examYear: "DGT ES Module 9",
    q: "ऋण (Loan) लेते समय बैंक ग्राहक की साख और समय पर EMI चुकाने का रिकॉर्ड किस 3-अंकीय स्कोर (300–900) से जाँचता है?",
    options: ["IFSC Score", "CIBIL / Credit Score", "TAN Score", "IFMS Score"],
    ans: 1,
    hint: "750 से ऊपर होने पर लोन आसानी से और कम ब्याज पर मिलता है।",
    exp: "<b>CIBIL (Credit Information Bureau India Ltd.) Score</b> 300 से 900 के बीच होता है; 750+ अच्छा क्रेडिट स्कोर माना जाता है।",
    wrongReasons: [
      "IFSC बैंक शाखा का कोड है, क्रेडिट स्कोर नहीं।",
      "सही: CIBIL स्कोर 300–900 ग्राहक की ऋण चुकाने की विश्वसनीयता बताता है।",
      "TAN कर कटौती खाता संख्या है।",
      "IFMS सरकारी वित्तीय प्रबंधन प्रणाली है।"
    ]
  },
  {
    id: "es_y1_ch3_q5", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Legal Literacy",
    examTag: "Chapter Sync • Legal Literacy", examYear: "DGT ES Module 8",
    q: "Minimum Wages Act, 1948 का मुख्य उद्देश्य क्या है?",
    options: ["केवल सरकारी कर्मचारियों को बोनस देना", "असंगठित व संगठित श्रमिकों को न्यूनतम जीवन-निर्वाह मजदूरी सुनिश्चित कर शोषण रोकना", "कारखानों का निर्यात बढ़ाना", "पेंशन योजना बंद करना"],
    ans: 1,
    hint: "Skilled, Semi-skilled और Unskilled श्रमिकों के लिए तय न्यूनतम वेतन कानून।",
    exp: "<b>Minimum Wages Act, 1948</b> सरकार को कुशल, अर्ध-कुशल और अकुशल श्रमिकों के लिए न्यूनतम मजदूरी तय करने का अधिकार देता है ताकि आर्थिक शोषण न हो।",
    wrongReasons: [
      "यह केवल बोनस का कानून नहीं (उसके लिए Payment of Bonus Act है)।",
      "सही: यह श्रमिकों को न्यूनतम निर्धारित मजदूरी दिलाने का कानून है।",
      "इसका संबंध निर्यात नीति से नहीं है।",
      "यह पेंशन बंद करने से संबंधित नहीं है।"
    ]
  },
  {
    id: "es_y1_ch3_q6", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Legal Literacy",
    examTag: "Chapter Sync • Legal Literacy", examYear: "DGT ES Module 8",
    q: "कार्यस्थल पर किसी कर्मचारी या परिवार को बीमारी, चोट या मातृत्व के दौरान चिकित्सा व नकद लाभ किस कानून के तहत मिलता है?",
    options: ["ESI Act, 1948 (Employees' State Insurance)", "Motor Vehicles Act", "Copyright Act", "Competition Act"],
    ans: 0,
    hint: "कर्मचारी राज्य बीमा निगम (ESIC) से जुड़ा 1948 का सामाजिक सुरक्षा अधिनियम।",
    exp: "<b>ESI Act, 1948</b> औद्योगिक श्रमिकों को बीमारी, दुर्घटना, विकलांगता और मातृत्व की स्थिति में मुफ्त इलाज व आर्थिक सहायता प्रदान करता है।",
    wrongReasons: [
      "सही: ESI Act, 1948 श्रमिकों की स्वास्थ्य व दुर्घटना सुरक्षा बीमा योजना है।",
      "Motor Vehicles Act सड़क यातायात से संबंधित है।",
      "Copyright Act बौद्धिक संपदा सुरक्षा हेतु है।",
      "Competition Act बाजार प्रतिस्पर्धा से जुड़ा है।"
    ]
  },
  {
    id: "es_y1_ch3_q7", subject: "ES", chapterId: "es_3_finance_career", year: 1, topic: "Legal Literacy",
    examTag: "Chapter Sync • Legal Literacy", examYear: "DGT ES Module 8",
    q: "10 या उससे अधिक कर्मचारियों वाले प्रत्येक कार्यालय/कारखाने में POSH Act, 2013 के अंतर्गत शिकायत सुनने के लिए कौन-सी समिति बनाना अनिवार्य है?",
    options: ["Audit Committee", "Internal Complaints Committee (ICC)", "Purchase Committee", "Sports Committee"],
    ans: 1,
    hint: "कार्यस्थल पर महिलाओं के यौन उत्पीड़न की शिकायत जाँचने वाली आंतरिक समिति।",
    exp: "<b>POSH Act, 2013</b> के अनुसार 10+ कर्मचारियों वाले हर संस्थान में <b>Internal Complaints Committee (ICC)</b> का गठन अनिवार्य है।",
    wrongReasons: [
      "Audit Committee लेखा जाँच हेतु होती है।",
      "सही: POSH Act के तहत ICC (आंतरिक शिकायत समिति) बनाना अनिवार्य है।",
      "Purchase Committee खरीद प्रक्रिया देखती है।",
      "Sports Committee खेल गतिविधियों के लिए होती है।"
    ]
  },
  {
    id: "tt104", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Depth Micrometer", examYear: "2024 CBT",
    q: "Depth Micrometer में Sleeve (Barrel) पर अंकित रीडिंग सामान्य Outside Micrometer से किस प्रकार भिन्न होती है?",
    options: [
      "दोनों में एक जैसी 0 से 25 बाएँ से दाएँ चलती है",
      "Depth Micrometer में स्केल उल्टी दिशा (Thimble सिरे से Base की ओर 0 → 25) चलता है",
      "Depth Micrometer में केवल inch के निशान होते हैं",
      "Depth Micrometer में Datum Line नहीं होती"
    ],
    ans: 1,
    hint: "जब स्पिंडल छेद में नीचे उतरता है तो Thimble स्लीव को ढँकता जाता है।",
    exp: "Depth Micrometer में गहराई बढ़ने पर Thimble नीचे खिसककर Sleeve को ढँकता है, इसलिए इसकी रीडिंग उल्टी दिशा (0 से 25) में पढ़ी जाती है।",
    wrongReasons: [
      "Outside Micrometer में Thimble खुलने पर स्केल बढ़ता है, जबकि Depth में Thimble आगे बढ़कर स्केल ढँकता है।",
      "सही: Depth Micrometer का स्केल उल्टी दिशा में (0 → 25) होता है।",
      "Depth Micrometer Metric (0.01 mm) और British दोनों में उपलब्ध होता है।",
      "Sleeve पर Datum Line हमेशा मौजूद होती है।"
    ]
  },
  {
    id: "tt105", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Depth Micrometer", examYear: "2023 CBT",
    q: "25 mm से अधिक गहराई मापने के लिए Depth Micrometer की रेंज कैसे बढ़ाई जाती है?",
    options: [
      "लंबे C-फ्रेम को बदलकर",
      "अलग-अलग लंबाई की Interchangeable Extension Rods लगाकर",
      "बड़ा Hardened Base जोड़कर",
      "Ratchet Stop को पूरा खोलकर"
    ],
    ans: 1,
    hint: "बॉक्स में 0–25, 25–50, 50–75 mm आदि के सेट में छड़ें मिलती हैं।",
    exp: "Depth Micrometer का स्पिंडल ट्रैवल केवल 25 mm होता है; अधिक गहराई के लिए ऊपर कैप खोलकर विभिन्न लंबाई की Extension Rods लगाई जाती हैं।",
    wrongReasons: [
      "Depth Micrometer में C-फ्रेम नहीं होता, सपाट Base होता है।",
      "सही: Interchangeable Extension Rods से 150 mm या अधिक गहराई मापी जा सकती है।",
      "Base बदलने से गहराई रेंज नहीं बढ़ती।",
      "Ratchet Stop केवल दबाव नियंत्रित करता है।"
    ]
  },
  {
    id: "tt106", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Inside & Bore Micrometer", examYear: "2024 CBT",
    q: "Three-Point Internal (Bore) Micrometer में Self-Centering के लिए Anvils कितने डिग्री के कोण पर लगी होती हैं और इसका Zero किससे जाँचते हैं?",
    options: [
      "90° पर 4 Anvils; Slip Gauge से",
      "120° पर 3 Anvils; Setting Ring Gauge से",
      "180° पर 2 Anvils; Surface Plate से",
      "60° पर 3 Anvils; V-Block से"
    ],
    ans: 1,
    hint: "एक पूरा वृत्त (360°) 3 बराबर हिस्सों में बंटता है और रिंग जैसे मास्टर गेज से सेट होता है।",
    exp: "3-Point Bore Micrometer में 120° पर 3 Self-Centering Anvils होती हैं और इसका Zero Calibration Master Setting Ring Gauge से किया जाता है।",
    wrongReasons: [
      "4 Anvils 90° पर नहीं, बल्कि 3 Anvils 120° पर होती हैं।",
      "सही: 120° पर 3 Anvils और Setting Ring Gauge से Zero जाँच।",
      "180° पर 2 बिंदु Tubular Inside Micrometer में होते हैं।",
      "60° होने पर तीनों बिंदु एक तरफ रहेंगे, केंद्र में नहीं।"
    ]
  },
  {
    id: "tt107", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Inside Micrometer", examYear: "2022 CBT",
    q: "पारंपरिक Tubular Inside Micrometer में 13 mm ट्रैवल वाले हेड को 25 mm रेंज स्टेप में पूरा करने के लिए क्या जोड़ा जाता है?",
    options: ["C-Spanner", "Spacing Collar (12 mm)", "Tungsten Tip", "Heat Insulation Pad"],
    ans: 1,
    hint: "13 mm हेड + 12 mm की एक अंगूठी मिलकर 25 mm पूरा करते हैं।",
    exp: "13 mm स्पिंडल ट्रैवल वाले Tubular Inside Micrometer हेड के साथ 12 mm का Spacing Collar व Extension Rods जोड़कर क्रमशः 25 mm स्टेप पूरे किए जाते हैं।",
    wrongReasons: [
      "C-Spanner Zero Error ठीक करने के लिए है।",
      "सही: Spacing Collar (12 mm) + Extension Rods का उपयोग होता है।",
      "Tungsten Tip घिसाव रोकने हेतु होती है।",
      "Heat Pad Outside Micrometer के C-फ्रेम पर होता है।"
    ]
  },
  {
    id: "tt108", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Screw Thread Micrometer", examYear: "2024 CBT",
    q: "Screw Thread Micrometer में Interchangeable V-Anvil और Conical Spindle का प्रयोग क्या मापने के लिए किया जाता है?",
    options: [
      "थ्रेड का Major Diameter",
      "थ्रेड का Root (Minor) Diameter",
      "थ्रेड का Effective / Pitch Diameter",
      "बोल्ट की कुल लंबाई"
    ],
    ans: 2,
    hint: "V-Anvil और शंक्वाकार टिप थ्रेड के Flanks (पिच लाइन) को छूते हैं।",
    exp: "Screw Thread Micrometer सीधे थ्रेड के Flanks से संपर्क कर उसका Effective / Pitch Diameter मापता है, और पिच के अनुसार Anvil बदले जा सकते हैं।",
    wrongReasons: [
      "Major Diameter सामान्य Outside Micrometer से मापा जाता है।",
      "Root Diameter मापने के लिए Point/Blade सिरे या Thread Comparator उपयोग होते हैं।",
      "सही: यह थ्रेड का Pitch / Effective Diameter मापता है।",
      "लंबाई Steel Rule या Vernier से मापते हैं।"
    ]
  },
  {
    id: "tt109", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Special Micrometers", examYear: "2023 CBT",
    q: "पाइप या खोखले बेलनाकार जॉब की दीवार की मोटाई (Wall Thickness) सटीकता से मापने हेतु कौन-सा माइक्रोमीटर उपयोग होता है?",
    options: ["Blade Micrometer", "Tube Micrometer", "Depth Micrometer", "Vernier Micrometer"],
    ans: 1,
    hint: "इसमें पाइप के अंदर जाने के लिए एक बेलनाकार (Cylindrical Pin) Anvil होता है।",
    exp: "Tube Micrometer में बेलनाकार (Cylindrical) या Ball Anvil होता है जो पाइप की अंदरूनी वक्र सतह से एक बिंदु पर संपर्क कर सही Wall Thickness मापता है।",
    wrongReasons: [
      "Blade Micrometer सँकरे खाँचों/O-Ring ग्रूव के लिए होता है।",
      "सही: Tube Micrometer पाइप दीवार की मोटाई मापने हेतु बनाया गया है।",
      "Depth Micrometer गहराई मापने के लिए है।",
      "Vernier Micrometer 0.001 mm बाहरी व्यास हेतु सपाट सिरे वाला होता है।"
    ]
  },
  {
    id: "tt110", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • Special Micrometers", examYear: "2024 CBT",
    q: "गियर के दाँतों की Chordal / Span मोटाई तथा पतली रिब (Fin) की मोटाई मापने के लिए किस विशेष माइक्रोमीटर का प्रयोग होता है?",
    options: ["Flange / Disc Micrometer", "Depth Micrometer", "Inside Micrometer", "V-Anvil Micrometer"],
    ans: 0,
    hint: "इसके Anvil और Spindle पर बड़ी चपटी गोलाकार डिस्क लगी होती हैं।",
    exp: "Flange / Disc Micrometer के सिरों पर चौड़ी डिस्क लगी होती हैं जो गियर दाँतों के बीच आसानी से बैठकर Span / Chordal मोटाई मापती हैं।",
    wrongReasons: [
      "सही: Flange / Disc Micrometer गियर दाँतों की स्पैन मोटाई व रिब मापने के काम आता है।",
      "Depth Micrometer गहराई मापने के लिए है।",
      "Inside Micrometer बोर के आंतरिक व्यास हेतु है।",
      "V-Anvil Micrometer 3/5-flute कटर का बाहरी व्यास मापने हेतु है।"
    ]
  },
  {
    id: "tt111", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Ch 5 • British Micrometer", examYear: "2023 CBT",
    q: "British Outside Micrometer में Sleeve पर 1 इंच के 40 भाग (1 Pitch = 0.025\") और Thimble पर 25 भाग हों, तो Least Count कितना होगा?",
    options: ["0.01 inch", "0.025 inch", "0.001 inch", "0.0001 inch"],
    ans: 2,
    hint: "LC = Pitch (0.025\") ÷ Thimble Divisions (25)।",
    exp: "British Micrometer LC = 0.025 / 25 = 0.001 inch होता है।",
    wrongReasons: [
      "0.01 inch नहीं (Metric में 0.01 mm होता है)।",
      "0.025 inch एक पूरे Thimble चक्कर (1 Pitch) की चाल है, 1 डिवीज़न की नहीं।",
      "सही: 0.025\" ÷ 25 = 0.001 inch।",
      "0.0001 inch ब्रिटिश Vernier Micrometer का LC होता है।"
    ]
  },
  {
    id: "tt112", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Textbook Ex. 1.6.86", examYear: "2024 CBT",
    q: "Vernier Micrometer (LC = 0.001 mm) का फ्रेम व भाग मुख्यतः किस विशेष मिश्रधातु (Alloy) के बनाए जाते हैं ताकि हाथ की गर्मी से माप न बदले?",
    options: ["Brass (पीतल)", "Invar Steel (इंवार स्टील)", "Mild Steel", "Duralumin"],
    ans: 1,
    hint: "36% Nickel + 64% Iron वाली धातु जिसका Thermal Expansion लगभग शून्य होता है।",
    exp: "NIMI टेक्स्टबुक के अनुसार Vernier Micrometer 'Invar Steel' से बनाए जाते हैं क्योंकि इसका ऊष्मीय प्रसार गुणांक अत्यंत कम होता है।",
    wrongReasons: [
      "Brass का तापीय प्रसार अधिक होता है और वह नरम धातु है।",
      "सही: Invar Steel (36% Ni + 64% Fe) तापमान परिवर्तन से लगभग अप्रभावित रहता है।",
      "Mild Steel हाथ की गर्मी से फैलकर 0.001 mm में त्रुटि पैदा करेगा।",
      "Duralumin का तापीय प्रसार बहुत अधिक होता है।"
    ]
  },
  {
    id: "tt113", subject: "TT", chapterId: "tt_5_micrometer", year: 1, topic: "Micrometer",
    examTag: "NIMI Textbook Ex. 1.6.87 • Calibration", examYear: "2024 CBT",
    q: "माइक्रोमीटर के Calibration के दौरान मापने वाले सिरों (Anvil व Spindle) की Flatness व Parallelism किससे जाँची जाती है?",
    options: ["Steel Rule से", "Calibrated Optical Flat से", "Try Square से", "Depth Micrometer से"],
    ans: 1,
    hint: "प्रकाश के व्यतिकरण (Interference bands) द्वारा समतलता जाँचने वाला काँच जैसा मास्टर उपकरण।",
    exp: "Calibration में माइक्रोमीटर के स्केल की सटीकता Calibrated Slip Gauge से तथा सिरों की Flatness व Parallelism Calibrated Optical Flat से जाँची जाती है।",
    wrongReasons: [
      "Steel Rule की सटीकता केवल 0.5 mm होती है।",
      "सही: Optical Flat से मापने वाली सतहों की समतलता व समानांतरता जाँचते हैं।",
      "Try Square केवल 90° समकोण की साधारण जाँच करता है।",
      "Depth Micrometer गहराई मापने का उपकरण है।"
    ]
  },
  {
    id: "tt114", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.24 • Surface Plate", examYear: "2024 CBT",
    q: "Cast Iron Surface Plate को स्थिर रखने और आसानी से लेवल (Level) करने के लिए नीचे किस प्रकार का सहारा दिया जाता है?",
    options: ["Two-point suspension", "Three-point suspension", "Four-corner legs", "Single centre pillar"],
    ans: 1,
    hint: "तीन पैर वाली तिपाई कभी डगमगाती नहीं है।",
    exp: "NIMI के अनुसार Cast Iron Surface Plate में स्थिरता (Steadiness) व लेवलिंग की सुविधा के लिए Three-Point Suspension और नीचे Heavily Ribbed संरचना होती है।",
    wrongReasons: [
      "दो बिंदुओं पर कोई समतल प्लेट संतुलित नहीं खड़ी रह सकती।",
      "सही: Three-point suspension (तीन बिंदुओं का सहारा) हमेशा स्थिर रहता है।",
      "चार बिंदुओं वाले आधार असमान फर्श पर डगमगाते (Rock) हैं।",
      "एक केंद्र स्तंभ से किनारों पर झुकाव व कंपन आता है।"
    ]
  },
  {
    id: "tt115", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.22–23 • Marking Media", examYear: "2024 CBT",
    q: "फाइल या मशीन्ड की गई स्टील सतह पर स्पष्ट लाल-तांबे जैसी परत बनाने वाला कौन-सा Marking Media जहरीला होता है और उपयोग से पहले सूखना जरूरी है?",
    options: ["Whitewash", "Prussian Blue", "Copper Sulphate (CuSO₄) घोल", "Cellulose Lacquer"],
    ans: 2,
    hint: "CuSO₄ + पानी + नाइट्रिक एसिड की कुछ बूँदों वाला रासायनिक घोल।",
    exp: "Copper Sulphate (CuSO₄) स्टील पर अच्छी तरह चिपकता है लेकिन यह जहरीला (Poisonous) होता है और गीला रहने पर मार्किंग टूल्स को खराब कर सकता है।",
    wrongReasons: [
      "Whitewash रफ कास्टिंग/फोर्जिंग पर लगाया जाता है।",
      "Prussian Blue नीली रेखा देता है और जहरीला नहीं होता।",
      "सही: Copper Sulphate घोल जहरीला होता है और मार्किंग से पहले सूखना अनिवार्य है।",
      "Cellulose Lacquer एक व्यावसायिक शीघ्र सूखने वाला पेंट/लैकर है।"
    ]
  },
  {
    id: "tt116", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.12 • Divider Care", examYear: "2023 CBT",
    q: "Divider की नोक को तेज (Sharpen) करने के लिए Grinding Wheel के बजाय Oilstone का उपयोग क्यों किया जाता है?",
    options: [
      "Oilstone से नोक तेजी से घिसती है",
      "Grinding करने से नोक गर्म होकर नरम (Soft) हो जाती है",
      "Grinding से नोक का कोण 90° हो जाता है",
      "Oilstone से साइज बड़ा हो जाता है"
    ],
    ans: 1,
    hint: "High Carbon Steel के हार्ड किए गए सिरे अधिक गर्मी से अपना टेम्पर खो देते हैं।",
    exp: "NIMI Ex. 1.2.12 के अनुसार Divider के पॉइंट को ग्राइंडिंग मशीन पर तेज करने से वे गर्म होकर नरम (Soft) हो जाते हैं, इसलिए हमेशा Oilstone से हल्के हाथ से तेज करें।",
    wrongReasons: [
      "Oilstone धीमी और बारीक फिनिश देता है, तेज कटाई नहीं।",
      "सही: ग्राइंडिंग की गर्मी से स्टील की कठोरता (Hardness) समाप्त हो जाती है।",
      "कोण हाथ के झुकाव से तय होता है, न कि अपने-आप 90° होता है।",
      "साइज का इस बात से कोई संबंध नहीं है।"
    ]
  },
  {
    id: "tt117", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.17 • Try Square", examYear: "2024 CBT",
    q: "वर्कशॉप में उपयोग होने वाले मानक Try Square की माप सटीकता (Accuracy) लगभग कितनी होती है?",
    options: ["0.5 mm प्रति 10 mm", "0.02 mm प्रति 10 mm", "0.002 mm प्रति 10 mm लंबाई", "0.1 mm प्रति 100 mm"],
    ans: 2,
    hint: "यह अत्यंत सूक्ष्म समकोणता जाँचता है (दो माइक्रोन प्रति 10 mm)।",
    exp: "NIMI Ex. 1.2.17 के अनुसार Try Square की सटीकता लगभग 0.002 mm प्रति 10 mm लंबाई होती है।",
    wrongReasons: [
      "0.5 mm Steel Rule का अल्पतमांक है, Try Square इतना रफ नहीं होता।",
      "0.02 mm Vernier Caliper का LC है।",
      "सही: 0.002 mm प्रति 10 mm लंबाई मानक NIMI आँकड़ा है।",
      "यह गलत मान है।"
    ]
  },
  {
    id: "tt118", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.19 • Combination Set", examYear: "2024 CBT",
    q: "Combination Set के किस भाग (Head) की सहायता से किसी बेलनाकार या गोल छड़ के सिरे का केंद्र (Centre) ज्ञात किया जाता है?",
    options: ["Square Head", "Protractor Head", "Centre Head", "Spirit Level"],
    ans: 2,
    hint: "इसके V-आकार के दो तल गोल जॉब को छूते हैं और रूल बीच से गुजरता है।",
    exp: "Combination Set में Centre Head का उपयोग Rule के साथ गोल जॉब के सिरे का केंद्र निकालने में, Square Head का 90°/45° में, और Protractor Head का 1° कोण मापने में होता है।",
    wrongReasons: [
      "Square Head केवल 90° व 45° कोण और स्लॉट गहराई जाँचता है।",
      "Protractor Head कोणीय मापन (0°–180°) के लिए है।",
      "सही: Centre Head गोल छड़ का केंद्र खोजने हेतु होता है।",
      "Spirit Level क्षैतिज समतलता (Horizontal Level) जाँचता है।"
    ]
  },
  {
    id: "tt119", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.35 • Height Gauge", examYear: "2023 CBT",
    q: "Vernier Height Gauge में Jaw के नीचे की निचली सतह (Surface Plate के 0 mm स्तर) से माप लेने हेतु किस स्क्राइबर का प्रयोग किया जाता है?",
    options: ["Straight Scriber", "Offset Scriber", "Bent Scriber", "Pocket Scriber"],
    ans: 1,
    hint: "इसका सिरा नीचे की ओर मुड़ा (Offset) होता है ताकि वह बेस के तल तक पहुँच सके।",
    exp: "Vernier Height Gauge में Offset Scriber लगाने से उसकी नोक ठीक Surface Plate की शून्य (0) सतह को छू सकती है, जिससे निचले स्तरों से सीधी माप मिलती है।",
    wrongReasons: [
      "Straight Scriber में Jaw की मोटाई नीचे छूट जाती है।",
      "सही: Offset Scriber निचली सतह (0 mm) से माप लेने हेतु है।",
      "Bent Scriber हाथ से पकड़कर मार्किंग करने वाला साधारण स्क्राइबर है।",
      "Pocket Scriber अलग है (जेब में रखने हेतु नोक उल्टी की जा सकती है)।"
    ]
  },
  {
    id: "tt120", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.2.36 • Vernier Bevel Protractor", examYear: "2024 CBT",
    q: "Vernier Bevel Protractor में 5 मिनट (5') का Least Count प्राप्त करने के लिए Main Scale के कितने डिग्री को Vernier Scale के 12 बराबर भागों में बाँटा जाता है?",
    options: ["11° को 12 भागों में", "23° को 12 भागों में", "24° को 12 भागों में", "45° को 12 भागों में"],
    ans: 1,
    hint: "2 MSD (2°) में से 1 VSD घटाने पर 5' (1°/12) बचना चाहिए।",
    exp: "Main Scale के 23° को 12 बराबर भागों में बाँटने पर 1 VSD = 23°/12 = 1°55' होता है। अतः LC = 2° − 1°55' = 5 मिनट।",
    wrongReasons: [
      "11°/12 होने पर LC = 1° − 55' होता, लेकिन Vernier में स्केल बहुत सघन हो जाता।",
      "सही: 23° Main Scale = 12 Vernier भाग (LC = 2° − 1°55' = 5')।",
      "24°/12 = 2° हो जाएगा जिससे कोई अंतर (LC) नहीं मिलेगा।",
      "45° को 12 में नहीं बाँटा जाता।"
    ]
  },
  {
    id: "tt121", subject: "TT", chapterId: "tt_6_marking", year: 1, topic: "Marking Tools",
    examTag: "NIMI Ex. 1.6.89 • Dial Test Indicator", examYear: "2024 CBT",
    q: "Lever Type Dial Test Indicator (DTI) में Stylus की छोटी गति को सुई की घूर्णन गति में बदलने के लिए कौन-सा मैकेनिज्म व धातु प्रयुक्त होती है?",
    options: [
      "Rack & Pinion और Brass",
      "Lever & Scroll मैकेनिज्म और Invar Steel",
      "Screw & Nut और Mild Steel",
      "Worm & Wheel और Cast Iron"
    ],
    ans: 1,
    hint: "Plunger type में Rack & Pinion होता है, जबकि Lever type में अलग मैकेनिज्म और तापीय प्रसार-रोधी स्टील होता है।",
    exp: "NIMI Ex. 1.6.89 के अनुसार Dial Test Indicators Invar Steel के बने होते हैं। Plunger type में Rack & Pinion और Lever type में Lever & Scroll मैकेनिज्म होता है।",
    wrongReasons: [
      "Rack & Pinion Plunger Type DTI में होता है, Lever Type में नहीं।",
      "सही: Lever Type DTI में Lever & Scroll मैकेनिज्म और Invar Steel उपयोग होता है।",
      "Screw & Nut Micrometer का सिद्धांत है।",
      "Worm & Wheel भारी गियर रिडक्शन में होता है।"
    ]
  },
  {
    id: "tt122", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.16 • Pipe & Leg Vice", examYear: "2024 CBT",
    q: "Pipe Vice गोल पाइप या छड़ को उसकी परिधि पर कितने बिंदुओं (Points) पर पकड़ता है, तथा Leg Vice किस धातु का बनाया जाता है?",
    options: [
      "2 बिंदु; Cast Iron",
      "4 बिंदु; Mild Steel",
      "3 बिंदु; High Carbon Steel",
      "6 बिंदु; Brass"
    ],
    ans: 1,
    hint: "V-आकार के ऊपरी व निचले जबड़े गोल सतह को 4 जगह छूते हैं; फोर्जिंग चोट सहने हेतु टफ स्टील चाहिए।",
    exp: "NIMI Ex. 1.2.16 के अनुसार Pipe Vice गोल कार्य को 4 बिंदुओं पर जकड़ता है, और Forge Shop में हैमरिंग सहने हेतु Leg Vice (तथा Toolmaker's Vice) Mild Steel का बनाया जाता है।",
    wrongReasons: [
      "Cast Iron भंगुर होने से Forge Shop की चोट से टूट जाएगा; Pipe Vice 4 बिंदुओं पर पकड़ता है।",
      "सही: Pipe Vice = 4 points grip | Leg Vice = Mild Steel।",
      "HCS भंगुर व महंगा होगा और 3 बिंदु नहीं होते।",
      "Brass नरम धातु है जिससे वाइस नहीं बनती।"
    ]
  },
  {
    id: "tt123", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.17 • File Cuts", examYear: "2024 CBT",
    q: "Double Cut File में दाँतों की पहली पंक्ति (Overcut) और दूसरी पंक्ति (Upcut) केंद्र रेखा से क्रमशः कितने कोण पर कटी होती हैं?",
    options: [
      "60° और 60°",
      "70° और 51°",
      "45° और 90°",
      "55° और 30°"
    ],
    ans: 1,
    hint: "Single cut 60° पर होता है; Double cut में पहली कटाई अधिक झुकाव (70°) पर होती है।",
    exp: "NIMI Ex. 1.2.17 के अनुसार Double Cut File में Overcut 70° पर तथा Upcut 51° पर कटा होता है। Single Cut में दाँते 60° पर होते हैं।",
    wrongReasons: [
      "60° केवल Single Cut File के दाँतों का कोण है।",
      "सही: Double Cut में Overcut = 70° और Upcut = 51° होता है।",
      "45° और 90° मानक फाइल कट कोण नहीं हैं।",
      "55° व 30° छेनी (Chisel) के पॉइंट कोण हैं।"
    ]
  },
  {
    id: "tt124", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.18 • New File Cleaning", examYear: "2023 CBT",
    q: "एक बिल्कुल नई फाइल (New File) के दाँतों में फँसी धातु (Pinning) को साफ करने के लिए क्या प्रयोग करना चाहिए ताकि तेज़ धार जल्दी न घिसे?",
    options: [
      "स्टील का File Card (Wire Brush)",
      "पीतल या ताँबे की पट्टी (Brass or Copper Strip)",
      "रेती पर तेल लगाकर साफ करना",
      "एमरी पेपर से घिसना"
    ],
    ans: 1,
    hint: "स्टील के तार नई फाइल की तेज़ कटिंग एज को कुंद कर देते हैं।",
    exp: "NIMI Ex. 1.2.18 के अनुसार नई फाइलों के दाँत बचाने हेतु उन्हें Steel File Card के बजाय नरम Brass या Copper Strip से साफ करना चाहिए।",
    wrongReasons: [
      "Steel File Card पुरानी फाइलों के लिए ठीक है, लेकिन नई फाइल की तेज़ धार को जल्दी घिस देता है।",
      "सही: नई फाइल के लिए Brass या Copper Strip उपयोग होती है।",
      "फाइल पर तेल लगाने से वह फिसलती है और कण चिपक जाते हैं।",
      "Emery paper फाइल के दाँतों को खराब कर देगा।"
    ]
  },
  {
    id: "tt125", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.18 • Special & Needle Files", examYear: "2024 CBT",
    q: "Needle Files (IS:3152) में Cut 0 और Cut 2 किस ग्रेड को दर्शाते हैं, तथा 'Fish Back' नाम किस विशेष फाइल का है?",
    options: [
      "Rough और Second Cut; Tinker's File",
      "Bastard और Smooth; Crossing File",
      "Dead Smooth और Bastard; Barrette File",
      "Smooth और Rough; Mill Saw File"
    ],
    ans: 1,
    hint: "दोनों तरफ अलग-अलग वक्र (Curves) होने से यह मछली की पीठ जैसी दिखती है।",
    exp: "Needle Files में Bastard = Cut 0 व Smooth = Cut 2 होता है। Crossing File के दोनों ओर अलग त्रिज्या के वक्र होने के कारण इसे 'Fish Back' File भी कहते हैं।",
    wrongReasons: [
      "Tinker's File ऑटोमोबाइल बॉडी फिनिशिंग हेतु नीचे दाँतों वाली फाइल है।",
      "सही: Cut 0 = Bastard, Cut 2 = Smooth | Crossing File = Fish back file।",
      "Barrette File में केवल एक चौड़ी सतह पर दाँते होते हैं।",
      "Mill Saw File लकड़ी आरी के दाँते तेज करने हेतु है।"
    ]
  },
  {
    id: "tt126", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.18 • Convexity of File", examYear: "2024 CBT",
    q: "Flat File की सतह को लंबाई में बीच से हल्का उभरा (Convexity) क्यों बनाया जाता है?",
    options: [
      "ताकि फाइल का वजन बढ़ सके",
      "ताकि हाथ की See-saw चाल से किनारे गोल न हों व कम दबाव में सीधी सतह फाइल हो सके",
      "ताकि केवल गोल छेद फाइल किए जा सकें",
      "ताकि फाइल को वाइस में पकड़ा जा सके"
    ],
    ans: 1,
    hint: "सपाट फाइल के सभी दाँते एक साथ छूने पर बहुत अधिक बल लगेगा और किनारे गोल कटेंगे।",
    exp: "Convexity के कारण एक समय में कम दाँते संपर्क में रहते हैं, हीट-ट्रीटमेंट में फाइल Concave नहीं होती, और हाथ के हल्के झुकाव से भी किनारे गोल होने से बचते हैं।",
    wrongReasons: [
      "उद्देश्य वजन बढ़ाना नहीं है।",
      "सही: Convexity से समतल फाइलिंग आसान होती है व किनारों पर अतिरिक्त कटाई रुकती है।",
      "गोल छेद हेतु Round File होती है।",
      "फाइल को वाइस में नहीं पकड़ा जाता।"
    ]
  },
  {
    id: "tt127", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.15 • Hacksaw Teeth Setting", examYear: "2024 CBT",
    q: "0.8 mm Pitch वाले Fine Hacksaw Blade में किस प्रकार की Teeth Setting की जाती है?",
    options: ["Staggered Set", "Wave Set", "Single Cut Set", "Rasp Set"],
    ans: 1,
    hint: "पतली शीट व कंड्यूट काटने वाले बारीक दाँतों को लहर की तरह क्रमशः मोड़ा जाता है।",
    exp: "NIMI Ex. 1.2.15 के अनुसार 0.8 mm Pitch ब्लेड में Wave-set, 1.0 mm में Wave या Staggered, तथा 1.0 mm से अधिक (1.4/1.8 mm) में Staggered Set होता है।",
    wrongReasons: [
      "Staggered Set > 1.0 mm Pitch वाले मोटे ब्लेड में होता है।",
      "सही: 0.8 mm Fine Pitch ब्लेड में Wave Set होता है।",
      "Single Cut File का प्रकार है, Hacksaw setting नहीं।",
      "Rasp Set नाम की कोई हैकसॉ सेटिंग नहीं होती।"
    ]
  },
  {
    id: "tt128", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.21 • Cold Chisel Angles", examYear: "2024 CBT",
    q: "Cold Chisel की कटिंग धार पर हल्की गोलाई ('Crowning') क्यों की जाती है और Mild Steel के लिए Point Angle कितना होता है?",
    options: [
      "जॉब में गहरा गड्ढा करने हेतु; 30°",
      "कोनों को धातु में धँसने व टूटने से बचाने हेतु; 55°",
      "चिप्स को चमकाने हेतु; 65°",
      "हथौड़े की चोट रोकने हेतु; 45°"
    ],
    ans: 1,
    hint: "सीधी धार होने पर कोने अटककर टूट जाते हैं; Mild Steel की कठोरता Cast Iron (60°) से थोड़ी कम है।",
    exp: "NIMI Ex. 1.2.21 के अनुसार Crowning से कोने धातु में धँसकर टूटते नहीं और छेनी सीधी रेखा में चलती है। Mild Steel हेतु Point Angle = 55° (Angle of Inclination = 34.5°)।",
    wrongReasons: [
      "30° Aluminium के लिए होता है।",
      "सही: Crowning कोने टूटने से बचाती है और Mild Steel का Point Angle = 55° होता है।",
      "65° High Carbon Steel के लिए होता है।",
      "45° Copper के लिए होता है।"
    ]
  },
  {
    id: "tt129", subject: "TT", chapterId: "tt_7_basic_fitting", year: 1, topic: "Basic Fitting",
    examTag: "NIMI Ex. 1.2.14 • Engineer's Hammer", examYear: "2024 CBT",
    q: "Engineer's Hammer का कौन-सा भाग Case-hardened न होकर नरम (Soft) रखा जाता है तथा Marking कार्य हेतु कितने ग्राम का Hammer उपयोग होता है?",
    options: [
      "Face; 500 g",
      "Cheek; 250 g",
      "Pein; 750 g",
      "Eyehole; 125 g"
    ],
    ans: 1,
    hint: "बीच के जिस हिस्से पर वजन छपा होता है, वह झटके सहने के लिए नरम रखा जाता है।",
    exp: "NIMI Ex. 1.2.14 के अनुसार Hammer का Face व Pein Case-hardened होते हैं जबकि बीच का भाग (Cheek) नरम रहता है व इसी पर वजन अंकित होता है। Marking के लिए 250 g का हैमर उपयुक्त है।",
    wrongReasons: [
      "Face को Case-hardened किया जाता है।",
      "सही: Cheek भाग नरम रखा जाता है व Marking हेतु 250 g का Hammer प्रयोग होता है।",
      "Pein भाग भी Case-hardened होता है।",
      "Eyehole हैंडल लगाने का सुराख है और 125 g बहुत हल्का होता है।"
    ]
  },
  {
    id: "tt130", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Ex. 1.2.26 • Metal Structure & Properties", examYear: "2024 CBT",
    q: "NIMI के अनुसार किस धातु की आंतरिक संरचना रेशेदार (Fibrous Structure) होती है और किसकी दानेदार (Granular Structure)?",
    options: [
      "Fibrous = Cast Iron; Granular = Wrought Iron",
      "Fibrous = Wrought Iron व Aluminium; Granular = Cast Iron व Bronze",
      "Fibrous = Brass; Granular = Mild Steel",
      "दोनों की संरचना एक जैसी होती है"
    ],
    ans: 1,
    hint: "पिटवाँ लोहे में स्लैग की रेशेदार धारियाँ होती हैं जबकि ढलवाँ लोहे में दानेदार क्रिस्टल होते हैं।",
    exp: "NIMI Ex. 1.2.26 के अनुसार Wrought Iron व Aluminium की संरचना Fibrous होती है, जबकि Cast Iron व Bronze की संरचना Granular होती है।",
    wrongReasons: [
      "यह उल्टा क्रम है — Cast Iron दानेदार होता है, रेशेदार नहीं।",
      "सही: Wrought Iron/Aluminium = Fibrous और Cast Iron/Bronze = Granular।",
      "गलत विकल्प।",
      "धातुओं की सूक्ष्म संरचना अलग-अलग होती है।"
    ]
  },
  {
    id: "tt131", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Ex. 1.6.80 • Blast Furnace", examYear: "2024 CBT",
    q: "Blast Furnace में Iron Ore और Coke के साथ मिलाया जाने वाला Limestone किस रूप में कार्य करता है और Tuyeres के ऊपर तापमान कितना होता है?",
    options: [
      "ईंधन के रूप में; 500°C",
      "Flux के रूप में (Slag बनाने हेतु); 1000°C से 1700°C",
      "कूलैंट के रूप में; 250°C",
      "कठोरता बढ़ाने हेतु; 2500°C"
    ],
    ans: 1,
    hint: "चूना पत्थर अयस्क की अशुद्धियों के साथ मिलकर हल्का स्लैग बनाता है जो पिघले लोहे पर तैरता है।",
    exp: "Blast Furnace में Limestone Flux का काम करता है और Tuyeres के ठीक ऊपर Melting Zone का तापमान 1000°C से 1700°C रहता है।",
    wrongReasons: [
      "ईंधन का काम Coke करता है, Limestone नहीं।",
      "सही: Limestone = Flux (Slag निर्माण) और Melting Zone तापमान = 1000°C–1700°C।",
      "गलत विकल्प।",
      "यह गलत तापमान व कार्य है।"
    ]
  },
  {
    id: "tt132", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Ex. 1.6.80 • Cast Iron Types", examYear: "2023 CBT",
    q: "किस प्रकार के Cast Iron को न तो आसानी से मशीन्ड किया जा सकता है न ही वेल्ड किया जा सकता है, तथा इससे ~30 घंटे के Heat Treatment से Malleable Iron बनता है?",
    options: ["Grey Cast Iron", "White Cast Iron", "Nodular (SG) Cast Iron", "Wrought Iron"],
    ans: 1,
    hint: "तेज़ी से ठंडा (Chilled) करने से बना अत्यंत कठोर व घिसाव-रोधी ढलवाँ लोहा।",
    exp: "NIMI Ex. 1.6.80 के अनुसार White Cast Iron बहुत कठोर होने से मशीनिंग व वेल्डिंग के अयोग्य है; इसी को ~30 घंटे के Heat Treatment से Malleable Cast Iron में बदला जाता है।",
    wrongReasons: [
      "Grey Cast Iron आसानी से मशीन्ड होता है और Pre-heating से वेल्ड भी हो सकता है।",
      "सही: White Cast Iron वेल्ड नहीं हो सकता और इससे Malleable CI बनता है।",
      "SG Iron बिना किसी Heat Treatment के बनता है।",
      "Wrought Iron ढलवाँ लोहा नहीं बल्कि 99.9% शुद्ध पिटवाँ लोहा है।"
    ]
  },
  {
    id: "tt133", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Ex. 1.6.80 • Wrought Iron & Puddling", examYear: "2024 CBT",
    q: "Wrought Iron (99.9% शुद्ध लोहा) किस भट्टी में तैयार किया जाता है और इसका मुख्य विशेष गुण क्या है?",
    options: [
      "Blast Furnace; बहुत भंगुर",
      "Puddling (Reverberatory) Furnace; गर्म करने पर पिघलता नहीं बल्कि Pasty होता है व Hard/Temper नहीं होता",
      "Cupola Furnace; आसानी से केस-हार्ड होता है",
      "Electric Arc Furnace; स्थायी चुंबक बनाने हेतु"
    ],
    ans: 1,
    hint: "कोयले से चलने वाली वह भट्टी जिसमें आग सीधे चार्ज को न छूकर छत से परावर्तित (Reflect) होती है।",
    exp: "Wrought Iron Puddling (Reverberatory) Furnace या Aston Process से बनता है। यह गर्म होने पर Pasty रहता है (850°C–1350°C फोर्जिंग) और न तो Hardened होता है न Tempered।",
    wrongReasons: [
      "Blast Furnace से Pig Iron बनता है।",
      "सही: Puddling Furnace, Pasty अवस्था व Hard/Temper न होना Wrought Iron की पहचान है।",
      "Cupola Furnace से Cast Iron बनता है।",
      "Wrought Iron चुंबकत्व नहीं रोकता, इसलिए केवल Temporary Magnets / Dynamo Core में प्रयोग होता है।"
    ]
  },
  {
    id: "tt134", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Table 1 • Plain Carbon Steel", examYear: "2024 CBT",
    q: "NIMI मानक तालिका के अनुसार Hand Files, Drills और Gauges बनाने के लिए Plain Carbon Steel में कार्बन की प्रतिशत मात्रा कितनी होती है?",
    options: ["0.1% – 0.125%", "0.15% – 0.3%", "0.5% – 0.7%", "1.1% – 1.4%"],
    ans: 3,
    hint: "कटिंग टूल्स व गेजेस के लिए उच्चतम कठोरता वाली High Carbon Steel श्रेणी।",
    exp: "NIMI Table 1 के अनुसार Hand Files, Drills, Gauges व Metal-cutting tools के लिए 1.1% से 1.4% कार्बन वाली High Carbon Steel प्रयुक्त होती है (0.9–1.1% Cold Chisels/Punches हेतु)।",
    wrongReasons: [
      "0.1–0.125% Dead Mild Steel है (तार व पतली चादर हेतु)।",
      "0.15–0.3% Mild Steel है (जनरल वर्कशॉप व स्ट्रक्चर हेतु)।",
      "0.5–0.7% Medium Carbon Steel है (स्प्रिंग व हैमर हेतु)।",
      "सही: 1.1%–1.4% कार्बन Hand Files, Drills व Gauges हेतु होता है।"
    ]
  },
  {
    id: "tt135", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Table 2 & 3 • Brass & Bronze", examYear: "2024 CBT",
    q: "Severe Deep Drawing के लिए प्रयुक्त 'Cartridge Brass' और भाप वाल्व/पंप बॉडी हेतु 'Admiralty Gun-Metal' की सही संरचना क्या है?",
    options: [
      "Cartridge = 60% Cu + 40% Zn | Gun-Metal = 70% Cu + 30% Sn",
      "Cartridge = 70% Cu + 30% Zn | Gun-Metal = 88% Cu + 10% Sn + 2% Zn",
      "Cartridge = 58% Cu + 39% Zn + 3% Pb | Gun-Metal = 85% Cu + 15% Zn",
      "Cartridge = 95% Cu + 5% Zn | Gun-Metal = 96% Cu + 4% Sn"
    ],
    ans: 1,
    hint: "कार्ट्रिज पीतल सबसे अधिक तन्य होता है (70:30); गन मेटल का प्रसिद्ध मानक '88-10-2' है।",
    exp: "NIMI Table 2 व 3 के अनुसार Cartridge Brass = 70% Cu + 30% Zn (Muntz Metal = 60:40), तथा Admiralty Gun-Metal = 88% Cu + 10% Sn + 2% Zn।",
    wrongReasons: [
      "60:40 Muntz Metal होता है जो Hot-working के लिए है।",
      "सही: Cartridge Brass (70:30) और Admiralty Gun-Metal (88:10:2)।",
      "58:39:3 Free-cutting brass है।",
      "95:5 Gilding metal (आभूषण कार्य) है।"
    ]
  },
  {
    id: "tt136", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "NIMI Ex. 1.6.82 • Non-Ferrous Ores", examYear: "2024 CBT",
    q: "Copper, Lead, Zinc और Tin के मुख्य अयस्कों (Ores) का सही मिलान चुनें:",
    options: [
      "Cu = Bauxite, Pb = Haematite, Zn = Galena, Sn = Blende",
      "Cu = Malachite/Pyrites, Pb = Galena, Zn = Calamine/Blende, Sn = Cassiterite",
      "Cu = Galena, Pb = Bauxite, Zn = Cassiterite, Sn = Malachite",
      "Cu = Siderite, Pb = Limonite, Zn = Magnetite, Sn = Pyrites"
    ],
    ans: 1,
    hint: "सीसा (Lead) का अयस्क Galena, टिन का Tinstone (Cassiterite) और एल्युमिनियम का Bauxite होता है।",
    exp: "NIMI Ex. 1.6.82 के अनुसार: Copper = Malachite (55%) / Pyrites (32%), Lead = Galena, Zinc = Calamine / Blende, Tin = Cassiterite (Tinstone), Aluminium = Bauxite।",
    wrongReasons: [
      "Bauxite एल्युमिनियम का और Haematite लोहे का अयस्क है।",
      "सही: Malachite (Cu), Galena (Pb), Calamine/Blende (Zn), Cassiterite (Sn)।",
      "यह गलत जोड़ी है।",
      "Siderite, Limonite, Magnetite लोहे (Iron) के अयस्क हैं।"
    ]
  },
  {
    id: "tt137", subject: "TT", chapterId: "tt_8_materials", year: 1, topic: "Materials",
    examTag: "Heat Treatment • Cooling & Tempering", examYear: "2024 CBT",
    q: "बिना Quenching किए केवल ~500°C पर अमोनिया गैस (NH₃) द्वारा स्टील की सतह को अत्यंत कठोर बनाने की Case Hardening विधि कौन-सी है, और Normalizing में स्टील कैसे ठंडा होता है?",
    options: [
      "Carburizing; पानी में Quenching",
      "Nitriding; शांत हवा (Still Air) में",
      "Cyaniding; भट्टी के अंदर धीरे-धीरे",
      "Tempering; Brine घोल में"
    ],
    ans: 1,
    hint: "अमोनिया गैस में नाइट्रोजन होती है जिससे Quenching की जरूरत नहीं पड़ती और जॉब मुड़ता नहीं।",
    exp: "Nitriding में 500°C पर NH₃ गैस से सतह कठोर की जाती है (बिना क्वेंचिंग के)। Normalizing में स्टील को शांत हवा (Still Air) में ठंडा करते हैं।",
    wrongReasons: [
      "Carburizing ~900°C पर कार्बन स्रोत के साथ होती है।",
      "सही: Nitriding (NH₃ गैस, बिना Quenching) व Normalizing (Still Air cooling)।",
      "भट्टी के अंदर धीरे-धीरे ठंडा करना Annealing है।",
      "Brine (नमक पानी) सबसे तेज़ Quenching (Hardening) माध्यम है।"
    ]
  },
  {
    id: "tt138", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.45 • Snips & SWG", examYear: "2024 CBT",
    q: "Straight Snip के कटिंग ब्लेड का कोण (Cutting Angle) कितना होता है, तथा SWG से तार का व्यास कहाँ चेक किया जाता है?",
    options: [
      "60°; गोल छेद (Relieving Hole) में",
      "87°; केवल बाहरी Slot में",
      "45°; केंद्र के बड़े छेद में",
      "90°; Vernier द्वारा"
    ],
    ans: 1,
    hint: "स्निप ब्लेड बहुत मजबूत (87°) होते हैं; SWG का गोल छेद केवल रिलीफ के लिए होता है।",
    exp: "NIMI Ex. 1.3.45 के अनुसार Straight Snips का Cutting Angle 87° होता है और SWG में शीट या तार हमेशा Slot में चेक करते हैं (गोल छेद में नहीं)।",
    wrongReasons: [
      "गोल छेद (Relieving Hole) केवल तार या बबर के निकास के लिए होते हैं, मापने हेतु नहीं।",
      "सही: Snip Cutting Angle = 87° और SWG माप केवल Slot में ली जाती है।",
      "45° बहुत कमजोर धार होगी जो मुड़ जाएगी।",
      "SWG में 87° का कोण ब्लेड ग्राइंडिंग हेतु मानक है।"
    ]
  },
  {
    id: "tt139", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.48 • Stakes", examYear: "2024 CBT",
    q: "शीट मेटल में तेज 90° मोड़ (Sharp Bends) व डिब्बे के किनारे मोड़ने के लिए कौन-सा Stake, और गोल डिस्क पर Flange उठाने हेतु कौन-सा Stake उपयोग होता है?",
    options: [
      "Funnel Stake और Bick Iron",
      "Hatchet Stake और Half-Moon Stake",
      "Round Bottom Stake और Creasing Iron",
      "Tinman's Anvil और Horse"
    ],
    ans: 1,
    hint: "कुल्हाड़ी जैसा तेज बेवेल्ड किनारा और अर्ध-चंद्राकार बेवेल्ड किनारा पहचानें।",
    exp: "Hatchet Stake तेज 90° मोड़ व किनारे मोड़ने हेतु, जबकि Half-Moon Stake गोल डिस्क के किनारों पर Flanges उठाने हेतु उपयोग होता है।",
    wrongReasons: [
      "Funnel Stake कीप/शंकु बनाने और Bick Iron टोंटी व कोनों के लिए है।",
      "सही: Sharp bends = Hatchet Stake | Disc flanging = Half-Moon Stake।",
      "Round Bottom Stake गोल तला जोड़ने व Creasing Iron बीडिंग हेतु है।",
      "Tinman's Anvil चपटा प्लानिशिंग व Horse होल्डर है।"
    ]
  },
  {
    id: "tt140", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.49 • Seam & Groover Allowance", examYear: "2024 CBT",
    q: "यदि Hand Groover की चौड़ाई 6 mm है और 0.5 mm मोटी शीट पर Locked Grooved Joint बनाना हो, तो प्रत्येक किनारे का Fold Size (W) कितना होगा?",
    options: ["5.5 mm", "4.5 mm", "7.5 mm", "3.0 mm"],
    ans: 1,
    hint: "NIMI सूत्र: Fold Width = Groover Width − (3 × Sheet Thickness)।",
    exp: "NIMI Ex. 1.3.49 के अनुसार Fold Size = Groover Width − 3T = 6 − (3 × 0.5) = 6 − 1.5 = 4.5 mm होता है।",
    wrongReasons: [
      "6 − 0.5 = 5.5 गलत है क्योंकि जोड़ में 3 मोटाइयाँ समाती हैं।",
      "सही: 6 − (3 × 0.5) = 4.5 mm।",
      "7.5 mm ग्रूवर में फिट ही नहीं होगा।",
      "3.0 mm बहुत ढीला व छोटा हो जाएगा।"
    ]
  },
  {
    id: "tt141", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.49 • Wiring & Hemming", examYear: "2023 CBT",
    q: "Edge Stiffening में किस प्रकार की Wiring वक्राकार (Curved) किनारों पर नहीं की जा सकती, तथा Single Hem को 90° कोने पर मोड़ने हेतु कौन-सा Notch काटते हैं?",
    options: [
      "Solid Wiring; Square Notch",
      "False Wiring; Slant Notch (45°)",
      "Beaded Wiring; Wire Notch",
      "Curling; Straight Notch"
    ],
    ans: 1,
    hint: "मोड़ने के बाद तार को बाहर खींचकर निकालना गोल किनारे से संभव नहीं होता।",
    exp: "NIMI Ex. 1.3.49 के अनुसार False Wiring में मोड़ने के बाद तार निकाला जाता है, जो Curved edges पर नहीं हो सकता; Single Hem कोनों पर Slant Notch (45°) काटते हैं।",
    wrongReasons: [
      "Solid Wiring वक्र किनारों पर भी हो सकती है (जैसे बाल्टी के ऊपर का किनारा)।",
      "सही: False Wiring वक्र किनारों पर नहीं होती और Single Hem हेतु Slant Notch काटते हैं।",
      "गलत विकल्प।",
      "गलत विकल्प।"
    ]
  },
  {
    id: "tt142", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.52–55 • Riveting Defects", examYear: "2024 CBT",
    q: "रिवेटिंग जोड़ में यदि किनारों से रिवेट की दूरी बहुत अधिक रखी जाए तो कौन-सा दोष उत्पन्न होता है, और Fluid-tight joint बनाने हेतु कौन-सा टूल प्रयोग होता है?",
    options: [
      "Tearing; Drift",
      "Gaping; Fullering Tool",
      "Buckling; Rivet Snap",
      "Splitting; Pop Riveter"
    ],
    ans: 1,
    hint: "अधिक किनारे की दूरी से प्लेट का बाहरी सिरा ऊपर खुल जाता है; पूरी सतह दबाकर रिसाव रोकते हैं।",
    exp: "अधिक Edge Distance से 'Gaping' और अधिक Pitch से 'Buckling' होता है। Fullering Tool प्लेट के पूरे किनारे को दबाकर बॉयलर/टैंक को Fluid-tight बनाता है।",
    wrongReasons: [
      "Tearing कम Pitch से और Drift छेद मिलाने हेतु है।",
      "सही: अधिक Edge Distance = Gaping और Fluid-tight joint = Fullering Tool।",
      "Buckling अधिक Pitch से होता है।",
      "Splitting कम Edge Distance से होता है।"
    ]
  },
  {
    id: "tt143", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.50 • Eutectic Solder", examYear: "2024 CBT",
    q: "Tin और Lead के किस अनुपात वाला Soft Solder 'Eutectic Alloy' कहलाता है जो सबसे कम तापमान (183°C) पर सीधे पिघलता है?",
    options: [
      "50% Tin + 50% Lead",
      "63% Tin + 37% Lead",
      "40% Tin + 60% Lead",
      "70% Tin + 30% Lead"
    ],
    ans: 1,
    hint: "यह बिना Plastic अवस्था में रुके सीधे ठोस से द्रव बन जाता है।",
    exp: "NIMI Ex. 1.3.50 के अनुसार 63% Tin + 37% Lead को Eutectic Solder कहते हैं, जो सभी Tin-Lead मिश्रणों में सबसे कम तापमान 183°C पर पिघलता है।",
    wrongReasons: [
      "50:50 Common Solder है (लगभग 212°C तक पिघलता है)।",
      "सही: 63% Tin + 37% Lead = Eutectic Alloy (183°C)।",
      "40:60 Coarse Solder है (GI शीट हेतु)।",
      "70:30 Fine Solder है।"
    ]
  },
  {
    id: "tt144", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.50 • Soldering Fluxes", examYear: "2024 CBT",
    q: "Stainless Steel की सोल्डरिंग के लिए कौन-सा Flux उपयोग किया जाता है, जिसे हमेशा प्लास्टिक की बोतल में रखना पड़ता है (काँच में नहीं)?",
    options: ["Rosin", "Tallow", "Phosphoric Acid", "Borax"],
    ans: 2,
    hint: "यह अत्यंत क्रियाशील अकार्बनिक अम्ल काँच (Glass) को भी नुकसान पहुँचाता है।",
    exp: "NIMI Ex. 1.3.50 के अनुसार Stainless Steel की सोल्डरिंग में Phosphoric Acid उपयोग होता है और यह काँच पर हमला करता है इसलिए इसे Plastic containers में रखते हैं।",
    wrongReasons: [
      "Rosin इलेक्ट्रिकल व ताँबा/पीतल हेतु Non-corrosive flux है।",
      "Tallow लेड (Lead) व प्यूटर की सोल्डरिंग हेतु है।",
      "सही: Stainless Steel सोल्डरिंग में Phosphoric Acid उपयोग होता है।",
      "Borax (सुहागा) Brazing का फ्लक्स है।"
    ]
  },
  {
    id: "tt145", subject: "TT", chapterId: "tt_9_sheet_metal", year: 1, topic: "Sheet Metal",
    examTag: "NIMI Ex. 1.3.51 • Silver Brazing", examYear: "2024 CBT",
    q: "रॉक ड्रिल और मिलिंग कटर पर Tungsten Carbide Tips को जोड़ने के लिए कौन-सी विधि उपयोग की जाती है?",
    options: [
      "Soft Soldering (63/37)",
      "Silver Brazing / Hard Soldering (600°C–850°C)",
      "Gas Cutting",
      "Sweat Soldering"
    ],
    ans: 1,
    hint: "इसमें 40–60% चाँदी, ताँबा व जस्ता वाली फिलर रॉड से उच्च-मजबूती जोड़ बनता है।",
    exp: "NIMI Ex. 1.3.51 के अनुसार कटिंग टूल्स व रॉक ड्रिल्स पर Tungsten Carbide Tips जोड़ने हेतु Silver Brazing (600°C–850°C) उपयोग होती है।",
    wrongReasons: [
      "Soft Soldering (<450°C) कटिंग टूल की गर्मी व झटके नहीं सह सकती।",
      "सही: Tungsten Carbide Tips जोड़ने में Silver Brazing प्रयोग होती है।",
      "Gas Cutting धातु काटने की प्रक्रिया है।",
      "Sweating पतली शीट पैचिंग की सोल्डरिंग विधि है।"
    ]
  },
  {
      "id": "tt146",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "वर्कशॉप के फर्श पर तेल या ग्रीस गिर जाने पर उसे तुरंत किससे साफ करना चाहिए?",
      "options": [
          "पानी और साबुन से धोकर",
          "लकड़ी के बुरादे (Sawdust) या सूखी रेत से",
          "पेट्रोल छिड़ककर",
          "हाथ से पोंछकर खुला छोड़ दें"
      ],
      "ans": 1,
      "wrongReasons": [
          "पानी डालने से तेल के ऊपर फिसलन और अधिक बढ़ जाती है।",
          "सही: Sawdust या सूखी रेत तेल को सोख लेती है जिससे फिसलने की दुर्घटना रुकती है।",
          "पेट्रोल बेहद ज्वलनशील है और आग लगने का खतरा पैदा करता है।",
          "तेल खुला छोड़ने से फिसलकर गिरने की गंभीर दुर्घटना हो सकती है।"
      ]
  },
  {
      "id": "tt147",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "कितने डेसिबल (dB) से अधिक शोर वाले कार्यक्षेत्र में Ear Plugs / Ear Muffs पहनना अनिवार्य होता है?",
      "options": [
          "45 dB",
          "60 dB",
          "85 dB",
          "140 dB"
      ],
      "ans": 2,
      "wrongReasons": [
          "45 dB सामान्य बातचीत से भी कम शांत स्तर है।",
          "60 dB सामान्य वार्तालाप का स्तर है, इससे कान को नुकसान नहीं होता।",
          "सही: 85 dB से अधिक लगातार शोर सुनने की क्षमता को नुकसान पहुँचाता है।",
          "140 dB दर्द की सीमा (Threshold of Pain) है, इससे बहुत पहले सुरक्षा जरूरी है।"
      ]
  },
  {
      "id": "tt148",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "कितनी ऊँचाई से अधिक पर काम करते समय Safety Harness (सुरक्षा बेल्ट) पहनना अनिवार्य है?",
      "options": [
          "0.5 मीटर",
          "1.8 मीटर (6 फीट)",
          "5 मीटर",
          "10 मीटर"
      ],
      "ans": 1,
      "wrongReasons": [
          "0.5 मीटर एक सामान्य स्टूल जितनी ऊँचाई है।",
          "सही: मानक सुरक्षा नियमों के अनुसार 1.8 मीटर (6 फीट) से ऊपर कार्य में Safety Harness अनिवार्य है।",
          "5 मीटर बहुत देर हो जाएगी — 1.8 मीटर से ही गिरने का गंभीर जोखिम शुरू होता है।",
          "10 मीटर ऊँचाई पर बिना सुरक्षा के काम करना जानलेवा है।"
      ]
  },
  {
      "id": "tt149",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "कृत्रिम श्वसन की किस विधि में पीड़ित को 'पीठ के बल' (Supine Position) लिटाया जाता है?",
      "options": [
          "Schafer's Method",
          "Silvester's Method",
          "Holger-Nielsen Method",
          "Recovery Position"
      ],
      "ans": 1,
      "wrongReasons": [
          "Schafer's विधि में पीड़ित को पेट के बल (Prone Position) लिटाया जाता है।",
          "सही: Silvester's विधि में पीड़ित को पीठ के बल लिटाकर बाहों को ऊपर-नीचे लाया जाता है।",
          "Holger-Nielsen विधि में भी पीड़ित पेट के बल होता है।",
          "Recovery Position में घायल को करवट लिटाया जाता है।"
      ]
  },
  {
      "id": "tt150",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "कचरा पृथक्करण (Waste Segregation) में 'धातु के टुकड़ों (Metal Scrap)' और 'कागज (Waste Paper)' के डस्टबिन का रंग क्रमशः क्या होता है?",
      "options": [
          "लाल (Red) और नीला (Blue)",
          "हरा (Green) और पीला (Yellow)",
          "काला (Black) और लाल (Red)",
          "पीला (Yellow) और हरा (Green)"
      ],
      "ans": 0,
      "wrongReasons": [
          "सही: Metal = Red (लाल) और Paper = Blue (नीला) बिन में डाला जाता है।",
          "हरा काँच (Glass) के लिए और पीला प्लास्टिक (Plastic) के लिए होता है।",
          "काला जैविक/खाद्य कचरे के लिए होता है, कागज के लिए लाल नहीं।",
          "पीला प्लास्टिक और हरा काँच के लिए निर्धारित है।"
      ]
  },
  {
      "id": "tt151",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "ISO 7010 में Warning Sign (चेतावनी संकेत) का Prefix अक्षर व पीले रंग का न्यूनतम क्षेत्र प्रतिशत कितना होता है?",
      "options": [
          "Prefix 'P', कम से कम 35%",
          "Prefix 'W', कम से कम 50%",
          "Prefix 'M', कम से कम 50%",
          "Prefix 'E', कम से कम 35%"
      ],
      "ans": 1,
      "wrongReasons": [
          "Prefix 'P' और लाल रंग ≥ 35% Prohibition Signs के लिए होता है।",
          "सही: Warning Sign त्रिभुजाकार होता है, Prefix 'W' और पीली पृष्ठभूमि ≥ 50% होती है।",
          "Prefix 'M' (नीला ≥ 50%) Mandatory Signs के लिए होता है।",
          "Prefix 'E' (हरा ≥ 50%) Safe Condition / Emergency Signs के लिए होता है।"
      ]
  },
  {
      "id": "tt152",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "भारी वजन को जमीन से हाथ से उठाते समय (Manual Lifting) सही मुद्रा क्या होनी चाहिए?",
      "options": [
          "पैरों को सीधा रखकर कमर को मोड़ते हुए उठाएँ (Stoop Lifting)",
          "घुटनों को मोड़कर, पीठ सीधी रखते हुए टाँगों की ताकत से उठाएँ",
          "वजन को शरीर से जितना दूर हो सके उतना दूर पकड़कर उठाएँ",
          "तेज झटके के साथ एक ही बार में उठा लें"
      ],
      "ans": 1,
      "wrongReasons": [
          "Stoop lifting से रीढ़ की हड्डी (Spine) पर 6 गुना अधिक दबाव पड़ता है।",
          "सही: घुटने मोड़कर और पीठ सीधी रखकर टाँगों की मांसपेशियों से वजन उठाना सबसे सुरक्षित है।",
          "वजन शरीर के पास होना चाहिए, दूर रखने से कमर पर तनाव बढ़ता है।",
          "झटके से उठाने पर मांसपेशी खिंच सकती है या डिस्क खिसक सकती है।"
      ]
  },
  {
      "id": "tt153",
      "chapterId": "tt_1_safety",
      "year": 1,
      "subject": "TT",
      "topic": "Safety",
      "q": "ऐसी अनियोजित घटना जिसमें चोट लगते-लगते बाल-बाल बच गई हो (जैसे ऊँचाई से हथौड़ा गिरा पर किसी को नहीं लगा), क्या कहलाती है?",
      "options": [
          "Fatal Accident",
          "Near Miss",
          "Occupational Disease",
          "Standardization"
      ],
      "ans": 1,
      "wrongReasons": [
          "Fatal Accident में मृत्यु होती है।",
          "सही: बाल-बाल बचने की घटना को 'Near Miss' कहते हैं और इसे रिपोर्ट करना जरूरी होता है।",
          "Occupational Disease कार्यस्थल से लंबे समय में होने वाली बीमारी है।",
          "Standardization 5S का चौथा चरण है।"
      ]
  },
  {
      "id": "tt154",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "घड़ीसाज़ी या फिटर वर्कशॉप में बहुत पतले तार, पिन या सूक्ष्म ड्रिल पकड़ने के लिए किस वाइस का उपयोग किया जाता है?",
      "options": [
          "Pipe Vice",
          "Hand Vice",
          "Pin Vice",
          "Leg Vice"
      ],
      "ans": 2,
      "wrongReasons": [
          "Pipe Vice गोल पाइप को 4 बिंदुओं पर पकड़ने के लिए होता है।",
          "Hand Vice छोटे स्क्रू व रिवेट पकड़ने हेतु Wing nut वाला वाइस है।",
          "सही: Pin Vice में Collet Chuck होता है जो पतले तार या पिन को आसानी से पकड़ता है।",
          "Leg Vice फोर्ज शॉप में भारी हैमरिंग कार्य के लिए होता है।"
      ]
  },
  {
      "id": "tt155",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "Double-Ended Open Spanner के जबड़े पाने के मुख्य अक्ष (Axis) से कितने डिग्री के कोण पर झुके होते हैं?",
      "options": [
          "5°",
          "15°",
          "45°",
          "90°"
      ],
      "ans": 1,
      "wrongReasons": [
          "5° कोण तंग जगह में पाना पलटने के लिए पर्याप्त नहीं होता।",
          "सही: 15° के झुकाव के कारण संकरी जगह में पाने को पलटकर (Flip) नट आसानी से घुमाया जा सकता है।",
          "45° कोण सामान्य Open-ended spanner में नहीं होता।",
          "90° पर सिरे होने से बोल्ट घुमाना कठिन होगा।"
      ]
  },
  {
      "id": "tt156",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "Adjustable Spanner का उपयोग करते समय बल हमेशा किस दिशा में लगाना चाहिए?",
      "options": [
          "Movable Jaw (चलने वाले जबड़े) की ओर",
          "Fixed Jaw (स्थिर जबड़े) की ओर",
          "हथौड़े से ठोककर किसी भी दिशा में",
          "पीछे पाइप फँसाकर विपरीत दिशा में"
      ],
      "ans": 1,
      "wrongReasons": [
          "Movable Jaw पर जोर देने से Worm screw या जबड़ा टूट/ढीला हो सकता है।",
          "सही: पूरा भार मजबूत Fixed Jaw पर पड़े, इसलिए हमेशा Fixed Jaw की दिशा में खींचें।",
          "पाने पर कभी हथौड़े से चोट नहीं मारनी चाहिए।",
          "पाइप (Cheater bar) लगाना असुरक्षित है और टूल तोड़ सकता है।"
      ]
  },
  {
      "id": "tt157",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "नट-बोल्ट कसते समय किस Spanner से नट के कोने खराब होने की संभावना सबसे कम होती है क्योंकि वह 12 बिंदुओं पर पकड़ बनाता है?",
      "options": [
          "Single-ended Open Spanner",
          "Ring Spanner",
          "Adjustable Wrench",
          "Pipe Wrench"
      ],
      "ans": 1,
      "wrongReasons": [
          "Open Spanner केवल 2 समानांतर फलकों को पकड़ता है और फिसल सकता है।",
          "सही: Ring Spanner (12-point Bi-hex) नट को चारों तरफ से घेरता है जिससे फिसलन नहीं होती।",
          "Adjustable Wrench में बैकलेश होने से कोने गोल हो सकते हैं।",
          "Pipe Wrench के दाँतेदार जबड़े नट-बोल्ट के कोनों को काट/खराब कर देते हैं।"
      ]
  },
  {
      "id": "tt158",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "Bench Vice का साइज किस आधार पर निर्दिष्ट (Specify) किया जाता है और फिनिश जॉब को बचाने के लिए उस पर क्या लगाते हैं?",
      "options": [
          "Spindle की लंबाई; Rubber Pad",
          "जबड़ों की चौड़ाई (Width of Jaws); Aluminium Soft Jaws",
          "वाइस का कुल वजन; Steel Plate",
          "हैंडल की लंबाई; Sandpaper"
      ],
      "ans": 1,
      "wrongReasons": [
          "Bench Vice का साइज स्पिंडल की लंबाई से नहीं नापा जाता।",
          "सही: Bench Vice का साइज जबड़ों की चौड़ाई (जैसे 150 mm) से और सुरक्षा हेतु Aluminium/Copper Soft Jaws लगते हैं।",
          "वजन से Bench Vice की श्रेणी नहीं बताई जाती।",
          "हैंडल की लंबाई साइज नहीं बताती और Sandpaper जॉब खुरच देगा।"
      ]
  },
  {
      "id": "tt159",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "Screwdriver (पेचकस) का साइज कैसे लिया जाता है?",
      "options": [
          "केवल हैंडल के व्यास से",
          "Blade की लंबाई और Tip की चौड़ाई से",
          "कुल वजन (ग्राम) से",
          "टिप के कोण से"
      ],
      "ans": 1,
      "wrongReasons": [
          "हैंडल का व्यास पकड़ने के लिए होता है, साइज निर्धारण के लिए नहीं।",
          "सही: Screwdriver को उसके Blade की लंबाई और Tip की चौड़ाई से निर्दिष्ट किया जाता है।",
          "हथौड़े को वजन से बताते हैं, पेचकस को नहीं।",
          "स्क्रूड्राइवर का साइज कोण से नहीं मापा जाता।"
      ]
  },
  {
      "id": "tt160",
      "chapterId": "tt_2_tools_overview",
      "year": 1,
      "subject": "TT",
      "topic": "Fitter Tools Overview",
      "q": "सँकरे स्थान (Restricted Space) में छोटे टैप घुमाने के लिए कौन-सा Tap Wrench सबसे उपयुक्त होता है?",
      "options": [
          "Double-ended Adjustable (Bar) Tap Wrench",
          "T-Handle Tap Wrench",
          "Pipe Wrench",
          "Open-ended Spanner"
      ],
      "ans": 1,
      "wrongReasons": [
          "Bar Type Tap Wrench को घुमाने के लिए चारों तरफ खुली जगह चाहिए।",
          "सही: T-Handle Tap Wrench एक हाथ से संकरी या गहरी जगह में आसानी से घुमाया जा सकता है।",
          "Pipe Wrench का उपयोग टैप पर नहीं किया जाता, टैप टूट जाएगा।",
          "Open-ended spanner टैप को सीध (Alignment) में नहीं रख पाता।"
      ]
  },
  {
      "id": "tt161",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "SI प्रणाली में लंबाई की मूल इकाई क्या है, तथा 1 Millimetre (mm) में कितने Micrometre (µm) होते हैं?",
      "options": [
          "Centimetre; 100 µm",
          "Metre; 1000 µm",
          "Millimetre; 10 µm",
          "Yard; 1000 µm"
      ],
      "ans": 1,
      "hint": "1 µm = 0.001 mm होता है और NIMI के अनुसार SI की Base Unit मीटर है।",
      "exp": "SI प्रणाली में लंबाई की मूल इकाई Metre है, इंजीनियरिंग ड्रॉइंग में मानक इकाई mm है तथा 1 mm = 1000 µm (1 µm = 0.001 mm) होता है।",
      "wrongReasons": [
          "Centimetre मूल इकाई नहीं है और 1 mm = 1000 µm होता है।",
          "सही: SI Base Unit Metre है और 1 mm = 1000 µm होता है।",
          "Millimetre इंजीनियरिंग प्रैक्टिस की इकाई है, SI Base Unit नहीं।",
          "Yard ब्रिटिश (Imperial) प्रणाली की मूल इकाई है।"
      ]
  },
  {
      "id": "tt162",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "NIMI के अनुसार Short Steel Rule Set में होल्डर के साथ कितने छोटे ब्लेड आते हैं और उनकी लंबाई रेंज क्या होती है?",
      "options": [
          "3 ब्लेड: 1\" से 3\"",
          "5 ब्लेड: 1/4\", 3/8\", 1/2\", 3/4\", 1\"",
          "6 ब्लेड: 10 mm से 60 mm",
          "4 ब्लेड: 1/8\" से 1/2\""
      ],
      "ans": 1,
      "hint": "NIMI Fig 7 में होल्डर के साथ 5 छोटे ब्लेड दिखाए गए हैं जिन पर 32nds और 64ths अंकित होते हैं।",
      "exp": "Short Steel Rule Set में 5 छोटे ब्लेड (1/4\", 3/8\", 1/2\", 3/4\" और 1\") स्लॉटेड होल्डर व Knurled Nut के साथ आते हैं।",
      "wrongReasons": [
          "3 ब्लेड (1\"–3\") गलत संख्या व साइज है।",
          "सही: 5 ब्लेड (1/4\" से 1\" तक), एक तरफ 32nds और दूसरी तरफ 64ths अंकित।",
          "मानक NIMI Short Steel Rule Set इंच साइज (1/4\"–1\") में 5 ब्लेड के साथ आता है।",
          "इसमें 4 नहीं बल्कि 5 ब्लेड होते हैं।"
      ]
  },
  {
      "id": "tt163",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "Steel Rule with Tapered End की चौड़ाई 2 inch के निशान पर 1/2 inch से घटकर सिरे पर कितनी रह जाती है?",
      "options": [
          "1/4 inch",
          "1/8 inch",
          "1/16 inch",
          "3/8 inch"
      ],
      "ans": 1,
      "hint": "छोटे छेदों और संकरे स्लॉट में घुसने के लिए सिरा 1/2\" से घटकर एक चौथाई से भी आधा हो जाता है।",
      "exp": "Tapered End Steel Rule में 2 inch निशान पर 1/2 inch चौड़ाई से टेपर होकर सिरे पर 1/8 inch चौड़ाई होती है, जिससे छोटे छेदों व स्लॉट की माप ली जाती है।",
      "wrongReasons": [
          "1/4 inch सिरे की अंतिम चौड़ाई से दोगुनी है।",
          "सही: 2 inch निशान पर 1/2\" से टेपर होकर सिरे पर 1/8\" चौड़ाई होती है।",
          "1/16 inch बहुत पतली नोक हो जाएगी जो आसानी से मुड़ सकती है।",
          "3/8 inch टेपर के बीच की चौड़ाई है, अंतिम सिरे की नहीं।"
      ]
  },
  {
      "id": "tt164",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "Foundry (ढलाई) और Pattern Making में पिघली धातु के ठंडा होने पर सिकुड़न की भरपाई के लिए किस Steel Rule का प्रयोग होता है?",
      "options": [
          "Flexible Steel Rule",
          "Narrow Steel Rule",
          "Shrink Rule",
          "Circumference Rule"
      ],
      "ans": 2,
      "hint": "इस रूल के निशान वास्तविक मिलीमीटर/इंच से 1%–2% बड़े बने होते हैं।",
      "exp": "Shrink Rule पर निशान धातु के Shrinkage Allowance के अनुसार वास्तविक से थोड़े बड़े अंकित होते हैं, जिससे पैटर्न थोड़ा बड़ा बनता है और ठंडा होने पर सही साइज मिलता है।",
      "wrongReasons": [
          "Flexible Rule वक्राकार (Curved) सतहों पर मोड़कर मापने हेतु होता है।",
          "Narrow Rule (~5 mm) संकरे Keyways व छोटे छेद मापने हेतु होता है।",
          "सही: Foundry व Pattern Making में Shrink Rule का प्रयोग होता है।",
          "Circumference Rule शीट मेटल में व्यास से सीधे परिधि (πD) मापने हेतु होता है।"
      ]
  },
  {
      "id": "tt165",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "Steel Measuring Tape के आगे लगा L-आकार का हुक थोड़ा ढीला (आगे-पीछे खिसकने योग्य) क्यों बनाया जाता है?",
      "options": [
          "सस्ते निर्माण व रिवेट ढीला होने के कारण",
          "केवल टेप को केस में अटकने से बचाने के लिए",
          "हुक की मोटाई के बराबर खिसककर बाहरी व अंदरूनी दोनों माप सटीक देने के लिए",
          "ताकि हुक आसानी से टूटकर बदला जा सके"
      ],
      "ans": 2,
      "hint": "बाहरी माप में खींचते समय और अंदरूनी माप में दबाते समय हुक की मोटाई का अंतर कौन संतुलित करता है?",
      "exp": "Floating Zero Hook जानबूझकर अपनी मोटाई (~1 mm) जितना खिसकता है — बाहर से खींचने पर मोटाई जुड़ती है और अंदर दबाने पर मोटाई घटती है, जिससे True Zero माप मिलती है।",
      "wrongReasons": [
          "यह निर्माण दोष नहीं बल्कि सटीकता के लिए सोचा-समझा इंजीनियरिंग डिज़ाइन है।",
          "केस स्टॉप के अलावा इसका मुख्य कार्य बाहरी व अंदरूनी True Zero देना है।",
          "सही: Floating Hook अपनी मोटाई के बराबर खिसककर बाहरी (Pull) और अंदरूनी (Push) दोनों माप सटीक रखता है।",
          "इसे बदलने के लिए ढीला नहीं बनाया जाता।"
      ]
  },
  {
      "id": "tt166",
      "chapterId": "tt_3_steel_rule",
      "year": 1,
      "subject": "TT",
      "topic": "Steel Rule",
      "q": "Steel Rule की सटीकता बनाए रखने के लिए NIMI के अनुसार कौन-सी सावधानी आवश्यक है?",
      "options": [
          "इसे File व Chisel के साथ एक ही टूलबॉक्स में रखना",
          "माप लेते समय स्केल को हमेशा चपटा (Flat) रखना",
          "कटिंग टूल्स से अलग रखना और प्रयोग न होने पर हल्के तेल की परत लगाना",
          "चलती लेथ चक पर माप लेकर समय बचाना"
      ],
      "ans": 2,
      "hint": "घिसाव और जंग से बचाने के लिए भंडारण नियम याद करें।",
      "exp": "NIMI नियम के अनुसार Steel Rule को कटिंग टूल्स से अलग रखना चाहिए, किनारों को चोट से बचाना चाहिए और उपयोग न होने पर पतले तेल की परत लगाकर रखना चाहिए।",
      "wrongReasons": [
          "File/Chisel के साथ रखने से ग्रेजुएशन व किनारे घिसकर खराब हो जाते हैं।",
          "चपटा रखने से मोटाई का अंतर आता है; सटीकता हेतु Edgewise (खड़ा) रखना चाहिए।",
          "सही: कटिंग टूल्स से अलग रखना व पतले तेल की परत लगाकर जंग से बचाना।",
          "चलती मशीन पर माप लेना गंभीर दुर्घटना का कारण बनता है।"
      ]
  },
  {
      "id": "tt167",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "साधारण कैलीपर (Ordinary Caliper) का साइज (Specification) किस दूरी से व्यक्त किया जाता है?",
      "options": [
          "दोनों टाँगों की नोकों के बीच की अधिकतम दूरी",
          "पिवट या रिवेट के केंद्र से टाँग की नोक (Point of Leg) तक की दूरी",
          "कैलीपर की कुल बाहरी लंबाई ऊपर से नीचे तक",
          "स्प्रिंग के व्यास से टाँग के मध्य तक की दूरी"
      ],
      "ans": 1,
      "hint": "NIMI Fig 1 में ऊपर रिवेट के केंद्र से नीचे टाँग के सिरे तक 'SIZE' दिखाया गया है।",
      "exp": "साधारण कैलीपर का साइज हमेशा उसके पिवट या रिवेट (Fulcrum) के केंद्र से टाँग की नोक (Point of Leg) तक की सीधी दूरी से नापा जाता है (जैसे 100, 150, 200, 300 mm)।",
      "wrongReasons": [
          "दोनों नोकों के बीच की दूरी तो मापने की रेंज/क्षमता है, न कि कैलीपर का नामित साइज।",
          "सही: Pivot/Rivet के केंद्र से टाँग की नोक तक की दूरी ही कैलीपर का साइज है।",
          "ऊपरी रिंग/स्प्रिंग के शीर्ष को साइज में नहीं गिना जाता।",
          "यह गलत मापदंड है।"
      ]
  },
  {
      "id": "tt168",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "Inside Caliper से ली गई माप को Steel Rule पर सही ढंग से पढ़ने के लिए Steel Rule के 0 सिरे को कहाँ टिकाया जाता है?",
      "options": [
          "हवा में हाथ की उँगली पर पकड़कर",
          "समतल Surface Plate या Angle Plate की सतह से सटाकर",
          "बेंच वाइस के नर्ल्ड जबड़े के बीच दबाकर",
          "10 mm के निशान पर रखकर"
      ],
      "ans": 1,
      "hint": "अंदरूनी टाँग बाहर की ओर मुड़ी होने से उँगली के सहारे सही संदर्भ नहीं मिल पाता।",
      "exp": "Inside Caliper की माप पढ़ने के लिए Steel Rule का 0 सिरा और कैलीपर की एक टाँग दोनों को किसी समतल Surface Plate या Angle Plate पर लंबवत टिकाकर दूसरी टाँग से रीडिंग पढ़ी जाती है।",
      "wrongReasons": [
          "उँगली का सहारा Outside Caliper में 0 किनारे पर किया जाता है, Inside Caliper में नहीं।",
          "सही: Surface Plate या Angle Plate के समतल संदर्भ (Datum) से सटाकर पढ़ा जाता है।",
          "वाइस में दबाने से स्केल मुड़ या खुरच सकता है।",
          "10 mm Datum Shift केवल घिसे 0 सिरे के लिए होता है।"
      ]
  },
  {
      "id": "tt169",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "Firm Joint Caliper की टाँगों को सेट करने के लिए NIMI के अनुसार किस विधि का उपयोग किया जाता है?",
      "options": [
          "नर्ल्ड Adjusting Nut को घुमाकर",
          "लकड़ी की सतह पर हल्की चोट (Tap lightly on wooden surface) लगाकर",
          "हथौड़े से रिवेट पर तेज़ चोट मारकर",
          "स्क्रूड्राइवर से टाँगों को मोड़कर"
      ],
      "ans": 1,
      "hint": "Firm Joint में कोई स्क्रू या नट नहीं होता, केवल रिवेट के घर्षण से टाँगें टिकती हैं।",
      "exp": "Firm Joint Caliper को सेट करने के लिए टाँग को किसी लकड़ी की सतह (Wooden surface) पर हल्के से थपथपाकर खोला या बंद किया जाता है, जबकि Spring Joint में Adjusting Nut होता है।",
      "wrongReasons": [
          "Adjusting Nut केवल Spring Joint Caliper में होता है।",
          "सही: Firm Joint Caliper में लकड़ी की सतह पर हल्का Tap करके सेटिंग की जाती है।",
          "हथौड़े से रिवेट ठोकने पर जोड़ जाम या खराब हो जाएगा।",
          "टाँगों को मोड़ने से कैलीपर स्थायी रूप से खराब हो जाएगा।"
      ]
  },
  {
      "id": "tt170",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "Jenny Caliper के संबंध में कौन-सा कथन सही है?",
      "options": [
          "Heel Type से भीतरी किनारों और Bent Leg से बाहरी किनारों के समानांतर लाइन खींचते हैं",
          "Heel Type से बाहरी किनारों और Bent Leg से भीतरी किनारों के समानांतर लाइन खींचते हैं",
          "इसका उपयोग केवल छेद का व्यास मापने में होता है",
          "इसकी दोनों टाँगें बाहर की ओर 90° मुड़ी होती हैं"
      ],
      "ans": 1,
      "hint": "NIMI Fig 2 में (A) Heel Type ब्लॉक के बाहरी किनारे पर व (B) Bent Leg स्टेप के अंदरूनी किनारे पर दिखाया गया है।",
      "exp": "Jenny (Hermaphrodite / Odd-leg) Caliper में Heel Type (A) बाहरी किनारों के समानांतर लाइन खींचने तथा Bent Leg (B) भीतरी किनारों के समानांतर लाइन खींचने व गोल छड़ का केंद्र निकालने में प्रयुक्त होता है।",
      "wrongReasons": [
          "यह क्रम उल्टा है — Heel बाहरी किनारे पर और Bent Leg भीतरी किनारे पर चलता है।",
          "सही: Heel Type बाहरी किनारों हेतु व Bent Leg भीतरी किनारों हेतु प्रयुक्त होता है।",
          "यह मापने से अधिक मुख्यतः Marking Tool है (व्यास मापन Inside Caliper से होता है)।",
          "इसमें एक टाँग सीधी (Divider Point) और दूसरी अंदर मुड़ी/Heel वाली होती है।"
      ]
  },
  {
      "id": "tt171",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "एक Metric Vernier Caliper में Main Scale के 49 mm (49 MSD) को Vernier Scale के 50 बराबर भागों (50 VSD) में बाँटा गया है — इसका Least Count क्या होगा?",
      "options": [
          "0.01 mm",
          "0.02 mm",
          "0.05 mm",
          "0.10 mm"
      ],
      "ans": 1,
      "hint": "सूत्र: LC = 1 MSD − 1 VSD, जहाँ 1 MSD = 1 mm और 1 VSD = 49/50 mm है।",
      "exp": "1 MSD = 1 mm और 1 VSD = 49/50 = 0.98 mm। अतः Least Count = 1 − 0.98 = 0.02 mm (या 1/50 mm)।",
      "wrongReasons": [
          "0.01 mm सामान्य Metric Outside Micrometer या Digital Caliper का LC है।",
          "सही: 1 − 49/50 = 1/50 = 0.02 mm।",
          "0.05 mm तब आता है जब 19 MSD = 20 VSD हो (या Dial Caliper में)।",
          "0.10 mm तब आता है जब 9 MSD = 10 VSD हो।"
      ]
  },
  {
      "id": "tt172",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "एक Vernier Caliper (LC = 0.02 mm) में Main Scale Reading = 60 mm है और Vernier Scale की 28वीं रेखा Main Scale की रेखा से ठीक मिलती है — कुल रीडिंग क्या होगी?",
      "options": [
          "60.28 mm",
          "60.56 mm",
          "62.80 mm",
          "61.40 mm"
      ],
      "ans": 1,
      "hint": "Total Reading = MSR + (VSR × LC) लगाएँ।",
      "exp": "Reading = 60 + (28 × 0.02) = 60 + 0.56 = 60.56 mm (यह NIMI 1.2.35 Fig 3 का मानक उदाहरण है)।",
      "wrongReasons": [
          "60.28 mm में 28 को 0.02 के बजाय 0.01 से गुणा करने की गलती की गई है।",
          "सही: 60 + (28 × 0.02) = 60.56 mm।",
          "62.80 mm में दशमलव स्थान गलत (28 × 0.1) रखा गया है।",
          "61.40 mm गलत गणना है।"
      ]
  },
  {
      "id": "tt173",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "British (Inch) Vernier Caliper (25-Division प्रकार) का अल्पतमांक (Least Count) कितना होता है?",
      "options": [
          "0.025 inch",
          "0.001 inch",
          "0.002 inch",
          "1/64 inch"
      ],
      "ans": 1,
      "hint": "49 उप-भाग (0.025\" प्रत्येक = 1.225\") बराबर 25 VSD ⇒ 1 VSD = 0.049\", और 2 MSD = 0.050\" है।",
      "exp": "Inch Vernier Caliper में 2 MSD (0.050\") − 1 VSD (0.049\") = 0.001 inch (1/1000 inch) Least Count होता है।",
      "wrongReasons": [
          "0.025 inch Main Scale के एक सबसे छोटे उप-भाग का मान है, LC नहीं।",
          "सही: British Vernier Caliper का Least Count 0.001 inch होता है।",
          "0.002 inch गलत मान है।",
          "1/64 inch सामान्य British Steel Rule का Least Count है।"
      ]
  },
  {
      "id": "tt174",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "एक Vernier Caliper (LC = 0.02 mm) के दोनों जबड़े मिलाने पर Vernier का 0, Main Scale के 0 से बाईं ओर (पीछे) है और 48वीं रेखा सीध में है। यदि Observed Reading = 25.40 mm हो, तो सही माप क्या होगी?",
      "options": [
          "25.36 mm",
          "25.44 mm",
          "24.44 mm",
          "25.48 mm"
      ],
      "ans": 1,
      "hint": "जब Vernier का 0 बाईं ओर हो तो Negative Zero Error होता है — मान −(50 − 48) × 0.02 निकालें और रीडिंग में जोड़ें।",
      "exp": "Negative Zero Error = −(50 − 48) × 0.02 = −0.04 mm। सुधार नियम (N+): True Reading = 25.40 + 0.04 = 25.44 mm।",
      "wrongReasons": [
          "25.36 mm तब आता जब इसे Positive Error मानकर घटा दिया जाता।",
          "सही: Negative Zero Error (−0.04 mm) को Observed Reading में जोड़ने पर 25.44 mm मिलता है।",
          "24.44 mm में पूरे 1 mm की गणना त्रुटि है।",
          "25.48 mm तब आता जब 48 की जगह 46वीं रेखा से 0.08 जोड़ा जाता।"
      ]
  },
  {
      "id": "tt175",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "NIMI Ex. 1.2.37 के अनुसार, जिस Dial Caliper के डायल पर 100 बराबर भाग हैं और सुई 1 पूरे चक्कर में 5 mm चलती है, उसकी रीडिंग यदि Beam पर 25 mm व डायल पर 24 भाग दिखे तो कुल माप क्या होगी?",
      "options": [
          "25.24 mm",
          "26.20 mm",
          "25.48 mm",
          "27.40 mm"
      ],
      "ans": 1,
      "hint": "पहले डायल का LC = 5 mm ÷ 100 निकालें, फिर 24 से गुणा कर 25 mm में जोड़ें।",
      "exp": "डायल LC = 5 / 100 = 0.05 mm। कुल रीडिंग = 25 + (24 × 0.05) = 25 + 1.20 = 26.20 mm (NIMI Fig 2)।",
      "wrongReasons": [
          "25.24 mm में 0.05 के बजाय 0.01 से गुणा करने की भूल हुई है।",
          "सही: 25 + (24 × 0.05) = 26.20 mm।",
          "25.48 mm तब आता जब LC 0.02 mm होता।",
          "27.40 mm तब आता जब LC 0.10 mm होता।"
      ]
  },
  {
      "id": "tt176",
      "chapterId": "tt_4_calipers",
      "year": 1,
      "subject": "TT",
      "topic": "Calipers",
      "q": "Digital Caliper (LC = 0.01 mm) के संबंध में NIMI द्वारा दी गई प्रमुख 'Caution' (सावधानी) क्या है?",
      "options": [
          "इसे कभी भी 0.01 mm की सटीकता के लिए उपयोग न करें",
          "पहली बार डिस्प्ले चालू (ON) करने पर हमेशा Zero Position अवश्य सेट करें",
          "बैटरी बदलने के बाद इसका Rack व Pinion तेल से धोना चाहिए",
          "माप लेते समय mm/inch बटन दबाए रखना चाहिए"
      ],
      "ans": 1,
      "hint": "Digital Caliper के दोनों बाहरी जबड़े मिलाकर क्या दबाना अनिवार्य है?",
      "exp": "NIMI Caution के अनुसार जब भी पहली बार Digital Caliper का डिस्प्ले ON किया जाए, दोनों बाहरी जबड़ों को साफ करके मिलाएँ और ZERO बटन दबाकर शून्य स्थिति सेट करें।",
      "wrongReasons": [
          "Digital Caliper 0.01 mm की उच्च सटीकता के लिए ही प्रयुक्त होता है।",
          "सही: पहली बार ON करने पर हमेशा जबड़े मिलाकर ZERO बटन दबाना आवश्यक है।",
          "Digital Caliper में Rack & Pinion नहीं बल्कि Capacitive Electronic Sensor होता है।",
          "mm/inch बटन केवल इकाई बदलने के लिए एक बार दबाया जाता है।"
      ]
  },
  {
      "id": "tt177",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.58 • NCVT CBT",
      "examYear": "2024 CBT",
      "q": "Dissolved Acetylene सिलेंडर में किस द्रव में एसिटिलीन गैस को सुरक्षित रूप से घोला जाता है?",
      "options": [
          "Kerosene (मिट्टी का तेल)",
          "Acetone (एसीटोन)",
          "Turpentine (तारपीन)",
          "Distilled Water"
      ],
      "ans": 1,
      "hint": "शुद्ध एसिटिलीन उच्च दाब पर विस्फोटक होती है, इसलिए सिलेंडर के 1/3 पोरस मास में यह कार्बनिक द्रव भरा जाता है।",
      "exp": "NIMI Ex. 1.4.58 के अनुसार Acetylene को 15–16 kg/cm² पर सुरक्षित रखने के लिए सिलेंडर में झरझरे पदार्थ के साथ Acetone भरा जाता है।",
      "wrongReasons": [
          "Kerosene में एसिटिलीन घोलकर स्टोर नहीं की जाती।",
          "सही: Acetone सामान्य दाब/ताप पर अपने आयतन का 25 गुना और 15 kg/cm² पर 375 गुना एसिटिलीन घोल लेता है।",
          "Turpentine पेंट व मार्किंग मीडिया के काम आता है, गैस स्टोरेज में नहीं।",
          "पानी Calcium Carbide से क्रिया कर गैस बनाता है, सिलेंडर में नहीं भरा जाता।"
      ]
  },
  {
      "id": "tt178",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.56 • NCVT CBT",
      "examYear": "2023 CBT",
      "q": "ऑक्सीजन सिलेंडर के वाल्व या रेगुलेटर पर तेल या ग्रीस कभी क्यों नहीं लगाना चाहिए?",
      "options": [
          "इससे गैस की गंध बदल जाती है",
          "उच्च दाब पर शुद्ध ऑक्सीजन तेल से क्रिया कर विस्फोट कर सकती है",
          "रेगुलेटर का पेंट खराब हो जाता है",
          "थ्रेड ढीली पड़ जाती है"
      ],
      "ans": 1,
      "hint": "ऑक्सीजन स्वयं जलने में अत्यंत तीव्र सहायक है और हाइड्रोकार्बन (तेल) के संपर्क में आते ही बिना माचिस के आग पकड़ लेती है।",
      "exp": "उच्च दबाव (120–150 kg/cm²) वाली शुद्ध ऑक्सीजन के संपर्क में आते ही तेल/ग्रीस का तीव्र ऑक्सीकरण होकर भीषण विस्फोट हो सकता है।",
      "wrongReasons": [
          "गंध बदलना मुख्य कारण नहीं, यह जानलेवा विस्फोट का खतरा है।",
          "सही: शुद्ध ऑक्सीजन व तेल/ग्रीस का मिलन बिना चिंगारी के भी स्वत: प्रज्वलन (Spontaneous explosion) कर सकता है।",
          "पेंट खराब होना कोई सुरक्षा कारण नहीं है।",
          "थ्रेड की पकड़ का इससे संबंध नहीं है।"
      ]
  },
  {
      "id": "tt179",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.58 • Safety",
      "examYear": "2024 CBT",
      "q": "Dissolved Acetylene सिलेंडर के ऊपर व नीचे लगा Safety Fuse Plug लगभग किस तापमान पर पिघलता है?",
      "options": [
          "50°C",
          "100°C",
          "350°C",
          "900°C"
      ],
      "ans": 1,
      "hint": "यह पानी के क्वथनांक (Boiling Point) के बराबर तापमान पर पिघलकर सिलेंडर को फटने से बचाता है।",
      "exp": "NIMI Ex. 1.4.58 के अनुसार DA सिलेंडर का फ्यूज प्लग ~100°C तापमान पर पिघलकर गैस बाहर निकाल देता है ताकि सिलेंडर न फटे।",
      "wrongReasons": [
          "50°C बहुत कम है (गर्मियों में वर्कशॉप का तापमान इसके करीब पहुँच सकता है)।",
          "सही: Safety Fuse Plug लगभग 100°C पर पिघलने वाली मिश्रधातु का बना होता है।",
          "350°C तक इंतजार करने पर सिलेंडर अंदर अत्यधिक दाब से फट सकता है।",
          "900°C स्टील का गैस कटिंग तापमान है, फ्यूज प्लग का नहीं।"
      ]
  },
  {
      "id": "tt180",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.56 • Non-Return Valve",
      "examYear": "2023 CBT",
      "q": "गैस वेल्डिंग टॉर्च में Flashback को रोकने के लिए होज़ पाइप के सिरे पर कौन-सा उपकरण लगाया जाता है?",
      "options": [
          "Tip Cleaner",
          "Hose Protector (Non-Return Valve)",
          "Chipping Hammer",
          "Spark Lighter"
      ],
      "ans": 1,
      "hint": "इसमें एक स्टील डिस्क वाल्व होता है जो गैस की दिशा उल्टी होते ही तुरंत रास्ता बंद कर देता है।",
      "exp": "Hose Protector में Non-Return Disc Valve लगा होता है जो गैस का प्रवाह उल्टा (Reverse) होते ही बैठकर Flashback/Backfire रोकता है।",
      "wrongReasons": [
          "Tip Cleaner केवल कॉपर नोजल के छिद्र साफ करने के लिए होता है।",
          "सही: Hose Protector (Non-Return Valve) व Flashback Arrestor उल्टे प्रवाह व लौ को रोकते हैं।",
          "Chipping Hammer आर्क वेल्डिंग का स्लैग हटाने का टूल है।",
          "Spark Lighter केवल टॉर्च जलाने हेतु उपयोग होता है।"
      ]
  },
  {
      "id": "tt181",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.60 • Gas Cutting",
      "examYear": "2024 CBT",
      "q": "Oxy-Acetylene Gas Cutting में कटिंग नोजल का बॉडी के साथ कोण कितना होता है और स्लैग उड़ने से बने कट को क्या कहते हैं?",
      "options": [
          "120°, Root Gap",
          "90°, Kerf",
          "45°, Crater",
          "60°, Bead"
      ],
      "ans": 1,
      "hint": "कटिंग टॉर्च सीधी समकोण (90°) में झुकती है और आरी के कट जैसी संकरी नाली बनती है।",
      "exp": "NIMI Ex. 1.4.60: Cutting nozzle का बॉडी से कोण 90° (Welding blowpipe 120°) होता है और स्लैग उड़ने से बने संकरे गैप को 'Kerf' कहते हैं।",
      "wrongReasons": [
          "120° Welding blowpipe की नोजल का कोण है और Root Gap जोड़ के बीच का प्रारंभिक गैप है।",
          "सही: Cutting nozzle कोण = 90° और कटे हुए गैप को Kerf कहते हैं।",
          "45° बेवेल कट के लिए टॉर्च झुकाने का कोण हो सकता है, नोजल बनावट नहीं।",
          "60° V-गैप का कोण है और Bead वेल्ड परत को कहते हैं।"
      ]
  },
  {
      "id": "tt182",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NCVT CBT Repeated • Polarity",
      "examYear": "2024 CBT",
      "q": "DC Arc Welding में 'Straight Polarity (DCEN)' में 2/3 ऊष्मा कहाँ उत्पन्न होती है और इसका उपयोग कहाँ होता है?",
      "options": [
          "Electrode पर; पतली शीट हेतु",
          "Workpiece पर; मोटी प्लेट व अधिक Penetration हेतु",
          "केवल AC मशीन में",
          "दोनों पर बराबर 50–50%"
      ],
      "ans": 1,
      "hint": "DC में कुल ऊष्मा का 2/3 भाग हमेशा Positive (+) टर्मिनल पर बनता है; DCEN में Electrode (−) और Workpiece (+) होता है।",
      "exp": "Straight Polarity (DCEN) में Workpiece (+) पर 2/3 (67%) ऊष्मा जाती है, जिससे मोटी प्लेटों में गहरी Penetration मिलती है।",
      "wrongReasons": [
          "Electrode पर 2/3 ऊष्मा Reverse Polarity (DCEP) में जाती है।",
          "सही: DCEN में Job (+) होने से 2/3 गर्मी जॉब पर जाती है, जो मोटी प्लेटों के लिए उत्तम है।",
          "AC में Polarity निश्चित नहीं होती (50–50% ऊष्मा बँटती है)।",
          "50–50% ऊष्मा AC वेल्डिंग में होती है, DC Polarity में नहीं।"
      ]
  },
  {
      "id": "tt183",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.56 • PPE Shade",
      "examYear": "2023 CBT",
      "q": "100 से 300 Ampere करंट पर Manual Metal Arc Welding करते समय किस Shade No. का Filter Glass चुनना चाहिए?",
      "options": [
          "Shade No. 4–5",
          "Shade No. 8–9",
          "Shade No. 10–11",
          "Shade No. 12–14"
      ],
      "ans": 2,
      "hint": "NIMI Table 1: Up to 100 A = 8–9 | 100–300 A = ? | Above 300 A = 12–14.",
      "exp": "NIMI Table 1 के अनुसार 100–300 A आर्क वेल्डिंग के लिए Shade No. 10–11 का डार्क फिल्टर ग्लास आवश्यक है।",
      "wrongReasons": [
          "Shade 4–5 गैस वेल्डिंग/ब्रेज़िंग गॉगल्स के लिए होता है, आर्क की तेज UV किरणों हेतु नहीं।",
          "Shade 8–9 का उपयोग 100 A से कम करंट के लिए होता है।",
          "सही: 100 से 300 A के लिए Shade No. 10–11 अनुशंसित है।",
          "Shade 12–14 का उपयोग 300 A से ऊपर की भारी वेल्डिंग में होता है।"
      ]
  },
  {
      "id": "tt184",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.59 • Electrode",
      "examYear": "2024 CBT",
      "q": "यदि कोटेड Arc Electrode नमी (Moisture) पकड़ ले, तो उसे उपयोग से पहले किस तापमान पर बेक (Dry) करना चाहिए और कौन-सा दोष रोका जा सकता है?",
      "options": [
          "50°C पर; Undercut",
          "110°C–150°C पर 1 घंटा; Porosity व Cracking",
          "500°C पर; Arc Blow",
          "ठंडे पानी में धोकर; Spatter"
      ],
      "ans": 1,
      "hint": "Electrode Drying Oven का तापमान पानी के उबलने (100°C) से थोड़ा ऊपर रखा जाता है।",
      "exp": "NIMI Ex. 1.4.59: नमी युक्त इलेक्ट्रोड से वेल्ड में हाइड्रोजन आकर Porosity व Cracking पैदा करती है। इन्हें ओवन में 110–150°C पर 1 घंटा सुखाते हैं।",
      "wrongReasons": [
          "50°C पर नमी पूरी तरह नहीं निकलती और Undercut करंट/स्पीड का दोष है।",
          "सही: 110°C–150°C पर 1 घंटे बेकिंग से नमी निकलती है व Porosity/Cracking रुकती है।",
          "500°C पर फ्लक्स कोटिंग जलकर खराब हो जाएगी।",
          "पानी में धोने से कोटिंग पूरी तरह गल जाएगी।"
      ]
  },
  {
      "id": "tt185",
      "chapterId": "tt_10_welding",
      "year": 1,
      "subject": "TT",
      "topic": "Welding",
      "examTag": "NIMI Ex. 1.4.58 • GMAW/TIG",
      "examYear": "2023 CBT",
      "q": "CO₂ / GMAW वेल्डिंग में जब Shielding Gas के रूप में Argon/Helium के बजाय सक्रिय CO₂ गैस उपयोग हो, तो इसे क्या कहते हैं?",
      "options": [
          "TIG (GTAW)",
          "MAG (Metal Active Gas)",
          "Submerged Arc",
          "Forge Welding"
      ],
      "ans": 1,
      "hint": "Inert गैस होने पर MIG और Active (सक्रिय CO₂) गैस होने पर 'A' अक्षर वाला नाम पड़ता है।",
      "exp": "NIMI Ex. 1.4.58: CO₂ आर्क के तापमान पर पूरी तरह निष्क्रिय नहीं रहती बल्कि सक्रिय (Active) हो जाती है, इसलिए इसे MAG Welding भी कहते हैं।",
      "wrongReasons": [
          "TIG (GTAW) में Non-consumable Tungsten इलेक्ट्रोड और Argon गैस होती है।",
          "सही: CO₂ के सक्रिय स्वभाव के कारण इसे MAG (Metal Active Gas) वेल्डिंग कहते हैं।",
          "Submerged Arc में दानेदार फ्लक्स (Granular flux) ढेर के नीचे आर्क चलती है।",
          "Forge Welding बिना फिलर के गर्म धातु को पीटकर जोड़ने की पुरानी विधि है।"
      ]
  },
  {
      "id": "tt186",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.62 • Twist Drill",
      "examYear": "2024 CBT",
      "q": "ISI के अनुसार Soft & Tough धातुओं (जैसे Aluminium, Copper) में ड्रिलिंग के लिए किस Type का Twist Drill प्रयोग किया जाता है?",
      "options": [
          "Type H (10°–13°)",
          "Type N (18°–30°)",
          "Type S (35°–40°)",
          "Flat Drill (0°)"
      ],
      "ans": 2,
      "hint": "Soft का पहला अक्षर 'S' है, जिसमें तेज/बड़ा Helix Angle होता है ताकि नरम धातु के लंबे चिप्स आसानी से बाहर निकलें।",
      "exp": "NIMI Ex. 1.5.62: Type H (10°–13°) कठोर, Type N (18°–30°) सामान्य और Type S (35°–40°) नरम व लचीली धातुओं हेतु प्रयुक्त होता है।",
      "wrongReasons": [
          "Type H (Hard) कठोर व भंगुर धातुओं (जैसे Brass/Cast Iron) के लिए होता है।",
          "Type N (Normal) सामान्य Low Carbon Steel के लिए प्रयोग किया जाता है।",
          "सही: Type S (Soft) में 35°–40° का क्विक हेलिक्स कोण होता है (पर पीतल पर कभी न चलाएँ!)।",
          "Flat Drill में हेलिक्स फ्लूट नहीं होता व चिप निकासी बहुत खराब होती है।"
      ]
  },
  {
      "id": "tt187",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NCVT CBT Repeated • RPM Numerical",
      "examYear": "2023 CBT",
      "q": "यदि 14 mm व्यास के Twist Drill से Mild Steel में 22 m/min की Cutting Speed पर ड्रिल करना हो, तो Spindle RPM कितना होगा? (π = 22/7)",
      "options": [
          "250 RPM",
          "500 RPM",
          "750 RPM",
          "1000 RPM"
      ],
      "ans": 1,
      "hint": "सूत्र: N = (V × 1000) / (π × D) में मान रखें।",
      "exp": "N = (22 × 1000) / ((22/7) × 14) = 22000 / 44 = 500 RPM।",
      "wrongReasons": [
          "250 RPM तब आएगा जब व्यास 28 mm या स्पीड 11 m/min हो।",
          "सही: (22 × 1000) / (44) = 500 RPM।",
          "750 RPM गलत गणना से प्राप्त होता है।",
          "1000 RPM तब होगा जब व्यास 7 mm हो।"
      ]
  },
  {
      "id": "tt188",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.72 • Drill Troubles",
      "examYear": "2024 CBT",
      "q": "यदि ड्रिलिंग करते समय छिद्र अपने निर्धारित साइज से बड़ा (Oversized Hole) बन रहा है, तो इसका मुख्य कारण क्या है?",
      "options": [
          "Cutting speed बहुत कम है",
          "ड्रिल की दोनों Cutting Lips की लंबाई या कोण असमान हैं",
          "कूलैंट अधिक उपयोग किया गया है",
          "स्पिंडल कम RPM पर चल रहा है"
      ],
      "ans": 1,
      "hint": "PYQ चित्र (pyq_tt_q165) याद करें — जब दोनों लिप्स बराबर न हों तो ड्रिल का केंद्र खिसककर बड़ा घेरा काटता है।",
      "exp": "NIMI Ex. 1.5.72: Unequal lip length, unequal angle या spindle के out-of-centre चलने से छेद हमेशा Oversize बनता है।",
      "wrongReasons": [
          "कम कटिंग स्पीड से छेद बड़ा नहीं होता।",
          "सही: असमान लिप लंबाई या कोण होने से एक एज ज्यादा भार लेकर छेद को बड़ा (Oversized) कर देती है।",
          "अधिक कूलैंट फिनिश सुधारता है, साइज बड़ा नहीं करता।",
          "कम RPM से भी छेद बड़ा नहीं बनता।"
      ]
  },
  {
      "id": "tt189",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.66 • Operations",
      "examYear": "2023 CBT",
      "q": "Allen Bolt (Socket Head Cap Screw) के सिर को सतह के अंदर छिपाने के लिए किस ऑपरेशन व टूल का उपयोग करते हैं?",
      "options": [
          "Countersinking (90°)",
          "Counterboring (Pilot युक्त टूल)",
          "Spot Facing",
          "Reaming"
      ],
      "ans": 1,
      "hint": "Allen Bolt का सिर बेलनाकार (Cylindrical, Flat bottom) होता है और टूल में गाइड के लिए आगे Pilot होता है।",
      "exp": "NIMI Ex. 1.5.66: Counterboring द्वारा छेद के ऊपरी हिस्से को बेलनाकार व सपाट तल वाला बड़ा किया जाता है ताकि Socket Head Screw बैठ सके।",
      "wrongReasons": [
          "Countersinking से शंक्वाकार (Conical) सीट बनती है, बेलनाकार नहीं।",
          "सही: Counterboring (Pilot युक्त टूल) Allen/Socket head screws को अंदर छिपाने हेतु होता है।",
          "Spot Facing केवल खुरदुरी सतह पर पतली समतल सीट बनाने हेतु उथला कट लगाता है।",
          "Reaming पूरे छेद को सटीक साइज व स्मूथ फिनिश देने हेतु होता है।"
      ]
  },
  {
      "id": "tt190",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.67 • Reaming Calculation",
      "examYear": "2024 CBT",
      "q": "10 mm Reamer से एक छेद को Ream करने के लिए (Undersize = 0.2 mm, Oversize = 0.05 mm) ड्रिल का साइज कितना होना चाहिए?",
      "options": [
          "10.25 mm",
          "9.95 mm",
          "9.75 mm",
          "9.25 mm"
      ],
      "ans": 2,
      "hint": "NIMI सूत्र: Drill Size = Reamed Size − (Undersize + Oversize)।",
      "exp": "Drill Size = 10 − (0.2 + 0.05) = 10 − 0.25 = 9.75 mm।",
      "wrongReasons": [
          "10.25 mm रीमर से बड़ा हो जाएगा, रीमिंग के लिए छेद हमेशा थोड़ा छोटा ड्रिल करते हैं।",
          "9.95 mm में केवल Oversize (0.05 mm) घटाया गया है, Undersize (0.2 mm) नहीं।",
          "सही: 10 − (0.2 + 0.05) = 9.75 mm (NIMI Ex. 1.5.67 उदाहरण)।",
          "9.25 mm में 0.75 mm अलाउंस बचेगा जो रीमर पर अधिक भार डालकर उसे तोड़ देगा।"
      ]
  },
  {
      "id": "tt191",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.67 • Reamer Rule",
      "examYear": "2023 CBT",
      "q": "Reamer के बारे में इनमें से कौन-सा कथन सही है?",
      "options": [
          "छीलने के बाद बाहर निकालते समय उसे Anti-clockwise घुमाना चाहिए",
          "इसमें केवल Straight flutes ही होते हैं",
          "इसे हमेशा केवल Clockwise ही घुमाना चाहिए, निकालते समय भी कभी उल्टा नहीं",
          "Cast Iron में भारी Lard Oil कूलैंट अनिवार्य है"
      ],
      "ans": 2,
      "hint": "उल्टा घुमाने पर चिप्स दाँतों के पीछे फँसकर कटिंग एज तोड़ देते हैं।",
      "exp": "Reamer को अंदर घुसाते और बाहर निकालते समय हमेशा केवल Clockwise घुमाया जाता है; कभी भी Anti-clockwise न घुमाएँ।",
      "wrongReasons": [
          "Anti-clockwise घुमाने पर रीमर के भंगुर दाँते तुरंत टूट जाते हैं।",
          "रीमर Straight व Left-hand Helical दोनों फ्लूट्स में आते हैं।",
          "सही: Reamer को सदैव केवल Clockwise दिशा में ही घुमाया जाता है।",
          "Cast Iron की रीमिंग सूखी (Dry) की जाती है।"
      ]
  },
  {
      "id": "tt192",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.2.39 & 1.5.69 • Tapping",
      "examYear": "2024 CBT",
      "q": "Blind Hole (बंद छेद) के अंतिम तल तक पूरी गहराई की थ्रेड काटने के लिए कौन-सा Hand Tap उपयोग करते हैं और उस पर कितने रिंग बने होते हैं?",
      "options": [
          "Taper Tap (1 Ring)",
          "Intermediate Tap (2 Rings)",
          "Bottoming / Plug Tap (3 Rings)",
          "Gun Tap (0 Rings)"
      ],
      "ans": 2,
      "hint": "इसके आगे मात्र 1–2 थ्रेड चम्फर्ड (~20°) होते हैं ताकि बिल्कुल तली तक चूड़ी कट सके।",
      "exp": "Bottoming / Plug Tap (Third Tap) पर शैंक पर 3 रिंग (या '3' अंक) होते हैं और यह Blind Hole के तल तक पूरी थ्रेड काटता है।",
      "wrongReasons": [
          "Taper Tap (1 Ring) के आगे 6–10 थ्रेड घिसे होते हैं, यह Blind hole के तल तक थ्रेड नहीं काट सकता।",
          "Intermediate Tap (2 Rings) बीच के कट के लिए होता है।",
          "सही: Bottoming / Plug Tap (3 Rings) ही Blind hole के अंतिम तल तक थ्रेड काटता है।",
          "Gun Tap मशीन टैप है जो चिप्स को आगे धकेलता है (Through hole हेतु)।"
      ]
  },
  {
      "id": "tt193",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NIMI Ex. 1.5.71 • External Threading",
      "examYear": "2024 CBT",
      "q": "M12 × 1.75 की बाहरी थ्रेड (External Thread) डाई से काटने के लिए गोल छड़ का Blank Diameter कितना होना चाहिए?",
      "options": [
          "10.25 mm",
          "11.825 mm",
          "12.00 mm",
          "12.175 mm"
      ],
      "ans": 1,
      "hint": "NIMI सूत्र: Blank Size = Threads size (D) − 0.1 × Pitch (P)।",
      "exp": "NIMI Ex. 1.5.71: Blank size = 12 − (0.1 × 1.75) = 12 − 0.175 = 11.825 mm (क्योंकि थ्रेडिंग के दौरान धातु थोड़ी ऊपर उठती है)।",
      "wrongReasons": [
          "10.25 mm तो आंतरिक थ्रेड का Tap Drill Size (12 − 1.75) है, बाहरी थ्रेड का Blank Size नहीं!",
          "सही: 12 − (0.1 × 1.75) = 11.825 mm (NIMI मानक उदाहरण)।",
          "पूरा 12.00 mm लेने पर थ्रेडिंग में धातु फैलकर नट में फँसेगी।",
          "12.175 mm (जोड़ने पर) बिल्कुल गलत है, छड़ हमेशा थोड़ी कम व्यास की रखी जाती है।"
      ]
  },
  {
      "id": "tt194",
      "chapterId": "tt_11_drilling_threads",
      "year": 1,
      "subject": "TT",
      "topic": "Drilling & Threads",
      "examTag": "NCVT CBT Repeated • Die Nut & Threads",
      "examYear": "2023 CBT",
      "q": "एक ही दिशा में भारी अक्षीय भार (जैसे Quick Release Vice या रेंच) सहने के लिए किस Thread का उपयोग किया जाता है?",
      "options": [
          "Acme Thread (29°)",
          "Buttress Thread (45°)",
          "BA Thread (47.5°)",
          "Knuckle Thread"
      ],
      "ans": 1,
      "hint": "PYQ चित्र (pyq_tt_q129) याद करें — इसका आकार आरी के दाँते (Saw tooth) जैसा होता है।",
      "exp": "Buttress Thread (45° कोण, एक फ्लैंक लंबवत और एक 45° पर) केवल एक दिशा में भारी भार सहने हेतु उपयोग होती है।",
      "wrongReasons": [
          "Acme Thread (29°) लेथ के Lead Screw में दोनों दिशाओं में चलाने व Half-nut जोड़ने हेतु काम आती है।",
          "सही: Buttress Thread (45°) केवल एक दिशा में अत्यधिक दबाव सहने के लिए बनी है।",
          "BA Thread (47.5°) बहुत छोटे स्क्रू (घड़ी, इलेक्ट्रिकल मीटर) हेतु है।",
          "Knuckle Thread अर्ध-वृत्ताकार होती है, जो रेलवे कपलिंग व बल्ब होल्डर में काम आती है।"
      ]
  },
  {
      "id": "tt195",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Grinding",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "कठोर धातु जैसे High Speed Steel (HSS) की ग्राइंडिंग करने के लिए किस प्रकार के Grinding Wheel का चयन किया जाता है?",
      "options": [
          "Silicon Carbide, Hard Grade (Q–Z)",
          "Aluminium Oxide, Soft Grade (A–H)",
          "Silicon Carbide, Dense Structure",
          "Rubber Bond, Coarse Grain"
      ],
      "ans": 1,
      "hint": "उच्च तनन सामर्थ्य वाले स्टील के लिए 'A' और कठोर धातु के लिए विपरीत नियम (Soft Grade) याद रखें।",
      "exp": "HSS उच्च तनन सामर्थ्य वाली कठोर धातु है, इसलिए Aluminium Oxide (A) और Soft Grade (A–H) व्हील चुनते हैं ताकि कुंद कण जल्दी गिरकर नए तेज कण उजागर हों।",
      "wrongReasons": [
          "SiC भंगुर/कम तनन धातु (CI/Brass) के लिए है और Hard Grade कठोर धातु पर तुरंत Glaze हो जाएगा।",
          "सही: Al₂O₃ उच्च तनन स्टील के लिए और Soft Grade कठोर धातु पर खुद को तेज (Self-sharpening) रखता है।",
          "SiC मुख्यतः Cast Iron, Brass या Carbide के लिए प्रयुक्त होता है, HSS के लिए नहीं।",
          "Rubber bond पतले कट-ऑफ या फ्लेक्सिबल व्हील के लिए होता है, सामान्य HSS ग्राइंडिंग के लिए Vitrified सही है।"
      ]
  },
  {
      "id": "tt196",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Grinding",
      "examTag": "NCVT CBT Pattern • IS:551",
      "examYear": "2023 CBT",
      "q": "Grinding Wheel कोड '51 A 46 L 5 V 23' में अक्षर 'L' और 'V' क्रमशः क्या दर्शाते हैं?",
      "options": [
          "Grain Size और Structure",
          "Abrasive और Manufacturer Suffix",
          "Grade (Medium) और Bond (Vitrified)",
          "Structure और Bond (Resinoid)"
      ],
      "ans": 2,
      "hint": "Position 3 पर A–Z Grade होता है और Position 5 पर Bond (V = Vitrified)।",
      "exp": "BIS IS:551 के 7-प्रतीक क्रम में 51=Prefix, A=Abrasive, 46=Grain Size, L=Grade (Medium), 5=Structure, V=Bond (Vitrified), 23=Suffix होता है।",
      "wrongReasons": [
          "Grain Size (46) Position 2 पर और Structure (5) Position 4 पर होता है।",
          "Abrasive ('A') Position 1 पर और Manufacturer Suffix (23) Position 6 पर होता है।",
          "सही: 'L' Medium Grade (I–P श्रेणी) और 'V' Vitrified Bond को दर्शाता है।",
          "Resinoid Bond का कोड 'B' होता है, 'V' नहीं।"
      ]
  },
  {
      "id": "tt197",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Grinding",
      "examTag": "NCVT CBT Repeated",
      "examYear": "2024 CBT",
      "q": "एल्यूमीनियम या सीसा जैसी नरम धातु को ग्राइंड करते समय व्हील के छिद्रों में धातु के कण फँस जाने के दोष को क्या कहते हैं?",
      "options": [
          "Glazing (ग्लैज़िंग)",
          "Loading (लोडिंग)",
          "Truing (ट्रूइंग)",
          "Chattering (चैटरिंग)"
      ],
      "ans": 1,
      "hint": "छिद्रों में नरम धातु के कण 'Load' हो जाते हैं / भर जाते हैं।",
      "exp": "नरम धातु (Aluminium, Lead, Copper) के कण जब ग्राइंडिंग व्हील के छिद्रों में भर जाते हैं तो उसे Loading कहते हैं। ग्लैज़िंग में कण घिसकर चिकने हो जाते हैं।",
      "wrongReasons": [
          "Glazing में कठोर धातु पर व्हील के कण घिसकर शीशे जैसे चिकने हो जाते हैं, कण फँसते नहीं।",
          "सही: नरम धातु के कण व्हील के Pores में फँसना Loading कहलाता है (उपचार: Dressing)।",
          "Truing कोई दोष नहीं बल्कि व्हील को स्पिंडल के केंद्र (Concentric) में लाने की क्रिया है।",
          "Chattering टूल/व्हील के कंपन से सतह पर लहरदार निशान पड़ने को कहते हैं।"
      ]
  },
  {
      "id": "tt198",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Grinding",
      "examTag": "NCVT Safety • NIMI QB",
      "examYear": "2023 CBT",
      "q": "Pedestal Grinder पर कार्य करते समय Tool Rest और Grinding Wheel की सतह के बीच अधिकतम कितना गैप होना चाहिए?",
      "options": [
          "2 mm से 3 mm",
          "8 mm से 10 mm",
          "12 mm से 15 mm",
          "शून्य (0 mm — बिल्कुल सटा हुआ)"
      ],
      "ans": 0,
      "hint": "गैप इतना कम हो कि छोटा जॉब भी व्हील और रेस्ट के बीच न फँसे।",
      "exp": "सुरक्षा के लिए Tool Rest को व्हील से 2–3 mm की दूरी पर सेट करते हैं; अधिक गैप होने पर जॉब अंदर खिंचकर व्हील तोड़ सकता है।",
      "wrongReasons": [
          "सही: 2–3 mm गैप सुरक्षित ग्राइंडिंग के लिए मानक NIMI सुरक्षा सीमा है।",
          "8–10 mm गैप बहुत बड़ा है — इसमें पतला जॉब फँसकर दुर्घटना हो सकती है।",
          "12–15 mm गैप बेहद खतरनाक है।",
          "शून्य गैप पर व्हील Tool Rest से रगड़ खाकर टूट जाएगा।"
      ]
  },
  {
      "id": "tt199",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Scraping",
      "examTag": "NCVT CBT Pattern • NIMI QB",
      "examYear": "2024 CBT",
      "q": "छोटे गोल सुराखों के किनारों से Burr हटाने और छोटे बुश स्क्रैप करने के लिए किस Scraper का उपयोग किया जाता है?",
      "options": [
          "Flat Scraper",
          "Hook Scraper",
          "Triangular (Three-Square) Scraper",
          "Bull-Nose Scraper"
      ],
      "ans": 2,
      "hint": "इसकी तीनों सतहें Hollow ground होती हैं और सिरा नुकीला तिकोना होता है।",
      "exp": "Triangular (Three-Square) Scraper की तीन धारें होती हैं और यह छोटे व्यास के गोल सुराखों की डेबरिंग व स्क्रैपिंग के लिए उपयुक्त है।",
      "wrongReasons": [
          "Flat Scraper केवल समतल (Flat) सतहों के लिए उपयोग होता है।",
          "Hook Scraper बड़ी समतल प्लेट के बीच के हिस्से को खुरचने के लिए होता है।",
          "सही: Triangular Scraper छोटे गोल छिद्रों से Burr हटाने हेतु सर्वोत्तम है।",
          "Bull-Nose Scraper बड़ी बेलनाकार बेयरिंग सतहों के लिए उपयोग होता है।"
      ]
  },
  {
      "id": "tt200",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Limits & Fits",
      "examTag": "NCVT CBT Repeated • Numerical",
      "examYear": "2024 CBT",
      "q": "यदि किसी होल का साइज 30.00 +0.05 / −0.00 mm और शाफ्ट का साइज 30.00 −0.02 / −0.06 mm है, तो Maximum Clearance और Fit का प्रकार क्या होगा?",
      "options": [
          "0.02 mm — Transition Fit",
          "0.11 mm — Clearance Fit",
          "0.07 mm — Interference Fit",
          "0.05 mm — Clearance Fit"
      ],
      "ans": 1,
      "hint": "Max Clearance = Max Hole − Min Shaft।",
      "exp": "Max Hole = 30.05 mm, Min Shaft = 29.94 mm ⇒ Max Clearance = 30.05 − 29.94 = 0.11 mm। Min Clearance = 30.00 − 29.98 = +0.02 mm (>0), अतः यह Clearance Fit है।",
      "wrongReasons": [
          "0.02 mm Minimum Clearance है, Maximum Clearance नहीं; और दोनों सीमाएँ धनात्मक होने से यह Transition Fit नहीं है।",
          "सही: 30.05 − 29.94 = 0.11 mm और होल हमेशा शाफ्ट से बड़ा होने के कारण Clearance Fit।",
          "यहाँ शाफ्ट होल से छोटा है, इसलिए Interference Fit संभव नहीं।",
          "0.05 mm केवल होल की Tolerance है, Clearance नहीं।"
      ]
  },
  {
      "id": "tt201",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Limits & Fits",
      "examTag": "NCVT CBT Repeated • IS:919",
      "examYear": "2023 CBT",
      "q": "BIS Limits & Fits प्रणाली (IS:919) में 25 Fundamental Deviations को दर्शाने के लिए किन पाँच अक्षरों का उपयोग नहीं किया जाता?",
      "options": [
          "A, E, I, O, U",
          "I, L, O, Q, W",
          "J, K, M, N, P",
          "B, D, F, G, H"
      ],
      "ans": 1,
      "hint": "ये ऐसे अक्षर हैं जो 1, 0 या अन्य संकेतों के साथ भ्रम पैदा कर सकते हैं।",
      "exp": "IS:919 में भ्रम से बचने के लिए I, L, O, Q और W को छोड़कर बाकी अक्षर + JS, ZA, ZB, ZC मिलाकर 25 Fundamental Deviations होते हैं।",
      "wrongReasons": [
          "A, E और U का उपयोग होता है (केवल I और O नहीं होते)।",
          "सही: I, L, O, Q, W अक्षर BIS Fundamental Deviation श्रेणी में शामिल नहीं हैं।",
          "J, K, M, N, P सभी Transition/Interference फिट्स में प्रमुखता से उपयोग होते हैं।",
          "B, D, F, G, H सभी Clearance फिट्स के मुख्य अक्षर हैं।"
      ]
  },
  {
      "id": "tt202",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Gauges",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "दो Johansson Slip Gauges को आपस में चिपकाकर जोड़ने की विधि क्या कहलाती है और प्रोटेक्टर स्लिप किसके बने होते हैं?",
      "options": [
          "Lapping — Cast Iron",
          "Wringing — Tungsten Carbide",
          "Honing — Mild Steel",
          "Seasoning — Brass"
      ],
      "ans": 1,
      "hint": "हल्का दबाकर मोड़ने (Slide & Twist) से वायुमंडलीय दाब व आणविक आकर्षण से स्लिप गेज चिपक जाते हैं।",
      "exp": "Slip Gauges को Wringing विधि से जोड़ा जाता है और सेट की रक्षा हेतु दोनों सिरों पर कठोर Tungsten Carbide के Protector Slips लगाए जाते हैं।",
      "wrongReasons": [
          "Lapping सतह को मिरर फिनिश करने की प्रक्रिया है, जोड़ने की विधि नहीं।",
          "सही: Wringing विधि से स्लिप गेज जोड़े जाते हैं और Tungsten Carbide के प्रोटेक्टर स्लिप घिसाव रोकते हैं।",
          "Honing आंतरिक सिलेंडर फिनिशिंग है, स्लिप गेज जोड़ने से संबंधित नहीं।",
          "Seasoning कास्ट आयरन की आंतरिक स्ट्रेस दूर करने की प्रक्रिया है।"
      ]
  },
  {
      "id": "tt203",
      "chapterId": "tt_12_fits_grinding",
      "year": 1,
      "subject": "TT",
      "topic": "Gauges",
      "examTag": "NCVT CBT Pattern • NIMI QB",
      "examYear": "2023 CBT",
      "q": "6 mm से 12 mm जैसे बहुत छोटे ब्लाइंड होल या स्लॉट का आंतरिक व्यास अप्रत्यक्ष (Indirect) रूप से मापने हेतु किस गेज का उपयोग करते हैं?",
      "options": [
          "Snap Gauge",
          "Small Hole Gauge",
          "Screw Pitch Gauge",
          "Plain Ring Gauge"
      ],
      "ans": 1,
      "hint": "Telescopic Gauge 8–150 mm के लिए होता है; उससे छोटे होल (3.2–12.7 mm) के लिए Split-Ball वाला गेज चुनें।",
      "exp": "Small Hole Gauge (3.2–12.7 mm रेंज) में स्प्लिट बॉल सिरा होता है जिसे होल में फैलाकर बाहर निकालते हैं और Outside Micrometer से साइज पढ़ते हैं।",
      "wrongReasons": [
          "Snap Gauge बाहरी व्यास (शाफ्ट) की Limit जाँचने का Go/No-Go गेज है।",
          "सही: Small Hole Gauge छोटे सुराखों की अप्रत्यक्ष माप लेता है जिसे Micrometer पर पढ़ते हैं।",
          "Screw Pitch Gauge केवल थ्रेड की पिच जाँचने के काम आता है।",
          "Plain Ring Gauge बाहरी बेलनाकार शाफ्ट की जाँच करता है।"
      ]
  },
  {
      "id": "tt204",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "Lathe Machine का Bed Close-grained Grey Cast Iron से क्यों बनाया जाता है?",
      "options": [
          "यह सबसे हल्का और सस्ता होता है",
          "इसमें उच्च Compressive Strength होती है और यह कंपन (Vibration) सोखता है",
          "इसे बिना मशीनिंग किए मोड़ा जा सकता है",
          "यह विद्युत का सबसे अच्छा सुचालक है"
      ],
      "ans": 1,
      "hint": "कास्ट आयरन में ग्रेफाइट फ्लेक्स होते हैं जो मशीन के झटके व कंपन को दबाते हैं।",
      "exp": "Grey Cast Iron में उच्च Compressive Strength, उत्तम Wear Resistance (स्व-स्नेहन ग्रेफाइट) और Vibration Damping गुण होते हैं।",
      "wrongReasons": [
          "Cast Iron भारी होता है ताकि मशीन स्थिर रहे, हल्का नहीं।",
          "सही: उच्च संपीड़न सामर्थ्य और कंपन सोखने की क्षमता के कारण Cast Iron बेड के लिए सर्वोत्तम है।",
          "Cast Iron भंगुर होता है, इसे मोड़ा नहीं जा सकता और बेड-वेज़ को सटीक ग्राइंड/स्क्रैप किया जाता है।",
          "विद्युत चालकता का लेथ बेड के चयन से कोई संबंध नहीं है।"
      ]
  },
  {
      "id": "tt205",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "Centre Lathe में Lead Screw पर किस प्रकार की थ्रेड बनी होती है और क्यों?",
      "options": [
          "V-Thread (60°) — उच्च घर्षण के लिए",
          "Buttress Thread — केवल एक दिशा में दबाव के लिए",
          "Acme Thread (29°/30°) — Half-nut को आसानी से एंगेज/डिसएंगेज करने के लिए",
          "Whitworth Thread (55°) — पानी रिसाव रोकने के लिए"
      ],
      "ans": 2,
      "hint": "Square थ्रेड की तुलना में इसके तिरछे फ्लैंक Half-nut से आसानी से जुड़ते व अलग होते हैं।",
      "exp": "Lead Screw पर Acme Thread (29° या Metric 30°) होती है क्योंकि यह ताकतवर होने के साथ Split/Half-nut को आसानी से जोड़ने-छोड़ने देती है।",
      "wrongReasons": [
          "V-Thread फास्टनिंग (नट-बोल्ट) के लिए होती है, पॉवर ट्रांसमिशन व हाफ-नट के लिए नहीं।",
          "Buttress केवल एक दिशा में भार उठाती है, जबकि कैरिज को दोनों ओर चलाना होता है।",
          "सही: Acme Thread (29°/30°) Half-nut engagement के लिए सर्वाधिक उपयुक्त है।",
          "Whitworth (BSW) सामान्य फास्टनिंग थ्रेड है, लेथ लीड स्क्रू के लिए नहीं।"
      ]
  },
  {
      "id": "tt206",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe",
      "examTag": "NCVT CBT Pattern • NIMI QB",
      "examYear": "2023 CBT",
      "q": "एक लंबे पतले शाफ्ट (300 mm लंबाई) के पूरे हिस्से पर नहीं बल्कि 150 mm लंबाई में D=42 mm से d=36 mm का टेपर काटना है। Tailstock Set-over कितना होगा?",
      "options": [
          "3 mm",
          "6 mm",
          "12 mm",
          "1.5 mm"
      ],
      "ans": 1,
      "hint": "Offset = [(D − d) / 2] × (Total Length / Taper Length)।",
      "exp": "Set-over = [(42 − 36)/2] × (300/150) = 3 × 2 = 6 mm। यदि पूरे शाफ्ट पर टेपर होता तो Set-over केवल (D−d)/2 = 3 mm होता।",
      "wrongReasons": [
          "3 mm तब होता जब टेपर पूरे 300 mm शाफ्ट पर होता; यहाँ टेपर लंबाई आधी (150 mm) है।",
          "सही: [(42−36)/2] × (300/150) = 3 × 2 = 6 mm।",
          "12 mm में (D−d) को 2 से भाग देना छूट गया है।",
          "1.5 mm गणना में अनुपात उल्टा (150/300) करने की गलती है।"
      ]
  },
  {
      "id": "tt207",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe",
      "examTag": "NCVT CBT Repeated • Numerical",
      "examYear": "2024 CBT",
      "q": "5 mm पिच वाली Lead Screw के साथ एक लेथ पर 1.5 mm पिच का थ्रेड काटने के लिए Change Gear Ratio (Driver / Driven) क्या होगा?",
      "options": [
          "100 / 30",
          "30 / 100",
          "50 / 150",
          "20 / 80"
      ],
      "ans": 1,
      "hint": "DR / DN = Lead of Work / Lead of Lead Screw।",
      "exp": "DR / DN = 1.5 / 5 = 3 / 10 = (3 × 10) / (10 × 10) = 30 (Driver) / 100 (Driven)।",
      "wrongReasons": [
          "100 / 30 में Driver और Driven उलट गए हैं — इससे 16.67 mm पिच कटेगी!",
          "सही: 1.5 / 5 = 3/10 = 30 Driver / 100 Driven।",
          "50 / 150 का अनुपात 1/3 है (1.67 mm पिच), 1.5 mm नहीं।",
          "20 / 80 का अनुपात 1/4 है (1.25 mm पिच)।"
      ]
  },
  {
      "id": "tt208",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "लेथ पर Knurling ऑपरेशन के संबंध में कौन-सा कथन बिल्कुल सही है?",
      "options": [
          "यह एक हाई-स्पीड चिप-कटिंग क्रिया है",
          "यह Pressing/Forming क्रिया है जिसे टर्निंग की 1/3 गति व भरपूर कूलैंट के साथ करते हैं",
          "इसमें जॉब का बाहरी व्यास हमेशा घटता है",
          "इसे बिना टेलस्टॉक सहारे के बहुत पतले शाफ्ट पर तेज RPM पर करना चाहिए"
      ],
      "ans": 1,
      "hint": "Knurling धातु काटती नहीं बल्कि दबाव से पैटर्न उभारती है।",
      "exp": "Knurling एक Forming (Pressing) ऑपरेशन है जिसमें धातु कटती नहीं बल्कि उभरती है; इसे धीमी गति (टर्निंग की ~1/3) और भरपूर कूलैंट के साथ किया जाता है।",
      "wrongReasons": [
          "Knurling में कोई चिप नहीं कटती और न ही इसे हाई-स्पीड पर करते हैं।",
          "सही: यह Pressing क्रिया है, 1/3 टर्निंग स्पीड व कूलैंट के साथ की जाती है।",
          "Knurling से सतह उभरने के कारण बाहरी व्यास थोड़ा बढ़ता है, घटता नहीं।",
          "भारी दबाव के कारण पतले जॉब को Tailstock से सहारा देना आवश्यक है और RPM धीमा रखते हैं।"
      ]
  },
  {
      "id": "tt209",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Lathe Tool",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2023 CBT",
      "q": "Brass (पीतल) की टर्निंग करते समय सिंगल-पॉइंट टूल पर कितना Rake Angle रखा जाता है ताकि टूल धातु में खुद अंदर न घुस (Dig in) जाए?",
      "options": [
          "+20° Positive Rake",
          "0° (Zero Rake Angle)",
          "−15° Negative Rake",
          "45° Clearance Angle"
      ],
      "ans": 1,
      "hint": "पीतल भंगुर/मध्यम धातु है जिस पर Positive Rake देने से टूल चिपककर अंदर खिंच जाता है।",
      "exp": "Brass के लिए 0° Rake Angle (और Aluminium के लिए +15° से +20° Positive Rake) रखा जाता है ताकि टूल की नोक जॉब में Dig in न करे।",
      "wrongReasons": [
          "+20° Positive Rake Aluminium जैसी नरम व लचीली धातु के लिए होता है।",
          "सही: Brass की टर्निंग में Digging रोकने हेतु 0° Rake Angle देते हैं।",
          "Negative Rake कठोर स्टील पर Carbide टूल्स में धार मजबूत रखने हेतु देते हैं।",
          "45° Clearance रखने से कटिंग एज कागज़ जैसी कमजोर होकर तुरंत टूट जाएगी।"
      ]
  },
  {
      "id": "tt210",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Fasteners & Bearings",
      "examTag": "NCVT CBT Pattern • NIMI QB",
      "examYear": "2024 CBT",
      "q": "टेपर शाफ्ट पर पुल्ली या क्रैंक को सटीकता से जोड़ने के लिए प्रयुक्त अर्ध-वृत्ताकार (Half-moon) चाबी और Taper Pin का मानक टेपर क्या होता है?",
      "options": [
          "Feather Key — 1:20 टेपर",
          "Woodruff Key — 1:50 टेपर",
          "Gib-head Key — 1:10 टेपर",
          "Sunk Key — 1:100 टेपर"
      ],
      "ans": 1,
      "hint": "Half-moon आकार वाली चाबी का नाम Woodruff है और पिन का टेपर 1:50 होता है।",
      "exp": "Woodruff Key अर्ध-वृत्ताकार होती है जो टेपर शाफ्ट में खुद एडजस्ट हो जाती है; मानक Taper Pin का टेपर 1:50 (जबकि Keyway का 1:100) होता है।",
      "wrongReasons": [
          "Feather Key आयताकार व समानांतर होती है, अर्ध-वृत्ताकार नहीं; 1:20 Morse taper के करीब है।",
          "सही: Woodruff Key (अर्ध-वृत्ताकार) और Taper Pin का मानक टेपर 1:50 होता है।",
          "Gib-head Key में बाहर निकालने के लिए सिर बना होता है और उसका टेपर 1:100 होता है।",
          "Sunk Key आयताकार होती है; 1:100 चाबी का टेपर है, पिन का नहीं।"
      ]
  },
  {
      "id": "tt211",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Maintenance",
      "examTag": "NCVT CBT Repeated • NIMI QB",
      "examYear": "2024 CBT",
      "q": "BIS मानक के अनुसार मशीनों पर छपे Daily, Weekly और Monthly स्नेहन (Lubrication) के प्रतीक क्रमशः क्या होते हैं?",
      "options": [
          "वर्ग (□), वृत्त (○), त्रिभुज (△)",
          "वृत्त (○), त्रिभुज (△), वर्ग (□)",
          "त्रिभुज (△), वर्ग (□), वृत्त (○)",
          "षट्भुज, तारा, वृत्त"
      ],
      "ans": 1,
      "hint": "भुजाओं की संख्या से याद रखें: 0 कोने (Circle = Daily), 3 कोने (Triangle = Weekly), 4 कोने (Square = Monthly)!",
      "exp": "BIS के अनुसार Daily = वृत्त (Circle ○), Weekly = त्रिभुज (Triangle △), और Monthly = वर्ग (Square □) होता है।",
      "wrongReasons": [
          "वर्ग (□) Monthly के लिए और वृत्त (○) Daily के लिए होता है — यहाँ क्रम गलत है।",
          "सही: Daily = Circle (○), Weekly = Triangle (△), Monthly = Square (□)।",
          "त्रिभुज (△) Weekly का प्रतीक है, Daily का नहीं।",
          "षट्भुज और तारा BIS स्नेहन अंतराल के मानक प्रतीक नहीं हैं।"
      ]
  },
  {
      "id": "tt212",
      "chapterId": "tt_13_lathe_maint",
      "year": 1,
      "subject": "TT",
      "topic": "Maintenance",
      "examTag": "NCVT CBT Pattern • Numerical",
      "examYear": "2023 CBT",
      "q": "एक लेथ पर L = 120 mm लंबाई में f = 0.25 mm/rev फीड तथा N = 400 RPM पर एक कट लगाने में कितना Machining Time लगेगा?",
      "options": [
          "0.8 मिनट",
          "1.2 मिनट",
          "2.4 मिनट",
          "3.0 मिनट"
      ],
      "ans": 1,
      "hint": "Machining Time T = L / (f × N)।",
      "exp": "T = 120 / (0.25 × 400) = 120 / 100 = 1.2 मिनट।",
      "wrongReasons": [
          "0.8 मिनट गणना की त्रुटि है (120 / 150)।",
          "सही: T = 120 / (0.25 × 400) = 120 / 100 = 1.2 मिनट।",
          "2.4 मिनट तब होता जब 2 कट लगाए जाते या f = 0.125 mm/rev होता।",
          "3.0 मिनट तब आता जब N = 160 RPM या L = 300 mm होता।"
      ]
  }
];
