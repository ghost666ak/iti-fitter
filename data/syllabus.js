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
      focus: "Safety + Precision Measuring (Steel Rule, Calipers & Micrometer)",
      targets: ["tt_1_safety", "tt_5_micrometer"],
      tip: "Safety से हर परीक्षा में 4-6 प्रश्न पक्के आते हैं। Micrometer का Least Count (0.01 mm) और रीडिंग फॉर्मूला याद करें।"
    },
    {
      day: "Day 2",
      focus: "Marking Tools + Basic Fitting (Files, Hacksaw, Chisel, Hammer)",
      targets: ["tt_6_marking", "tt_7_basic_fitting"],
      tip: "Punch के कोण (30°/60°/90°), File के Cut/Grade और Hacksaw की Pitch (TPI) रट लें।"
    },
    {
      day: "Day 3",
      focus: "Employability Skills (50 Marks का सबसे आसान स्कोरिंग हिस्सा!)",
      targets: ["es_1_comm_soft", "es_2_digital_ai", "es_3_finance_career"],
      tip: "ES में 25 प्रश्न आते हैं। कंप्यूटर शॉर्टकट, AI, KYC/UPI, और कम्युनिकेशन से बहुत आसान सवाल आते हैं।"
    },
    {
      day: "Day 4",
      focus: "Drilling, Threads, Sheet Metal & Welding",
      targets: ["tt_9_sheet_metal", "tt_10_welding", "tt_11_drilling_threads"],
      tip: "Drill Point Angle (118°), Tap Drill Size (D-P), Oxy-Acetylene Flames और Soldering vs Brazing पर फोकस करें।"
    },
    {
      day: "Day 5",
      focus: "Materials, Limits/Fits, Gauges & Lathe Basics",
      targets: ["tt_8_materials", "tt_12_fits_grinding", "tt_13_lathe_maint"],
      tip: "HSS (18-4-1), 3 प्रकार के Fits, Slip Gauges और Lathe के Chuck/Parts याद करें।"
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

  subjects: [
    {
      id: "TT",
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
      title: "Employability Skills (Year 1)",
      badge: "25 Qs | 50 Marks",
      badgeClass: "badge-green",
      chapters: [
        { id: "es_1_comm_soft", title: "1. Communication, English & Workplace Ethics", statusDefault: "not_started" },
        { id: "es_2_digital_ai", title: "2. Computer, Internet, ICT & AI Basics", statusDefault: "not_started" },
        { id: "es_3_finance_career", title: "3. Financial/Legal Literacy, Entrepreneurship & Career", statusDefault: "not_started" }
      ]
    },
    {
      id: "WCS",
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
      title: "Engineering Drawing (Year 1)",
      badge: "6 Qs | 12 Marks",
      badgeClass: "badge-amber",
      chapters: [
        { id: "ed_1_basics", title: "1. Drawing Instruments, Sheets, Lines & Dimensioning", statusDefault: "not_started" },
        { id: "ed_2_projections", title: "2. Scales, Polygons, Projections & Trade Symbols", statusDefault: "not_started" }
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
    ]
  }
};
