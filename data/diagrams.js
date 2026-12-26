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
  `
};
