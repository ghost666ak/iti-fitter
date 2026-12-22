// Trade Theory Part 2: Remaining Year 1 Modules (Exam High-Yield & Complete)

window.ITI_NOTES = window.ITI_NOTES || {};

window.ITI_NOTES["tt_6_marking"] = {
  id: "tt_6_marking",
  subject: "Trade Theory (TT)",
  title: "6. Marking & Angular Measuring Tools (मार्किंग व कोणीय यंत्र)",
  summary: "Surface Plate, Scriber, Punches (30°/60°/90°), Try Square, V-Block, Vernier Height Gauge, Bevel Protractor व Sine Bar.",
  sections: [
    {
      heading: "6.1 प्रमुख मार्किंग टूल्स (Marking Tools — Exam Favourite Angles!)",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/marking_tools.jpg", "चित्र: प्रमुख मार्किंग एवं लेआउट टूल्स (Try Square, Scriber, Punches, V-Block, Surface Plate)")}
        <div class="table-wrap">
          <table>
            <thead><tr><th>टूल का नाम</th><th>धातु (Material)</th><th>मुख्य कोण / विशेष तथ्य</th></tr></thead>
            <tbody>
              <tr><td><strong>Surface Plate (सरफेस प्लेट)</strong></td><td>Close-grained Cast Iron या Granite</td><td>जॉब की समतलता (Flatness) जाँचने व मार्किंग का आधार (Datum)। ग्रेनाइट में जंग नहीं लगता और खरोंच का असर नहीं होता।</td></tr>
              <tr><td><strong>Scriber (स्क्राइबर)</strong></td><td>High Carbon Steel (HCS)</td><td>धातु पर बारीक रेखाएँ खींचने (जैसे पेंसिल) हेतु। सिरा <strong>12° से 15°</strong> कोण पर ग्राइंड होता है।</td></tr>
              <tr><td><strong>Prick Punch (प्रिक पंच)</strong></td><td>HCS</td><td><strong>30° या 60° कोण</strong> — मार्किंग लाइनों पर हल्के गवाह निशान (Witness marks) लगाने हेतु (30° डिवाइडर पॉइंट बैठाने के लिए)।</td></tr>
              <tr><td><strong>Dot Punch (डॉट पंच)</strong></td><td>HCS</td><td><strong>60° कोण</strong> — स्थायी गवाह निशान (Witness marks) बनाने हेतु।</td></tr>
              <tr><td><strong>Centre Punch (सेंटर पंच)</strong></td><td>HCS</td><td><strong>90° कोण</strong> — ड्रिलिंग से पहले ड्रिल बिट को बैठने के लिए चौड़ा गहरा निशान बनाने हेतु।</td></tr>
              <tr><td><strong>Try Square (ट्राई स्क्वायर)</strong></td><td>Stock: Cast Iron/Mild Steel, Blade: Hardened Steel</td><td><strong>90° समकोणता (Squareness)</strong> व <strong>समतलता (Flatness)</strong> जाँचने हेतु। साइज Blade की लंबाई से।</td></tr>
              <tr><td><strong>V-Block & U-Clamp</strong></td><td>Cast Iron / Hardened Steel</td><td>गोल (Cylindrical) जॉब को मार्किंग या ड्रिलिंग के लिए सहारा देने हेतु (V-ग्रूव कोण = <strong>90°</strong>)।</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout exam">
          <div class="callout-title">🎯 रटने वाले मार्किंग मीडिया (Marking Media)</div>
          <ul>
            <li><strong>Whitewash (Chalk powder + Water/Spirit):</strong> रफ फोर्जिंग व कास्टिंग पर।</li>
            <li><strong>Prussian Blue:</strong> फाइल या मशीन की हुई चमकदार सतह पर (सूखने में समय लेता है, बहुत स्पष्ट)।</li>
            <li><strong>Copper Sulphate (CuSO₄):</strong> फाइल/मशीन सतह पर (जहरीला — सावधानी जरूरी)।</li>
            <li><strong>Cellulose Lacquer:</strong> जल्दी सूखने वाला, विभिन्न रंगों में।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "6.2 ऊँचाई व कोणीय मापन यंत्र (Height & Angular Instruments)",
      html: `
        <ul>
          <li><strong>Vernier Height Gauge:</strong> Surface Plate पर रखकर सटीक ऊँचाई मापने व मार्किंग हेतु। <strong>Least Count = 0.02 mm</strong> (Offset scriber के साथ)।</li>
          <li><strong>Universal Surface Gauge (Scribing Block):</strong> मार्किंग करने, खराद (Lathe) पर जॉब को सेंटर करने और समानांतरता जाँचने हेतु (इसमें 2 Guide Pins होते हैं)।</li>
          <li><strong>Vernier Bevel Protractor:</strong> सटीक कोणीय (Angular) माप हेतु। <strong>Least Count = 5 मिनट (5')</strong> जहाँ <code>1° = 60'</code>। (इसमें 23° को 12 भागों में बाँटा जाता है)।</li>
          <li><strong>Sine Bar:</strong> बहुत उच्च कोणीय सटीकता (1 मिनट तक) के लिए — <strong>Trigonometry (sin θ = Height / Length)</strong> सिद्धांत पर Slip Gauges के साथ काम करता है। (सामान्य लंबाई: 100, 200, 250 mm)।</li>
          <li><strong>Dial Test Indicator (DTI):</strong> सतह की Flatness, Run-out व Concentricity (0.01 mm या 0.001 mm) जाँचने का यंत्र (Plunger या Lever type)।</li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_7_basic_fitting"] = {
  id: "tt_7_basic_fitting",
  subject: "Trade Theory (TT)",
  title: "7. Basic Fitting (Bench Vice, Files, Hacksaw, Chisel, Hammer)",
  summary: "फिटर की रीढ़: Bench Vice ऊँचाई, File के Cut/Grade व Pinning, Hacksaw Blade TPI/Pitch, Chisel कोण व Hammers।",
  sections: [
    {
      heading: "7.1 Bench Vice (बेंच वाइस — Job Holding)",
      html: `
        <ul>
          <li><strong>धातु:</strong> Body = <strong>Cast Iron</strong>; Jaw Plates = Tool Steel (Hardened & serrated); Spindle = Mild Steel (<strong>Square या Acme thread</strong>); Box Nut = Phosphor Bronze/Cast Iron।</li>
          <li><strong>साइज:</strong> जबड़ों की चौड़ाई (Width of Jaws — जैसे 100 mm, 125 mm, 150 mm)।</li>
          <li><strong>फिट करने की ऊँचाई:</strong> कारीगर की <strong>कोहनी की ऊँचाई (Elbow height — ~106 cm)</strong>।</li>
          <li><strong>Soft Jaws (Aluminium/Copper):</strong> तैयार (Finished) सतह को दाग से बचाने के लिए।</li>
        </ul>
      `
    },
    {
      heading: "7.2 File (रेती) — Cuts, Grades, Shapes & Pinning",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/basic_fitting_tools.jpg", "चित्र: बेसिक फिटिंग हैंड टूल्स (File, Hacksaw, Cold Chisels, Ball Peen Hammer)")}
        <p><strong>धातु:</strong> High Carbon Steel (HCS) या Cast Steel (Tang को छोड़कर पूरा भाग Hardened & Tempered होता है)। <strong>साइज:</strong> Tip/Point से Heel तक की लंबाई।</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>आधार</th><th>प्रकार</th><th>मुख्य उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Cut (दाँते)</strong></td><td>Single Cut (60°), Double Cut (70° & 51°), Rasp Cut, Curved Cut</td><td>Single = एल्युमिनियम/पीतल फिनिशिंग; Double = स्टील की तेज कटाई; <strong>Rasp = लकड़ी/चमड़ा</strong>।</td></tr>
              <tr><td><strong>Grade (खुरदरापन)</strong></td><td>Rough, Bastard, Second Cut, Smooth, Dead Smooth</td><td>Bastard = भारी धातु हटाना; Smooth/Dead Smooth = उच्च फिनिशिंग।</td></tr>
              <tr><td><strong>Shape (आकार)</strong></td><td>Flat, Hand (Safe Edge), Square, Round, Half-Round, Triangular (60°), Knife-Edge</td><td><strong>Hand File (Safe Edge):</strong> 90° कोने के पास दूसरे हिस्से को बिना नुकसान पहुंचाए फाइलिंग हेतु।</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <div class="callout-title">🎯 Exam Notes: Pinning of File & Convexity</div>
          <ul>
            <li><strong>Pinning of File:</strong> फाइलिंग के समय नरम धातु के कण रेती के दाँतों में फँस जाना (इससे सतह पर खरोंच आती है)। इसे साफ करने के लिए <strong>File Card (वायर ब्रश)</strong> या पीतल/ताँबे की पट्टी उपयोग होती है।</li>
            <li><strong>Convexity of File:</strong> रेती का बीच से हल्का उभरा होना (फ्लैट सतह फाइल करने में आसानी के लिए)।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "7.3 Hacksaw, Chisel (छेनी) व Hammer (हथौड़ा)",
      html: `
        <ul>
          <li><strong>Hacksaw Blade:</strong> High Carbon Steel या High Speed Steel (HSS)। लंबाई दोनों पिन होल्स के केंद्र के बीच मापी जाती है (250 mm, 300 mm)।</li>
          <li><strong>Blade Pitch (मोस्ट इंपोर्टेंट!):</strong>
            <ul>
              <li><strong>Coarse (1.8 mm / 14 TPI):</strong> नरम धातु (पीतल, ताँबा, हल्का स्टील) व मोटे सेक्शन।</li>
              <li><strong>Medium (1.4 mm / 18 TPI):</strong> टूल स्टील, हाई कार्बन स्टील।</li>
              <li><strong>Fine (1.0 mm / 24 TPI):</strong> पतली पाइप, ट्यूब, कंड्यूट।</li>
              <li><strong>Very Fine (0.8 mm / 32 TPI):</strong> बहुत पतली चादर (Sheet metal)।</li>
            </ul>
            <em>नियम: काटते समय कम से कम 2 से 3 दाँते जॉब पर एक साथ टिकने चाहिए; गति = 40–50 strokes/min; दबाव सिर्फ <strong>Forward stroke</strong> में!</em>
          </li>
          <li><strong>Chisel (छेनी — Cold Chisel):</strong> Flat, Cross-cut (की-वे काटने हेतु), Half-round (तेल की नाली/grooves हेतु), Diamond point (V-ग्रूव व कोने साफ करने हेतु)। <strong>Point Angles:</strong> Aluminium = <strong>30°</strong>, Brass/Copper = <strong>45°–50°</strong>, Mild Steel = <strong>55°</strong>, Cast Iron = <strong>60°</strong>, High Carbon Steel = <strong>65°</strong>।</li>
          <li><strong>Hammer:</strong> Drop-forged Carbon Steel; वजन और Peen के आकार से पहचान: <strong>Ball Peen</strong> (रिवेटिंग हेतु), <strong>Cross Peen</strong> (एक दिशा में धातु फैलाने हेतु), <strong>Straight Peen</strong> (स्लॉट/चैनल में), <strong>Mallet</strong> (लकड़ी/नायलॉन — शीट मेटल हेतु)।</li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_8_materials"] = {
  id: "tt_8_materials",
  subject: "Trade Theory (TT)",
  title: "8. Engineering Materials & Heat Treatment (धातुएँ व ऊष्मा उपचार)",
  summary: "Ferrous व Non-Ferrous धातुएँ, Carbon Steel, HSS (18-4-1), Brass/Bronze व Annealing, Hardening, Tempering.",
  sections: [
    {
      heading: "8.1 लौह धातुएँ (Ferrous Metals) — जिनमें लोहा मुख्य हो",
      html: `
        <div class="table-wrap">
          <table>
            <thead><tr><th>धातु</th><th>कार्बन % व भट्टी</th><th>विशेष गुण व उपयोग</th></tr></thead>
            <tbody>
              <tr><td><strong>Pig Iron (कच्चा लोहा)</strong></td><td>3%–4% कार्बन (Blast Furnace)</td><td>लौह अयस्क (Haematite/Magnetite) से बना पहला अशुद्ध उत्पाद।</td></tr>
              <tr><td><strong>Cast Iron (ढलवाँ लोहा)</strong></td><td>2%–4.5% कार्बन (Cupola Furnace)</td><td>भंगुर (Brittle), अच्छी Compressive strength। मशीन बेड, सरफेस प्लेट, बेंच वाइस बॉडी।</td></tr>
              <tr><td><strong>Wrought Iron (पिटवाँ लोहा)</strong></td><td>&lt;0.1% कार्बन (Puddling Furnace)</td><td><strong>सबसे शुद्ध लोहा (99.8%)</strong>, बहुत तन्य (Malleable/Ductile), जंगरोधी — चेन, हुक।</td></tr>
              <tr><td><strong>Low Carbon / Mild Steel</strong></td><td>0.05% – 0.30% कार्बन</td><td>आसानी से वेल्ड व मोड़ा जा सकता है — नट-बोल्ट, चादर, स्ट्रक्चर।</td></tr>
              <tr><td><strong>Medium Carbon Steel</strong></td><td>0.30% – 0.70% कार्बन</td><td>मजबूत — एक्सल, शाफ्ट, गियर, स्पैनर।</td></tr>
              <tr><td><strong>High Carbon Steel (HCS)</strong></td><td>0.70% – 1.50% कार्बन</td><td>बहुत कठोर — फाइल, छेनी, ड्रिल, पंच, हैमर।</td></tr>
              <tr><td><strong>High Speed Steel (HSS)</strong></td><td><strong>18-4-1</strong> (18% Tungsten, 4% Chromium, 1% Vanadium)</td><td>लाल गर्म होने पर भी कठोरता नहीं खोता (Red Hardness) — ड्रिल, लेथ कटिंग टूल।</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      heading: "8.2 अलौह धातुएँ (Non-Ferrous) व ऊष्मा उपचार (Heat Treatment)",
      html: `
        <ul>
          <li><strong>Brass (पीतल):</strong> <strong>Copper + Zinc (Cu + Zn)</strong> — जंगरोधी, अच्छी मशीनिंग।</li>
          <li><strong>Bronze (काँसा):</strong> <strong>Copper + Tin (Cu + Sn)</strong> — बुश बेयरिंग, वर्म व्हील।</li>
          <li><strong>Gun Metal:</strong> 88% Cu + 10% Sn + 2% Zn (वाल्व, बेयरिंग)।</li>
          <li><strong>Babbitt Metal (White Metal):</strong> Tin/Lead आधारित — बेयरिंग लाइनिंग हेतु।</li>
          <li><strong>Duralumin:</strong> Aluminium + Copper + Mg + Mn (हल्का व मजबूत — हवाई जहाज)।</li>
        </ul>
        <div class="callout exam">
          <div class="callout-title">🎯 Heat Treatment (ऊष्मा उपचार) के 4 मुख्य प्रोसेस</div>
          <ol>
            <li><strong>Annealing:</strong> स्टील को नरम (Soft) व मशीनिंग योग्य बनाने के लिए (भट्टी के अंदर <em>बहुत धीरे</em> ठंडा करना)।</li>
            <li><strong>Normalizing:</strong> ग्रेन स्ट्रक्चर सुधारने व आंतरिक तनाव (Internal stress) हटाने हेतु (<em>शांत हवा</em> में ठंडा करना)।</li>
            <li><strong>Hardening:</strong> कठोरता व घिसाव प्रतिरोध बढ़ाने हेतु (पानी या तेल में <em>तेजी से ठंडा / Quenching</em> करना)।</li>
            <li><strong>Tempering:</strong> हार्डनिंग के बाद आई भंगुरता (Brittleness) कम करके Toughness बढ़ाने हेतु (पुनः कम तापमान पर गर्म करके ठंडा करना)।</li>
          </ol>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_9_sheet_metal"] = {
  id: "tt_9_sheet_metal",
  subject: "Trade Theory (TT)",
  title: "9. Sheet Metal, Riveting, Soldering & Brazing",
  summary: "SWG नियम, Snips, Stakes, Rivet प्रकार व Pitch/Margin, Soft Solder vs Brazing Spelter.",
  sections: [
    {
      heading: "9.1 Sheet Metal Tools & SWG",
      html: `
        <ul>
          <li><strong>SWG (Standard Wire Gauge):</strong> शीट की मोटाई मापने हेतु। <strong>नियम:</strong> <em>SWG नंबर जितना बड़ा होगा, शीट उतनी ही पतली होगी</em> (जैसे 20 SWG, 10 SWG से पतली होती है)।</li>
          <li><strong>Snips (कैंची):</strong> Straight Snip (सीधी कटाई) व Bent Snip (घुमावदार/गोलाई कटाई)।</li>
          <li><strong>Stakes (स्टेक्स):</strong> शीट को मोड़ने व आकार देने के लिए सपोर्ट (जैसे Funnel Stake, Hatchet Stake, Bick Iron, Half-moon Stake)।</li>
          <li><strong>Groover:</strong> लॉक्ड सीम (Locked Seam) को दबाकर लॉक करने का टूल।</li>
          <li><strong>Hem & Seam:</strong> किनारे को मोड़कर मजबूत व सुरक्षित बनाना <strong>Hem</strong> (Single/Double/Wired edge), दो शीटों को जोड़ना <strong>Seam</strong>।</li>
        </ul>
      `
    },
    {
      heading: "9.2 Riveting, Soldering & Brazing (Exam Comparison)",
      html: `
        <ul>
          <li><strong>Riveting:</strong> अर्ध-स्थायी (Semi-permanent) फास्टनर (Mild steel, Copper, Aluminium)।</li>
          <li><strong>Rivet हेड प्रकार:</strong> Snap/Button head (सामान्य कार्य), Pan head (भारी काम), Countersunk head (सपाट सतह हेतु), Flat head।</li>
          <li><strong>Riveting दूरी सूत्र:</strong> किनारे से होल के केंद्र की दूरी (<strong>Margin</strong>) = <code>1.5 × d</code>; दो रिवेट के बीच दूरी (<strong>Pitch</strong>) = <code>3 × d</code> (जहाँ d = रिवेट व्यास)। <strong>Rivet Set</strong> व <strong>Dolly</strong> का उपयोग हेड बनाने/सहारा देने में होता है।</li>
        </ul>
        <div class="table-wrap">
          <table>
            <thead><tr><th>अंतर का आधार</th><th>Soldering (टांका लगाना)</th><th>Brazing (ब्रेज़िंग)</th></tr></thead>
            <tbody>
              <tr><td><strong>तापमान</strong></td><td>450°C से कम (~183°C–250°C)</td><td>450°C से अधिक (~600°C–900°C)</td></tr>
              <tr><td><strong>Filler Metal</strong></td><td><strong>Soft Solder (Lead + Tin)</strong></td><td><strong>Spelter (Copper + Zinc)</strong></td></tr>
              <tr><td><strong>मुख्य Flux</strong></td><td>Zinc Chloride (Muriatic acid), Rosin</td><td><strong>Borax (सुहागा)</strong></td></tr>
              <tr><td><strong>जोड़ की मजबूती</strong></td><td>कम (इलेक्ट्रिकल/हल्की शीट)</td><td>अधिक मजबूत (पाइप, साइकिल फ्रेम, टूल टिप)</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};

window.ITI_NOTES["tt_10_welding"] = {
  id: "tt_10_welding",
  subject: "Trade Theory (TT)",
  title: "10. Arc Welding & Gas Welding (वेल्डिंग तकनीक)",
  summary: "Oxy-Acetylene सिलेंडर रंग व थ्रेड, 3 ज्वालाएँ (Neutral/Carburizing/Oxidizing), Arc Polarity व वेल्डिंग दोष।",
  sections: [
    {
      heading: "10.1 Gas Welding (ऑक्सी-एसिटिलीन वेल्डिंग)",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/welding_flames_arc.jpg", "चित्र: ऑक्सी-एसिटिलीन ज्वालाएँ व आर्क वेल्डिंग सेटअप")}
        ${window.ITI_DIAGRAMS.oxy_flames}
        <div class="callout exam">
          <div class="callout-title">🎯 सिलेंडर पहचान (100% Exam Question!)</div>
          <ul>
            <li><strong>Oxygen Cylinder:</strong> रंग = <strong>काला (Black)</strong>, वाल्व थ्रेड = <strong>Right-Hand Thread</strong>।</li>
            <li><strong>Acetylene Cylinder:</strong> रंग = <strong>मैरून (Maroon)</strong>, वाल्व थ्रेड = <strong>Left-Hand Thread</strong> (नट पर खाँचा/कट बना होता है ताकि गलती से ऑक्सीजन में न लगे!)। यह एसीटोन में घुली रहती है।</li>
            <li><strong>Calcium Carbide + Water → Acetylene Gas (C₂H₂)</strong>।</li>
            <li><strong>Flashback Arrestor:</strong> आग को सिलेंडर में वापस जाने से रोकता है।</li>
          </ul>
        </div>
      `
    },
    {
      heading: "10.2 Arc Welding, Polarity & Weld Defects",
      html: `
        <ul>
          <li><strong>तापमान:</strong> इलेक्ट्रिक आर्क का तापमान लगभग <strong>3600°C से 4000°C</strong>।</li>
          <li><strong>AC vs DC:</strong> AC ट्रांसफॉर्मर सस्ता, <strong>Arc Blow</strong> नहीं होता; DC में <strong>Polarity</strong> बदली जा सकती है और अलौह धातुएँ भी वेल्ड होती हैं।</li>
          <li><strong>DC Polarity:</strong>
            <ul>
              <li><strong>Straight Polarity (DCEN):</strong> Electrode (−), Workpiece (+) → 2/3 गर्मी वर्कपीस पर (मोटी प्लेट के लिए)।</li>
              <li><strong>Reverse Polarity (DCEP):</strong> Electrode (+), Workpiece (−) → 2/3 गर्मी इलेक्ट्रोड पर (पतली शीट व Non-ferrous)।</li>
            </ul>
          </li>
          <li><strong>Electrode Coating (Flux):</strong> आर्क को स्थिर रखती है, पिघली धातु को हवा से बचाकर <strong>Slag</strong> बनाती है (जिसे <strong>Chipping Hammer</strong> से हटाते हैं)।</li>
          <li><strong>मुख्य दोष (Defects):</strong> <em>Undercut</em> (अधिक करंट से किनारे पर गड्ढा), <em>Porosity</em> (गैस के बुलबुले/छेद), <em>Slag Inclusion</em> (स्लैग अंदर फँस जाना), <em>Spatter</em> (छींटे)।</li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_11_drilling_threads"] = {
  id: "tt_11_drilling_threads",
  subject: "Trade Theory (TT)",
  title: "11. Drilling, Reaming, Tapping & Screw Threads",
  summary: "Twist Drill कोण (118°), Cutting Speed सूत्र, Reamer, Hand Tap Set, Tap Drill Size (TDS = D - P) व Thread प्रकार।",
  sections: [
    {
      heading: "11.1 Drilling & Reaming",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/twist_drill.jpg", "चित्र: टेपर शैंक ट्विस्ट ड्रिल के भाग व कोण (118° Point Angle)")}
        ${window.ITI_DIAGRAMS.twist_drill}
        <ul>
          <li><strong>Twist Drill धातु:</strong> <strong>High Speed Steel (HSS)</strong> या High Carbon Steel।</li>
          <li><strong>Point Angle (लिप कोण):</strong> सामान्य Mild Steel के लिए = <strong>118°</strong>; कठोर स्टील = 135°–140°; नरम धातु (प्लास्टिक/ताँबा) = 90°–100°।</li>
          <li><strong>Lip Clearance Angle:</strong> <strong>8° से 12°</strong> (रगड़ रोकने हेतु)।</li>
          <li><strong>Morse Taper (MT):</strong> बड़े ड्रिल की टेपर शैंक (13 mm से ऊपर) को <strong>Drift</strong> की मदद से स्पिंडल से निकाला जाता है।</li>
          <li><strong>Reamer:</strong> पहले से ड्रिल किए हुए होल को सटीक साइज और चिकनी फिनिश देने का मल्टी-पॉइंट टूल (हमेशा <strong>Clockwise</strong> घुमाएँ — उल्टा कभी नहीं!)।</li>
        </ul>
        <div class="callout formula">
          <div class="callout-title">📐 Cutting Speed & RPM सूत्र</div>
          <code>V = (π × D × N) / 1000</code> (m/min) &nbsp;|&nbsp; <code>N = (V × 1000) / (π × D)</code> (RPM)<br/>
          जहाँ D = ड्रिल का व्यास (mm), N = स्पिंडल गति (RPM)।
        </div>
      `
    },
    {
      heading: "11.2 Tapping, Dieing & Screw Threads",
      html: `
        <ul>
          <li><strong>Tap (आंतरिक थ्रेड काटने हेतु):</strong> हैंड टैप 3 के सेट में आते हैं:
            <ol>
              <li><strong>Taper Tap (First):</strong> 6 से 10 थ्रेड चम्फर (शुरुआत करने हेतु)।</li>
              <li><strong>Intermediate / Second Tap:</strong> 3 से 4 थ्रेड चम्फर।</li>
              <li><strong>Bottoming / Plug Tap (Third):</strong> 1 से 2 थ्रेड चम्फर (Blind hole के तल तक थ्रेड काटने हेतु)।</li>
            </ol>
          </li>
          <li><strong>Tap Drill Size (TDS) फॉर्मूला:</strong>
            <ul>
              <li>सटीक मैट्रिक सूत्र: <code>TDS = Major Diameter (D) − Pitch (P)</code> (उदाहरण: <strong>M10 × 1.5</strong> के लिए <code>TDS = 10 − 1.5 = <strong>8.5 mm</strong></code>)</li>
              <li>अनुमानित सूत्र: <code>TDS = 0.8 × D</code> (या <code>D - 2d</code>)</li>
            </ul>
          </li>
          <li><strong>Die (बाहरी थ्रेड काटने हेतु):</strong> Split Die, Solid Die, Die Nut।</li>
          <li><strong>Thread Angles:</strong> Metric (ISO) = <strong>60°</strong>, BSW (British Standard Whitworth) = <strong>55°</strong>, BA = <strong>47.5°</strong>, Acme = <strong>29°</strong> (लेट लीड स्क्रू हेतु), Square = <strong>90°</strong> (स्क्रू जैक / भारी पावर ट्रांसमिशन हेतु), Buttress = <strong>45°</strong> (एक दिशा में भारी भार — बेंच वाइस)।</li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_12_fits_grinding"] = {
  id: "tt_12_fits_grinding",
  subject: "Trade Theory (TT)",
  title: "12. Grinding, Scraping, Limits, Fits & Gauges",
  summary: "Grinding Wheel कोड, Glazing/Loading/Dressing, Limits & Fits (Clearance/Transition/Interference) व Gauges.",
  sections: [
    {
      heading: "12.1 Grinding & Scraping",
      html: `
        <ul>
          <li><strong>Abrasives (अपघर्षक):</strong>
            <ul>
              <li><strong>Aluminium Oxide (Al₂O₃ / 'A'):</strong> High tensile strength धातुएँ (Steel, HSS)।</li>
              <li><strong>Silicon Carbide (SiC / 'C'):</strong> Low tensile strength व भंगुर धातुएँ (Cast Iron, Brass, Copper, Carbide)।</li>
            </ul>
          </li>
          <li><strong>Glazing vs Loading:</strong> कणों का चिकना होकर चमकना (<strong>Glazing</strong>); नरम धातु के कणों का व्हील के छिद्रों में फँसना (<strong>Loading</strong>)। इसे <strong>Diamond Dresser</strong> से हटाने की क्रिया <strong>Dressing</strong> कहलाती है।</li>
          <li><strong>Scraping:</strong> उच्च समतलता (High spots हटाकर) हेतु Flat, Half-round या Triangular Scraper + Prussian Blue का प्रयोग।</li>
        </ul>
      `
    },
    {
      heading: "12.2 Limits, Fits, Tolerance & Gauges",
      html: `
        ${window.ITI_DIAGRAMS.limits_fits}
        <ul>
          <li><strong>Interchangeability (परिवर्तनशीलता):</strong> बिना अतिरिक्त फाइलिंग/फिटिंग के किसी भी पुर्जे को दूसरे समान पुर्जे से बदल सकना।</li>
          <li><strong>Tolerance:</strong> Upper Limit − Lower Limit का अंतर (हमेशा धनात्मक होता है)।</li>
          <li><strong>Hole Basis System (H):</strong> जिसमें होल का साइज स्थिर रखकर शाफ्ट का साइज बदला जाता है (सबसे अधिक प्रचलित)।</li>
          <li><strong>प्रमुख Gauges:</strong>
            <ul>
              <li><strong>Feeler Gauge:</strong> दो मिलने वाले पुर्जों के बीच संकीर्ण गैप (Clearance) मापने हेतु।</li>
              <li><strong>Screw Pitch Gauge:</strong> थ्रेड की पिच (TPI/mm) जाँचने हेतु।</li>
              <li><strong>Radius / Fillet Gauge:</strong> आंतरिक व बाहरी गोलाई (Radius) जाँचने हेतु।</li>
              <li><strong>Go / No-Go Plug Gauge:</strong> होल की जांच (Go अंदर जाए, No-Go न जाए); <strong>Ring/Snap Gauge:</strong> शाफ्ट की जांच।</li>
              <li><strong>Slip Gauges (Johansson Gauges):</strong> सबसे सटीक मानक (Reference) गेज — इन्हें <strong>Wringing</strong> क्रिया से आपस में जोड़ा जाता है।</li>
            </ul>
          </li>
        </ul>
      `
    }
  ]
};

window.ITI_NOTES["tt_13_lathe_maint"] = {
  id: "tt_13_lathe_maint",
  subject: "Trade Theory (TT)",
  title: "13. Lathe Machine, Turning & Basic Maintenance",
  summary: "Centre Lathe के भाग, 3-Jaw vs 4-Jaw Chuck, Turning Operations, Taper सूत्र, व Preventive Maintenance.",
  sections: [
    {
      heading: "13.1 Centre Lathe के मुख्य भाग व Chuck",
      html: `
        ${window.ITI_DIAGRAMS.imgCard("images/diagrams/centre_lathe.jpg", "चित्र: सेंटर लेथ मशीन के भाग व 3-Jaw बनाम 4-Jaw चक")}
        <ul>
          <li><strong>साइज (Specification):</strong> (1) Centre Height, (2) दो केंद्रों के बीच की दूरी (Distance between centres), (3) Bed पर Swing व्यास।</li>
          <li><strong>मुख्य भाग:</strong> <strong>Bed</strong> (Close-grained Cast Iron — सभी भागों को सहारा), <strong>Headstock</strong> (स्पिंडल व गियर बॉक्स), <strong>Tailstock</strong> (लंबे जॉब को सहारा व ड्रिलिंग — Morse Taper), <strong>Carriage</strong> (Saddle, Cross Slide, Compound Rest, Tool Post, Apron), <strong>Lead Screw</strong> (थ्रेड काटने हेतु — Acme Thread)।</li>
          <li><strong>3-Jaw Chuck (Universal / Self-Centering):</strong> तीनों जबड़े एक साथ चलते हैं — गोल/षट्कोणीय नियमित जॉब के लिए तेज।</li>
          <li><strong>4-Jaw Chuck (Independent):</strong> चारों जबड़े अलग-अलग चलते हैं — अनियमित (Square/Irregular) जॉब व उच्च सटीकता (Trueing) के लिए।</li>
        </ul>
      `
    },
    {
      heading: "13.2 Turning Operations & Basic Maintenance",
      html: `
        <ul>
          <li><strong>Facing:</strong> जॉब के सिरे को समतल करना और लंबाई कम करना।</li>
          <li><strong>Plain / Step Turning:</strong> बेलनाकार व्यास कम करना / अलग-अलग व्यास के स्टेप बनाना।</li>
          <li><strong>Knurling:</strong> अच्छी पकड़ (Grip) के लिए सतह पर हीरे/सीधी रेखा का पैटर्न उभारना (धीमी गति पर, बिना कटिंग के — Pressing क्रिया)।</li>
          <li><strong>Chamfering:</strong> तीखे किनारों को 45° पर बेवेल करना।</li>
          <li><strong>Taper Formula:</strong> <code>tan(α/2) = (D − d) / (2 × L)</code> (जहाँ D = बड़ा व्यास, d = छोटा व्यास, L = टेपर लंबाई)।</li>
          <li><strong>Maintenance (रखरखाव):</strong>
            <ul>
              <li><strong>Preventive Maintenance:</strong> मशीन खराब होने से <em>पहले</em> नियमित निरीक्षण, सफाई व ऑयलिंग (ब्रेकडाउन रोकना)।</li>
              <li><strong>Breakdown Maintenance:</strong> मशीन खराब होने के <em>बाद</em> मरम्मत करना।</li>
              <li><strong>Lubrication:</strong> घर्षण व घिसाव कम करने हेतु (Oil, Grease, Graphite/Solid)।</li>
            </ul>
          </li>
        </ul>
      `
    }
  ]
};
