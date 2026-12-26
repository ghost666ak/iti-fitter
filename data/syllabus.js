// Official Verified DGT / NCVT ITI Fitter (CTS 2.0, NSQF Level 4) Syllabus & Exam Data
// Note: No personal identifiers (Roll No, SRN, PRN, Mobile, Email) are stored here.

window.ITI_SYLLABUS = {
  meta: {
    trade: "Fitter (Engineering)",
    scheme: "CTS 2.0 (NSQF Level 4)",
    duration: "2 Years (2400 Hours)",
    revision: "DGT Revised Syllabus (July 2022)",
    sources: [
      { label: "DGT Official Portal", url: "https://dgt.gov.in/" },
      { label: "Bharat Skills (NIMI Books & Question Banks)", url: "https://bharatskills.gov.in/" }
    ]
  },

  cbtPattern: {
    totalQuestions: 75,
    totalMarks: 150,
    durationMinutes: 120,
    marksPerQuestion: 2,
    negativeMarking: "नहीं (No Negative Marking — सभी 75 प्रश्न जरूर हल करें!)",
    passingRule: "संयुक्त CBT में न्यूनतम 33% (अधिकतम स्कोर के लिए 60%+ का लक्ष्य रखें)",
    breakdown: [
      { code: "TT", name: "Trade Theory (व्यावसायिक सिद्धांत)", questions: 38, marks: 76, pct: 50.7, color: "#1d4ed8" },
      { code: "ES", name: "Employability Skills (रोजगार कौशल)", questions: 25, marks: 50, pct: 33.3, color: "#15803d" },
      { code: "WCS", name: "Workshop Calculation & Science", questions: 6, marks: 12, pct: 8.0, color: "#6d28d9" },
      { code: "ED", name: "Engineering Drawing", questions: 6, marks: 12, pct: 8.0, color: "#d97706" }
    ]
  },

  // Fast-Track Exam Sprint Plan (when exam is only days away)
  fastTrackPlan: [
    {
      day: "Day 1",
      focus: "Safety + Fitter Tools Overview + All Measuring Tools",
      targets: ["tt_1_safety", "tt_2_tools_overview", "tt_3_steel_rule", "tt_4_calipers", "tt_5_micrometer"],
      tip: "Safety से 4-6 प्रश्न पक्के आते हैं। Steel Rule (0.5 mm), Vernier (0.02 mm) और Micrometer (0.01 mm) के Least Count व रीडिंग रट लें।"
    },
    {
      day: "Day 2",
      focus: "Marking Tools, Basic Fitting & Practical Bench Work (Jobs 1–5)",
      targets: ["tt_6_marking", "tt_7_basic_fitting", "pr_1_bench_fitting"],
      tip: "Punch के कोण (30°/60°/90°), File के Cut/Grade, Hacksaw Pitch (TPI) और Bench Vice/Try Square प्रैक्टिकल पर फोकस करें।"
    },
    {
      day: "Day 3",
      focus: "Employability Skills (50 Marks — सभी 12 DGT Modules!)",
      targets: ["es_1_comm_soft", "es_2_digital_ai", "es_3_finance_career", "es_4_values_diversity", "es_5_entrepreneur_customer", "es_6_career_apprenticeship"],
      tip: "ES में 25 प्रश्न आते हैं। Communication/English, Excel/Cyber/AI, KYC/UPI, DEI, Customer Service व NAPS से बहुत आसान सवाल आते हैं।"
    },
    {
      day: "Day 4",
      focus: "Sheet Metal, Welding, Drilling & Threads",
      targets: ["tt_9_sheet_metal", "tt_10_welding", "tt_11_drilling_threads"],
      tip: "Drill Point Angle (118°), Tap Drill Size (D-P), Oxy-Acetylene Flames और Soldering vs Brazing पर फोकस करें।"
    },
    {
      day: "Day 5",
      focus: "Materials, Fits/Gauges, Lathe & Practical Jobs 6–10",
      targets: ["tt_8_materials", "tt_12_fits_grinding", "tt_13_lathe_maint", "pr_2_sheet_weld_lathe"],
      tip: "HSS (18-4-1), 3 प्रकार के Fits, Slip Gauges, Lathe के Chuck/Parts और Riveting/Welding/Lathe प्रैक्टिकल पढ़ें।"
    },
    {
      day: "Day 6",
      focus: "WCS (12 Marks) + Engineering Drawing (12 Marks)",
      targets: ["wcs_1_math", "wcs_2_science", "ed_1_basics", "ed_2_projections"],
      tip: "Sheet Sizes (A0-A4), Lines, 1st/3rd Angle Symbol, 1 HP = 735.5W/746W, Ohm's Law और Temperature फॉर्मूले पढ़ें।"
    },
    {
      day: "Day 7",
      focus: "Full 75-Question NIMI CBT Mock Test + Mistake Revision",
      targets: [],
      tip: "पूरा 2 घंटे वाला Mock Test दें, गलत हुए सवालों को Flashcards और Formula Sheet से दोहराएं।"
    }
  ],

  // Fast-Track Exam Sprint Plan for Year 2
  fastTrackPlanYear2: [
    {
      day: "Day 1",
      focus: "Advanced Fitting, Keys, Cotters & Torque Wrenches",
      targets: ["tt2_1_adv_fitting", "pr2_1_adv_fitting_pipes"],
      tip: "Sunk Key (1:100), Cotter (1:24–1:30), Woodruff Key, Circlips और Torque = F×r (N·m) याद करें।"
    },
    {
      day: "Day 2",
      focus: "Precision Gauges (Sine Bar/DTI), Lapping, Honing & Bearings",
      targets: ["tt2_2_precision_surface"],
      tip: "Sine Bar सूत्र (sin θ = h/L), Soft Lap नियम, Honing 45° Cross-Hatch और Bearings/Puller पर ध्यान दें।"
    },
    {
      day: "Day 3",
      focus: "Employability Skills Year 2 (50 Marks Scoring Section!)",
      targets: ["es2_1_comm_career", "es2_2_digital_future", "es2_3_entrepreneur_finance"],
      tip: "NAPS (NAC), CTC vs In-Hand, Excel (=IF/=COUNTIF), Industry 4.0, GeM और Marketing 4Ps रट लें।"
    },
    {
      day: "Day 4",
      focus: "Pipes, Valves (Gate/Globe/NRV) & Drill Jigs / Fixtures",
      targets: ["tt2_3_pipes_valves_jigs"],
      tip: "BSP Thread (55°, 1:16), Union फिटिंग, NRV, 3-2-1 Location Principle और Jig vs Fixture अंतर पक्का करें।"
    },
    {
      day: "Day 5",
      focus: "Power Transmission, Gears, Pneumatics/Hydraulics & CNC",
      targets: ["tt2_4_power_hydraulics", "tt2_5_maint_erection_cnc", "pr2_2_jigs_power_erection"],
      tip: "Gear Module (D/T), FRL Unit, 3/2 & 5/2 DCV Valves, Spirit Level (0.02 mm/m) और CNC G00/G01/M03/M30 कोड पढ़ें।"
    },
    {
      day: "Day 6",
      focus: "WCS Year 2 (12 Marks) + Engineering Drawing Year 2 (12 Marks)",
      targets: ["wcs2_1_algebra_geo", "wcs2_2_strength_heat_cost", "ed2_1_fasteners_joints", "ed2_2_pipes_assemblies"],
      tip: "CG (h/3, 4r/3π, h/4), Stress/Strain/FOS, α:β:γ (1:2:3), Knuckle vs Cotter, Valve Symbols व Roughness (N1–N12) याद करें।"
    },
    {
      day: "Day 7",
      focus: "Year 2 Practice Mock Test + Flashcards & Formula Revision",
      targets: [],
      tip: "Year 2 Practice Test दें, गलत हुए सवालों को Year 2 Flashcards और Formula Sheet से दोहराएं।"
    }
  ],

  subjects: [
    {
      id: "TT",
      year: 1,
      title: "Trade Theory (Year 1)",
      badge: "38 Qs | 76 Marks",
      badgeClass: "badge-blue",
      chapters: [
        { id: "tt_1_safety", title: "1. Safety & Occupational Health", statusDefault: "not_started" },
        { id: "tt_2_tools_overview", title: "2. Fitter Tools (Overview)", statusDefault: "not_started" },
        { id: "tt_3_steel_rule", title: "3. Measuring: Steel Rule", statusDefault: "not_started" },
        { id: "tt_4_calipers", title: "4. Measuring: Calipers (Vernier/Dial/Digital)", statusDefault: "not_started" },
        { id: "tt_5_micrometer", title: "5. Measuring: Micrometer", statusDefault: "not_started" },
        { id: "tt_6_marking", title: "6. Marking & Angular Tools", statusDefault: "not_started" },
        { id: "tt_7_basic_fitting", title: "7. Basic Fitting (Vice, File, Hacksaw, Chisel)", statusDefault: "not_started" },
        { id: "tt_8_materials", title: "8. Engineering Materials & Heat Treatment", statusDefault: "not_started" },
        { id: "tt_9_sheet_metal", title: "9. Sheet Metal, Riveting, Soldering & Brazing", statusDefault: "not_started" },
        { id: "tt_10_welding", title: "10. Arc Welding & Gas Welding", statusDefault: "not_started" },
        { id: "tt_11_drilling_threads", title: "11. Drilling, Reaming, Tapping & Threads", statusDefault: "not_started" },
        { id: "tt_12_fits_grinding", title: "12. Grinding, Scraping, Fits & Gauges", statusDefault: "not_started" },
        { id: "tt_13_lathe_maint", title: "13. Lathe Turning & Basic Maintenance", statusDefault: "not_started" }
      ]
    },
    {
      id: "ES",
      year: 1,
      title: "Employability Skills (Year 1)",
      badge: "25 Qs | 50 Marks",
      badgeClass: "badge-green",
      chapters: [
        { id: "es_1_comm_soft", title: "1. Intro to ES, Communication & Basic English", statusDefault: "not_started" },
        { id: "es_2_digital_ai", title: "2. Essential Digital Skills & AI Basics", statusDefault: "not_started" },
        { id: "es_3_finance_career", title: "3. Financial Literacy, Banking & Legal Awareness", statusDefault: "not_started" },
        { id: "es_4_values_diversity", title: "4. Constitutional Values, Diversity & 21st Century Skills", statusDefault: "not_started" },
        { id: "es_5_entrepreneur_customer", title: "5. Entrepreneurship & Customer Service", statusDefault: "not_started" },
        { id: "es_6_career_apprenticeship", title: "6. Career, Apprenticeship (NAPS) & Job Readiness", statusDefault: "not_started" }
      ]
    },
    {
      id: "WCS",
      year: 1,
      title: "Workshop Calculation & Science",
      badge: "6 Qs | 12 Marks",
      badgeClass: "badge-purple",
      chapters: [
        { id: "wcs_1_math", title: "1. Units, Fractions, Ratio, % & Mensuration", statusDefault: "not_started" },
        { id: "wcs_2_science", title: "2. Density, Power, Heat, Electricity & Levers", statusDefault: "not_started" }
      ]
    },
    {
      id: "ED",
      year: 1,
      title: "Engineering Drawing (Year 1)",
      badge: "6 Qs | 12 Marks",
      badgeClass: "badge-amber",
      chapters: [
        { id: "ed_1_basics", title: "1. Drawing Instruments, Sheets, Lines & Dimensioning", statusDefault: "not_started" },
        { id: "ed_2_projections", title: "2. Scales, Polygons, Projections & Trade Symbols", statusDefault: "not_started" }
      ]
    },
    {
      id: "PR1",
      year: 1,
      title: "Trade Practical (Year 1)",
      badge: "10 Jobs | 250 Marks",
      badgeClass: "badge-red",
      chapters: [
        { id: "pr_1_bench_fitting", title: "1. Bench Fitting, Marking, Drilling & Tapping (Jobs 1–5)", statusDefault: "not_started" },
        { id: "pr_2_sheet_weld_lathe", title: "2. Sheet Metal, Welding, Lathe & Maintenance (Jobs 6–10)", statusDefault: "not_started" }
      ]
    },
    {
      id: "TT2",
      year: 2,
      title: "Trade Theory (Year 2)",
      badge: "15 Modules | Year 2",
      badgeClass: "badge-blue",
      chapters: [
        { id: "tt2_1_adv_fitting", title: "1. Advanced Fitting, Fasteners, Keys & Power Tools", statusDefault: "not_started" },
        { id: "tt2_2_precision_surface", title: "2. Precision Gauges, Lapping, Honing & Bearings", statusDefault: "not_started" },
        { id: "tt2_3_pipes_valves_jigs", title: "3. Pipes, Valves & Drill Jigs / Fixtures", statusDefault: "not_started" },
        { id: "tt2_4_power_hydraulics", title: "4. Power Transmission, Gears & Pneumatics/Hydraulics", statusDefault: "not_started" },
        { id: "tt2_5_maint_erection_cnc", title: "5. Machine Maintenance, Accuracy, Erection & CNC", statusDefault: "not_started" }
      ]
    },
    {
      id: "ES2",
      year: 2,
      title: "Employability Skills (Year 2)",
      badge: "25 Qs | 50 Marks",
      badgeClass: "badge-green",
      chapters: [
        { id: "es2_1_comm_career", title: "1. Workplace Communication, English Fluency & Career", statusDefault: "not_started" },
        { id: "es2_2_digital_future", title: "2. Advanced Excel, LinkedIn, Industry 4.0 & Green Jobs", statusDefault: "not_started" },
        { id: "es2_3_entrepreneur_finance", title: "3. Business Plan, Marketing 4Ps, Costing & Leadership", statusDefault: "not_started" }
      ]
    },
    {
      id: "WCS2",
      year: 2,
      title: "Workshop Calculation & Science (Year 2)",
      badge: "6 Qs | 12 Marks",
      badgeClass: "badge-purple",
      chapters: [
        { id: "wcs2_1_algebra_geo", title: "1. Friction, Centre of Gravity, Cutouts & Algebra", statusDefault: "not_started" },
        { id: "wcs2_2_strength_heat_cost", title: "2. Elasticity, Stress/Strain, Thermal Expansion & Costing", statusDefault: "not_started" }
      ]
    },
    {
      id: "ED2",
      year: 2,
      title: "Engineering Drawing (Year 2)",
      badge: "6 Qs | 12 Marks",
      badgeClass: "badge-amber",
      chapters: [
        { id: "ed2_1_fasteners_joints", title: "1. Threads, Fasteners, Keys, Cotter/Knuckle & Couplings", statusDefault: "not_started" },
        { id: "ed2_2_pipes_assemblies", title: "2. Piping, Valves, Gears, Roughness & Assembly Drawings", statusDefault: "not_started" }
      ]
    },
    {
      id: "PR2",
      year: 2,
      title: "Trade Practical (Year 2)",
      badge: "10 Jobs | 250 Marks",
      badgeClass: "badge-red",
      chapters: [
        { id: "pr2_1_adv_fitting_pipes", title: "1. Advanced Fitting, Gauges, Pipe & Valve Practicals (Jobs 1–5)", statusDefault: "not_started" },
        { id: "pr2_2_jigs_power_erection", title: "2. Drill Jig, Power Trans., Pneumatics & Erection (Jobs 6–10)", statusDefault: "not_started" }
      ]
    }
  ],

  // Complete Official DGT Reference Checklists (Year 1 + Year 2 Roadmap)
  officialChecklists: {
    ttYear1: [
      "1. Safety एवं Occupational Health",
      "2. Fitter Tools (फिटर औजार)",
      "3. Measuring Instruments (Steel Rule, Calipers, Micrometer)",
      "4. Marking एवं Measuring (Surface Plate, Scriber, Punch, Try Square, V-Block)",
      "5. Basic Fitting Operations (Bench Vice, Filing, Hacksawing, Chipping)",
      "6. Engineering Materials एवं Metals (Ferrous, Non-Ferrous, Heat Treatment)",
      "7. Sheet Metal Work (Snips, Stakes, Seams, Development)",
      "8. Riveting, Soldering एवं Brazing",
      "9. Arc Welding एवं Gas Welding",
      "10. Drilling एवं Reaming",
      "11. Tapping एवं Dieing (Threads & Fasteners)",
      "12. Grinding एवं Scraping",
      "13. Fits, Tolerance एवं Interchangeability (Limits, Gauges)",
      "14. Lathe Machine एवं Turning Operations",
      "15. Machine Repair, Overhauling एवं Lubrication"
    ],
    ttYear2: [
      "1. Advanced Fitting एवं Assembly",
      "2. Fasteners, Keys एवं Cotters",
      "3. Power Tools एवं Torque",
      "4. Precision Measuring एवं Gauges",
      "5. Scraping, Lapping एवं Honing",
      "6. Pipe एवं Pipe Joints",
      "7. Valves एवं Pipe Fittings",
      "8. Drill Jigs एवं Templates (Jigs & Fixtures)",
      "9. Power Transmission System",
      "10. Pulleys, Gears, Shafts एवं Bearings",
      "11. Pneumatics एवं Hydraulics",
      "12. Machine Maintenance एवं Repair",
      "13. Machine Tool Inspection एवं Accuracy Testing",
      "14. Machine Erection एवं Foundation",
      "15. Lubrication एवं Industrial Maintenance (CNC Basics सहित)"
    ],
    practicalYear1: [
      "Hand Tools का सुरक्षित प्रयोग (Safe use of hand tools)",
      "Marking एवं Filing (Flatness & Squareness check)",
      "Hacksawing एवं Chipping",
      "Drilling एवं Tapping (Internal & External threads)",
      "Sheet Metal Job (Funnel / Box / Tray)",
      "Riveting एवं Welding (Lap/Butt joints)",
      "Soldering एवं Brazing",
      "Grinding एवं Reaming",
      "Basic Lathe Turning Operations (Facing, Plain, Step, Chamfer)",
      "Basic Machine Repair एवं Preventive Maintenance"
    ],
    edChecklist: [
      "Drawing Instruments एवं उनके उपयोग",
      "Types of Lines एवं Lettering",
      "Geometrical Construction",
      "Dimensioning (Aligned & Unidirectional)",
      "Scales (Plain, Diagonal, RF)",
      "Orthographic Projection (1st Angle & 3rd Angle)",
      "Isometric Projection",
      "Sectional Views",
      "Reading of Job Drawings",
      "Nuts, Bolts एवं Screw Threads की Drawing",
      "Riveted एवं Welded Joints की Drawing",
      "Pipes एवं Pipe Joints की Drawing",
      "Foundation एवं Assembly Drawing"
    ],
    wcsChecklist: [
      "Units एवं Unit Conversion (FPS, CGS, MKS, SI)",
      "Fractions एवं Decimal",
      "HCF एवं LCM",
      "Square एवं Square Root",
      "Ratio एवं Proportion",
      "Percentage",
      "Pythagoras Theorem",
      "Mass, Weight, Volume एवं Density",
      "Speed एवं Velocity",
      "Work, Power एवं Energy",
      "Heat एवं Temperature",
      "Pressure",
      "Basic Electricity (Ohm's Law)",
      "Mensuration (क्षेत्रफल एवं आयतन)",
      "Levers एवं Simple Machines",
      "Trigonometry",
      "Friction एवं Lubrication"
    ],
    esChecklist: [
      "Communication Skills",
      "Self-Management एवं Personality Development",
      "Basic English एवं Workplace Communication",
      "Information & Communication Technology (ICT)",
      "Computer, Digital Skills एवं AI Basics",
      "Entrepreneurship Skills",
      "Financial एवं Legal Literacy",
      "Career Development एवं Job Search",
      "Interview एवं Resume Preparation",
      "Workplace Ethics एवं Teamwork",
      "Safety, Environment एवं Sustainability (POSH Act)"
    ],
    practicalYear2: [
      "Advanced Fitting (Dovetail / Angular / Step Fit)",
      "Precision Fitting (±0.02 mm व Prussian Blue Matching)",
      "Limit / Form Gauge निर्माण (Snap / Radius Gauge)",
      "Pipe Fitting (Cutting, BSP Threading, Bending & Hydro Test)",
      "Valve Overhauling एवं Assembly (Gate / Globe Valve)",
      "Drill Jig निर्माण (Plate Jig व Hardened Drill Bush)",
      "Power Transmission Repair (Belt, Pulley & Coupling Alignment)",
      "Pneumatic / Hydraulic Circuits (3/2 व 5/2 DCV)",
      "Machine Accuracy Testing (Spirit Level, Test Mandrel + DTI)",
      "Machine Erection, Foundation Bolts & Grouting"
    ]
  }
};
