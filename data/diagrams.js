// Crisp inline SVG Diagrams for ITI Fitter Study Notes

window.ITI_DIAGRAMS = {
  imgCard: function (src, caption) {
    return `
      <div class="diagram-card">
        <img class="diagram-img" src="${src}" alt="${caption}" loading="lazy" onclick="window.openImageZoom && window.openImageZoom('${src}', '${caption.replace(/'/g, "\\'")}')" />
        <div class="diagram-caption">${caption}</div>
      </div>
    `;
  },

  safety_signs: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="5 Types of Safety Signs">
        <!-- 1. Prohibition -->
        <g transform="translate(75,70)">
          <circle r="44" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
          <line x1="-29" y1="-29" x2="29" y2="29" stroke="#dc2626" stroke-width="9"/>
          <text y="65" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">1. निषेध (Prohibition)</text>
          <text y="82" text-anchor="middle" font-size="11" fill="var(--danger)">Prefix: P | Red ≥ 35%</text>
        </g>
        <!-- 2. Warning -->
        <g transform="translate(225,70)">
          <polygon points="0,-45 45,35 -45,35" fill="#facc15" stroke="#111827" stroke-width="6" stroke-linejoin="round"/>
          <text y="18" text-anchor="middle" font-size="34" font-weight="900" fill="#111827">!</text>
          <text y="65" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">2. चेतावनी (Warning)</text>
          <text y="82" text-anchor="middle" font-size="11" fill="var(--accent)">Prefix: W | Yellow ≥ 50%</text>
        </g>
        <!-- 3. Mandatory -->
        <g transform="translate(380,70)">
          <circle r="44" fill="#2563eb"/>
          <rect x="-18" y="-12" width="36" height="16" rx="5" fill="#ffffff"/>
          <circle cx="-8" cy="-4" r="4" fill="#2563eb"/>
          <circle cx="8" cy="-4" r="4" fill="#2563eb"/>
          <path d="M-20,16 Q0,28 20,16" stroke="#ffffff" stroke-width="4" fill="none"/>
          <text y="65" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">3. अनिवार्य (Mandatory)</text>
          <text y="82" text-anchor="middle" font-size="11" fill="var(--primary)">Prefix: M | Blue ≥ 50%</text>
        </g>
        <!-- 4. Safe Condition -->
        <g transform="translate(535,70)">
          <rect x="-42" y="-42" width="84" height="84" rx="6" fill="#16a34a"/>
          <rect x="-10" y="-26" width="20" height="52" fill="#ffffff"/>
          <rect x="-26" y="-10" width="52" height="20" fill="#ffffff"/>
          <text y="65" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">4. सुरक्षित (Safe Cond.)</text>
          <text y="82" text-anchor="middle" font-size="11" fill="var(--success)">Prefix: E | Green ≥ 50%</text>
        </g>
        <!-- 5. Fire Equipment -->
        <g transform="translate(685,70)">
          <rect x="-42" y="-42" width="84" height="84" rx="6" fill="#dc2626"/>
          <rect x="-11" y="-14" width="22" height="36" rx="5" fill="#ffffff"/>
          <rect x="-5" y="-24" width="10" height="10" fill="#ffffff"/>
          <path d="M5,-22 L20,-14" stroke="#ffffff" stroke-width="4"/>
          <text y="65" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">5. अग्निशामक (Fire)</text>
          <text y="82" text-anchor="middle" font-size="11" fill="var(--danger)">Prefix: F | Red ≥ 50%</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 1: ISO 7010 एवं IS 9457 के अनुसार 5 मुख्य सुरक्षा संकेत (Safety Signs)</div>
    </div>
  `,

  vernier_caliper: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vernier Caliper Labelled Diagram">
        <!-- Main Beam -->
        <rect x="90" y="95" width="520" height="34" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
        <!-- Fixed Outside Jaw -->
        <path d="M90,95 L90,220 L118,175 L118,129 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <!-- Fixed Inside Jaw -->
        <path d="M90,95 L90,42 L114,68 L114,95 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <!-- Movable Slider + Vernier Scale -->
        <rect x="210" y="88" width="150" height="48" rx="3" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <!-- Movable Outside Jaw -->
        <path d="M210,136 L210,220 L238,175 L238,136 Z" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
        <!-- Movable Inside Jaw -->
        <path d="M210,88 L210,42 L234,68 L234,88 Z" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
        <!-- Locking Screw -->
        <rect x="278" y="72" width="16" height="16" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Thumb Roller -->
        <circle cx="342" cy="142" r="10" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Depth Rod -->
        <rect x="360" y="109" width="295" height="6" fill="#64748b" stroke="#334155" stroke-width="1"/>
        <!-- Main Scale Markings -->
        <line x1="125" y1="95" x2="125" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="150" y1="95" x2="150" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="175" y1="95" x2="175" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="200" y1="95" x2="200" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="400" y1="95" x2="400" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="450" y1="95" x2="450" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="500" y1="95" x2="500" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="550" y1="95" x2="550" y2="108" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Vernier Scale Window -->
        <rect x="220" y="114" width="120" height="16" fill="#fef3c7" stroke="#92400e" stroke-width="1"/>
        <text x="280" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Vernier Scale (0..50)</text>

        <!-- Labels -->
        <text x="155" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Inside Jaws (आंतरिक जबड़े)</text>
        <line x1="110" y1="48" x2="140" y2="38" stroke="currentColor" stroke-width="1.2"/>
        <line x1="215" y1="48" x2="180" y2="38" stroke="currentColor" stroke-width="1.2"/>

        <text x="286" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Locking Screw</text>
        <line x1="286" y1="72" x2="286" y2="57" stroke="currentColor" stroke-width="1.2"/>

        <text x="480" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Main Scale / Beam (मुख्य पैमाना)</text>
        <line x1="480" y1="95" x2="480" y2="78" stroke="currentColor" stroke-width="1.2"/>

        <text x="645" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Depth Rod</text>
        <line x1="645" y1="109" x2="645" y2="93" stroke="currentColor" stroke-width="1.2"/>

        <text x="165" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Outside Jaws (Fixed + Movable)</text>
        <text x="355" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Thumb Roller</text>
        <line x1="345" y1="152" x2="352" y2="162" stroke="currentColor" stroke-width="1.2"/>
      </svg>
      <div class="diagram-caption">चित्र 2: वर्नियर कैलीपर के मुख्य भाग (Vernier Caliper — LC = 0.02 mm)</div>
    </div>
  `,

  micrometer: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Outside Micrometer Diagram">
        <!-- C-Frame / U-Frame -->
        <path d="M120,105 C70,105 55,220 175,230 C295,240 315,155 315,120 L282,120 C282,150 262,202 178,196 C100,190 105,130 135,130 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Anvil -->
        <rect x="135" y="95" width="32" height="24" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <!-- Spindle -->
        <rect x="200" y="98" width="115" height="18" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <!-- Lock Nut -->
        <rect x="315" y="88" width="18" height="38" rx="3" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
        <!-- Sleeve / Barrel -->
        <rect x="333" y="85" width="150" height="44" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <!-- Datum Line -->
        <line x1="333" y1="107" x2="483" y2="107" stroke="#0f172a" stroke-width="2"/>
        <!-- 1mm upper ticks & 0.5mm lower ticks -->
        <g stroke="#0f172a" stroke-width="1.5">
          <line x1="345" y1="107" x2="345" y2="92"/>
          <line x1="358" y1="107" x2="358" y2="96"/>
          <line x1="371" y1="107" x2="371" y2="92"/>
          <line x1="384" y1="107" x2="384" y2="96"/>
          <line x1="397" y1="107" x2="397" y2="92"/>
          <line x1="410" y1="107" x2="410" y2="96"/>
          <line x1="423" y1="107" x2="423" y2="92"/>
          <!-- 0.5mm bottom ticks -->
          <line x1="351.5" y1="107" x2="351.5" y2="118"/>
          <line x1="364.5" y1="107" x2="364.5" y2="118"/>
          <line x1="377.5" y1="107" x2="377.5" y2="118"/>
          <line x1="390.5" y1="107" x2="390.5" y2="118"/>
          <line x1="403.5" y1="107" x2="403.5" y2="118"/>
        </g>
        <!-- Thimble -->
        <path d="M445,80 L470,74 L590,74 L590,140 L470,140 L445,134 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <!-- Thimble bevel markings -->
        <g stroke="#0f172a" stroke-width="1.3">
          <line x1="448" y1="90" x2="465" y2="90"/>
          <line x1="448" y1="99" x2="465" y2="99"/>
          <line x1="448" y1="107" x2="468" y2="107" stroke="#dc2626" stroke-width="2"/>
          <line x1="448" y1="115" x2="465" y2="115"/>
          <line x1="448" y1="124" x2="465" y2="124"/>
        </g>
        <text x="476" y="111" font-size="11" font-weight="700" fill="#dc2626">25</text>
        <text x="476" y="95" font-size="10" fill="#0f172a">30</text>
        <text x="476" y="127" font-size="10" fill="#0f172a">20</text>
        <!-- Knurled grip on Thimble -->
        <rect x="520" y="74" width="70" height="66" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <!-- Ratchet Stop -->
        <rect x="590" y="92" width="42" height="30" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2"/>

        <!-- Callout Labels -->
        <text x="145" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Anvil (एन्विल)</text>
        <line x1="150" y1="95" x2="145" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <text x="245" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Spindle (स्पिंडल)</text>
        <line x1="245" y1="98" x2="245" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <text x="324" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Lock Nut</text>
        <line x1="324" y1="88" x2="324" y2="48" stroke="currentColor" stroke-width="1.2"/>

        <text x="395" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Sleeve / Barrel</text>
        <line x1="395" y1="85" x2="395" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <text x="530" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Thimble (थिम्बल: 0–50)</text>
        <line x1="530" y1="74" x2="530" y2="48" stroke="currentColor" stroke-width="1.2"/>

        <text x="645" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Ratchet Stop</text>
        <line x1="615" y1="92" x2="640" y2="66" stroke="currentColor" stroke-width="1.2"/>

        <text x="175" y="255" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">U / C-Frame (Drop Forged Steel / Cast Iron)</text>
      </svg>
      <div class="diagram-caption">चित्र 3: आउटसाइड माइक्रोमीटर (Outside Micrometer — Pitch = 0.5 mm, Least Count = 0.01 mm)</div>
    </div>
  `,

  micrometer_principle: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Screw and Nut Working Principle and 25mm Standard Ranges">
        <!-- Left: Screw & Nut Mechanism -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="355" height="190" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="177" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">1. Screw &amp; Nut सिद्धांत (Lead &amp; Pitch)</text>
          <!-- Fixed Nut -->
          <rect x="130" y="48" width="90" height="72" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <text x="175" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Fixed Nut (Sleeve में स्थिर)</text>
          <!-- Spindle Screw with threads -->
          <rect x="35" y="68" width="235" height="32" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
          <!-- Thread zig-zags -->
          <path d="M55,68 L63,62 L71,68 L79,62 L87,68 L95,62 L103,68 L111,62 L119,68 M225,68 L233,62 L241,68 L249,62 L257,68" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M55,100 L63,106 L71,100 L79,106 L87,100 L95,106 L103,100 L111,106 L119,100 M225,100 L233,106 L241,100 L249,106 L257,100" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Pitch bracket -->
          <line x1="63" y1="54" x2="79" y2="54" stroke="#dc2626" stroke-width="2"/>
          <line x1="63" y1="50" x2="63" y2="60" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="79" y1="50" x2="79" y2="60" stroke="#dc2626" stroke-width="1.5"/>
          <text x="71" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Pitch = 0.5 mm</text>
          <!-- Rotation arrow on right -->
          <ellipse cx="295" cy="84" rx="16" ry="28" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <path d="M295,48 A26,26 0 0,1 317,76" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <polygon points="320,82 311,73 321,71" fill="#dc2626"/>
          <text x="295" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">1 चक्कर (50 भाग)</text>
          <!-- Linear arrow -->
          <line x1="42" y1="138" x2="115" y2="138" stroke="#15803d" stroke-width="2.5"/>
          <polygon points="34,138 45,132 45,144" fill="#15803d"/>
          <text x="177" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">1 पूरा चक्कर = 0.5 mm आगे | 1 भाग = 0.01 mm</text>
          <text x="177" y="177" text-anchor="middle" font-size="10.5" fill="#475569">(2 पूरे चक्कर = 1.00 mm स्पिंडल चाल)</text>
        </g>

        <!-- Right: 25 mm Standard Steps + Setting Piece -->
        <g transform="translate(385,15)">
          <rect x="0" y="0" width="340" height="190" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="170" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">2. 25 mm मानक रेंज व Setting Piece</text>
          <rect x="18" y="38" width="94" height="28" rx="4" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
          <text x="65" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0 – 25 mm</text>
          <rect x="122" y="38" width="96" height="28" rx="4" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
          <text x="170" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">25 – 50 mm</text>
          <rect x="228" y="38" width="94" height="28" rx="4" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
          <text x="275" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">50 – 75 mm</text>

          <!-- Setting Piece illustration -->
          <rect x="45" y="88" width="24" height="28" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="69" y="92" width="110" height="20" fill="#fde047" stroke="#854d0e" stroke-width="1.8"/>
          <text x="124" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Setting Piece (25.00 mm)</text>
          <rect x="179" y="90" width="90" height="24" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>
          <text x="57" y="130" text-anchor="middle" font-size="10" fill="#334155">Anvil</text>
          <text x="224" y="130" text-anchor="middle" font-size="10" fill="#334155">Spindle</text>

          <text x="170" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">25 mm से लंबी थ्रेड में Pitch Error व फ्रेम लचीलापन बढ़ता है</text>
          <text x="170" y="173" text-anchor="middle" font-size="10.5" fill="#166534">25–50 mm व बड़े माइक्रोमीटर में Zero जाँच = Setting Rod से!</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3A: Screw &amp; Nut कार्य सिद्धांत (0.5 mm Pitch) तथा 25 mm रेंज स्टेप्स व Setting Piece</div>
    </div>
  `,

  micrometer_parts_cutaway: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Micrometer Internal Cutaway Construction">
        <!-- Frame left + Heat Pad -->
        <path d="M95,105 C45,105 35,205 145,212 C230,218 255,155 255,125 L228,125 C228,150 212,188 145,184 C78,180 75,130 110,130 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <!-- Heat Insulation Pad on Frame -->
        <path d="M65,165 Q95,212 175,207" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
        <text x="125" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)">Heat Insulation Pad (हाथ की गर्मी से बचाव)</text>

        <!-- Tungsten Carbide Anvil Tip -->
        <rect x="110" y="96" width="28" height="22" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="138" y="96" width="8" height="22" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <text x="130" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Tungsten Carbide</text>
        <text x="130" y="69" text-anchor="middle" font-size="10.5" fill="var(--accent)">Tip (घिसाव-रोधी)</text>
        <line x1="142" y1="96" x2="132" y2="74" stroke="currentColor" stroke-width="1.2"/>

        <!-- Spindle + Carbide Tip -->
        <rect x="176" y="96" width="8" height="22" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <rect x="184" y="99" width="175" height="16" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Internal Thread zone inside sleeve -->
        <rect x="359" y="99" width="85" height="16" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M365,99 L371,94 L377,99 L383,94 L389,99 L395,94 L401,99 L407,94 L413,99 L419,94 L425,99" fill="none" stroke="#0f172a" stroke-width="1.4"/>

        <!-- Lock Nut -->
        <rect x="258" y="88" width="18" height="38" rx="3" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>
        <text x="267" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Lock Nut</text>
        <line x1="267" y1="88" x2="267" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <!-- Sleeve Cutaway + Split Adjusting Nut -->
        <rect x="282" y="82" width="175" height="50" fill="#e2e8f0" fill-opacity="0.65" stroke="#1e293b" stroke-width="2"/>
        <!-- Tapered Split Nut -->
        <polygon points="365,88 425,84 425,130 365,126" fill="#fde68a" fill-opacity="0.85" stroke="#b45309" stroke-width="1.8"/>
        <text x="395" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Split Adjusting Nut</text>
        <text x="395" y="56" text-anchor="middle" font-size="10" fill="currentColor">(थ्रेड की ढीलापन/Backlash दूर करने हेतु)</text>
        <line x1="395" y1="85" x2="395" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <!-- Thimble -->
        <path d="M457,78 L480,72 L585,72 L585,142 L480,142 L457,136 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <rect x="520" y="72" width="65" height="70" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
        <text x="530" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Knurled Thimble</text>
        <text x="530" y="56" text-anchor="middle" font-size="10" fill="currentColor">(0–50 Bevelled Scale)</text>
        <line x1="530" y1="72" x2="530" y2="62" stroke="currentColor" stroke-width="1.2"/>

        <!-- Ratchet Stop Cutaway (Spring + Pawl teeth) -->
        <rect x="585" y="88" width="75" height="38" rx="5" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <!-- Spring coils inside ratchet -->
        <polyline points="595,107 601,98 607,116 613,98 619,116 625,107" fill="none" stroke="#fde047" stroke-width="2"/>
        <polygon points="632,96 644,107 632,118" fill="#fca5a5" stroke="#991b1b" stroke-width="1.2"/>
        <text x="645" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger)">Ratchet Stop (Spring + Pawl)</text>
        <text x="645" y="175" text-anchor="middle" font-size="10" fill="currentColor">अधिक दबाव पर 'टिक-टिक' फिसलता है</text>
        <line x1="635" y1="126" x2="640" y2="146" stroke="currentColor" stroke-width="1.2"/>
      </svg>
      <div class="diagram-caption">चित्र 3B: Outside Micrometer की आंतरिक बनावट — Carbide Tip, Split Adjusting Nut, Heat Pad व Ratchet Stop</div>
    </div>
  `,

  micrometer_reading_guide: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Metric and British Micrometer Reading Visual Guide">
        <!-- Top: Metric Reading 12.66 mm -->
        <g transform="translate(15,12)">
          <rect x="0" y="0" width="710" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="355" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">A. Metric Reading उदाहरण: 12.00 + 0.50 + (16 × 0.01) = 12.66 mm</text>
          <!-- Sleeve -->
          <rect x="25" y="34" width="350" height="58" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <line x1="25" y1="63" x2="375" y2="63" stroke="#0f172a" stroke-width="2"/>
          <!-- Main 1mm marks (0..12) -->
          <g stroke="#0f172a" stroke-width="1.5">
            <line x1="45" y1="63" x2="45" y2="42"/><text x="45" y="40" text-anchor="middle" font-size="10" fill="#0f172a" stroke="none">0</text>
            <line x1="70" y1="63" x2="70" y2="48"/>
            <line x1="95" y1="63" x2="95" y2="48"/>
            <line x1="120" y1="63" x2="120" y2="48"/>
            <line x1="145" y1="63" x2="145" y2="48"/>
            <line x1="170" y1="63" x2="170" y2="42"/><text x="170" y="40" text-anchor="middle" font-size="10" fill="#0f172a" stroke="none">5</text>
            <line x1="195" y1="63" x2="195" y2="48"/>
            <line x1="220" y1="63" x2="220" y2="48"/>
            <line x1="245" y1="63" x2="245" y2="48"/>
            <line x1="270" y1="63" x2="270" y2="48"/>
            <line x1="295" y1="63" x2="295" y2="42"/><text x="295" y="40" text-anchor="middle" font-size="10" fill="#0f172a" stroke="none">10</text>
            <line x1="320" y1="63" x2="320" y2="48"/>
            <line x1="345" y1="63" x2="345" y2="42" stroke="#15803d" stroke-width="2.2"/><text x="345" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d" stroke="none">12</text>
            <!-- Bottom 0.5mm ticks -->
            <line x1="57.5" y1="63" x2="57.5" y2="75"/><line x1="182.5" y1="63" x2="182.5" y2="75"/>
            <line x1="307.5" y1="63" x2="307.5" y2="75"/><line x1="332.5" y1="63" x2="332.5" y2="75"/>
            <line x1="357.5" y1="63" x2="357.5" y2="77" stroke="#dc2626" stroke-width="2.5"/>
          </g>
          <text x="357" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">+0.50</text>
          <!-- Thimble Bevel -->
          <polygon points="375,30 415,24 510,24 510,100 415,100 375,94" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
          <line x1="378" y1="45" x2="402" y2="45" stroke="#0f172a" stroke-width="1.3"/><text x="415" y="48" font-size="10" fill="#0f172a">20</text>
          <line x1="378" y1="63" x2="406" y2="63" stroke="#dc2626" stroke-width="2.4"/><text x="415" y="67" font-size="11" font-weight="700" fill="#dc2626">16</text>
          <line x1="378" y1="81" x2="402" y2="81" stroke="#0f172a" stroke-width="1.3"/><text x="415" y="84" font-size="10" fill="#0f172a">10</text>
          <!-- Result Box -->
          <rect x="528" y="34" width="166" height="60" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="611" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">12 + 0.50 + 0.16</text>
          <text x="611" y="77" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">= 12.66 mm</text>
        </g>

        <!-- Bottom: British Micrometer Scale (0.001 inch) -->
        <g transform="translate(15,130)">
          <rect x="0" y="0" width="710" height="108" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="355" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#854d0e">B. British Micrometer (LC = 0.001"): 1 Pitch = 0.025" | Thimble = 25 भाग</text>
          <!-- Sleeve -->
          <rect x="25" y="36" width="330" height="54" fill="#fef9c3" stroke="#713f12" stroke-width="2"/>
          <line x1="25" y1="68" x2="355" y2="68" stroke="#0f172a" stroke-width="2"/>
          <g stroke="#0f172a" stroke-width="1.5">
            <line x1="45" y1="68" x2="45" y2="44"/><text x="45" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" stroke="none">0</text>
            <line x1="65" y1="68" x2="65" y2="54"/>
            <line x1="85" y1="68" x2="85" y2="54"/>
            <line x1="105" y1="68" x2="105" y2="54"/>
            <line x1="125" y1="68" x2="125" y2="44"/><text x="125" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" stroke="none">1 (.100")</text>
            <line x1="145" y1="68" x2="145" y2="54"/>
            <line x1="165" y1="68" x2="165" y2="54"/>
            <line x1="185" y1="68" x2="185" y2="54"/>
            <line x1="205" y1="68" x2="205" y2="44"/><text x="205" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8" stroke="none">2 (.200")</text>
            <line x1="225" y1="68" x2="225" y2="54" stroke="#dc2626" stroke-width="2"/><text x="225" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" stroke="none">+.025"</text>
          </g>
          <!-- Thimble -->
          <polygon points="355,32 390,26 485,26 485,96 390,96 355,90" fill="#fde68a" stroke="#713f12" stroke-width="2"/>
          <line x1="358" y1="50" x2="382" y2="50" stroke="#0f172a" stroke-width="1.3"/><text x="392" y="53" font-size="10" fill="#0f172a">15</text>
          <line x1="358" y1="68" x2="386" y2="68" stroke="#dc2626" stroke-width="2.2"/><text x="392" y="72" font-size="11" font-weight="700" fill="#dc2626">12</text>
          <line x1="358" y1="84" x2="382" y2="84" stroke="#0f172a" stroke-width="1.3"/><text x="392" y="87" font-size="10" fill="#0f172a">10</text>
          <!-- British Formula Box -->
          <rect x="502" y="34" width="192" height="60" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/>
          <text x="598" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">0.200 + 0.025 + 0.012</text>
          <text x="598" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b45309">= 0.237 inch</text>
          <text x="598" y="87" text-anchor="middle" font-size="9.5" fill="#475569">1" ÷ 40 = 0.025" | ÷ 25 = 0.001"</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3C: Metric (0.01 mm) व British (0.001") Micrometer रीडिंग पैमाना</div>
    </div>
  `,

  micrometer_zero_error: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Micrometer Zero Error Types and C-Spanner Correction">
        <!-- 1. No Zero Error -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="225" height="175" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="112" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1. No Zero Error (0.00)</text>
          <rect x="20" y="45" width="95" height="70" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
          <line x1="20" y1="80" x2="115" y2="80" stroke="#0f172a" stroke-width="2"/>
          <line x1="40" y1="80" x2="40" y2="62" stroke="#0f172a" stroke-width="1.5"/>
          <text x="40" y="58" text-anchor="middle" font-size="10" fill="#0f172a">0</text>
          <rect x="115" y="40" width="85" height="80" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="115" y1="62" x2="138" y2="62" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="66" font-size="10" fill="#0f172a">5</text>
          <line x1="115" y1="80" x2="142" y2="80" stroke="#16a34a" stroke-width="2.5"/><text x="148" y="84" font-size="11" font-weight="800" fill="#16a34a">0</text>
          <line x1="115" y1="98" x2="138" y2="98" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="102" font-size="10" fill="#0f172a">45</text>
          <text x="112" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Datum Line = Thimble 0</text>
          <text x="112" y="160" text-anchor="middle" font-size="10" fill="#475569">कोई सुधार आवश्यक नहीं</text>
        </g>

        <!-- 2. Positive Zero Error -->
        <g transform="translate(257,15)">
          <rect x="0" y="0" width="225" height="175" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
          <text x="112" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. Positive Error (+0.03 mm)</text>
          <rect x="20" y="45" width="95" height="70" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
          <line x1="20" y1="80" x2="115" y2="80" stroke="#0f172a" stroke-width="2"/>
          <rect x="115" y="40" width="85" height="80" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="115" y1="62" x2="138" y2="62" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="66" font-size="10" fill="#0f172a">5</text>
          <line x1="115" y1="80" x2="142" y2="80" stroke="#dc2626" stroke-width="2.5"/><text x="148" y="84" font-size="11" font-weight="800" fill="#dc2626">3</text>
          <line x1="115" y1="102" x2="138" y2="102" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="106" font-size="10" font-weight="700" fill="#0f172a">0 (नीचे)</text>
          <text x="112" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Thimble 0, Datum से नीचे</text>
          <text x="112" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Reading से घटाएँ (− 0.03)</text>
        </g>

        <!-- 3. Negative Zero Error -->
        <g transform="translate(500,15)">
          <rect x="0" y="0" width="225" height="175" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="112" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3. Negative Error (−0.02 mm)</text>
          <rect x="20" y="45" width="95" height="70" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
          <line x1="20" y1="80" x2="115" y2="80" stroke="#0f172a" stroke-width="2"/>
          <!-- C-spanner hole indicator -->
          <circle cx="42" cy="98" r="4" fill="#1e293b"/>
          <text x="58" y="102" font-size="9" font-weight="700" fill="#1e3a8a">C-Spanner Hole</text>
          <rect x="115" y="40" width="85" height="80" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="115" y1="58" x2="138" y2="58" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="62" font-size="10" font-weight="700" fill="#0f172a">0 (ऊपर)</text>
          <line x1="115" y1="80" x2="142" y2="80" stroke="#1d4ed8" stroke-width="2.5"/><text x="148" y="84" font-size="11" font-weight="800" fill="#1d4ed8">48</text>
          <line x1="115" y1="98" x2="138" y2="98" stroke="#0f172a" stroke-width="1.3"/><text x="148" y="102" font-size="10" fill="#0f172a">45</text>
          <text x="112" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Thimble 0, Datum से ऊपर</text>
          <text x="112" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Reading में जोड़ें (+ 0.02)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3D: Zero Error के 3 प्रकार (No Error, Positive − घटाएँ, Negative + जोड़ें) व Sleeve पर C-Spanner होल</div>
    </div>
  `,

  depth_micrometer: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth Micrometer Diagram with Reverse Scale and Extension Rods">
        <!-- Workpiece with Blind Hole -->
        <path d="M55,165 L235,165 L235,212 L345,212 L345,165 L515,165 L515,232 L55,232 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <text x="145" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Job / Blind Hole</text>
        <!-- Depth Micrometer Hardened Base -->
        <rect x="175" y="142" width="230" height="23" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        <text x="110" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Hardened Base</text>
        <line x1="150" y1="153" x2="175" y2="153" stroke="currentColor" stroke-width="1.2"/>

        <!-- Vertical Sleeve (Reverse Graduations: 25 at bottom, 0 at top) -->
        <rect x="268" y="65" width="44" height="77" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="290" y1="65" x2="290" y2="142" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Reverse ticks -->
        <g stroke="#0f172a" stroke-width="1.3">
          <line x1="290" y1="78" x2="303" y2="78"/><text x="278" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" stroke="none">0</text>
          <line x1="290" y1="92" x2="300" y2="92"/>
          <line x1="290" y1="106" x2="303" y2="106"/><text x="278" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a" stroke="none">10</text>
          <line x1="290" y1="120" x2="300" y2="120"/>
          <line x1="290" y1="134" x2="303" y2="134"/><text x="278" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" stroke="none">25</text>
        </g>

        <!-- Thimble Cap over top -->
        <path d="M262,25 L318,25 L318,68 L312,78 L268,78 L262,68 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <rect x="276" y="10" width="28" height="15" rx="3" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Extension Rod passing down into Blind Hole -->
        <rect x="285" y="165" width="10" height="47" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>

        <!-- Callouts -->
        <text x="415" y="22" font-size="11.5" font-weight="700" fill="currentColor">Ratchet Cap &amp; Thimble</text>
        <line x1="308" y1="20" x2="408" y2="20" stroke="currentColor" stroke-width="1.2"/>

        <text x="415" y="95" font-size="11.5" font-weight="700" fill="var(--danger)">उल्टा स्केल (Reverse Scale): 0 ऊपर → 25 नीचे!</text>
        <text x="415" y="112" font-size="10.5" fill="currentColor">(क्योंकि स्पिंडल अंदर की ओर बढ़ता है)</text>
        <line x1="312" y1="100" x2="408" y2="92" stroke="var(--danger)" stroke-width="1.2"/>

        <text x="415" y="195" font-size="11.5" font-weight="700" fill="var(--primary)">Interchangeable Extension Rod</text>
        <text x="415" y="211" font-size="10.5" fill="currentColor">(0–25, 25–50, 50–75, 75–100... 150 mm तक)</text>
        <line x1="295" y1="192" x2="408" y2="192" stroke="var(--primary)" stroke-width="1.2"/>

        <!-- Spare Extension Rods box on right -->
        <g transform="translate(530,22)">
          <rect x="0" y="0" width="192" height="122" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="96" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Extension Rod Set</text>
          <rect x="20" y="34" width="60" height="7" rx="2" fill="#64748b"/><text x="92" y="41" font-size="10" fill="#0f172a">0–25 mm</text>
          <rect x="20" y="54" width="90" height="7" rx="2" fill="#64748b"/><text x="118" y="61" font-size="10" fill="#0f172a">25–50 mm</text>
          <rect x="20" y="74" width="115" height="7" rx="2" fill="#64748b"/><text x="142" y="81" font-size="10" fill="#0f172a">50–75 mm</text>
          <text x="96" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">LC = 0.01 mm | Travel = 25 mm</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3E: Depth Micrometer — Hardened Base, उल्टा स्केल (0 → 25) व Extension Rods</div>
    </div>
  `,

  inside_micrometer: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tubular Inside Micrometer and 3-Point Bore Micrometer">
        <!-- Left: Tubular / Stick Inside Micrometer in a Bore -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="375" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="187" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A. Tubular Inside Micrometer (बड़े बोर हेतु)</text>
          <!-- Bore Walls -->
          <rect x="24" y="45" width="18" height="115" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
          <rect x="333" y="45" width="18" height="115" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
          <!-- Left Anvil Tip + Micrometer Head -->
          <rect x="42" y="96" width="22" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="64" y="88" width="65" height="28" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="129" y="85" width="52" height="34" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
          <!-- Spacing Collar -->
          <rect x="181" y="91" width="34" height="22" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
          <!-- Extension Rod -->
          <rect x="215" y="94" width="102" height="16" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="317" y="96" width="16" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Handle going down -->
          <rect x="150" y="119" width="10" height="45" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>

          <text x="95" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Head + Thimble</text>
          <text x="198" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Spacing Collar</text>
          <text x="266" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Extension Rod</text>
          <text x="195" y="175" text-anchor="middle" font-size="10.5" fill="#334155">Handle (गहरे होल के लिए) | अधिकतम व्यास पर Rocking विधि</text>
        </g>

        <!-- Right: 3-Point Bore Micrometer (120 deg Anvils) -->
        <g transform="translate(405,15)">
          <rect x="0" y="0" width="320" height="190" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="160" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">B. 3-Point Bore Micrometer (120°)</text>
          <!-- Bore circle end-view -->
          <circle cx="95" cy="100" r="46" fill="#ffffff" stroke="#334155" stroke-width="3"/>
          <circle cx="95" cy="100" r="14" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <!-- 3 Anvils at 120 deg -->
          <line x1="95" y1="86" x2="95" y2="55" stroke="#dc2626" stroke-width="5"/>
          <line x1="83" y1="107" x2="56" y2="123" stroke="#dc2626" stroke-width="5"/>
          <line x1="107" y1="107" x2="134" y2="123" stroke="#dc2626" stroke-width="5"/>
          <text x="95" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">3 Self-Centering Anvils (120°)</text>

          <!-- Setting Ring Gauge -->
          <circle cx="242" cy="88" r="30" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <circle cx="242" cy="88" r="18" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
          <text x="242" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Setting Ring Gauge</text>
          <text x="242" y="150" text-anchor="middle" font-size="10" fill="#475569">(Zero Calibration हेतु)</text>
          <text x="242" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">LC = 0.005 / 0.001 mm</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3F: Tubular Inside Micrometer (Extension Rod + Spacing Collar) व 3-Point Bore Micrometer</div>
    </div>
  `,

  vernier_digital_micrometer: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vernier Micrometer 0.001mm Scale and Digital Micrometer">
        <!-- Left: Vernier Micrometer Sleeve Zoom (0.001 mm) -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="415" height="195" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="207" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A. Vernier Micrometer (LC = 0.001 mm = 1 Micron)</text>
          <!-- Sleeve -->
          <rect x="20" y="38" width="215" height="106" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <!-- Datum Line -->
          <line x1="20" y1="112" x2="235" y2="112" stroke="#0f172a" stroke-width="2"/>
          <!-- 1mm & 0.5mm ticks below/on datum -->
          <line x1="40" y1="112" x2="40" y2="96" stroke="#0f172a" stroke-width="1.5"/><text x="40" y="130" text-anchor="middle" font-size="10" fill="#0f172a">0</text>
          <line x1="110" y1="112" x2="110" y2="96" stroke="#0f172a" stroke-width="1.5"/><text x="110" y="130" text-anchor="middle" font-size="10" fill="#0f172a">5</text>
          <line x1="180" y1="112" x2="180" y2="96" stroke="#0f172a" stroke-width="1.5"/><text x="180" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">9</text>
          <line x1="194" y1="112" x2="194" y2="124" stroke="#dc2626" stroke-width="2"/><text x="198" y="137" font-size="9.5" font-weight="700" fill="#dc2626">+.50</text>

          <!-- 10 Vernier Scale lines above Datum on Sleeve! -->
          <rect x="135" y="44" width="95" height="44" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
          <g stroke="#b45309" stroke-width="1.3">
            <line x1="140" y1="48" x2="225" y2="48"/><text x="130" y="51" font-size="8.5" font-weight="700" fill="#b45309" stroke="none">10</text>
            <line x1="140" y1="56" x2="225" y2="56"/>
            <line x1="140" y1="64" x2="225" y2="64"/>
            <line x1="140" y1="72" x2="225" y2="72" stroke="#dc2626" stroke-width="2"/><text x="130" y="75" font-size="9" font-weight="800" fill="#dc2626" stroke="none">4</text>
            <line x1="140" y1="80" x2="225" y2="80"/>
            <line x1="140" y1="86" x2="225" y2="86"/><text x="130" y="88" font-size="8.5" font-weight="700" fill="#b45309" stroke="none">0</text>
          </g>
          <text x="82" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Sleeve पर 10</text>
          <text x="82" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Vernier रेखाएँ</text>

          <!-- Thimble -->
          <polygon points="235,34 272,28 395,28 395,148 272,148 235,142" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
          <line x1="238" y1="72" x2="270" y2="72" stroke="#dc2626" stroke-width="2.2"/><text x="278" y="75" font-size="10" font-weight="700" fill="#dc2626">Vernier 4 मैच</text>
          <line x1="238" y1="112" x2="270" y2="112" stroke="#0f172a" stroke-width="2"/><text x="278" y="116" font-size="10.5" font-weight="700" fill="#0f172a">Thimble 46</text>

          <text x="207" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">10 Vernier Div = 9 Thimble Div ⇒ LC = 0.01/10 = 0.001 mm</text>
          <text x="207" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Reading = 9.00 + 0.50 + 0.46 + 0.004 = 9.964 mm</text>
        </g>

        <!-- Right: Digital Micrometer -->
        <g transform="translate(445,15)">
          <rect x="0" y="0" width="280" height="195" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="140" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">B. Digital Micrometer (LCD)</text>
          <!-- Frame + Spindle -->
          <path d="M45,88 C20,88 18,142 68,145 C105,148 115,112 115,96 L102,96 C102,110 95,132 68,130 C40,128 38,100 55,100 Z" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="55" y="83" width="14" height="12" fill="#334155"/>
          <rect x="85" y="84" width="32" height="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.4"/>
          <!-- Electronic LCD Housing -->
          <rect x="115" y="54" width="115" height="58" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <rect x="125" y="62" width="95" height="26" rx="3" fill="#d9f99d"/>
          <text x="172" y="80" text-anchor="middle" font-size="14" font-weight="800" font-family="monospace" fill="#14532d">12.664 mm</text>
          <!-- Buttons -->
          <rect x="127" y="94" width="28" height="12" rx="2" fill="#3b82f6"/><text x="141" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">ZERO</text>
          <rect x="159" y="94" width="28" height="12" rx="2" fill="#f59e0b"/><text x="173" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">mm/in</text>
          <rect x="191" y="94" width="28" height="12" rx="2" fill="#10b981"/><text x="205" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">HOLD</text>
          <!-- Thimble + Ratchet -->
          <rect x="230" y="70" width="26" height="34" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="256" y="78" width="14" height="18" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>

          <text x="140" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Resolution: 0.001 mm / 0.00005"</text>
          <text x="140" y="160" text-anchor="middle" font-size="10" fill="#334155">ABS/INC व mm ↔ inch एक बटन से</text>
          <text x="140" y="178" text-anchor="middle" font-size="10" fill="#dc2626">बैटरी (SR44/CR2032) व कूलैंट सुरक्षा</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3G: Vernier Micrometer (Sleeve पर 10 Vernier डिवीज़न, LC = 0.001 mm) व Digital Micrometer</div>
    </div>
  `,

  special_micrometers: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Special Purpose Micrometers: Screw Thread, Tube, Flange/Disc, Blade">
        <!-- 1. Screw Thread Micrometer -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="170" height="200" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="85" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Screw Thread</text>
          <!-- V-Anvil (left) -->
          <polygon points="24,62 58,62 58,76 42,92 58,108 58,122 24,122" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Thread profile in middle -->
          <polygon points="62,72 82,88 62,104 82,120 105,120 105,72" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
          <!-- Conical Spindle (right) -->
          <polygon points="106,80 84,96 106,112 146,112 146,80" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
          <text x="85" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">V-Anvil + 60° Cone</text>
          <text x="85" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Pitch Diameter मापता है</text>
          <text x="85" y="182" text-anchor="middle" font-size="9.5" fill="#475569">(Interchangeable Anvils)</text>
        </g>

        <!-- 2. Tube Micrometer -->
        <g transform="translate(195,15)">
          <rect x="0" y="0" width="170" height="200" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="85" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">2. Tube Micrometer</text>
          <!-- Cylindrical Vertical Anvil -->
          <rect x="34" y="64" width="16" height="68" rx="7" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Curved Pipe Wall -->
          <path d="M50,55 Q68,95 50,135 L68,135 Q86,95 68,55 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
          <!-- Spindle -->
          <rect x="78" y="86" width="66" height="18" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
          <text x="85" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Cylindrical / Ball Anvil</text>
          <text x="85" y="169" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">पाइप दीवार की मोटाई</text>
          <text x="85" y="185" text-anchor="middle" font-size="9.5" fill="#475569">(Curved Wall Thickness)</text>
        </g>

        <!-- 3. Flange / Disc Micrometer -->
        <g transform="translate(375,15)">
          <rect x="0" y="0" width="170" height="200" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="85" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">3. Flange / Disc</text>
          <!-- Wide Disc Anvil & Spindle -->
          <rect x="44" y="54" width="8" height="72" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="24" y="82" width="20" height="16" fill="#64748b" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Gear Teeth between discs -->
          <polygon points="56,120 66,68 78,68 88,120" fill="#fde047" stroke="#854d0e" stroke-width="1.5"/>
          <polygon points="88,120 96,68 108,68 114,120" fill="#fde047" stroke="#854d0e" stroke-width="1.5"/>
          <rect x="116" y="54" width="8" height="72" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="124" y="82" width="24" height="16" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
          <text x="85" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">बड़ी गोल डिस्क (Flange)</text>
          <text x="85" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">गियर दाँत / पतली रिब</text>
          <text x="85" y="183" text-anchor="middle" font-size="9.5" fill="#475569">(Gear Chordal Span)</text>
        </g>

        <!-- 4. Blade Micrometer -->
        <g transform="translate(555,15)">
          <rect x="0" y="0" width="170" height="200" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
          <text x="85" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">4. Blade Micrometer</text>
          <!-- Shaft with narrow O-ring groove -->
          <path d="M40,56 L130,56 L130,85 L106,85 L106,105 L130,105 L130,126 L40,126 L40,105 L64,105 L64,85 L40,85 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
          <!-- Thin Blade Anvil & Spindle inside groove -->
          <rect x="20" y="90" width="54" height="9" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="96" y="90" width="54" height="9" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.4"/>
          <text x="85" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Non-Rotating Thin Blade</text>
          <text x="85" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">सँकरा खाँचा / O-Ring Groove</text>
          <text x="85" y="183" text-anchor="middle" font-size="9.5" fill="#475569">(Narrow Groove Dia.)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3H: विशेष माइक्रोमीटर — Screw Thread (V-Anvil), Tube, Flange/Disc व Blade Micrometer</div>
    </div>
  `,

  micrometer_three_wire_v_anvil: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-Wire Method, V-Anvil Micrometer & Limit Micrometer">
        <!-- 1. Three-Wire Method -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="235" height="185" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="117" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Three-Wire Method (Pitch Dia.)</text>
          <!-- Top & Bottom Micrometer Flat Faces -->
          <rect x="42" y="34" width="150" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="42" y="132" width="150" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Thread profile -->
          <polygon points="52,70 72,108 92,70 112,108 132,70 152,108 172,70 172,108 52,108" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <!-- 3 Precision Wires -->
          <circle cx="72" cy="60" r="12" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="152" cy="60" r="12" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="112" cy="118" r="12" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <text x="117" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Best Wire (60°) = 0.57735 × Pitch</text>
          <text x="117" y="176" text-anchor="middle" font-size="10" fill="#475569">(चयन थ्रेड की Pitch पर निर्भर)</text>
        </g>

        <!-- 2. V-Anvil Micrometer (3-Flute Tap/Reamer) -->
        <g transform="translate(262,15)">
          <rect x="0" y="0" width="225" height="185" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. V-Anvil Micrometer (3/5 Flute)</text>
          <!-- V-Anvil left -->
          <polygon points="32,50 85,50 62,92 85,134 32,134" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <!-- 3-flute Tap/Reamer circle -->
          <circle cx="102" cy="92" r="28" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="102" cy="92" r="5" fill="#78350f"/>
          <!-- 3 flutes -->
          <line x1="102" y1="64" x2="102" y2="92" stroke="#b45309" stroke-width="2"/>
          <line x1="78" y1="106" x2="102" y2="92" stroke="#b45309" stroke-width="2"/>
          <line x1="126" y1="106" x2="102" y2="92" stroke="#b45309" stroke-width="2"/>
          <!-- Flat Spindle right -->
          <rect x="130" y="83" width="68" height="18" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
          <text x="112" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">3-Flute Tap / Reamer / Endmill</text>
          <text x="112" y="175" text-anchor="middle" font-size="10" fill="#475569">(60° V-Anvil = 3-flute; 108° = 5-flute)</text>
        </g>

        <!-- 3. Limit / Dial Snap Micrometer -->
        <g transform="translate(500,15)">
          <rect x="0" y="0" width="225" height="185" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">3. Limit &amp; Dial Micrometer</text>
          <!-- Snap Limit Micrometer schematic -->
          <rect x="35" y="45" width="28" height="75" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="63" y="54" width="38" height="14" fill="#16a34a" stroke="#14532d" stroke-width="1.3"/>
          <text x="128" y="65" font-size="10" font-weight="700" fill="#166534">GO Spindle</text>
          <rect x="63" y="92" width="38" height="14" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/>
          <text x="128" y="103" font-size="10" font-weight="700" fill="#dc2626">NO-GO Spindle</text>
          <text x="112" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Mass Production GO / NO-GO</text>
          <text x="112" y="162" text-anchor="middle" font-size="10" fill="#0f172a">Dial Indicating Micrometer:</text>
          <text x="112" y="177" text-anchor="middle" font-size="9.5" fill="#475569">0.001 mm Comparator Dial + Retract Lever</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 3I: Three-Wire Method (Best Wire = 0.57735 × P), V-Anvil Micrometer (3/5 Flute) व Limit/Dial Micrometer</div>
    </div>
  `,

  twist_drill: `
    <div class="diagram-card">
      <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twist Drill Geometry">
        <!-- Shank & Tang -->
        <rect x="60" y="65" width="130" height="44" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <rect x="35" y="75" width="25" height="24" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
        <!-- Neck -->
        <rect x="190" y="70" width="25" height="34" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <!-- Body with Flutes -->
        <rect x="215" y="65" width="260" height="44" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <path d="M235,65 Q265,87 295,109 M315,65 Q345,87 375,109 M395,65 Q425,87 455,109" stroke="#334155" stroke-width="3" fill="none"/>
        <!-- Point / Cutting Lips -->
        <polygon points="475,65 520,87 475,109" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <!-- Angle arc -->
        <path d="M485,70 A25,25 0 0,1 485,104" stroke="#dc2626" stroke-width="2.5" fill="none"/>
        <text x="555" y="91" font-size="13" font-weight="800" fill="var(--danger)">Point Angle = 118°</text>
        <text x="555" y="109" font-size="11" fill="currentColor">(General / Mild Steel)</text>

        <text x="47" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Tang</text>
        <text x="125" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Shank (टैपर/सीधा)</text>
        <text x="345" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Fluted Body (फ्लूट्स + मार्जिन)</text>
        <text x="345" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Helix Angle (~27.5° Standard) | Lip Clearance = 8°–12°</text>
      </svg>
      <div class="diagram-caption">चित्र 4: ट्विस्ट ड्रिल (Twist Drill) के मुख्य भाग और मानक कोण</div>
    </div>
  `,

  oxy_flames: `
    <div class="diagram-card">
      <svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oxy-Acetylene Flames">
        <!-- 1. Neutral Flame -->
        <g transform="translate(40,40)">
          <rect x="0" y="14" width="45" height="16" fill="#475569"/>
          <path d="M45,15 L180,22 L45,29 Z" fill="#93c5fd" opacity="0.65"/>
          <path d="M45,17 L85,22 L45,27 Z" fill="#eff6ff" stroke="#2563eb"/>
          <text x="15" y="60" font-size="13" font-weight="700" fill="currentColor">1. Neutral Flame (O₂ : C₂H₂ = 1:1)</text>
          <text x="15" y="77" font-size="11" fill="currentColor">~3200°C | Mild Steel, Cast Iron, Stainless Steel</text>
        </g>
        <!-- 2. Carburizing Flame -->
        <g transform="translate(260,40)">
          <rect x="0" y="14" width="45" height="16" fill="#475569"/>
          <path d="M45,14 L195,22 L45,30 Z" fill="#93c5fd" opacity="0.55"/>
          <path d="M45,16 L125,22 L45,28 Z" fill="#fde68a" opacity="0.85"/>
          <path d="M45,18 L78,22 L45,26 Z" fill="#ffffff"/>
          <text x="5" y="60" font-size="13" font-weight="700" fill="currentColor">2. Carburizing (अधिक Acetylene)</text>
          <text x="5" y="77" font-size="11" fill="currentColor">3 Inner Zones (Feather) | ~3100°C | Hard Facing</text>
        </g>
        <!-- 3. Oxidizing Flame -->
        <g transform="translate(490,40)">
          <rect x="0" y="14" width="45" height="16" fill="#475569"/>
          <path d="M45,15 L155,22 L45,29 Z" fill="#60a5fa" opacity="0.65"/>
          <path d="M45,17 L68,22 L45,27 Z" fill="#ffffff" stroke="#1d4ed8"/>
          <text x="5" y="60" font-size="13" font-weight="700" fill="currentColor">3. Oxidizing (अधिक Oxygen)</text>
          <text x="5" y="77" font-size="11" fill="currentColor">तीखी आवाज़, छोटा कोन | ~3300°C | Brass, Bronze</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 5: ऑक्सी-एसिटिलीन गैस वेल्डिंग की 3 ज्वालाएँ (Flames)</div>
    </div>
  `,

  limits_fits: `
    <div class="diagram-card">
      <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Types of Fits">
        <!-- Zero / Basic Line -->
        <line x1="30" y1="115" x2="650" y2="115" stroke="var(--text-muted)" stroke-dasharray="6,4" stroke-width="1.5"/>
        <text x="35" y="109" font-size="11" fill="var(--text-muted)">Basic Size / Zero Line</text>

        <!-- Clearance Fit -->
        <g transform="translate(90,0)">
          <rect x="0" y="45" width="45" height="35" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
          <text x="22" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Hole</text>
          <rect x="55" y="90" width="45" height="35" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <text x="77" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Shaft</text>
          <text x="50" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Clearance Fit</text>
          <text x="50" y="172" text-anchor="middle" font-size="11" fill="currentColor">(होल बड़ा, शाफ्ट छोटा)</text>
        </g>

        <!-- Transition Fit -->
        <g transform="translate(290,0)">
          <rect x="0" y="55" width="45" height="40" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
          <text x="22" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Hole</text>
          <rect x="55" y="70" width="45" height="40" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <text x="77" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Shaft</text>
          <text x="50" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Transition Fit</text>
          <text x="50" y="172" text-anchor="middle" font-size="11" fill="currentColor">(हल्का ढीला या हल्का कसा)</text>
        </g>

        <!-- Interference Fit -->
        <g transform="translate(490,0)">
          <rect x="0" y="75" width="45" height="35" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
          <text x="22" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Hole</text>
          <rect x="55" y="35" width="45" height="35" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/>
          <text x="77" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Shaft</text>
          <text x="50" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Interference Fit</text>
          <text x="50" y="172" text-anchor="middle" font-size="11" fill="currentColor">(शाफ्ट बड़ा, ज़ोर से प्रेस)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 6: तीन मुख्य प्रकार के फिट्स (Clearance, Transition & Interference Fit)</div>
    </div>
  `,

  projection_symbols: `
    <div class="diagram-card">
      <svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1st Angle and 3rd Angle Projection Symbols">
        <!-- First Angle -->
        <g transform="translate(150,75)">
          <!-- Frustum on left -->
          <polygon points="-85,-14 -35,-28 -35,28 -85,14" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <!-- Circles on right -->
          <circle cx="25" cy="0" r="28" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="25" cy="0" r="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <line x1="-100" y1="0" x2="65" y2="0" stroke="var(--danger)" stroke-dasharray="10,4,2,4" stroke-width="1.3"/>
          <line x1="25" y1="-38" x2="25" y2="38" stroke="var(--danger)" stroke-dasharray="10,4,2,4" stroke-width="1.3"/>
          <text x="-15" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">1st Angle Projection (भारत / BIS मानक)</text>
        </g>
        <!-- Third Angle -->
        <g transform="translate(470,75)">
          <!-- Circles on left -->
          <circle cx="-45" cy="0" r="28" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="-45" cy="0" r="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <!-- Frustum on right -->
          <polygon points="15,-14 65,-28 65,28 15,14" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <line x1="-85" y1="0" x2="80" y2="0" stroke="var(--primary)" stroke-dasharray="10,4,2,4" stroke-width="1.3"/>
          <line x1="-45" y1="-38" x2="-45" y2="38" stroke="var(--primary)" stroke-dasharray="10,4,2,4" stroke-width="1.3"/>
          <text x="-5" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">3rd Angle Projection (USA मानक)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 7: प्रथम कोण (1st Angle) व तृतीय कोण (3rd Angle) प्रक्षेपण का प्रतीक चिह्न (ED Exam Favourite!)</div>
    </div>
  `,

  wcs_triangle_trig: `
    <div class="diagram-card">
      <svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right Triangle Pythagoras & Trigonometry">
        <!-- Left: Right Triangle -->
        <g transform="translate(55,25)">
          <polygon points="20,140 230,140 20,25" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="20" y="122" width="18" height="18" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <!-- Angle arc at bottom-right -->
          <path d="M192,140 A38,38 0 0,1 198,122" fill="none" stroke="#dc2626" stroke-width="2.5"/>
          <text x="176" y="132" font-size="14" font-weight="700" fill="#dc2626">θ</text>
          <text x="-8" y="85" text-anchor="middle" transform="rotate(-90 -8 85)" font-size="12" font-weight="700" fill="currentColor">Perpendicular (P / लंब)</text>
          <text x="125" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Base / Adjacent (B / आधार)</text>
          <text x="140" y="72" text-anchor="middle" transform="rotate(28.5 140 72)" font-size="12" font-weight="700" fill="#1d4ed8">Hypotenuse (H / कर्ण)</text>
        </g>
        <!-- Right: Formula Summary Box -->
        <g transform="translate(345,22)">
          <rect x="0" y="0" width="305" height="158" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="152" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Pythagoras &amp; Trigonometry सूत्र</text>
          <text x="18" y="52" font-size="12" font-weight="700" fill="#0f172a">• H² = P² + B²   (Triplets: 3-4-5, 5-12-13, 8-15-17)</text>
          <text x="18" y="77" font-size="12" fill="#0f172a">• sin θ = P / H     |   cosec θ = H / P</text>
          <text x="18" y="99" font-size="12" fill="#0f172a">• cos θ = B / H     |   sec θ = H / B</text>
          <text x="18" y="121" font-size="12" fill="#0f172a">• tan θ = P / B = sin θ / cos θ</text>
          <text x="18" y="144" font-size="12" font-weight="700" fill="#b45309">• tan(α/2) = (D − d) / (2L)  [Taper Angle]</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 8: समकोण त्रिभुज — Pythagoras प्रमेय (H² = P² + B²) व Trigonometry अनुपात</div>
    </div>
  `,

  wcs_levers_electric: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Orders of Levers and Series/Parallel Circuits">
        <!-- Lever 1: E - F - L -->
        <g transform="translate(20,25)">
          <text x="115" y="10" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)">1st Order (F बीच में)</text>
          <line x1="20" y1="45" x2="210" y2="45" stroke="currentColor" stroke-width="4"/>
          <polygon points="115,47 103,67 127,67" fill="var(--danger)"/>
          <text x="115" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger)">F (Fulcrum)</text>
          <text x="25" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">L (Load)</text>
          <text x="205" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">E (Effort)</text>
        </g>
        <!-- Lever 2: F - L - E -->
        <g transform="translate(255,25)">
          <text x="115" y="10" text-anchor="middle" font-size="12" font-weight="700" fill="var(--success)">2nd Order (L बीच में)</text>
          <line x1="20" y1="45" x2="210" y2="45" stroke="currentColor" stroke-width="4"/>
          <polygon points="28,47 16,67 40,67" fill="var(--danger)"/>
          <text x="28" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger)">F</text>
          <rect x="98" y="25" width="34" height="18" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
          <text x="115" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Load</text>
          <text x="200" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">E (Effort ↑)</text>
        </g>
        <!-- Lever 3: F - E - L -->
        <g transform="translate(490,25)">
          <text x="110" y="10" text-anchor="middle" font-size="12" font-weight="700" fill="var(--purple)">3rd Order (E बीच में)</text>
          <line x1="15" y1="45" x2="205" y2="45" stroke="currentColor" stroke-width="4"/>
          <polygon points="25,47 13,67 37,67" fill="var(--danger)"/>
          <text x="25" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger)">F</text>
          <text x="110" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--purple)">E (Effort ↑)</text>
          <rect x="172" y="25" width="34" height="18" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
          <text x="189" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Load</text>
        </g>
        <!-- Bottom: Series vs Parallel -->
        <g transform="translate(30,122)">
          <rect x="0" y="0" width="315" height="66" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="157" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Series Circuit (श्रेणी क्रम)</text>
          <text x="157" y="40" text-anchor="middle" font-size="12" fill="#0f172a">R_total = R₁ + R₂ + R₃</text>
          <text x="157" y="57" text-anchor="middle" font-size="11" fill="#475569">(Current समान रहता है, Voltage बँटता है)</text>
        </g>
        <g transform="translate(375,122)">
          <rect x="0" y="0" width="315" height="66" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="157" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Parallel Circuit (समानांतर क्रम)</text>
          <text x="157" y="40" text-anchor="middle" font-size="12" fill="#0f172a">1/R_total = 1/R₁ + 1/R₂ + 1/R₃</text>
          <text x="157" y="57" text-anchor="middle" font-size="11" fill="#475569">(Voltage समान रहता है, घरेलू वायरिंग में प्रयुक्त)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 9: उत्तोलक की 3 श्रेणियाँ (F-L-E ट्रिक) व Series/Parallel परिपथ सूत्र</div>
    </div>
  `,

  ed_lines_dimensioning: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BIS Lines and Dimensioning Systems">
        <!-- Left: BIS Lines -->
        <g transform="translate(20,18)">
          <rect x="0" y="0" width="340" height="175" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="170" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">BIS SP:46 मानक रेखाएँ (Lines)</text>
          <line x1="15" y1="48" x2="155" y2="48" stroke="#0f172a" stroke-width="3.2"/>
          <text x="168" y="52" font-size="11" fill="#0f172a">A: Continuous Thick (Visible)</text>

          <line x1="15" y1="74" x2="155" y2="74" stroke="#334155" stroke-width="1.3"/>
          <text x="168" y="78" font-size="11" fill="#0f172a">B: Continuous Thin (Dim/Hatch)</text>

          <line x1="15" y1="100" x2="155" y2="100" stroke="#0f172a" stroke-dasharray="7,4" stroke-width="1.6"/>
          <text x="168" y="104" font-size="11" fill="#dc2626" font-weight="700">E/F: Dashed (Hidden Edge)</text>

          <line x1="15" y1="126" x2="155" y2="126" stroke="#2563eb" stroke-dasharray="16,4,3,4" stroke-width="1.4"/>
          <text x="168" y="130" font-size="11" fill="#1d4ed8" font-weight="700">G: Chain Thin (Centre/Axis)</text>

          <line x1="15" y1="152" x2="40" y2="152" stroke="#0f172a" stroke-width="3.2"/>
          <line x1="44" y1="152" x2="126" y2="152" stroke="#0f172a" stroke-dasharray="14,4,3,4" stroke-width="1.4"/>
          <line x1="130" y1="152" x2="155" y2="152" stroke="#0f172a" stroke-width="3.2"/>
          <text x="168" y="156" font-size="11" fill="#0f172a">H: Cutting Plane (Ends Thick)</text>
        </g>

        <!-- Right: Arrowhead 3:1 & Dimensioning -->
        <g transform="translate(380,18)">
          <rect x="0" y="0" width="320" height="175" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="160" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">Arrowhead (3:1) व Dimensioning</text>
          <!-- Arrowhead 3:1 -->
          <polygon points="35,55 95,45 95,65" fill="#0f172a"/>
          <line x1="95" y1="55" x2="175" y2="55" stroke="#0f172a" stroke-width="2"/>
          <text x="195" y="59" font-size="11.5" font-weight="700" fill="#b45309">लंबाई : चौड़ाई = 3 : 1</text>

          <!-- Aligned vs Unidirectional -->
          <rect x="30" y="88" width="95" height="58" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
          <line x1="30" y1="160" x2="125" y2="160" stroke="#1d4ed8" stroke-width="1.2"/>
          <text x="77" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">50</text>
          <line x1="140" y1="88" x2="140" y2="146" stroke="#1d4ed8" stroke-width="1.2"/>
          <text x="150" y="120" text-anchor="middle" transform="rotate(-90 150 120)" font-size="10.5" font-weight="700" fill="#1d4ed8">30 (Aligned)</text>

          <rect x="195" y="88" width="85" height="58" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
          <line x1="292" y1="88" x2="292" y2="110" stroke="#15803d" stroke-width="1.2"/>
          <line x1="292" y1="126" x2="292" y2="146" stroke="#15803d" stroke-width="1.2"/>
          <text x="292" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">30</text>
          <text x="242" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Unidirectional (सीधे)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 10: BIS मानक रेखाएँ, 3:1 Arrowhead तथा Aligned बनाम Unidirectional Dimensioning</div>
    </div>
  `,

  ed_fasteners_section: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sectional Hatching, Hex Nut Bolt Proportions & Weld/Pipe Symbols">
        <!-- 1. Section Hatching -->
        <g transform="translate(20,18)">
          <rect x="0" y="0" width="210" height="158" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="105" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Section Hatching (45°)</text>
          <rect x="35" y="36" width="140" height="75" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <line x1="35" y1="60" x2="59" y2="36" stroke="#475569" stroke-width="1.2"/>
          <line x1="35" y1="84" x2="83" y2="36" stroke="#475569" stroke-width="1.2"/>
          <line x1="35" y1="108" x2="107" y2="36" stroke="#475569" stroke-width="1.2"/>
          <line x1="56" y1="111" x2="131" y2="36" stroke="#475569" stroke-width="1.2"/>
          <line x1="80" y1="111" x2="155" y2="36" stroke="#475569" stroke-width="1.2"/>
          <line x1="104" y1="111" x2="175" y2="40" stroke="#475569" stroke-width="1.2"/>
          <line x1="128" y1="111" x2="175" y2="64" stroke="#475569" stroke-width="1.2"/>
          <line x1="152" y1="111" x2="175" y2="88" stroke="#475569" stroke-width="1.2"/>
          <text x="105" y="132" text-anchor="middle" font-size="10.5" fill="#0f172a">पतली सतत रेखाएँ 45° पर</text>
          <text x="105" y="147" text-anchor="middle" font-size="10" fill="#dc2626">(असली कटी धातु पर ही)</text>
        </g>

        <!-- 2. Hex Bolt / Nut Proportions -->
        <g transform="translate(250,18)">
          <rect x="0" y="0" width="225" height="158" rx="6" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">Hex Bolt &amp; Nut अनुपात (d = व्यास)</text>
          <rect x="45" y="42" width="135" height="32" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="85" y1="42" x2="85" y2="74" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="140" y1="42" x2="140" y2="74" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="92" y="74" width="40" height="30" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <text x="112" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Nut मोटाई = d | Head = 0.8d</text>
          <text x="112" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Across Flats (W) = 1.5d + 3 mm</text>
          <text x="112" y="152" text-anchor="middle" font-size="10" fill="#475569">Across Corners = 2d | Chamfer = 30°</text>
        </g>

        <!-- 3. Weld & Pipe Symbols -->
        <g transform="translate(495,18)">
          <rect x="0" y="0" width="205" height="158" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="102" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Weld व Pipe प्रतीक</text>
          <!-- Fillet Weld -->
          <polygon points="28,60 48,60 28,40" fill="none" stroke="#0f172a" stroke-width="2"/>
          <text x="62" y="55" font-size="11" fill="#0f172a">Fillet Weld (Δ)</text>
          <!-- Single V Butt -->
          <polyline points="24,78 38,94 52,78" fill="none" stroke="#0f172a" stroke-width="2"/>
          <text x="62" y="90" font-size="11" fill="#0f172a">Single-V Butt (V)</text>
          <!-- Pipe 90 Elbow -->
          <polyline points="26,112 26,136 50,136" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
          <circle cx="26" cy="112" r="2.5" fill="#1d4ed8"/>
          <circle cx="50" cy="136" r="2.5" fill="#1d4ed8"/>
          <text x="62" y="130" font-size="11" fill="#0f172a">90° Pipe Elbow</text>
          <text x="102" y="150" text-anchor="middle" font-size="10" fill="#475569">Single-line Pipe Schematic</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 11: Section Hatching (45°), Hex Bolt/Nut अनुपात (2d / 1.5d+3) व Weld/Pipe ड्राइंग प्रतीक</div>
    </div>
  `,

  es_comm_4ms: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Communication Cycle & Business 4Ms + 50-30-20 Budget">
        <!-- Top: Communication Cycle -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="690" height="72" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="345" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Communication Cycle (संचार के 7 चरण — Feedback अनिवार्य)</text>
          <rect x="14" y="28" width="84" height="30" rx="5" fill="#2563eb"/><text x="56" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">1. Sender</text>
          <text x="106" y="47" font-size="14" fill="#1e3a8a">→</text>
          <rect x="122" y="28" width="88" height="30" rx="5" fill="#3b82f6"/><text x="166" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">2. Encoding</text>
          <text x="218" y="47" font-size="14" fill="#1e3a8a">→</text>
          <rect x="234" y="28" width="90" height="30" rx="5" fill="#3b82f6"/><text x="279" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">3. Message</text>
          <text x="332" y="47" font-size="14" fill="#1e3a8a">→</text>
          <rect x="348" y="28" width="90" height="30" rx="5" fill="#3b82f6"/><text x="393" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">4. Channel</text>
          <text x="446" y="47" font-size="14" fill="#1e3a8a">→</text>
          <rect x="462" y="28" width="92" height="30" rx="5" fill="#3b82f6"/><text x="508" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">5. Receiver</text>
          <text x="562" y="47" font-size="14" fill="#1e3a8a">→</text>
          <rect x="578" y="28" width="98" height="30" rx="5" fill="#16a34a"/><text x="627" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">6-7. Feedback</text>
        </g>
        <!-- Bottom Left: 4Ms -->
        <g transform="translate(15,100)">
          <rect x="0" y="0" width="335" height="75" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="167" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">व्यवसाय के 4Ms (Entrepreneurship)</text>
          <text x="167" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Manpower  +  Machine  +  Material  +  Money</text>
          <text x="167" y="61" text-anchor="middle" font-size="10.5" fill="#475569">Break-Even Point: Total Income = Total Cost (No Profit/No Loss)</text>
        </g>
        <!-- Bottom Right: 50-30-20 Budget -->
        <g transform="translate(365,100)">
          <rect x="0" y="0" width="340" height="75" rx="6" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="170" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">50-30-20 व्यक्तिगत बजट नियम (Financial Literacy)</text>
          <rect x="20" y="34" width="150" height="24" fill="#2563eb"/><text x="95" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">50% Needs (जरूरत)</text>
          <rect x="170" y="34" width="90" height="24" fill="#f59e0b"/><text x="215" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">30% Wants</text>
          <rect x="260" y="34" width="60" height="24" fill="#16a34a"/><text x="290" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">20% Save</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 12: Communication Cycle, व्यवसाय के 4Ms तथा 50-30-20 बजट नियम</div>
    </div>
  `,

  tt_steel_rule: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Steel Rule Graduations & Parallax Error">
        <!-- Steel Rule -->
        <g transform="translate(25,35)">
          <rect x="0" y="25" width="420" height="70" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <circle cx="395" cy="60" r="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
          <text x="210" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">STAINLESS / SPRING STEEL RULE (150/300 mm)</text>
          <!-- Top Inch edge -->
          <line x1="20" y1="25" x2="20" y2="42" stroke="#0f172a" stroke-width="2"/>
          <line x1="60" y1="25" x2="60" y2="38" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="100" y1="25" x2="100" y2="42" stroke="#0f172a" stroke-width="2"/>
          <line x1="140" y1="25" x2="140" y2="38" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="180" y1="25" x2="180" y2="42" stroke="#0f172a" stroke-width="2"/>
          <text x="200" y="16" font-size="11" font-weight="700" fill="var(--primary)">British Side: 1/8", 1/16", 1/32", 1/64" (LC = 1/64")</text>
          <!-- Bottom Metric edge -->
          <line x1="20" y1="95" x2="20" y2="78" stroke="#0f172a" stroke-width="2"/>
          <line x1="35" y1="95" x2="35" y2="85" stroke="#dc2626" stroke-width="1.2"/>
          <line x1="50" y1="95" x2="50" y2="81" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="65" y1="95" x2="65" y2="85" stroke="#dc2626" stroke-width="1.2"/>
          <line x1="80" y1="95" x2="80" y2="81" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="110" y1="95" x2="110" y2="78" stroke="#0f172a" stroke-width="2"/>
          <text x="195" y="116" font-size="11" font-weight="700" fill="var(--danger)">Metric Side: 1 mm व 0.5 mm (LC = 0.5 mm)</text>
        </g>
        <!-- Right: Parallax Error -->
        <g transform="translate(475,20)">
          <rect x="0" y="0" width="225" height="145" rx="6" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">Parallax Error से बचाव</text>
          <circle cx="112" cy="48" r="11" fill="#16a34a"/>
          <text x="112" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">90°</text>
          <line x1="112" y1="60" x2="112" y2="108" stroke="#16a34a" stroke-width="2"/>
          <text x="112" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">सही: ठीक ऊपर 90° से देखें</text>
          <line x1="55" y1="55" x2="108" y2="108" stroke="#dc2626" stroke-dasharray="4,3" stroke-width="1.5"/>
          <line x1="169" y1="55" x2="116" y2="108" stroke="#dc2626" stroke-dasharray="4,3" stroke-width="1.5"/>
          <text x="112" y="138" text-anchor="middle" font-size="10" fill="#dc2626">तिरछा देखने पर Parallax त्रुटि</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 13: Steel Rule (Metric 0.5 mm व British 1/64" LC) तथा Parallax Error से बचाव</div>
    </div>
  `,

  tt_sheet_heat: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Riveting Proportions, Sheet Metal Notches & Heat Treatment Cooling">
        <!-- 1. Riveting Margin & Pitch -->
        <g transform="translate(15,18)">
          <rect x="0" y="0" width="225" height="155" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Riveting सूत्र (d = व्यास)</text>
          <rect x="25" y="42" width="175" height="58" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="62" cy="71" r="10" fill="#1e3a8a"/>
          <circle cx="122" cy="71" r="10" fill="#1e3a8a"/>
          <circle cx="182" cy="71" r="10" fill="#1e3a8a"/>
          <line x1="25" y1="112" x2="62" y2="112" stroke="#dc2626" stroke-width="2"/>
          <text x="43" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">1.5d</text>
          <line x1="62" y1="112" x2="122" y2="112" stroke="#15803d" stroke-width="2"/>
          <text x="92" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Pitch = 3d</text>
          <text x="112" y="144" text-anchor="middle" font-size="10.5" fill="#0f172a">Margin = 1.5d | Snap L = T + 1.5d</text>
        </g>

        <!-- 2. Sheet Metal Notches -->
        <g transform="translate(255,18)">
          <rect x="0" y="0" width="215" height="155" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="107" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">प्रमुख Sheet Notches</text>
          <!-- Square Notch -->
          <path d="M25,45 L75,45 L75,65 L95,65 L95,95 L25,95 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
          <text x="60" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Square Notch</text>
          <!-- V Notch -->
          <path d="M125,45 L145,45 L155,70 L165,45 L185,45 L185,95 L125,95 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
          <text x="155" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">V-Notch (90°)</text>
          <text x="107" y="138" text-anchor="middle" font-size="10" fill="#475569">Notch कोनों पर Overlapping रोकता है</text>
        </g>

        <!-- 3. Heat Treatment Cooling -->
        <g transform="translate(485,18)">
          <rect x="0" y="0" width="220" height="155" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
          <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Heat Treatment (ठंडा दर)</text>
          <text x="14" y="48" font-size="11" font-weight="700" fill="#0f172a">1. Annealing: भट्टी में (बहुत धीरे)</text>
          <text x="14" y="72" font-size="11" font-weight="700" fill="#0f172a">2. Normalizing: शांत हवा में</text>
          <text x="14" y="96" font-size="11" font-weight="700" fill="#dc2626">3. Hardening: पानी/तेल (अति तेज)</text>
          <text x="14" y="120" font-size="11" font-weight="700" fill="#b45309">4. Tempering: 200–500°C पुनः गर्म</text>
          <text x="110" y="144" text-anchor="middle" font-size="10" fill="#475569">Case Hardening = Mild Steel हेतु</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 14: Riveting सूत्र (1.5d / 3d), Sheet Metal Notches व Heat Treatment ठंडा करने की दर</div>
    </div>
  `,

  y2_stress_gear: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Year 2 Stress-Strain, Centre of Gravity & Gear/FRL Diagrams">
        <!-- 1. Friction on Inclined Plane & CG -->
        <g transform="translate(15,18)">
          <rect x="0" y="0" width="225" height="158" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">CG व Friction (WCS Year 2)</text>
          <!-- Triangle CG -->
          <polygon points="35,112 105,112 65,44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <circle cx="68" cy="89" r="3.5" fill="#dc2626"/>
          <text x="72" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Triangle CG = h/3</text>
          <!-- Semicircle CG -->
          <path d="M135,112 A36,36 0 0,1 207,112 Z" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <circle cx="171" cy="96" r="3.5" fill="#dc2626"/>
          <text x="171" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">4r / 3π</text>
          <text x="112" y="148" text-anchor="middle" font-size="10" fill="#475569">Angle of Repose: tan α = μ = F/R</text>
        </g>

        <!-- 2. Stress, Strain & Young's Modulus -->
        <g transform="translate(255,18)">
          <rect x="0" y="0" width="220" height="158" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Elasticity &amp; Stress-Strain</text>
          <text x="14" y="48" font-size="11" font-weight="700" fill="#0f172a">• Stress (σ) = Force / Area (N/mm²)</text>
          <text x="14" y="72" font-size="11" font-weight="700" fill="#0f172a">• Strain (e) = ΔL / L (Unitless)</text>
          <text x="14" y="96" font-size="11" font-weight="700" fill="#15803d">• Hooke's Law: E = Stress / Strain</text>
          <text x="14" y="120" font-size="11" font-weight="700" fill="#b45309">• FOS = Ultimate Stress / Working</text>
          <text x="110" y="146" text-anchor="middle" font-size="10" fill="#475569">Thermal Exp: β = 2α | γ = 3α</text>
        </g>

        <!-- 3. Gear Module & FRL -->
        <g transform="translate(490,18)">
          <rect x="0" y="0" width="215" height="158" rx="6" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="107" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">Gear &amp; FRL (TT Year 2)</text>
          <circle cx="62" cy="70" r="28" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5,3"/>
          <circle cx="62" cy="70" r="20" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
          <text x="62" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">PCD</text>
          <text x="150" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">m = D / T</text>
          <text x="150" y="76" text-anchor="middle" font-size="10" fill="#475569">OD = m(T + 2)</text>
          <text x="107" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">FRL = Filter → Regulator → Lubricator</text>
          <text x="107" y="144" text-anchor="middle" font-size="10" fill="#475569">3/2 &amp; 5/2 DCV Valves (Pneumatics)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 15: Year 2 WCS (CG, Stress-Strain, α/β/γ) व TT (Gear Module &amp; FRL) सूत्र आरेख</div>
    </div>
  `,

  y2_surface_roughness: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Surface Roughness Symbols & Pipe/Thread Drawing Conventions">
        <!-- 1. Surface Roughness Symbols -->
        <g transform="translate(15,18)">
          <rect x="0" y="0" width="335" height="150" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="167" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Surface Roughness प्रतीक (BIS / ISO)</text>
          <!-- Basic tick -->
          <polyline points="35,55 47,78 72,38" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <text x="90" y="64" font-size="11" fill="#0f172a">Basic Symbol (किसी भी विधि से सतह)</text>
          <!-- Machining required -->
          <polygon points="35,100 47,123 72,83" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
          <line x1="35" y1="100" x2="60" y2="100" stroke="#1d4ed8" stroke-width="2"/>
          <text x="90" y="106" font-size="11" font-weight="700" fill="#1d4ed8">Machining (मशीनिंग अनिवार्य)</text>
          <!-- Machining prohibited -->
          <polyline points="35,127 47,143 68,116" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <circle cx="47" cy="130" r="6" fill="none" stroke="#dc2626" stroke-width="1.6"/>
          <text x="90" y="137" font-size="10.5" fill="#dc2626">गोला = मशीनिंग वर्जित (As-cast)</text>
        </g>

        <!-- 2. Pipe & Thread Conventions -->
        <g transform="translate(370,18)">
          <rect x="0" y="0" width="335" height="150" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="167" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Valves, Gears &amp; Thread ड्राइंग प्रतीक</text>
          <!-- Gate Valve symbol (bowtie + vertical stem) -->
          <polygon points="32,48 54,60 32,72" fill="none" stroke="#0f172a" stroke-width="2"/>
          <polygon points="76,48 54,60 76,72" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="54" y1="60" x2="54" y2="38" stroke="#0f172a" stroke-width="2"/>
          <line x1="44" y1="38" x2="64" y2="38" stroke="#0f172a" stroke-width="2"/>
          <text x="92" y="63" font-size="11" fill="#0f172a">Gate Valve (बीच में काला डॉट = Globe)</text>

          <!-- Check Valve symbol (N / arrow in bowtie) -->
          <line x1="34" y1="100" x2="74" y2="100" stroke="#15803d" stroke-width="2"/>
          <polygon points="48,92 64,100 48,108" fill="#15803d"/>
          <line x1="64" y1="90" x2="64" y2="110" stroke="#15803d" stroke-width="2.2"/>
          <text x="92" y="104" font-size="11" fill="#0f172a">Check / Non-Return Valve (NRV)</text>

          <text x="167" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">External Thread: Crest मोटी | Internal: Crest पतली</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 16: Year 2 ED — Surface Roughness प्रतीक (Ra / N1–N12) व Pipe/Valve/Thread कन्वेंशन</div>
    </div>
  `,

  marking_datum_punches: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Datum Edges, Scriber Tilt and 30/60/90 Punches">
        <!-- 1. Two Datum Edges & Witness Marks -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="350" height="175" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="175" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Datum Edges व Witness Marks नियम</text>
          <!-- Workpiece -->
          <rect x="55" y="42" width="185" height="100" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <!-- Datum Edge 1 (Left) & Datum Edge 2 (Bottom) -->
          <line x1="55" y1="42" x2="55" y2="142" stroke="#dc2626" stroke-width="4.5"/>
          <line x1="55" y1="142" x2="240" y2="142" stroke="#dc2626" stroke-width="4.5"/>
          <text x="42" y="92" text-anchor="middle" transform="rotate(-90 42 92)" font-size="10.5" font-weight="700" fill="#dc2626">Datum Edge 1 (90°)</text>
          <text x="148" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Datum Edge 2 (Reference)</text>
          <!-- Scribed line + Witness marks (60° Dot Punch) -->
          <line x1="55" y1="78" x2="190" y2="78" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="82" cy="78" r="2.6" fill="#1e3a8a"/>
          <circle cx="110" cy="78" r="2.6" fill="#1e3a8a"/>
          <circle cx="138" cy="78" r="2.6" fill="#1e3a8a"/>
          <circle cx="166" cy="78" r="2.6" fill="#1e3a8a"/>
          <!-- Hole circle + 90° centre punch -->
          <circle cx="190" cy="105" r="20" fill="none" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4,2"/>
          <circle cx="190" cy="105" r="4" fill="#dc2626"/>
          <text x="292" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">60° Dot Punch</text>
          <text x="292" y="87" text-anchor="middle" font-size="9.5" fill="#475569">(Witness Marks)</text>
          <text x="292" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">90° Centre Punch</text>
          <text x="292" y="129" text-anchor="middle" font-size="9.5" fill="#475569">(118° Drill सीटिंग)</text>
        </g>

        <!-- 2. 30° / 60° / 90° Punch Comparison + Scriber 12°-15° -->
        <g transform="translate(380,15)">
          <rect x="0" y="0" width="345" height="175" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="172" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. Punch कोण तुलना व Scriber (12°–15°)</text>
          <!-- 30° Prick -->
          <polygon points="55,44 75,44 65,104" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <text x="65" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">30° Prick</text>
          <text x="65" y="139" text-anchor="middle" font-size="9.5" fill="#475569">Divider की</text>
          <text x="65" y="152" text-anchor="middle" font-size="9.5" fill="#475569">नोक बैठाने</text>
          <!-- 60° Dot -->
          <polygon points="135,44 173,44 154,104" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <text x="154" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">60° Dot</text>
          <text x="154" y="139" text-anchor="middle" font-size="9.5" fill="#475569">Witness Marks</text>
          <text x="154" y="152" text-anchor="middle" font-size="9.5" fill="#475569">(3–5 mm दूरी)</text>
          <!-- 90° Centre -->
          <polygon points="225,44 285,44 255,104" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <text x="255" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">90° Centre</text>
          <text x="255" y="139" text-anchor="middle" font-size="9.5" fill="#475569">ड्रिलिंग से पहले</text>
          <text x="255" y="152" text-anchor="middle" font-size="9.5" fill="#475569">केंद्र चिह्न</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 6A: Datum Edges, Witness Marks व 30° (Prick), 60° (Dot), 90° (Centre) पंच कोण तुलना</div>
    </div>
  `,

  sine_bar_diagram: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sine Bar Principle, Slip Gauges & DTI Verification">
        <!-- Surface Plate Base -->
        <rect x="30" y="172" width="430" height="22" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
        <text x="245" y="187" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Surface Plate (समतल आधार सतह)</text>
        <!-- Left Roller -->
        <circle cx="95" cy="154" r="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <circle cx="95" cy="154" r="3" fill="#dc2626"/>
        <!-- Slip Gauges Stack on Right -->
        <rect x="330" y="120" width="56" height="52" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <line x1="330" y1="138" x2="386" y2="138" stroke="#b45309" stroke-width="1.2"/>
        <line x1="330" y1="156" x2="386" y2="156" stroke="#b45309" stroke-width="1.2"/>
        <text x="415" y="148" font-size="11" font-weight="700" fill="#b45309">Slip Gauges</text>
        <text x="415" y="162" font-size="11" font-weight="700" fill="#b45309">ऊँचाई = H</text>
        <!-- Right Roller on Slip Gauges -->
        <circle cx="358" cy="102" r="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <circle cx="358" cy="102" r="3" fill="#dc2626"/>
        <!-- Inclined Sine Bar Body connecting rollers -->
        <g transform="translate(95,154) rotate(-11.2)">
          <rect x="-15" y="-36" width="298" height="22" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
          <circle cx="65" cy="-25" r="5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
          <circle cx="135" cy="-25" r="5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
          <circle cx="205" cy="-25" r="5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
          <text x="135" y="-42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Sine Bar (L = 100 / 200 / 250 mm)</text>
        </g>
        <!-- Angle arc -->
        <path d="M150,172 A55,55 0 0,0 147,156" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="160" y="166" font-size="12" font-weight="700" fill="#dc2626">θ</text>
        <!-- Formula Box on Right -->
        <g transform="translate(490,22)">
          <rect x="0" y="0" width="232" height="172" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="116" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">Sine Bar सूत्र व नियम</text>
          <text x="116" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#dc2626">sin θ = H / L</text>
          <text x="14" y="82" font-size="11" fill="#0f172a">• H = Slip Gauges की कुल ऊँचाई</text>
          <text x="14" y="102" font-size="11" fill="#0f172a">• L = दोनों रोलरों के केंद्र की दूरी</text>
          <text x="14" y="122" font-size="11" fill="#0f172a">• मानक L = 100, 200, 250 mm</text>
          <text x="14" y="144" font-size="11" font-weight="700" fill="#b45309">⚠️ अधिकतम कोण सीमा = 45°</text>
          <text x="14" y="161" font-size="10" fill="#475569">(समतलता जांच: Dial Test Indicator से)</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 6B: Sine Bar (Trigonometry सिद्धांत: sin θ = H / L, Slip Gauges व 45° सीमा)</div>
    </div>
  `,

  basic_fitting_file_methods: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Filing Methods: Cross Filing, Draw Filing and Safe Edge">
        <!-- 1. Cross Filing -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="225" height="175" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="112" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Cross Filing (45° तिरछी)</text>
          <rect x="52" y="48" width="120" height="72" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <line x1="65" y1="125" x2="155" y2="42" stroke="#2563eb" stroke-width="3"/>
          <line x1="155" y1="125" x2="65" y2="42" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3"/>
          <text x="112" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">45° बायाँ ↔ 45° दायाँ दिशा</text>
          <text x="112" y="159" text-anchor="middle" font-size="10" fill="#475569">ऊँचे स्थान (High Spots) जाँचने हेतु</text>
        </g>

        <!-- 2. Draw Filing -->
        <g transform="translate(257,15)">
          <rect x="0" y="0" width="225" height="175" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="112" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. Draw Filing (चिकनी फिनिश)</text>
          <rect x="58" y="65" width="110" height="46" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <!-- File across 90 deg -->
          <rect x="92" y="34" width="40" height="106" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="72" y1="88" x2="48" y2="88" stroke="#15803d" stroke-width="2.5"/>
          <polygon points="48,88 57,83 57,93" fill="#15803d"/>
          <line x1="152" y1="88" x2="176" y2="88" stroke="#15803d" stroke-width="2.5"/>
          <polygon points="176,88 167,83 167,93" fill="#15803d"/>
          <text x="112" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">दोनों हाथों से 90° आड़ी चाल</text>
          <text x="112" y="168" text-anchor="middle" font-size="10" fill="#475569">Mirror-like Surface Finish</text>
        </g>

        <!-- 3. Hand File Safe Edge at 90° Shoulder -->
        <g transform="translate(499,15)">
          <rect x="0" y="0" width="226" height="175" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="113" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">3. Hand File (Safe Edge)</text>
          <!-- L-shaped workpiece -->
          <path d="M45,42 L72,42 L72,102 L180,102 L180,128 L45,128 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <!-- Hand file resting against vertical wall -->
          <rect x="74" y="84" width="88" height="16" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <line x1="74" y1="84" x2="74" y2="100" stroke="#dc2626" stroke-width="3.5"/>
          <text x="118" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Safe Edge (बिना दाँते का किनारा)</text>
          <text x="113" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">90° दीवार सुरक्षित रहती है</text>
          <text x="113" y="164" text-anchor="middle" font-size="9.5" fill="#475569">चौड़ाई पूरी लंबाई में समानांतर</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 7A: Cross Filing, Draw Filing व 90° कोने पर Hand (Safe Edge) File का उपयोग</div>
    </div>
  `,

  basic_fitting_chisel_crowning: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chisel Inclination Effects and Crowning">
        <!-- 1. Correct vs Too Low vs Too High Inclination -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="465" height="175" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="232" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1. Chipping के दौरान झुकाव कोण (Angle of Inclination) का प्रभाव</text>
          <!-- Too Low -->
          <rect x="20" y="112" width="120" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <polygon points="48,112 120,82 128,96" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
          <text x="80" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">झुकाव कम (α ≈ 0°)</text>
          <text x="80" y="165" text-anchor="middle" font-size="9.5" fill="#475569">छेनी ऊपर फिसल जाएगी</text>
          <!-- Correct -->
          <rect x="172" y="112" width="120" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <polygon points="198,112 252,55 266,68" fill="#16a34a" fill-opacity="0.35" stroke="#15803d" stroke-width="1.8"/>
          <text x="232" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">सही झुकाव (MS: 34.5°)</text>
          <text x="232" y="165" text-anchor="middle" font-size="9.5" fill="#475569">α व γ संतुलित = साफ चिपिंग</text>
          <!-- Too High -->
          <rect x="324" y="112" width="120" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <polygon points="364,118 394,44 412,50" fill="#dc2626" fill-opacity="0.25" stroke="#dc2626" stroke-width="1.8"/>
          <text x="384" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">झुकाव अधिक (γ कम)</text>
          <text x="384" y="165" text-anchor="middle" font-size="9.5" fill="#475569">धार धातु में अंदर धँसेगी</text>
        </g>

        <!-- 2. Crowning of Chisel -->
        <g transform="translate(495,15)">
          <rect x="0" y="0" width="230" height="175" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="115" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">2. Crowning (हल्की गोलाई)</text>
          <path d="M55,45 L175,45 L175,92 Q115,112 55,92 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <line x1="55" y1="104" x2="175" y2="104" stroke="#dc2626" stroke-dasharray="4,3" stroke-width="1.5"/>
          <text x="115" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">कटिंग एज पर हल्का उभार</text>
          <text x="115" y="148" text-anchor="middle" font-size="9.5" fill="#475569">कोने धँसने व टूटने से बचाता है</text>
          <text x="115" y="163" text-anchor="middle" font-size="9.5" fill="#475569">सीधी रेखा में चिपिंग आसान</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 7B: Cold Chisel — Clearance/Rake Angle पर झुकाव का प्रभाव व Crowning</div>
    </div>
  `,

  materials_steel_carbon_chart: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Iron-Carbon Percentage Spectrum & Furnaces">
        <!-- Top: Carbon % Spectrum -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="710" height="86" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="355" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">कार्बन प्रतिशत (Carbon %) के अनुसार लोहे व स्टील का वर्गीकरण</text>
          <!-- Segments -->
          <rect x="18" y="34" width="110" height="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
          <text x="73" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Wrought (&lt;0.1%)</text>

          <rect x="128" y="34" width="142" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
          <text x="199" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Mild Steel (0.15–0.3%)</text>

          <rect x="270" y="34" width="142" height="28" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4"/>
          <text x="341" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Med Carbon (0.3–0.7%)</text>

          <rect x="412" y="34" width="142" height="28" fill="#fed7aa" stroke="#ea580c" stroke-width="1.4"/>
          <text x="483" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">High Carbon (0.7–1.4%)</text>

          <rect x="554" y="34" width="138" height="28" fill="#fecaca" stroke="#dc2626" stroke-width="1.4"/>
          <text x="623" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Cast Iron (2–4.5%)</text>

          <text x="355" y="77" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">→ कार्बन % बढ़ने पर Hardness व Brittleness बढ़ती है, जबकि Ductility व Weldability घटती है →</text>
        </g>

        <!-- Bottom: 3 Furnaces -->
        <g transform="translate(15,112)">
          <rect x="0" y="0" width="226" height="78" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="113" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Blast Furnace (1000–1700°C)</text>
          <text x="113" y="42" text-anchor="middle" font-size="10.5" fill="#0f172a">Ore + Coke + Limestone → Pig Iron</text>
          <text x="113" y="61" text-anchor="middle" font-size="10" fill="#475569">Tuyeres से गर्म हवा; ऊपर Slag निकलता है</text>
        </g>
        <g transform="translate(257,112)">
          <rect x="0" y="0" width="226" height="78" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="113" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">2. Cupola Furnace</text>
          <text x="113" y="42" text-anchor="middle" font-size="10.5" fill="#0f172a">Pig Iron + Scrap → Cast Iron (2–4% C)</text>
          <text x="113" y="61" text-anchor="middle" font-size="10" fill="#475569">Grey, White, Malleable &amp; SG Iron</text>
        </g>
        <g transform="translate(499,112)">
          <rect x="0" y="0" width="226" height="78" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="113" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. Puddling Furnace (Reverberatory)</text>
          <text x="113" y="42" text-anchor="middle" font-size="10.5" fill="#0f172a">Pig Iron Refining → Wrought Iron (99.9%)</text>
          <text x="113" y="61" text-anchor="middle" font-size="10" fill="#475569">Muck/Puddle Bars व Slag Fibres</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 8A: कार्बन प्रतिशत वर्गीकरण तथा Blast, Cupola व Puddling भट्टी तुलना</div>
    </div>
  `,

  heat_treatment_curves: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heat Treatment Cooling Rates and Tempering Colors">
        <!-- Left: Cooling Curve Graph -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="440" height="175" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="220" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Heat Treatment: ठंडा करने की दर (Cooling Curves)</text>
          <!-- Axes -->
          <line x1="48" y1="35" x2="48" y2="152" stroke="#334155" stroke-width="1.8"/>
          <line x1="48" y1="152" x2="415" y2="152" stroke="#334155" stroke-width="1.8"/>
          <text x="22" y="95" text-anchor="middle" transform="rotate(-90 22 95)" font-size="10" font-weight="700" fill="#334155">Temp (°C)</text>
          <text x="230" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Time (समय) →</text>
          <!-- Critical Temp line -->
          <line x1="48" y1="54" x2="410" y2="54" stroke="#dc2626" stroke-dasharray="5,3" stroke-width="1.3"/>
          <text x="342" y="49" font-size="9.5" font-weight="700" fill="#dc2626">Critical (~723–850°C)</text>
          <!-- Heating up -->
          <path d="M55,146 L115,52" fill="none" stroke="#ea580c" stroke-width="2.5"/>
          <!-- Quenching / Hardening -->
          <path d="M115,52 L145,146" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <text x="165" y="138" font-size="10" font-weight="700" fill="#dc2626">Hardening (Brine/Water)</text>
          <!-- Normalizing -->
          <path d="M115,52 Q185,95 250,146" fill="none" stroke="#2563eb" stroke-width="2.4"/>
          <text x="232" y="112" font-size="10" font-weight="700" fill="#2563eb">Normalizing (Still Air)</text>
          <!-- Annealing -->
          <path d="M115,52 Q245,70 385,146" fill="none" stroke="#16a34a" stroke-width="2.4"/>
          <text x="315" y="88" font-size="10" font-weight="700" fill="#166534">Annealing (भट्टी में धीरे)</text>
        </g>

        <!-- Right: Tempering Colors & Case Hardening -->
        <g transform="translate(470,15)">
          <rect x="0" y="0" width="255" height="175" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="127" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">Tempering तापमान व टूल रंग</text>
          <rect x="16" y="34" width="222" height="22" rx="4" fill="#fef08a" stroke="#ca8a04"/>
          <text x="127" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">230°C (Pale Straw): Scriber / Razor</text>
          <rect x="16" y="62" width="222" height="22" rx="4" fill="#fdba74" stroke="#c2410c"/>
          <text x="127" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#7c2d12">250°C (Brown): Tap / Die / Reamer</text>
          <rect x="16" y="90" width="222" height="22" rx="4" fill="#d8b4fe" stroke="#7e22ce"/>
          <text x="127" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#581c87">280°C (Purple): Chisel / Punch</text>
          <rect x="16" y="118" width="222" height="22" rx="4" fill="#93c5fd" stroke="#1d4ed8"/>
          <text x="127" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">300°C (Blue): Springs / Screwdriver</text>
          <text x="127" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Mild Steel (&lt;0.3% C) ⇒ Case Hardening</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 8B: Heat Treatment कूलिंग कर्व्स व Tempering रंग तापमान तालिका</div>
    </div>
  `,

  sheet_metal_notches_seams: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sheet Metal 5 Notches and Seam Allowances">
        <!-- Left: 5 Notches -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="420" height="175" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="210" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1. कोनों की Overlapping रोकने वाले 5 Notches</text>
          <!-- Square Notch -->
          <path d="M22,42 L68,42 L68,66 L92,66 L92,102 L22,102 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
          <text x="57" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Square Notch</text>
          <text x="57" y="136" text-anchor="middle" font-size="9" fill="#475569">(चौकोर ट्रे/डिब्बा)</text>
          <!-- Slant Notch -->
          <path d="M122,42 L152,42 L176,66 L192,66 L192,102 L122,102 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
          <text x="157" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Slant (45°)</text>
          <text x="157" y="136" text-anchor="middle" font-size="9" fill="#475569">(Single Hem कोने)</text>
          <!-- V-Notch -->
          <path d="M222,42 L244,42 L257,72 L270,42 L292,42 L292,102 L222,102 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
          <text x="257" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">V-Notch</text>
          <text x="257" y="136" text-anchor="middle" font-size="9" fill="#475569">(90°/कोणीय मोड़)</text>
          <!-- Wire Notch -->
          <path d="M322,42 L348,42 L348,58 L368,58 L368,74 L392,74 L392,102 L322,102 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
          <text x="357" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Wire Notch</text>
          <text x="357" y="136" text-anchor="middle" font-size="9" fill="#475569">(Wired Edge कोना)</text>
          <text x="210" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Straight Notch = केवल किनारा मोड़ लाइन तक सीधा कट</text>
        </g>

        <!-- Right: Seam & Wiring Allowances -->
        <g transform="translate(450,15)">
          <rect x="0" y="0" width="275" height="175" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="137" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">2. NIMI Allowances सूत्र (W=Fold, T=Sheet)</text>
          <text x="14" y="46" font-size="10.8" font-weight="700" fill="#0f172a">• Grooved Seam: <tspan fill="#dc2626">W + 3T</tspan></text>
          <text x="14" y="68" font-size="10.8" font-weight="700" fill="#0f172a">• Double Grooved Seam: <tspan fill="#dc2626">4W + 4T</tspan></text>
          <text x="14" y="90" font-size="10.8" font-weight="700" fill="#0f172a">• Paned-Down Joint (P): <tspan fill="#1d4ed8">2W + 2T</tspan></text>
          <text x="14" y="112" font-size="10.8" font-weight="700" fill="#0f172a">• Knocked-Up Joint (K): <tspan fill="#1d4ed8">2W + 3T</tspan></text>
          <text x="14" y="134" font-size="10.8" font-weight="700" fill="#0f172a">• Wiring Allowance: <tspan fill="#15803d">2.5d + t</tspan></text>
          <text x="14" y="156" font-size="10.8" font-weight="700" fill="#0f172a">• Hemming: <tspan fill="#b45309">3T से 4T (न्यूनतम 4 mm)</tspan></text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 9A: Sheet Metal के 5 Notches व NIMI जॉइनिंग/वायरिंग Allowances सूत्र</div>
    </div>
  `,

  sheet_metal_development: `
    <div class="diagram-card">
      <svg viewBox="0 0 740 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sheet Metal Pattern Development 3 Methods">
        <!-- 1. Parallel Line -->
        <g transform="translate(15,15)">
          <rect x="0" y="0" width="225" height="165" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Parallel Line Method</text>
          <ellipse cx="42" cy="56" rx="18" ry="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <rect x="24" y="56" width="36" height="58" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <rect x="78" y="52" width="128" height="62" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="142" y="86" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">L = πD + Allowance</text>
          <text x="112" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Cylinder, Prism, Pipe Elbow</text>
          <text x="112" y="151" text-anchor="middle" font-size="9.5" fill="#475569">व T-Joint के लिए</text>
        </g>
        <!-- 2. Radial Line -->
        <g transform="translate(257,15)">
          <rect x="0" y="0" width="225" height="165" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
          <text x="112" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">2. Radial Line Method</text>
          <polygon points="48,44 26,112 70,112" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
          <path d="M120,44 L198,95 A95,95 0 0,1 135,126 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="120" cy="44" r="3" fill="#dc2626"/>
          <text x="112" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Cone, Funnel (कीप), Pyramid</text>
          <text x="112" y="156" text-anchor="middle" font-size="9.5" fill="#475569">एक Apex से निकलती किरणें</text>
        </g>
        <!-- 3. Triangulation -->
        <g transform="translate(499,15)">
          <rect x="0" y="0" width="226" height="165" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
          <text x="113" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. Triangulation Method</text>
          <polygon points="40,112 185,112 150,48 75,48" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
          <line x1="40" y1="112" x2="150" y2="48" stroke="#15803d" stroke-dasharray="4,2" stroke-width="1.3"/>
          <line x1="112" y1="112" x2="150" y2="48" stroke="#15803d" stroke-dasharray="4,2" stroke-width="1.3"/>
          <line x1="112" y1="112" x2="75" y2="48" stroke="#15803d" stroke-dasharray="4,2" stroke-width="1.3"/>
          <text x="113" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Square-to-Round Transition</text>
          <text x="113" y="152" text-anchor="middle" font-size="9.5" fill="#475569">सतह को त्रिभुजों में बाँटकर</text>
        </g>
      </svg>
      <div class="diagram-caption">चित्र 9B: Pattern Development की 3 विधियाँ — Parallel Line, Radial Line व Triangulation</div>
    </div>
  `,

  hierarchy_of_control: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hierarchy of Control Inverted Pyramid"><rect x="10" y="10" width="740" height="265" rx="12" fill="var(--bg-card, #ffffff)" stroke="#cbd5e1" stroke-width="1.5"/><text x="380" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">Hierarchy of Control (खतरा नियंत्रण के 5 स्तर)</text><polygon points="40,52 400,52 370,92 70,92" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/><text x="220" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">1. ELIMINATION (खतरे को जड़ से हटाना)</text><polygon points="70,96 370,96 340,136 100,136" fill="#0d9488" stroke="#134e4a" stroke-width="1.5"/><text x="220" y="121" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2. SUBSTITUTION (सुरक्षित विकल्प से बदलना)</text><polygon points="100,140 340,140 310,180 130,180" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/><text x="220" y="165" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">3. ENGINEERING CONTROL (Guard / Exhaust)</text><polygon points="130,184 310,184 280,224 160,224" fill="#d97706" stroke="#78350f" stroke-width="1.5"/><text x="220" y="209" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">4. ADMINISTRATIVE (SOP, Sign)</text><polygon points="160,228 280,228 250,264 190,264" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/><text x="220" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">5. PPE</text><line x1="425" y1="62" x2="425" y2="254" stroke="#334155" stroke-width="2.5"/><polygon points="425,54 419,68 431,68" fill="#16a34a"/><polygon points="425,262 419,248 431,248" fill="#dc2626"/><text x="442" y="76" font-size="12" font-weight="700" fill="#16a34a">सबसे प्रभावी (Most Effective): मशीन/प्रक्रिया से खतरा ही खत्म</text><text x="442" y="120" font-size="12" font-weight="600" fill="currentColor">तेज जहरीले सॉल्वेंट की जगह सुरक्षित क्लीनर का उपयोग</text><text x="442" y="164" font-size="12" font-weight="600" fill="currentColor">Safety Guard, Interlock, Local Exhaust Ducting लगाना</text><text x="442" y="208" font-size="12" font-weight="600" fill="currentColor">ट्रेनिंग, शिफ्ट रोटेशन, Safety Signs व SOP नियम</text><text x="442" y="250" font-size="12" font-weight="700" fill="#dc2626">अंतिम उपाय (Least Effective): Helmet, Goggles, Gloves, Shoes</text></svg>
      <div class="diagram-caption">चित्र: कार्यस्थल पर खतरे (Hazard) को नियंत्रित करने के 5 स्तर — सबसे प्रभावी से सबसे अंतिम उपाय</div>
    </div>
  `,

  fire_triangle_extinguisher: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fire Triangle and Fire Extinguisher Guide"><rect x="8" y="8" width="744" height="254" rx="12" fill="var(--bg-card, #ffffff)" stroke="#cbd5e1" stroke-width="1.5"/><text x="175" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">Fire Triangle &amp; Tetrahedron</text><polygon points="175,58 75,205 275,205" fill="#fef2f2" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/><polygon points="175,112 135,182 215,182" fill="#fee2e2" stroke="#ea580c" stroke-width="2" stroke-dasharray="4,3"/><text x="175" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">4th: Chain</text><text x="175" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Reaction</text><text x="108" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c" transform="rotate(-56 108 128)">HEAT (ऊष्मा)</text><text x="242" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb" transform="rotate(56 242 128)">OXYGEN (O₂)</text><text x="175" y="222" text-anchor="middle" font-size="12" font-weight="800" fill="#854d0e">FUEL (ईंधन)</text><text x="175" y="246" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Cooling (−Heat) | Starving (−Fuel) | Smothering (−O₂)</text><line x1="348" y1="24" x2="348" y2="246" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,4"/><text x="550" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">Fire Classes &amp; Extinguisher + PASS विधि</text><rect x="366" y="48" width="370" height="28" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="376" y="66" font-size="11.5" font-weight="700" fill="#1e3a8a">Class A (लकड़ी/कागज/कपड़ा) → Water / Foam / ABC Powder</text><rect x="366" y="82" width="370" height="28" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="376" y="100" font-size="11.5" font-weight="700" fill="#78350f">Class B (पेट्रोल/तेल/पेंट) → Foam / CO₂ / DCP (पानी ❌)</text><rect x="366" y="116" width="370" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a"/><text x="376" y="134" font-size="11.5" font-weight="700" fill="#14532d">Class C (LPG/गैस) → DCP / CO₂ (पहले वाल्व बंद करें)</text><rect x="366" y="150" width="370" height="28" rx="6" fill="#faf5ff" stroke="#7c3aed"/><text x="376" y="168" font-size="11.5" font-weight="700" fill="#4c1d95">Class D (धातु: Mg, Na, K) → Special Dry Powder / सूखी रेत</text><rect x="366" y="184" width="370" height="28" rx="6" fill="#fef2f2" stroke="#dc2626"/><text x="376" y="202" font-size="11.5" font-weight="700" fill="#7f1d1d">Live Electrical Fire → केवल CO₂ / Halon / DCP (Water/Foam ❌)</text><rect x="366" y="220" width="370" height="30" rx="6" fill="#1e293b"/><text x="551" y="239" text-anchor="middle" font-size="12" font-weight="700" fill="#fde047">PASS: P-Pull Pin → A-Aim Base → S-Squeeze → S-Sweep</text></svg>
      <div class="diagram-caption">चित्र: Fire Triangle & Tetrahedron, आग बुझाने के 3 सिद्धांत (Cooling, Starving, Smothering) तथा PASS विधि</div>
    </div>
  `,

  spanners_pliers_guide: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 255" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spanners Allen Key and Pliers Guide"><rect x="8" y="8" width="744" height="239" rx="12" fill="var(--bg-card, #ffffff)" stroke="#cbd5e1" stroke-width="1.5"/><text x="380" y="32" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">Fastening Tools: Spanners, Allen Key &amp; Pliers पहचान</text><rect x="22" y="46" width="170" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><path d="M55,105 L145,105" stroke="#475569" stroke-width="10" stroke-linecap="round"/><circle cx="52" cy="105" r="16" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/><polygon points="34,98 52,98 52,112 34,112" fill="#f8fafc"/><circle cx="148" cy="105" r="18" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/><polygon points="148,96 168,96 168,114 148,114" fill="#f8fafc"/><line x1="32" y1="105" x2="170" y2="105" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,2"/><text x="107" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">1. Open-End Spanner</text><text x="107" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">जबड़े अक्ष से 15° झुके</text><text x="107" y="166" text-anchor="middle" font-size="10.5" fill="#334155">तंग जगह में पलटकर (Flip)</text><text x="107" y="182" text-anchor="middle" font-size="10.5" fill="#334155">नट घुमाने में सहायक</text><text x="107" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Pull करें, Push नहीं!</text><rect x="204" y="46" width="170" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><line x1="242" y1="105" x2="336" y2="105" stroke="#475569" stroke-width="9"/><circle cx="240" cy="105" r="17" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/><circle cx="240" cy="105" r="10" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-dasharray="3,2"/><circle cx="338" cy="105" r="19" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/><circle cx="338" cy="105" r="11" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-dasharray="3,2"/><text x="289" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">2. Ring Spanner</text><text x="289" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">12-Point (Bi-Hex) ग्रिप</text><text x="289" y="166" text-anchor="middle" font-size="10.5" fill="#334155">नट को चारों तरफ से घेरता है</text><text x="289" y="182" text-anchor="middle" font-size="10.5" fill="#334155">नट के कोने नहीं घिसते</text><text x="289" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">High Torque हेतु श्रेष्ठ</text><rect x="386" y="46" width="170" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><rect x="420" y="99" width="90" height="12" rx="4" fill="#64748b"/><path d="M500,82 L532,82 L532,96 L510,96 L510,114 L532,114 L532,126 L500,126 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/><rect x="505" y="100" width="12" height="10" fill="#cbd5e1" stroke="#334155"/><path d="M478,76 L450,76" stroke="#16a34a" stroke-width="2.5"/><polygon points="445,76 454,71 454,81" fill="#16a34a"/><text x="471" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">3. Adjustable Spanner</text><text x="471" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">बल Fixed Jaw की ओर</text><text x="471" y="166" text-anchor="middle" font-size="10.5" fill="#334155">Worm Screw से साइज सेट</text><text x="471" y="182" text-anchor="middle" font-size="10.5" fill="#334155">Movable Jaw पर जोर न दें</text><text x="471" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Cr-V Steel (Drop-forged)</text><rect x="568" y="46" width="170" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><path d="M600,88 L600,118 L660,118" fill="none" stroke="#334155" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><text x="653" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">4. Allen Key &amp; Pliers</text><text x="653" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">Allen Key: 6-कोना L-रेंच</text><text x="653" y="166" text-anchor="middle" font-size="10.5" fill="#334155">Socket Head Cap Screw हेतु</text><text x="653" y="186" text-anchor="middle" font-size="10.5" fill="#334155">Circlip Plier: Int/Ext रिंग</text><text x="653" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Screwdriver: Blade L × Tip W</text></svg>
      <div class="diagram-caption">चित्र: Open-End (15° Offset), Ring Spanner (12-Point), Adjustable Spanner (Fixed Jaw नियम), Allen Key व Pliers</div>
    </div>
  `,

  tt_steel_rule_special_types: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Special Steel Rules Diagram">
  <!-- 1. Hook Rule -->
  <g transform="translate(15,15)">
    <rect x="0" y="0" width="165" height="200" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="82" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Hook Rule</text>
    <!-- Pipe/Shoulder -->
    <path d="M22,60 L58,60 L58,125 L22,125 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <!-- Hook + Rule -->
    <path d="M46,72 L46,54 L148,54 L148,72 L58,72 L58,92 L46,92 Z" fill="#f8fafc" stroke="#1d4ed8" stroke-width="1.8"/>
    <line x1="65" y1="54" x2="65" y2="62" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="85" y1="54" x2="85" y2="64" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="105" y1="54" x2="105" y2="62" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="125" y1="54" x2="125" y2="64" stroke="#0f172a" stroke-width="1.5"/>
    <text x="52" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">90° Hook (0)</text>
    <text x="82" y="150" text-anchor="middle" font-size="10" fill="#0f172a">छिपे हुए किनारे / पाइप के</text>
    <text x="82" y="165" text-anchor="middle" font-size="10" fill="#0f172a">अंदरूनी सिरे से 0 माप</text>
    <text x="82" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Caliper सेट करने में भी सहायक</text>
  </g>

  <!-- 2. Shrink Rule -->
  <g transform="translate(190,15)">
    <rect x="0" y="0" width="165" height="200" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="82" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. Shrink Rule</text>
    <!-- Standard vs Shrink compare -->
    <text x="14" y="46" font-size="9.5" font-weight="700" fill="#334155">Standard (100 mm):</text>
    <rect x="14" y="52" width="110" height="18" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
    <line x1="124" y1="52" x2="124" y2="100" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="14" y="88" font-size="9.5" font-weight="700" fill="#b45309">Shrink Rule (100 mm):</text>
    <rect x="14" y="94" width="128" height="18" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>
    <text x="142" y="106" font-size="9" font-weight="700" fill="#dc2626">+1–2%</text>
    <text x="82" y="138" text-anchor="middle" font-size="10" fill="#0f172a">Foundry / Pattern Making</text>
    <text x="82" y="154" text-anchor="middle" font-size="9.5" fill="#475569">CI: ~10 mm/m | Brass: ~15 mm/m</text>
    <text x="82" y="170" text-anchor="middle" font-size="9.5" fill="#475569">Al: ~13 mm/m भत्ता</text>
    <text x="82" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">धातु सिकुड़ने के बाद सही माप!</text>
  </g>

  <!-- 3. Keyway Seat Rule -->
  <g transform="translate(365,15)">
    <rect x="0" y="0" width="165" height="200" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="82" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. Keyway Seat Rule</text>
    <!-- Cylindrical Shaft -->
    <ellipse cx="42" cy="88" rx="14" ry="26" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <path d="M42,62 L138,62 A14,26 0 0,1 138,114 L42,114" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <!-- L-section rule sitting on shaft -->
    <path d="M46,62 L134,62 L134,50 L46,50 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/>
    <line x1="46" y1="62" x2="134" y2="62" stroke="#dc2626" stroke-width="2"/>
    <text x="90" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">90° Box Section</text>
    <text x="82" y="142" text-anchor="middle" font-size="10" fill="#0f172a">गोल शाफ्ट के अक्ष के</text>
    <text x="82" y="157" text-anchor="middle" font-size="10" fill="#0f172a">समानांतर (Parallel) लाइन</text>
    <text x="82" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Keyway मार्किंग हेतु श्रेष्ठ</text>
  </g>

  <!-- 4. Steel Tape Floating Hook -->
  <g transform="translate(540,15)">
    <rect x="0" y="0" width="165" height="200" rx="8" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.5"/>
    <text x="82" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">4. Steel Tape Hook</text>
    <!-- Inside vs Outside Hook -->
    <rect x="18" y="48" width="95" height="16" fill="#fef08a" stroke="#a16207" stroke-width="1.3"/>
    <path d="M12,48 L18,48 L18,74 L12,74 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
    <text x="130" y="59" font-size="9" font-weight="700" fill="#15803d">Push (−1mm)</text>
    <rect x="24" y="88" width="95" height="16" fill="#fef08a" stroke="#a16207" stroke-width="1.3"/>
    <path d="M16,88 L22,88 L22,114 L16,114 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
    <text x="134" y="99" font-size="9" font-weight="700" fill="#dc2626">Pull (+1mm)</text>
    <text x="82" y="142" text-anchor="middle" font-size="10" fill="#0f172a">ढीला रिवेट किया हुक जानबूझकर</text>
    <text x="82" y="157" text-anchor="middle" font-size="10" fill="#0f172a">~1 mm खिसकता है</text>
    <text x="82" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">True Zero Accuracy!</text>
  </g>
</svg>
      <div class="diagram-caption">चित्र: विशेष कार्य हेतु प्रयुक्त Steel Rules — Hook Rule, Shrink Rule, Keyway Seat Rule और Steel Tape का Floating Hook</div>
    </div>
  `,

  tt_calipers_comparison: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ordinary Calipers Summary Diagram">
  <!-- 1. Size & Spring vs Firm -->
  <g transform="translate(15,15)">
    <rect x="0" y="0" width="225" height="195" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. साइज व जोड़ (Joint)</text>
    <!-- Caliper outline -->
    <circle cx="85" cy="48" r="6" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M81,52 Q52,95 72,135" fill="none" stroke="#1e293b" stroke-width="3"/>
    <path d="M89,52 Q118,95 98,135" fill="none" stroke="#1e293b" stroke-width="3"/>
    <!-- Size dimension -->
    <line x1="85" y1="48" x2="152" y2="48" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="72" y1="135" x2="152" y2="135" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="145" y1="48" x2="145" y2="135" stroke="#dc2626" stroke-width="1.8"/>
    <text x="176" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">SIZE</text>
    <text x="112" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Pivot Center → Leg Tip</text>
    <text x="112" y="174" text-anchor="middle" font-size="9.5" fill="#475569">Firm Joint vs Spring Joint (Screw)</text>
    <text x="112" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">LC ≈ 0.5 mm (Steel Rule द्वारा)</text>
  </g>

  <!-- 2. Outside vs Inside Transfer -->
  <g transform="translate(250,15)">
    <rect x="0" y="0" width="225" height="195" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="112" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. Rule पर Transfer विधि</text>
    <!-- Outside rule transfer -->
    <rect x="20" y="45" width="185" height="18" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
    <text x="24" y="57" font-size="9" font-weight="700" fill="#0f172a">0</text>
    <circle cx="20" cy="45" r="3" fill="#dc2626"/>
    <text x="112" y="79" text-anchor="middle" font-size="9.5" fill="#0f172a">Outside: 0 सिरे पर उँगली का सहारा</text>
    <!-- Inside rule transfer -->
    <rect x="20" y="96" width="10" height="45" fill="#64748b" stroke="#1e293b" stroke-width="1.2"/>
    <rect x="30" y="108" width="175" height="18" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
    <text x="34" y="120" font-size="9" font-weight="700" fill="#0f172a">0</text>
    <text x="112" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Inside: Surface Plate से सटाकर!</text>
    <text x="112" y="176" text-anchor="middle" font-size="9.5" fill="#475569">Material: HCS / Case Hardened MS</text>
    <text x="112" y="189" text-anchor="middle" font-size="9.5" fill="#475569">Standard: 100, 150, 200, 300 mm</text>
  </g>

  <!-- 3. Jenny / Hermaphrodite Caliper -->
  <g transform="translate(485,15)">
    <rect x="0" y="0" width="220" height="195" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">3. Jenny / Odd-Leg Caliper</text>
    <!-- Jenny shape -->
    <circle cx="95" cy="48" r="6" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
    <!-- Bent leg -->
    <path d="M91,52 L68,118 L78,125" fill="none" stroke="#dc2626" stroke-width="3"/>
    <!-- Straight divider point leg -->
    <path d="M99,52 L122,126" fill="none" stroke="#1d4ed8" stroke-width="3"/>
    <text x="48" y="100" font-size="9.5" font-weight="700" fill="#dc2626">45° Bent</text>
    <text x="148" y="100" font-size="9.5" font-weight="700" fill="#1d4ed8">Divider Pt</text>
    <text x="110" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">मुख्यतः Marking Tool!</text>
    <text x="110" y="164" text-anchor="middle" font-size="9.5" fill="#475569">(A) Heel Type → बाहरी किनारा</text>
    <text x="110" y="178" text-anchor="middle" font-size="9.5" fill="#475569">(B) Bent Leg → अंदरूनी किनारा</text>
    <text x="110" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Round Bar Center निकालने हेतु</text>
  </g>
</svg>
      <div class="diagram-caption">चित्र: कैलीपर का साइज माप (Pivot से Tip), Outside/Inside Transfer नियम तथा Jenny Caliper के दोनों प्रकार (Heel व Bent Leg)</div>
    </div>
  `,

  tt_vernier_zero_error: `
    <div class="diagram-card">
      <svg viewBox="0 0 720 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vernier Caliper Zero Error Diagram">
  <!-- 1. No Zero Error -->
  <g transform="translate(15,15)">
    <rect x="0" y="0" width="220" height="195" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1. No Zero Error (0.00 mm)</text>
    <!-- Main Scale -->
    <rect x="20" y="48" width="180" height="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
    <line x1="55" y1="54" x2="55" y2="72" stroke="#15803d" stroke-width="2.5"/>
    <text x="55" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">0 (MS)</text>
    <line x1="85" y1="60" x2="85" y2="72" stroke="#334155" stroke-width="1.2"/>
    <line x1="115" y1="60" x2="115" y2="72" stroke="#334155" stroke-width="1.2"/>
    <!-- Vernier Scale -->
    <rect x="20" y="72" width="180" height="24" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
    <line x1="55" y1="72" x2="55" y2="90" stroke="#15803d" stroke-width="2.5"/>
    <text x="55" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">0 (VS)</text>
    <line x1="84" y1="72" x2="84" y2="85" stroke="#92400e" stroke-width="1.2"/>
    <line x1="113" y1="72" x2="113" y2="85" stroke="#92400e" stroke-width="1.2"/>
    <text x="110" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">दोनों '0' ठीक एक सीध में</text>
    <text x="110" y="158" text-anchor="middle" font-size="10" fill="#0f172a">True Reading = Observed</text>
    <text x="110" y="178" text-anchor="middle" font-size="9.5" fill="#475569">कोई सुधार आवश्यक नहीं</text>
  </g>

  <!-- 2. Positive Zero Error -->
  <g transform="translate(250,15)">
    <rect x="0" y="0" width="220" height="195" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. Positive Error (+ve)</text>
    <!-- Main Scale -->
    <rect x="20" y="48" width="180" height="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
    <line x1="55" y1="54" x2="55" y2="72" stroke="#0f172a" stroke-width="2.2"/>
    <text x="55" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">0 (MS)</text>
    <line x1="95" y1="58" x2="95" y2="72" stroke="#dc2626" stroke-width="1.8"/>
    <!-- Vernier shifted RIGHT -->
    <rect x="20" y="72" width="180" height="24" fill="#fee2e2" stroke="#991b1b" stroke-width="1.2"/>
    <line x1="68" y1="72" x2="68" y2="90" stroke="#dc2626" stroke-width="2.5"/>
    <text x="68" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">0 (VS दाएँ)</text>
    <line x1="95" y1="72" x2="95" y2="88" stroke="#dc2626" stroke-width="1.8"/>
    <text x="110" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">VS '0' आगे (दाईं ओर) है</text>
    <text x="110" y="146" text-anchor="middle" font-size="10" fill="#0f172a">उदा.: 3री रेखा सीध ⇒ +0.06 mm</text>
    <text x="110" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">नियम: रीडिंग से घटाएँ (−)</text>
    <text x="110" y="182" text-anchor="middle" font-size="9.5" fill="#475569">25.40 − 0.06 = 25.34 mm</text>
  </g>

  <!-- 3. Negative Zero Error -->
  <g transform="translate(485,15)">
    <rect x="0" y="0" width="220" height="195" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="110" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3. Negative Error (−ve)</text>
    <!-- Main Scale -->
    <rect x="20" y="48" width="180" height="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
    <line x1="68" y1="54" x2="68" y2="72" stroke="#0f172a" stroke-width="2.2"/>
    <text x="68" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">0 (MS)</text>
    <line x1="105" y1="58" x2="105" y2="72" stroke="#1d4ed8" stroke-width="1.8"/>
    <!-- Vernier shifted LEFT -->
    <rect x="20" y="72" width="180" height="24" fill="#dbeafe" stroke="#1e40af" stroke-width="1.2"/>
    <line x1="52" y1="72" x2="52" y2="90" stroke="#1d4ed8" stroke-width="2.5"/>
    <text x="52" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">0 (VS बाएँ)</text>
    <line x1="105" y1="72" x2="105" y2="88" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="110" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">VS '0' पीछे (बाईं ओर) है</text>
    <text x="110" y="146" text-anchor="middle" font-size="10" fill="#0f172a">उदा.: 48वीं सीध ⇒ −(50−48)×0.02 = −0.04</text>
    <text x="110" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">नियम: रीडिंग में जोड़ें (+)</text>
    <text x="110" y="182" text-anchor="middle" font-size="9.5" fill="#475569">25.40 + 0.04 = 25.44 mm</text>
  </g>
</svg>
      <div class="diagram-caption">चित्र: जबड़े मिलाने पर Zero Error की 3 स्थितियाँ — No Error, Positive Error (घटाएँ −) तथा Negative Error (जोड़ें +)</div>
    </div>
  `,

  weld_cylinders_polarity_guide: `
    <div class="diagram-card">
      <svg viewBox="0 0 780 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gas Cylinders and DC Welding Polarity Comparison"><rect x="8" y="8" width="372" height="284" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/><text x="194" y="30" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">1. Oxygen vs Acetylene सिलेंडर तुलना</text><rect x="48" y="68" width="54" height="126" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2"/><rect x="65" y="50" width="20" height="20" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><text x="75" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O₂</text><text x="75" y="144" text-anchor="middle" font-size="10" fill="#cbd5e1">Black</text><text x="75" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Oxygen (7 m³)</text><text x="75" y="228" text-anchor="middle" font-size="10.5" fill="currentColor">120–150 kg/cm²</text><text x="75" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">RH Thread</text><text x="75" y="260" text-anchor="middle" font-size="10" fill="#dc2626">तेल/ग्रीस वर्जित!</text><rect x="228" y="84" width="60" height="110" rx="14" fill="#881337" stroke="#4c0519" stroke-width="2"/><rect x="248" y="66" width="20" height="20" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><line x1="244" y1="74" x2="272" y2="74" stroke="#facc15" stroke-width="3"/><text x="258" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C₂H₂</text><text x="258" y="148" text-anchor="middle" font-size="10" fill="#fecdd3">Maroon</text><text x="258" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Acetylene (6 m³)</text><text x="258" y="228" text-anchor="middle" font-size="10.5" fill="currentColor">15–16 kg/cm² (Acetone)</text><text x="258" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">LH Thread (Notch)</text><text x="258" y="260" text-anchor="middle" font-size="10" fill="currentColor">Fuse Plug ~100°C</text><rect x="394" y="8" width="378" height="284" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/><text x="583" y="30" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">2. DC Arc Polarity (2/3 ऊष्मा हमेशा +Ve पर)</text><rect x="410" y="46" width="346" height="108" rx="8" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="1.5"/><text x="424" y="66" font-size="12.5" font-weight="800" fill="#1d4ed8">Straight Polarity (DCEN)</text><text x="424" y="84" font-size="11" fill="currentColor">Electrode (−) → 1/3 ऊष्मा (33%)</text><text x="424" y="102" font-size="11" font-weight="700" fill="#dc2626">Workpiece (+) → 2/3 ऊष्मा (67%)</text><text x="424" y="122" font-size="10.5" fill="currentColor">उपयोग: मोटी प्लेट, गहरी Penetration</text><rect x="652" y="114" width="84" height="18" fill="#64748b" stroke="#0f172a"/><text x="694" y="127" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Job (+)</text><line x1="694" y1="68" x2="694" y2="104" stroke="#334155" stroke-width="5"/><circle cx="694" cy="110" r="6" fill="#f59e0b"/><text x="668" y="82" font-size="12" font-weight="800" fill="#2563eb">(−)</text><rect x="410" y="168" width="346" height="110" rx="8" fill="rgba(220,38,38,0.08)" stroke="#dc2626" stroke-width="1.5"/><text x="424" y="188" font-size="12.5" font-weight="800" fill="#b91c1c">Reverse Polarity (DCEP)</text><text x="424" y="206" font-size="11" font-weight="700" fill="#dc2626">Electrode (+) → 2/3 ऊष्मा (67%)</text><text x="424" y="224" font-size="11" fill="currentColor">Workpiece (−) → 1/3 ऊष्मा (33%)</text><text x="424" y="244" font-size="10.5" fill="currentColor">उपयोग: पतली शीट, Cast Iron, Non-ferrous</text><rect x="652" y="236" width="84" height="18" fill="#64748b" stroke="#0f172a"/><text x="694" y="249" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Job (−)</text><line x1="694" y1="190" x2="694" y2="226" stroke="#334155" stroke-width="5"/><circle cx="694" cy="232" r="6" fill="#f59e0b"/><text x="668" y="204" font-size="12" font-weight="800" fill="#dc2626">(+)</text></svg>
      <div class="diagram-caption">चित्र: (बाएँ) Oxygen बनाम Acetylene सिलेंडर व थ्रेड पहचान; (दाएँ) Straight (DCEN) बनाम Reverse (DCEP) Polarity में 2/3 ऊष्मा वितरण</div>
    </div>
  `,

  drill_operations_tap_set: `
    <div class="diagram-card">
      <svg viewBox="0 0 780 305" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drilling Allied Operations and Hand Tap Set"><text x="390" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">A. ड्रिलिंग के बाद 3 प्रमुख ऑपरेशन (Allied Operations)</text><g transform="translate(30,36)"><rect x="0" y="0" width="220" height="115" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><path d="M35,34 L82,34 L98,54 L98,86 L122,86 L122,54 L138,34 L185,34 L185,86 L35,86 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><line x1="82" y1="34" x2="98" y2="54" stroke="#dc2626" stroke-width="2.5"/><line x1="138" y1="34" x2="122" y2="54" stroke="#dc2626" stroke-width="2.5"/><text x="110" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">1. Countersinking (शंक्वाकार)</text><text x="110" y="104" text-anchor="middle" font-size="10.5" fill="currentColor">कोण: 75° (Rivet), 80°, 90° (Screw), 120°</text></g><g transform="translate(280,36)"><rect x="0" y="0" width="220" height="115" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><path d="M35,34 L78,34 L78,60 L96,60 L96,86 L124,86 L124,60 L142,60 L142,34 L185,34 L185,86 L35,86 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><rect x="78" y="34" width="64" height="26" fill="none" stroke="#dc2626" stroke-width="2"/><text x="110" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">2. Counterboring (बेलनाकार)</text><text x="110" y="104" text-anchor="middle" font-size="10.5" fill="currentColor">Allen Bolt / Socket Screw सिर छिपाने हेतु</text></g><g transform="translate(530,36)"><rect x="0" y="0" width="220" height="115" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><path d="M35,40 Q55,30 75,38 L75,45 L96,45 L96,86 L124,86 L124,45 L145,45 L145,38 Q165,30 185,40 L185,86 L35,86 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><line x1="75" y1="45" x2="145" y2="45" stroke="#16a34a" stroke-width="2.5"/><text x="110" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">3. Spot Facing (सपाट पैड)</text><text x="110" y="104" text-anchor="middle" font-size="10.5" fill="currentColor">खुरदुरी सतह पर वॉशर/नट हेतु समतल सीट</text></g><text x="390" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">B. Hand Tap सेट के 3 टैप (Taper Lead व रिंग पहचान)</text><g transform="translate(30,188)"><rect x="0" y="0" width="220" height="106" rx="8" fill="rgba(37,99,235,0.06)" stroke="#94a3b8" stroke-width="1.3"/><rect x="20" y="22" width="55" height="14" fill="#94a3b8" stroke="#1e293b"/><line x1="38" y1="22" x2="38" y2="36" stroke="#dc2626" stroke-width="2.5"/><polygon points="75,20 135,20 188,26 188,32 135,38 75,38" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/><text x="110" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">1. Taper / First Tap (1 Ring)</text><text x="110" y="74" text-anchor="middle" font-size="10.5" fill="currentColor">6–10 थ्रेड चम्फर्ड (~4° टेपर)</text><text x="110" y="90" text-anchor="middle" font-size="10.5" fill="#1d4ed8">कार्य: थ्रेड शुरू व सीधा गाइड करना</text></g><g transform="translate(280,188)"><rect x="0" y="0" width="220" height="106" rx="8" fill="rgba(217,119,6,0.06)" stroke="#94a3b8" stroke-width="1.3"/><rect x="20" y="22" width="55" height="14" fill="#94a3b8" stroke="#1e293b"/><line x1="35" y1="22" x2="35" y2="36" stroke="#dc2626" stroke-width="2.5"/><line x1="42" y1="22" x2="42" y2="36" stroke="#dc2626" stroke-width="2.5"/><polygon points="75,20 158,20 188,24 188,34 158,38 75,38" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/><text x="110" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">2. Intermediate / Second (2 Rings)</text><text x="110" y="74" text-anchor="middle" font-size="10.5" fill="currentColor">3–4 थ्रेड चम्फर्ड (~10° टेपर)</text><text x="110" y="90" text-anchor="middle" font-size="10.5" fill="#b45309">कार्य: थ्रेड को गहरी फिनिश देना</text></g><g transform="translate(530,188)"><rect x="0" y="0" width="220" height="106" rx="8" fill="rgba(22,163,74,0.06)" stroke="#94a3b8" stroke-width="1.3"/><rect x="20" y="22" width="55" height="14" fill="#94a3b8" stroke="#1e293b"/><line x1="32" y1="22" x2="32" y2="36" stroke="#dc2626" stroke-width="2"/><line x1="38" y1="22" x2="38" y2="36" stroke="#dc2626" stroke-width="2"/><line x1="44" y1="22" x2="44" y2="36" stroke="#dc2626" stroke-width="2"/><polygon points="75,20 176,20 188,23 188,35 176,38 75,38" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/><text x="110" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">3. Bottoming / Plug (3 Rings)</text><text x="110" y="74" text-anchor="middle" font-size="10.5" fill="currentColor">1–2 थ्रेड चम्फर्ड (~20° टेपर)</text><text x="110" y="90" text-anchor="middle" font-size="10.5" fill="#15803d">कार्य: Blind Hole के तल तक थ्रेड</text></g></svg>
      <div class="diagram-caption">चित्र: (ऊपर) Countersinking (शंक्वाकार) बनाम Counterboring (Allen Bolt) बनाम Spot Facing; (नीचे) 1st/2nd/3rd Hand Tap पहचान व रिंग्स</div>
    </div>
  `,

  thread_forms_angles_chart: `
    <div class="diagram-card">
      <svg viewBox="0 0 780 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6 Major Screw Thread Profiles and Angles"><text x="390" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">प्रमुख Screw Threads: क्रॉस-सेक्शन, कोण व उपयोग (100% Exam Chart)</text><g transform="translate(18,36)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><polyline points="28,60 55,24 65,24 92,60 112,60 139,24 149,24 176,60 206,60" fill="none" stroke="#2563eb" stroke-width="2.8"/><text x="118" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">60°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">1. ISO Metric Thread (60°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">सामान्य नट-बोल्ट (Flat Crest/Root)</text></g><g transform="translate(272,36)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><path d="M28,60 Q45,60 55,34 Q63,18 71,34 Q82,60 98,60 Q114,60 125,34 Q133,18 141,34 Q152,60 168,60 L206,60" fill="none" stroke="#2563eb" stroke-width="2.8"/><text x="118" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">55°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">2. BSW / BSP Thread (55°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">Round Crest &amp; Root | पाइप (BSP)</text></g><g transform="translate(526,36)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><path d="M38,60 Q52,60 60,30 Q66,18 72,30 Q80,60 94,60 Q108,60 116,30 Q122,18 128,30 Q136,60 150,60 L198,60" fill="none" stroke="#2563eb" stroke-width="2.8"/><text x="118" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">47.5°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">3. BA Thread (47.5°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">घड़ी, रेडियो व सूक्ष्म इंस्ट्रूमेंट</text></g><g transform="translate(18,158)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><polyline points="26,60 44,24 84,24 102,60 128,60 146,24 186,24 204,60" fill="none" stroke="#0d9488" stroke-width="2.8"/><text x="115" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">29°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">4. Acme Thread (29°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">लेथ का Lead Screw (Half-Nut)</text></g><g transform="translate(272,158)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><polyline points="26,60 50,60 50,24 92,24 92,60 134,60 134,24 176,24 176,60 206,60" fill="none" stroke="#0d9488" stroke-width="2.8"/><text x="113" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">90°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">5. Square Thread (90°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">स्क्रू जैक, बेंच वाइस स्पिंडल</text></g><g transform="translate(526,158)"><rect x="0" y="0" width="236" height="106" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.3"/><polyline points="28,60 44,60 44,24 58,24 96,60 116,60 116,24 130,24 168,60 204,60" fill="none" stroke="#0d9488" stroke-width="2.8"/><text x="90" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">45°</text><text x="118" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">6. Buttress Thread (45°)</text><text x="118" y="96" text-anchor="middle" font-size="10.5" fill="currentColor">एक दिशा भारी भार (Quick Vice)</text></g></svg>
      <div class="diagram-caption">चित्र: ISO Metric (60°), BSW/BSP (55°), BA (47.5°), Acme (29°), Square (90°) व Buttress (45°) थ्रेड प्रोफ़ाइल तुलना</div>
    </div>
  `,

  grinding_wheel_code: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BIS Grinding Wheel 7-Symbol Marking Code Decoder">
  <rect x="8" y="8" width="744" height="279" rx="12" fill="none" stroke="var(--border)" stroke-width="1.5"/>
  <text x="380" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">BIS Grinding Wheel Marking System (IS: 551) — उदाहरण: 51 A 46 L 5 V 23</text>

  <!-- 7 Boxes -->
  <g transform="translate(26,54)">
    <!-- Pos 0 -->
    <rect x="0" y="0" width="84" height="58" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <text x="42" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Pos 0 (Opt.)</text>
    <text x="42" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#0f172a">51</text>

    <!-- Pos 1 -->
    <rect x="96" y="0" width="96" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
    <text x="144" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Pos 1: Abrasive</text>
    <text x="144" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#1d4ed8">A</text>

    <!-- Pos 2 -->
    <rect x="204" y="0" width="96" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
    <text x="252" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Pos 2: Grain</text>
    <text x="252" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#15803d">46</text>

    <!-- Pos 3 -->
    <rect x="312" y="0" width="96" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
    <text x="360" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Pos 3: Grade</text>
    <text x="360" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#b45309">L</text>

    <!-- Pos 4 -->
    <rect x="420" y="0" width="96" height="58" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.2"/>
    <text x="468" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Pos 4: Structure</text>
    <text x="468" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#6d28d9">5</text>

    <!-- Pos 5 -->
    <rect x="528" y="0" width="92" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
    <text x="574" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Pos 5: Bond</text>
    <text x="574" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#b91c1c">V</text>

    <!-- Pos 6 -->
    <rect x="632" y="0" width="76" height="58" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <text x="670" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Pos 6 (Opt.)</text>
    <text x="670" y="46" text-anchor="middle" font-size="22" font-weight="900" fill="#0f172a">23</text>
  </g>

  <!-- Decoder Details -->
  <g font-size="11.5" fill="currentColor">
    <text x="42" y="138" font-weight="700" fill="#1d4ed8">1. Abrasive (अपघर्षक):</text>
    <text x="42" y="155">• A = Al₂O₃ (MS, HSS, Alloy Steel)</text>
    <text x="42" y="171">• C = SiC (Cast Iron, Brass, Carbide)</text>

    <text x="275" y="138" font-weight="700" fill="#15803d">2. Grain Size (दाने का साइज):</text>
    <text x="275" y="155">• Coarse (मोटा): 10 – 24</text>
    <text x="275" y="171">• Medium: 30 – 60 | Fine: 80 – 180</text>
    <text x="275" y="187">• Very Fine: 220 – 600 (बड़ा नं. = बारीक)</text>

    <text x="520" y="138" font-weight="700" fill="#b45309">3. Grade (कठोरता / Bond Strength):</text>
    <text x="520" y="155">• A–H = Soft | I–P = Medium | Q–Z = Hard</text>
    <text x="520" y="171" font-weight="700" fill="#dc2626">• नियम: कठोर धातु → Soft; नरम → Hard</text>

    <line x1="26" y1="202" x2="734" y2="202" stroke="var(--border)" stroke-dasharray="4,4"/>

    <text x="42" y="224" font-weight="700" fill="#6d28d9">4. Structure (कणों के बीच दूरी):</text>
    <text x="42" y="241">• 0–7 = Dense (कठोर व भंगुर धातु)</text>
    <text x="42" y="257">• 8–16 = Open (नरम व डक्टाइल धातु)</text>

    <text x="315" y="224" font-weight="700" fill="#b91c1c">5. Bond (बाँधने वाला पदार्थ):</text>
    <text x="315" y="241">• V = Vitrified (सबसे आम) | B = Resinoid (तेज कट)</text>
    <text x="315" y="257">• R = Rubber | S = Silicate | E = Shellac | Mg = Magnesia</text>

    <text x="380" y="278" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">Exam Trick: "A Grain Grade Structure Bond" → 51 (कंपनी Prefix) + 23 (कंपनी Suffix) वैकल्पिक (Optional) होते हैं!</text>
  </g>
</svg>
      <div class="diagram-caption">चित्र: BIS IS: 551-1966 Grinding Wheel Marking Code डिकोडर (51 A 46 L 5 V 23)</div>
    </div>
  `,

  fits_hole_shaft_basis: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hole Basis System H7 vs Shaft Basis System h6 and Deviations">
  <rect x="8" y="8" width="744" height="304" rx="12" fill="none" stroke="var(--border)" stroke-width="1.5"/>
  <text x="380" y="32" text-anchor="middle" font-size="15.5" font-weight="800" fill="currentColor">BIS Hole Basis (H7 स्थिर) बनाम Shaft Basis (h6 स्थिर) और Deviation शब्दावली</text>

  <!-- LEFT: Hole Basis System -->
  <g transform="translate(24,52)">
    <rect x="0" y="0" width="350" height="210" rx="8" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="175" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">1. Hole Basis System (सबसे प्रचलित — H स्थिर)</text>

    <!-- Zero Line -->
    <line x1="20" y1="125" x2="330" y2="125" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6,3"/>
    <text x="22" y="119" font-size="10.5" font-weight="700" fill="currentColor">Zero Line (Basic Size, EI = 0)</text>

    <!-- Constant Basic Hole H7 -->
    <rect x="35" y="92" width="275" height="33" fill="#bfdbfe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2"/>
    <text x="172" y="113" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Basic Hole (H7) — EI = 0, ES (+ve)</text>

    <!-- Shafts: g6, k6, p6 -->
    <rect x="50" y="142" width="65" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <text x="82" y="160" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e">g6 (Shaft)</text>
    <text x="82" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Clearance Fit</text>

    <rect x="145" y="110" width="65" height="28" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
    <text x="177" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">js6 / k6</text>
    <text x="177" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">Transition Fit</text>

    <rect x="240" y="65" width="65" height="27" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
    <text x="272" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">p6 (Shaft)</text>
    <text x="272" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Interference Fit</text>

    <text x="175" y="202" text-anchor="middle" font-size="10.5" fill="currentColor">क्यों लोकप्रिय? Standard Drill/Reamer से Hole (H) बनाना आसान!</text>
  </g>

  <!-- RIGHT: Shaft Basis System -->
  <g transform="translate(388,52)">
    <rect x="0" y="0" width="348" height="210" rx="8" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <text x="174" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">2. Shaft Basis System (h स्थिर — Bright Bars)</text>

    <!-- Zero Line -->
    <line x1="20" y1="100" x2="328" y2="100" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6,3"/>
    <text x="22" y="94" font-size="10.5" font-weight="700" fill="currentColor">Zero Line (Basic Size, es = 0)</text>

    <!-- Constant Basic Shaft h6 -->
    <rect x="35" y="100" width="275" height="32" fill="#fde68a" fill-opacity="0.75" stroke="#b45309" stroke-width="2"/>
    <text x="172" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">Basic Shaft (h6) — es = 0, ei (−ve)</text>

    <!-- Holes: G7, K7, P7 -->
    <rect x="50" y="55" width="65" height="28" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="82" y="73" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">G7 (Hole)</text>
    <text x="82" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Clearance Fit</text>

    <rect x="145" y="84" width="65" height="28" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
    <text x="177" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">J7 / K7</text>
    <text x="177" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">Transition Fit</text>

    <rect x="240" y="138" width="65" height="28" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/>
    <text x="272" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7f1d1d">P7 (Hole)</text>
    <text x="272" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Interference Fit</text>

    <text x="174" y="202" text-anchor="middle" font-size="10.5" fill="currentColor">उपयोग: Bright drawn shafts (एक ही शाफ्ट पर कई Pulley/Bearing)</text>
  </g>

  <!-- Bottom Formula Bar -->
  <text x="380" y="282" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Tolerance = Upper Limit − Lower Limit (हमेशा +ve)  |  ES/es = Upper Deviation, EI/ei = Lower Deviation</text>
  <text x="380" y="300" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">Max Clearance = Max Hole − Min Shaft  |  Min Clearance (Allowance) = Min Hole − Max Shaft</text>
</svg>
      <div class="diagram-caption">चित्र: Hole Basis (H स्थिर) बनाम Shaft Basis (h स्थिर) व Deviation सूत्र</div>
    </div>
  `,

  lathe_tool_taper_geometry: `
    <div class="diagram-card">
      <svg viewBox="0 0 760 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-Point Lathe Tool Angles and Taper Turning Geometry">
  <rect x="8" y="8" width="744" height="279" rx="12" fill="none" stroke="var(--border)" stroke-width="1.5"/>
  <text x="380" y="32" text-anchor="middle" font-size="15.5" font-weight="800" fill="currentColor">Lathe Single-Point Tool Angles (α + β + γ = 90°) व Taper Turning सूत्र</text>

  <!-- LEFT: Tool Angles -->
  <g transform="translate(24,48)">
    <rect x="0" y="0" width="348" height="225" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
    <text x="174" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">1. Single-Point Cutting Tool Angles</text>

    <!-- Workpiece cylinder edge -->
    <rect x="28" y="42" width="62" height="135" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <text x="59" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Work</text>
    <!-- Vertical tangent reference -->
    <line x1="90" y1="34" x2="90" y2="188" stroke="#dc2626" stroke-dasharray="5,3" stroke-width="1.4"/>
    <!-- Horizontal centre reference -->
    <line x1="90" y1="95" x2="295" y2="95" stroke="#0f766e" stroke-dasharray="5,3" stroke-width="1.4"/>

    <!-- Tool wedge -->
    <polygon points="90,95 275,70 275,158 122,158" fill="#fde68a" stroke="#92400e" stroke-width="2.2"/>
    <!-- Arcs -->
    <path d="M 90 135 A 40 40 0 0 0 105 132" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="108" y="152" font-size="11" font-weight="800" fill="#dc2626">α (Clearance 6°–8°)</text>

    <path d="M 135 89 A 45 45 0 0 1 138 95" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="155" y="70" font-size="11" font-weight="800" fill="#15803d">γ (Rake Angle)</text>

    <text x="195" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">β (Lip / Wedge)</text>

    <text x="174" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">• Al = Positive Rake (15°–20°) | Brass = 0° Rake</text>
    <text x="174" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">• Carbide = Negative Rake | α + β + γ = 90°</text>
  </g>

  <!-- RIGHT: Taper Turning & Change Gear -->
  <g transform="translate(388,48)">
    <rect x="0" y="0" width="348" height="225" rx="8" fill="none" stroke="#0d9488" stroke-width="1.5"/>
    <text x="174" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">2. Taper Turning व Threading Gear Ratio</text>

    <!-- Taper frustum -->
    <polygon points="72,48 252,66 252,118 72,136" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.2"/>
    <!-- Centre line -->
    <line x1="48" y1="92" x2="278" y2="92" stroke="#475569" stroke-dasharray="10,4,2,4" stroke-width="1.4"/>
    <!-- Labels D, d, L, alpha/2 -->
    <line x1="56" y1="48" x2="56" y2="136" stroke="#dc2626" stroke-width="1.6"/>
    <text x="45" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">D</text>

    <line x1="266" y1="66" x2="266" y2="118" stroke="#dc2626" stroke-width="1.6"/>
    <text x="278" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">d</text>

    <line x1="72" y1="150" x2="252" y2="150" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="162" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">Taper Length (L)</text>

    <text x="215" y="55" font-size="11.5" font-weight="800" fill="#b45309">α/2 (Half Angle)</text>

    <text x="174" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">tan(α/2) = (D − d) / (2 × L)</text>
    <text x="174" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Tailstock Offset = [(D−d)/2] × (Total L / Taper L)</text>
    <text x="174" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">Threading Gear: DR / DN = Lead of Work / Lead of Lead Screw</text>
  </g>
</svg>
      <div class="diagram-caption">चित्र: सिंगल-पॉइंट लेथ टूल के कोण (α + β + γ = 90°) व Taper / Threading सूत्र</div>
    </div>
  `
};
