import {
  BlogArticle,
  DoctorProfile,
  FaqItem,
  SmileCase,
  Testimonial,
  TreatmentDetail,
} from '../types/clinic';

export const CLINIC_INFO = {
  name: 'Bengaluru Dental Care',
  shortName: 'BDC Dental',
  tagline: 'Precision, Painless Dentistry in Indiranagar, Bengaluru',
  chiefDoctor: 'Dr. Priya Sharma',
  chiefCredentials: 'MDS (Prosthodontics & Implantology), BDS',
  idaReg: 'IDA Reg. No. A-18492',
  kpmeReg: 'KPME Reg. No. BLR/DNT/04821',
  aerbReg: 'AERB Dental X-Ray Certified (KA-XR-90412)',
  phoneDisplay: '+91 80 4123 8900',
  phoneRaw: '+918041238900',
  emergencyDisplay: '+91 98450 72190',
  whatsappNumber: '919845072190',
  email: 'care@bengalurudentalcare.in',
  addressLine1: '428, 100 Feet Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
  landmark: '200m from Indiranagar Metro Station (Near CMH Road Junction)',
  parking: 'Dedicated basement valet parking for 12 cars & covered two-wheeler bay',
  coordinates: { lat: 12.9784, lng: 77.6408 },
  timings: [
    { days: 'Monday – Saturday', hours: '9:30 AM – 8:30 PM' },
    { days: 'Sunday (By Prior Slot)', hours: '10:00 AM – 2:00 PM' },
  ],
  images: {
    heroDoctor: '/src/assets/images/hero_doctor_clinic_1795958517431.jpg',
    sterilizationSuite: '/src/assets/images/clinic_sterilization_suite_1795958517783.jpg',
    smilePortrait: '/src/assets/images/smile_makeover_portrait_1795958518854.jpg',
    implantPrecision: '/src/assets/images/dental_implant_precision_1795958519392.jpg',
    pediatricCare: '/src/assets/images/pediatric_dental_care_1795958519629.jpg',
    teamPortrait: '/src/assets/images/specialist_team_portrait_1795958519501.jpg',
  },
};

export const TRUST_METRICS = [
  { value: '14+ Years', label: 'Clinical Excellence in Bengaluru', detail: 'Led by Dr. Priya Sharma (MDS)' },
  { value: '18,500+', label: 'Happy Smiles Treated', detail: '4.9/5 verified rating across 1,420+ Google reviews' },
  { value: '100% Painless', label: 'Microscopic & Laser Tech', detail: 'Digital CBCT, rotary endodontics & Class-B autoclave' },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma',
    credentials: 'MDS (Prosthodontics & Oral Implantology), BDS',
    role: 'Founder & Chief Dental Surgeon',
    specialtyGroup: 'Prosthodontics',
    registrationNo: 'KSDC Reg. No. 18492-A · IDA Life Member',
    experienceYears: 14,
    specialties: [
      'Single & Full-Mouth Dental Implants',
      'Digital Smile Design',
      'Porcelain Veneers',
      'Full-Mouth Rehabilitation',
    ],
    education:
      'BDS — Nair Hospital Dental College, Mumbai; MDS — Manipal College of Dental Sciences (MCODS), Gold Medalist',
    educationHighlights: [
      'MDS Prosthodontics & Crown-Bridge (University Gold Medalist) — MCODS, Manipal',
      'BDS — Nair Hospital Dental College & Municipal Hospital, Mumbai',
      'Advanced Surgical Implantology Fellowship — Straumann Centre, Zurich',
    ],
    clinicalFocusDetails: [
      {
        area: '3D-Guided Implantology',
        detail: 'Keyhole flapless Straumann & Nobel Biocare implant placement planned via CBCT.',
      },
      {
        area: 'Biomimetic Veneers & Smile Design',
        detail: 'Ultra-thin 0.3mm E-max porcelain veneers with chairside trial smile previews.',
      },
      {
        area: 'Full-Mouth Rehabilitation',
        detail: 'Restoring worn dentition, TMJ bite harmony, and fixed All-on-4 arches.',
      },
    ],
    awards: [
      'Best Prosthodontist & Implantologist — Karnataka Dental Excellence Awards 2024',
      'Fellow, International Congress of Oral Implantologists (ICOI)',
    ],
    bio: 'With over 14 years of specialized clinical experience and 3,200+ implants placed, Dr. Priya Sharma founded Bengaluru Dental Care to replace hurried dental visits with calm, transparent, evidence-based care.',
    consultationDays: 'Mon – Sat (10:00 AM – 7:30 PM)',
    languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
    serviceSlug: 'dental-implants',
    treatmentRoute: '/treatments/dental-implants',
  },
  {
    id: 'dr-vikram-rao',
    name: 'Dr. Vikram Rao',
    credentials: 'MDS (Conservative Dentistry & Endodontics), BDS',
    role: 'Visiting Senior Micro-Endodontist',
    specialtyGroup: 'Endodontics',
    registrationNo: 'KSDC Reg. No. 21045-A · IES Member',
    experienceYears: 11,
    specialties: [
      'Single-Sitting Microscopic RCT',
      'Complex Re-Root Canal Treatment',
      'Bio-Ceramic Vital Pulp Therapy',
    ],
    education:
      'MDS Endodontics — Government Dental College & Research Institute (GDCRI), Bengaluru',
    educationHighlights: [
      'MDS Conservative Dentistry & Endodontics — GDCRI, Bengaluru (Top Ranker)',
      'Certificate in 25x Microscopic Endodontics — Carl Zeiss Academy, Chennai',
      'BDS — M.S. Ramaiah Faculty of Dental Sciences, Bengaluru',
    ],
    clinicalFocusDetails: [
      {
        area: 'Single-Sitting Microscopic RCT',
        detail: '25x optical magnification locates hidden MB2 canals for predictable 45-minute completion.',
      },
      {
        area: 'Failed Root Canal Retreatment',
        detail: 'Ultrasonic removal of fractured instruments, calcified canals, and periapical cysts.',
      },
      {
        area: 'Cracked Tooth & Pulp Preservation',
        detail: 'Bio-ceramic MTA & Biodentine sealing to save borderline deep-decay molars.',
      },
    ],
    awards: [
      'Certified Zeiss Dental Microscope Specialist',
      '10,000+ Painless Root Canals Completed with 98.4% 5-Year Retention',
    ],
    bio: 'Dr. Vikram Rao brings 11 years of micro-endodontic mastery to Bengaluru Dental Care. Known for his unhurried chairside manner and buffered painless anesthesia, he rescues severely infected teeth that patients were told needed extraction elsewhere.',
    consultationDays: 'Tue, Thu, Sat (11:00 AM – 7:00 PM)',
    languages: ['English', 'Kannada', 'Hindi', 'Telugu'],
    serviceSlug: 'root-canal',
    treatmentRoute: '/treatments/root-canal',
  },
  {
    id: 'dr-meera-iyer',
    name: 'Dr. Meera Iyer',
    credentials: 'MDS (Orthodontics & Dentofacial Orthopedics), BDS',
    role: 'Visiting Consultant Orthodontist',
    specialtyGroup: 'Orthodontics',
    registrationNo: 'KSDC Reg. No. 23890-A · IOS Life Member',
    experienceYears: 10,
    specialties: [
      'Invisalign & Clear Aligners',
      'Self-Ligating Ceramic Braces',
      'Adult & Teen Bite Correction',
    ],
    education:
      'MDS Orthodontics — SDM College of Dental Sciences, Dharwad; Certified Invisalign Diamond Provider',
    educationHighlights: [
      'MDS Orthodontics & Dentofacial Orthopedics — SDM Dental College, Dharwad',
      'Invisalign Diamond Tier Clinical Provider & Digital ClinCheck Specialist',
      'BDS — A.B. Shetty Memorial Institute of Dental Sciences, Mangaluru',
    ],
    clinicalFocusDetails: [
      {
        area: 'Digital Clear Aligner Therapy',
        detail: 'Putty-free 3D intraoral scanning and staged aligners tailored for busy Bengaluru professionals.',
      },
      {
        area: 'Low-Friction Self-Ligating Braces',
        detail: 'Tooth-colored ceramic and Damon systems reducing appointment frequency and discomfort.',
      },
      {
        area: 'Early Teen Jaw Guidance',
        detail: 'Non-extraction arch expansion and crossbite correction during adolescent growth spurts.',
      },
    ],
    awards: [
      'Top Clear Aligner Clinical Case Award — Indian Orthodontic Society 2023',
      '1,600+ Aligner & Aesthetic Brace Cases Completed',
    ],
    bio: 'Dr. Meera Iyer combines facial aesthetic proportions with digital 3D biomechanics to correct crowding, deep bites, and spacing without unnecessary tooth extractions. Her transparent simulation previews let patients see their final smile before day one.',
    consultationDays: 'Mon, Wed, Fri, Sun (10:30 AM – 6:30 PM)',
    languages: ['English', 'Tamil', 'Kannada', 'Hindi'],
    serviceSlug: 'orthodontics',
    treatmentRoute: '/treatments/orthodontics',
  },
  {
    id: 'dr-arjun-nair',
    name: 'Dr. Arjun Nair',
    credentials: 'MDS (Oral & Maxillofacial Surgery), FIBOMS, BDS',
    role: 'Visiting Implantologist & Oral Surgeon',
    specialtyGroup: 'Implantology',
    registrationNo: 'KSDC Reg. No. 19672-A · AOMSI Fellow',
    experienceYears: 12,
    specialties: [
      'Full-Arch All-on-4 / All-on-6 Implants',
      'Impacted Wisdom Tooth Surgery',
      'Sinus Lift & Bone Grafting',
    ],
    education:
      'MDS Oral & Maxillofacial Surgery — College of Dental Sciences, Davangere; Fellowship in Implantology (Germany)',
    educationHighlights: [
      'Fellowship in Oral Implantology & Bone Augmentation — University of Frankfurt, Germany',
      'MDS Oral & Maxillofacial Surgery — Bapuji Dental College, Davangere',
      'Advanced Piezosurgery & PRF Platelet-Rich Fibrin Certification',
    ],
    clinicalFocusDetails: [
      {
        area: 'Complex Full-Arch & Zygomatic Implants',
        detail: 'Fixed immediate-load All-on-4 / All-on-6 rehabilitation for severe jawbone resorption.',
      },
      {
        area: 'Atraumatic Wisdom Tooth Removal',
        detail: 'Piezoelectric ultrasonic bone surgery minimizing post-operative cheek swelling and nerve risk.',
      },
      {
        area: 'Sinus Lift & Ridge Preservation',
        detail: 'Biocompatible PRF membrane grafting to prepare thin posterior bone for lifelong implants.',
      },
    ],
    awards: [
      'Best Surgical Paper — Association of Oral & Maxillofacial Surgeons of India (AOMSI)',
      '4,100+ Impacted Third Molars & Surgical Implants Performed',
    ],
    bio: 'Collaborating closely with Dr. Priya Sharma on complex surgical implant and wisdom-tooth cases, Dr. Arjun Nair specializes in piezoelectric minimally invasive oral surgery and platelet-rich fibrin (PRF) accelerated healing.',
    consultationDays: 'Tue, Fri, Sat (10:00 AM – 5:30 PM)',
    languages: ['English', 'Malayalam', 'Kannada', 'Hindi'],
    serviceSlug: 'dental-implants',
    treatmentRoute: '/treatments/dental-implants',
  },
  {
    id: 'dr-rohan-kulkarni',
    name: 'Dr. Rohan Kulkarni',
    credentials: 'MDS (Pedodontics & Preventive Dentistry), BDS',
    role: 'Visiting Consultant Pediatric Dentist',
    specialtyGroup: 'Pediatric',
    registrationNo: 'KSDC Reg. No. 25114-A · ISPPD Member',
    experienceYears: 9,
    specialties: [
      'No-Fear Kids Dentistry',
      'Fluoride & Sealant Prevention',
      'Habit-Breaking Appliances',
      'Painless Pulpectomy',
    ],
    education:
      'MDS Pediatric Dentistry — KLE Vishwanath Katti Institute of Dental Sciences, Belagavi',
    educationHighlights: [
      'MDS Pedodontics & Preventive Dentistry — KLE VK Institute, Belagavi',
      'Certificate in Pediatric Behavioral Guidance & Nitrous Sedation — Mumbai',
      'BDS — SDM College of Dental Sciences, Dharwad',
    ],
    clinicalFocusDetails: [
      {
        area: 'Tell-Show-Do Behavioral Care',
        detail: 'Sensory-friendly orientation designed for anxious toddlers and neurodivergent children.',
      },
      {
        area: 'Preventive Sealants & Remineralization',
        detail: 'Drill-free pit & fissure sealants and topical fluoride varnish protecting 6-year molars.',
      },
      {
        area: 'Space Maintainers & Habit Appliances',
        detail: 'Guiding permanent tooth eruption after early milk-tooth loss and curbing thumb-sucking.',
      },
    ],
    awards: [
      'Child-Friendly Clinic Certification — Indian Society of Pedodontics',
      'Author of School Oral Wellness Curriculum across 18 Bengaluru Schools',
    ],
    bio: 'Trained in behavioral child psychology and gentle preventive dentistry, Dr. Rohan Kulkarni transforms first dental visits into calm, curiosity-filled experiences for infants, children, and pre-teens aged 1 to 14.',
    consultationDays: 'Wed, Fri, Sat, Sun (10:00 AM – 6:00 PM)',
    languages: ['English', 'Kannada', 'Marathi', 'Hindi'],
    serviceSlug: 'pediatric-dentistry',
    treatmentRoute: '/treatments/pediatric-dentistry',
  },
];

export const TREATMENTS: TreatmentDetail[] = [
  {
    slug: 'dental-implants',
    route: '/treatments/dental-implants',
    category: 'Restorative & Implants',
    shortTitle: 'Dental Implants',
    title: 'Swiss & Korean Guided Dental Implants',
    subtitle: 'Permanent, natural-feeling tooth replacement planned with 3D CBCT digital precision.',
    doctorName: 'Dr. Priya Sharma (MDS)',
    startingPriceInr: 24500,
    priceRangeInr: '₹24,500 – ₹48,000 per tooth',
    emiAvailable: true,
    emiMonthlyInr: 2042,
    durationSummary: '1-hour keyhole placement · 3–4 months osseointegration',
    summary:
      'Replace missing teeth permanently without grinding adjacent healthy teeth. We use FDA-approved Straumann, Nobel Biocare, and Osstem titanium implants guided by 3D CBCT bone mapping.',
    heroImage: CLINIC_INFO.images.implantPrecision,
    heroImageAlt: 'Precision titanium dental implant model and 3D digital intraoral scanner at Bengaluru Dental Care',
    benefits: [
      'Preserves jawbone density and prevents facial sagging after tooth loss',
      'Keyhole flapless placement under buffered local anesthesia for minimal swelling',
      'Custom CAD/CAM zirconia crowns color-matched to your natural enamel',
      '0% interest EMI over 6 to 12 months with instant Bajaj Finserv / HDFC approval',
    ],
    procedures: [
      {
        step: '01',
        title: '3D CBCT Scan & Digital Planning',
        description: 'Low-dose 3D bone volume imaging measures nerve clearance and sinus height to the tenth of a millimeter.',
        duration: '30 mins',
      },
      {
        step: '02',
        title: 'Guided Titanium Implant Placement',
        description: 'Placed comfortably through a tiny keyhole opening using surgical guides; sutures are often unnecessary.',
        duration: '45–60 mins',
      },
      {
        step: '03',
        title: 'Osseointegration Healing Phase',
        description: 'Your bone naturally bonds to the biocompatible titanium post while you wear a discreet temporary crown.',
        duration: '8–12 weeks',
      },
      {
        step: '04',
        title: 'Digital Crown Fixation',
        description: '3D intraoral scan captures your bite for a high-strength translucent zirconia crown torqued to precision.',
        duration: '2 visits',
      },
    ],
    highlightBox: {
      title: 'Single Tooth Implant vs. Full-Mouth All-on-4 / All-on-6',
      points: [
        {
          label: 'Single Tooth Implant (₹24,500 onwards)',
          detail: 'Ideal when 1–2 teeth are missing. Independent titanium root + zirconia crown without touching neighboring teeth.',
        },
        {
          label: 'Implant-Supported Bridge (₹58,000 onwards)',
          detail: 'Replaces 3–4 consecutive missing teeth using 2 strategic implants for balanced chewing force.',
        },
        {
          label: 'Full-Mouth All-on-4 / All-on-6 (₹1,85,000 per arch)',
          detail: 'Fixed non-removable full arch teeth on 4–6 angled implants; eliminates loose dentures permanently.',
        },
      ],
    },
    recoveryTimeline: [
      { phase: 'Day 1 – 2', guidance: 'Mild tenderness managed easily with prescribed pain relief; soft cool foods (curd rice, khichdi, smoothies).' },
      { phase: 'Day 3 – 7', guidance: 'Return to normal office work; brush gently around the healing cap with an ultra-soft brush.' },
      { phase: 'Week 8 – 12', guidance: 'Implant integrates fully with jawbone; ready for final zirconia crown attachment.' },
    ],
    postCareChecklist: [
      'Apply an external cold compress for 15 minutes on/off during the first 6 hours.',
      'Avoid smoking, tobacco, and hot spicy meals for 72 hours to protect blood clot stability.',
      'Rinse gently with warm saline water starting 24 hours after placement.',
      'Attend your 7-day checkup and 6-monthly professional implant hygiene cleanings.',
    ],
  },
  {
    slug: 'root-canal',
    route: '/treatments/root-canal',
    category: 'Endodontics',
    shortTitle: 'Root Canal (RCT)',
    title: 'Single-Sitting Painless Microscopic RCT',
    subtitle: 'Save your natural tooth from deep decay or infection in one calm 45-minute visit.',
    doctorName: 'Dr. Vikram Rao (MDS)',
    startingPriceInr: 4500,
    priceRangeInr: '₹4,500 – ₹7,500 (Crown extra)',
    emiAvailable: false,
    durationSummary: '45–60 minutes · Single sitting in 90% of cases',
    summary:
      'Forget multi-week painful root canal appointments. Using 25x dental microscope magnification, digital apex locators, and flexible NiTi rotary files, we disinfect and seal infected canals in one painless sitting.',
    heroImage: CLINIC_INFO.images.sterilizationSuite,
    heroImageAlt: 'Microscopic endodontic and Class-B sterilized dental operatory in Bengaluru',
    benefits: [
      'Buffered topical + computer-assisted anesthesia for virtually zero injection sting',
      '25x magnification locates hidden 4th canals that naked-eye RCTs often miss',
      'Ultrasonic irrigant activation eliminates 99.9% of intracanal bacteria',
      'Same-day digital scan available for monolithic zirconia or E-max protective crowns',
    ],
    procedures: [
      {
        step: '01',
        title: 'Digital RVG X-Ray & Rubber Dam Isolation',
        description: 'We numb the tooth completely and place a protective latex-free rubber dam sheet so saliva never enters.',
        duration: '10 mins',
      },
      {
        step: '02',
        title: 'Microscopic Canal Shaping',
        description: 'Flexible rotary files gently remove inflamed nerve tissue while electronic apex locators verify exact root length.',
        duration: '20 mins',
      },
      {
        step: '03',
        title: 'Ultrasonic Disinfection & 3D Obturation',
        description: 'Warm gutta-percha and bio-ceramic sealer hermetically seal every micro-channel to prevent re-infection.',
        duration: '15 mins',
      },
      {
        step: '04',
        title: 'Protective Core & Crown',
        description: 'A fiber-reinforced composite core seals the tooth immediately; a crown protects molars from chewing fractures.',
        duration: '15 mins',
      },
    ],
    recoveryTimeline: [
      { phase: 'First 3 Hours', guidance: 'Wait for numbness to fade completely before eating so you do not accidentally bite your lip or cheek.' },
      { phase: 'Day 1 – 3', guidance: 'Slight biting sensitivity is normal as surrounding ligaments calm down; chew on the opposite side.' },
      { phase: 'Day 5 – 10', guidance: 'Final crown placement restores 100% natural chewing strength for decades.' },
    ],
    postCareChecklist: [
      'Do not chew hard nuts, chikki, or ice on the treated tooth until the permanent crown is placed.',
      'Complete any prescribed anti-inflammatory course as advised by Dr. Vikram.',
      'Brush and floss normally around the temporary filling without pulling floss upward aggressively.',
    ],
  },
  {
    slug: 'orthodontics',
    route: '/treatments/orthodontics',
    category: 'Orthodontics',
    shortTitle: 'Braces & Aligners',
    title: 'Clear Aligners & Precision Orthodontics',
    subtitle: 'Discreet Invisalign clear aligners, ceramic braces, and self-ligating systems tailored to your face.',
    doctorName: 'Dr. Meera Iyer (MDS)',
    startingPriceInr: 28000,
    priceRangeInr: '₹28,000 (Metal) – ₹1,45,000 (Invisalign)',
    emiAvailable: true,
    emiMonthlyInr: 4500,
    durationSummary: '6–18 months · Digital 3D outcome preview before starting',
    summary:
      'Whether you prefer completely invisible removable aligners for office presentations or fast self-ligating braces for teenagers, our MDS Orthodontist maps every tooth movement digitally.',
    heroImage: CLINIC_INFO.images.smilePortrait,
    heroImageAlt: 'Confident adult smile after clear aligner orthodontic treatment in Bengaluru',
    benefits: [
      'No gooey impression trays—we use 3D optical intraoral scanning in 4 minutes',
      'Preview your projected final smile simulation before paying for treatment',
      'Flexible 0% EMI plans starting at ₹4,500/month with zero down-payment options',
      'Post-treatment dual retainers included to lock in alignment permanently',
    ],
    procedures: [
      {
        step: '01',
        title: '3D Intraoral Scan & Bite Analysis',
        description: 'OPG, Lateral Cephalogram, and high-resolution digital arch scan evaluate crowding, overbite, and jaw harmony.',
        duration: '30 mins',
      },
      {
        step: '02',
        title: 'ClinCheck / Digital Simulation Review',
        description: 'You inspect week-by-week animated tooth movement and exact timeline with Dr. Meera before approval.',
        duration: '20 mins',
      },
      {
        step: '03',
        title: 'Aligner Delivery or Precision Bonding',
        description: 'Receive custom aligner trays (switched every 7–10 days) or low-profile self-ligating brackets.',
        duration: '45 mins',
      },
      {
        step: '04',
        title: '6–8 Weekly Progress & Retention',
        description: 'Quick 15-minute check-ins track progress; finish with discreet clear nighttime retainers.',
        duration: '6–18 months',
      },
    ],
    comparisonTable: {
      headers: ['Feature', 'Metal Braces', 'Ceramic Braces', 'Clear Aligners (Invisalign / Custom)'],
      rows: [
        { feature: 'Visibility', values: ['Noticeable silver brackets', 'Tooth-colored blend', 'Virtually invisible trays'] },
        { feature: 'Removable for Meals', values: ['Fixed', 'Fixed', 'Yes (20–22 hrs/day wear)'] },
        { feature: 'Typical Duration', values: ['14 – 20 months', '14 – 20 months', '6 – 14 months'] },
        { feature: 'Clinic Follow-up', values: ['Every 4 weeks', 'Every 4 weeks', 'Every 6–8 weeks'] },
        { feature: 'Food Restrictions', values: ['Avoid sticky/hard foods', 'Avoid turmeric/hard foods', 'Eat everything (remove trays)'] },
        { feature: 'Starting Fee (INR)', values: ['₹28,000', '₹42,000', '₹65,000 – ₹1,45,000'] },
      ],
    },
    recoveryTimeline: [
      { phase: 'Days 1 – 4', guidance: 'Gentle pressure sensation as teeth begin shifting; soft Indian meals and orthodontic wax ease adjustment.' },
      { phase: 'Month 2 – 3', guidance: 'Visible straightening of front teeth; speech adapts completely within 48 hours of aligner wear.' },
      { phase: 'Completion', guidance: 'Transition to nighttime clear retainers preserves your aligned smile long-term.' },
    ],
    postCareChecklist: [
      'Wear clear aligners 20–22 hours daily; remove only for eating, hot tea/coffee, and brushing.',
      'Use an interdental brush or water flosser daily around fixed braces to prevent white decalcification spots.',
      'Store aligners in the ventilated hard case—never wrap them in paper napkins at restaurants.',
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    route: '/treatments/cosmetic-dentistry',
    category: 'Cosmetic',
    shortTitle: 'Cosmetic Dentistry',
    title: 'Cosmetic Dentistry & Digital Smile Makeover',
    subtitle: 'Natural-looking porcelain veneers, laser teeth whitening, and painless composite bonding.',
    doctorName: 'Dr. Priya Sharma (MDS)',
    startingPriceInr: 8500,
    priceRangeInr: '₹8,500 (Whitening) – ₹18,000/tooth (E-max Veneers)',
    emiAvailable: true,
    emiMonthlyInr: 3200,
    durationSummary: '1 hour (Whitening) · 5–7 days (Porcelain Veneers)',
    summary:
      'Enhance brightness, close midline gaps, and repair chipped edges without looking artificial. Our Digital Smile Design protocol lets you test-drive a physical trial smile before any tooth preparation.',
    heroImage: CLINIC_INFO.images.smilePortrait,
    heroImageAlt: 'Natural radiant smile after conservative E-max porcelain veneers and whitening',
    benefits: [
      'Desensitizing Philips Zoom / Laser whitening lifts coffee, tea, and spice stains up to 6 shades',
      'Ultra-thin 0.3mm E-max porcelain veneers preserve up to 90% of natural enamel',
      'Single-visit nano-hybrid composite bonding fixes chipped front edges invisibly',
      'Trial Smile mock-up lets you see your new smile in the mirror before committing',
    ],
    procedures: [
      {
        step: '01',
        title: 'Studio Photography & Smile Proportion Analysis',
        description: 'We analyze lip dynamics, facial symmetry, and skin undertone to avoid overly opaque "chalky" shades.',
        duration: '30 mins',
      },
      {
        step: '02',
        title: 'Trial Smile Mock-Up',
        description: 'Preview a temporary resin mock-up right over your teeth so you approve shape and length in real life.',
        duration: '30 mins',
      },
      {
        step: '03',
        title: 'Enamel-Conserving Preparation / Whitening',
        description: 'Either 45-minute sensitivity-free whitening or minimal-prep digital scan for master ceramist fabrication.',
        duration: '45–60 mins',
      },
      {
        step: '04',
        title: 'Adhesive Bonding & Final Polish',
        description: 'Veneers are bonded under isolation for lifelong stain resistance and lifelike enamel translucency.',
        duration: '60 mins',
      },
    ],
    recoveryTimeline: [
      { phase: 'First 48 Hours (Whitening)', guidance: 'Follow a "White Diet"—avoid filter coffee, masala chai, turmeric, red wine, and beetroot for 48 hours.' },
      { phase: 'Week 1 (Veneers)', guidance: 'Minor gum settling; bite check ensures effortless speech and comfortable front-tooth contact.' },
      { phase: 'Long-Term (10–15 Years)', guidance: 'Non-abrasive toothpaste and nighttime bruxism guard (if needed) keep veneers gleaming.' },
    ],
    postCareChecklist: [
      'Use a soft brush and low-abrasion toothpaste (avoid charcoal powders on veneers or bonding).',
      'Never use front teeth to tear plastic packets or crack hard shells.',
      'Schedule routine 6-monthly polish checkups to maintain gingival harmony.',
    ],
  },
  {
    slug: 'pediatric-dentistry',
    route: '/treatments/pediatric-dentistry',
    category: 'Pediatric',
    shortTitle: 'Kids Dentistry',
    title: 'Pediatric Dentistry (Gentle Kids Dental Care)',
    subtitle: 'Fear-free cavities prevention, fluoride varnish, sealants, and space maintainers for children.',
    doctorName: 'Dr. Rohan Kulkarni (MDS)',
    startingPriceInr: 800,
    priceRangeInr: '₹800 (Kids Checkup) – ₹3,500 (Sealants / Pulpectomy)',
    emiAvailable: false,
    durationSummary: '20–40 minutes · Calm tell-show-do behavioral approach',
    summary:
      'Healthy milk teeth guide permanent teeth into the right place. Our child-centric suite uses gentle tell-show-do techniques, flavored fluoride gels, and painless cavity sealing so kids actually look forward to checkups.',
    heroImage: CLINIC_INFO.images.pediatricCare,
    heroImageAlt: 'Dr. Rohan Kulkarni demonstrating friendly brushing technique to a happy child patient',
    benefits: [
      'No-rush appointments with ceiling entertainment and sensory-friendly lighting',
      'Pit & fissure sealants shield newly erupted 6-year molars from chocolate & snack decay',
      'Topical fluoride varnish remineralizes early chalky spots without drilling',
      'Custom habit-breaking appliances gently correct thumb sucking or mouth breathing',
    ],
    procedures: [
      {
        step: '01',
        title: 'Tell-Show-Do Orientation',
        description: 'Children explore the "tooth mirror" and "water whistle" playfully before any checkup begins.',
        duration: '10 mins',
      },
      {
        step: '02',
        title: 'Cavity Risk & Growth Mapping',
        description: 'We assess milk-tooth alignment, jaw arch width, and eruption timing for permanent teeth.',
        duration: '15 mins',
      },
      {
        step: '03',
        title: 'Preventive Fluoride or Sealants',
        description: 'Quick 5-minute painless tooth-colored resin sealants or strawberry/mint fluoride varnish.',
        duration: '15 mins',
      },
      {
        step: '04',
        title: 'Parent Nutrition & Brushing Coaching',
        description: 'Practical Indian lunchbox & bedtime brushing tips tailored to your child’s age.',
        duration: '10 mins',
      },
    ],
    recoveryTimeline: [
      { phase: 'After Fluoride', guidance: 'Avoid eating or drinking water for 30 minutes; soft foods for the rest of the evening.' },
      { phase: 'After Sealants', guidance: 'Normal eating immediately—sealants cure instantly under blue LED light.' },
      { phase: 'Every 6 Months', guidance: 'Routine checkup tracks permanent tooth eruption and keeps cavities away.' },
    ],
    postCareChecklist: [
      'Supervise brushing twice daily until age 8 using a rice-grain or pea-sized fluoride toothpaste.',
      'Avoid sticky evening snacks right before bedtime without brushing afterward.',
      'Keep milk teeth intact until natural shedding—never pull loose teeth prematurely.',
    ],
  },
  {
    slug: 'general-dentistry',
    route: '/treatments/general-dentistry',
    category: 'Preventive',
    shortTitle: 'General Dentistry',
    title: 'General, Preventive & Wisdom Tooth Care',
    subtitle: 'Ultrasonic scaling, mercury-free tooth-colored fillings, and painless wisdom tooth extractions.',
    doctorName: 'Dr. Priya Sharma & Team',
    startingPriceInr: 600,
    priceRangeInr: '₹600 (Consultation) – ₹6,500 (Impacted Wisdom Tooth)',
    emiAvailable: false,
    durationSummary: '30–45 minutes · Preventive & restorative essentials',
    summary:
      'Strong oral health starts with catching tiny issues early. From gentle piezo-ultrasonic tartar removal and BPA-free composite fillings to atraumatic wisdom tooth surgery, we make routine dentistry effortless.',
    heroImage: CLINIC_INFO.images.heroDoctor,
    heroImageAlt: 'Dr. Priya Sharma at Bengaluru Dental Care general and preventive suite',
    benefits: [
      'Warm-water piezo ultrasonic scaling removes plaque and coffee stains without gum sensitivity',
      '100% mercury-free, shade-matched German nano-composite fillings',
      'Digital low-radiation RVG & OPG X-rays diagnose hidden decay between teeth',
      'Atraumatic wisdom tooth removal with PRF healing option for faster socket recovery',
    ],
    procedures: [
      {
        step: '01',
        title: 'Comprehensive Oral & Gum Screening',
        description: 'Full 32-tooth charting, gum pocket depth check, and intraoral camera walkthrough on screen.',
        duration: '15 mins',
      },
      {
        step: '02',
        title: 'Ultrasonic Scaling & Airflow Polish',
        description: 'Gentle vibration lifts hardened calculus below the gumline followed by stain-removing polishing.',
        duration: '25 mins',
      },
      {
        step: '03',
        title: 'Minimally Invasive Restoration',
        description: 'Early cavities are sealed with bonded tooth-colored resin preserving maximum natural tooth.',
        duration: '20 mins',
      },
      {
        step: '04',
        title: 'Preventive Maintenance Plan',
        description: 'Personalized brushing, flossing, and recall cadence based on your gum sensitivity.',
        duration: '5 mins',
      },
    ],
    recoveryTimeline: [
      { phase: 'After Scaling', guidance: 'Mild gum freshness or brief cold sensitivity settles within 24 hours; gums tighten noticeably.' },
      { phase: 'After Composite Filling', guidance: 'Cured hard immediately—eat comfortably once local numbness (if used) subsides.' },
      { phase: 'After Wisdom Extraction', guidance: '48–72 hours of soft diet and saline rinses; suture review at Day 7.' },
    ],
    postCareChecklist: [
      'Replace your toothbrush every 3 months or after recovering from any viral fever.',
      'Floss or use a water flosser once nightly before brushing.',
      'Book a preventive scaling & checkup every 6 months to prevent gum bleeding and costly root canals.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    patientName: 'Siddharth Menon',
    neighbourhood: 'Indiranagar',
    treatment: 'Dental Implants',
    rating: 5,
    visitMonth: 'October 2026',
    beforeIssue: 'Fractured upper premolar from a cycling fall',
    outcomeQuote:
      'Dr. Priya walked me through my 3D CBCT scan on screen before touching a single instrument. Keyhole implant placement took 40 minutes with zero swelling, and the final zirconia crown blends seamlessly.',
  },
  {
    id: 'rev-2',
    patientName: 'Kavitha Krishnan',
    neighbourhood: 'Koramangala',
    treatment: 'Single-Sitting RCT',
    rating: 5,
    visitMonth: 'September 2026',
    beforeIssue: 'Severe midnight molar pain before an international flight',
    outcomeQuote:
      'I walked in terrified of root canals. Dr. Vikram finished the entire microscopic RCT in 50 minutes without a moment of pain, and I boarded my flight to Singapore the very next evening.',
  },
  {
    id: 'rev-3',
    patientName: 'Anirudh & Ritu Hegde',
    neighbourhood: 'Domlur',
    treatment: 'Pediatric & Aligners',
    rating: 5,
    visitMonth: 'November 2026',
    beforeIssue: '7-year-old daughter afraid of dentists + adult crowding',
    outcomeQuote:
      'Our daughter actually asks when she can visit Dr. Rohan again! Meanwhile my clear aligner plan with Dr. Meera on 0% EMI closed my lower spacing in 8 months.',
  },
  {
    id: 'rev-4',
    patientName: 'Nandini Subramanian',
    neighbourhood: 'HAL 2nd Stage',
    treatment: 'Cosmetic Veneers',
    rating: 5,
    visitMonth: 'August 2026',
    beforeIssue: 'Chipped front incisors and uneven enamel shade',
    outcomeQuote:
      'Seeing the physical trial smile before any tooth prep gave me complete confidence. Four ultra-thin E-max veneers transformed my smile while still looking completely natural.',
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-aligners',
    category: 'Aligners',
    title: 'Crowded Lower Arch & Midline Correction',
    patientFirstName: 'Aarohi K., 27 (Product Designer)',
    duration: '8 Months · 18 Aligner Trays',
    treatmentUsed: 'Clear Aligners + Enamel Contouring',
    clinicalSummary: 'Resolved 4mm lower anterior crowding and rotated upper lateral incisor without extractions using digital IPR and weekly aligner progression.',
    beforeLabel: 'Before: Crowded & Rotated',
    afterLabel: 'After: Harmonious Arch',
    beforeFilter: 'sepia(0.28) brightness(0.92) contrast(0.92) saturate(0.85)',
    afterFilter: 'brightness(1.06) contrast(1.04) saturate(1.05)',
    imageSrc: CLINIC_INFO.images.smilePortrait,
    beforeIssueDetail: 'Asymmetric upper smile arc with rotated lateral incisor and plaque-trapping lower crowding.',
    afterResultDetail: 'Broad, balanced buccal corridor with self-cleansing aligned contacts and nighttime retainer.',
  },
  {
    id: 'case-veneers',
    category: 'Veneers',
    title: 'Diastema Closure & E-max Porcelain Veneers',
    patientFirstName: 'Rhea M., 31 (Architect)',
    duration: '7 Days · 2 Visits',
    treatmentUsed: '4 Ultra-Thin 0.3mm E-max Veneers',
    clinicalSummary: 'Closed 2.2mm central gap and corrected microdontic lateral incisors using minimal-prep hand-layered lithium disilicate porcelain.',
    beforeLabel: 'Before: Midline Gap & Wear',
    afterLabel: 'After: 4 E-max Veneers',
    beforeFilter: 'sepia(0.32) brightness(0.9) contrast(0.95)',
    afterFilter: 'brightness(1.08) contrast(1.06)',
    imageSrc: CLINIC_INFO.images.smilePortrait,
    beforeIssueDetail: 'Noticeable central gap, uneven incisal edges, and dull intrinsic enamel discoloration.',
    afterResultDetail: 'Lifelike incisal translucency with golden-proportion tooth widths matched to warm skin tone.',
  },
  {
    id: 'case-whitening',
    category: 'Whitening',
    title: 'In-Office Laser Whitening (6-Shade Lift)',
    patientFirstName: 'Karthik V., 34 (Software Lead)',
    duration: '45 Minutes · Single Visit',
    treatmentUsed: 'Desensitizing Laser Teeth Whitening',
    clinicalSummary: 'Removed years of South Indian filter coffee and tea extrinsic staining in one sensitivity-free session using potassium nitrate gel.',
    beforeLabel: 'Before: Shade A3.5 Stained',
    afterLabel: 'After: Shade B1 Natural Bright',
    beforeFilter: 'sepia(0.45) brightness(0.88) saturate(1.1)',
    afterFilter: 'brightness(1.1) contrast(1.05) saturate(0.98)',
    imageSrc: CLINIC_INFO.images.smilePortrait,
    beforeIssueDetail: 'Deep yellow-brown coffee staining around canines and gingival margins.',
    afterResultDetail: 'Uniformly luminous natural B1 shade with zero post-operative zinger sensitivity.',
  },
  {
    id: 'case-implants',
    category: 'Implants',
    title: 'Anterior Guided Implant & Zirconia Crown',
    patientFirstName: 'Devika R., 42 (Entrepreneur)',
    duration: '12 Weeks · Guided Protocol',
    treatmentUsed: 'Straumann Bone-Level Implant + Custom Abutment',
    clinicalSummary: 'Replaced congenitally missing/fractured premolar with immediate provisionalization preserving pink gum papilla architecture.',
    beforeLabel: 'Before: Missing Tooth Gap',
    afterLabel: 'After: Custom Zirconia Crown',
    beforeFilter: 'grayscale(0.3) contrast(0.95) brightness(0.9)',
    afterFilter: 'brightness(1.04) contrast(1.04)',
    imageSrc: CLINIC_INFO.images.implantPrecision,
    beforeIssueDetail: 'Missing tooth site with compromised chewing balance and receding gum contour.',
    afterResultDetail: 'Precision titanium root supporting a natural-contour monolithic zirconia crown.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Costs & 0% EMI',
    question: 'Do you offer 0% EMI for Dental Implants and Clear Aligners?',
    answer:
      'Yes. All treatments above ₹15,000—including Guided Dental Implants, Full-Mouth Rehab, Clear Aligners, and Porcelain Veneers—are eligible for 0% interest EMI across 6, 9, or 12 months via Bajaj Finserv Health EMI, HDFC EasyEMI, and ICICI Cardless EMI. Instant approval takes under 3 minutes at our front desk.',
  },
  {
    id: 'faq-2',
    category: 'Costs & 0% EMI',
    question: 'Are consultation charges adjusted if I start treatment on the same day?',
    answer:
      'Our comprehensive specialist consultation (including intraoral camera screening and digital treatment plan) is ₹600. If you proceed with scaling, filling, or any major procedure the same week, the consultation fee is transparently itemized in your GST-exempt medical invoice.',
  },
  {
    id: 'faq-3',
    category: 'Pain & Comfort',
    question: 'Is single-sitting Root Canal Treatment really painless?',
    answer:
      'Yes. We apply flavored topical numbing gel before administering buffered local anesthesia slowly, ensuring you barely feel a pinch. Once numb, rotary instruments and 25x microscopic vision complete the cleaning comfortably in 45–60 minutes.',
  },
  {
    id: 'faq-4',
    category: 'Pain & Comfort',
    question: 'How do you manage anxious patients or nervous children?',
    answer:
      'We schedule unhurried slots so no patient feels rushed. For children, Dr. Rohan uses gentle Tell-Show-Do desensitization. For anxious adults, we offer music headphones, buffered anesthesia, and step-by-step verbal reassurance.',
  },
  {
    id: 'faq-5',
    category: 'Hygiene & Safety',
    question: 'What sterilization protocol does Bengaluru Dental Care follow?',
    answer:
      'We follow a strict 7-step European Class-B Vacuum Autoclave cycle. Every handpiece and instrument is ultrasonically cleaned, sealed in individual color-changing indicator pouches, sterilized at 134°C, and opened right in front of you.',
  },
  {
    id: 'faq-6',
    category: 'Treatments',
    question: 'How long do Swiss or Korean dental implants last?',
    answer:
      'With regular twice-daily brushing and 6-monthly clinic maintenance, FDA-approved titanium implants integrate permanently with your jawbone and routinely last 20+ years to a lifetime. We also provide an official implant warranty passport.',
  },
  {
    id: 'faq-7',
    category: 'Treatments',
    question: 'Can adults in their 30s or 40s still get Clear Aligners?',
    answer:
      'Absolutely. Nearly 65% of our orthodontic patients are working professionals aged 24–48. Clear aligners move teeth gently regardless of age as long as gums and supporting bone are healthy.',
  },
  {
    id: 'faq-8',
    category: 'Costs & 0% EMI',
    question: 'Do you support corporate dental insurance reimbursements?',
    answer:
      'Yes. Most Indian corporate health policies (Star Health, HDFC Ergo, ICICI Lombard, MediBuddy OPD, Onsurity, Plum) reimburse accidental dental trauma, root canals, and surgical extractions via OPD claims. We provide complete itemized clinical notes, digital X-rays, and stamped tax-compliant medical receipts.',
  },
];

export const CARE_GUIDES = [
  {
    title: 'Before Your Appointment',
    items: [
      'Eat a light meal 1–2 hours prior (especially before local anesthesia or extractions).',
      'Carry any previous OPG X-rays, blood sugar reports (HbA1c), or blood-thinner prescriptions.',
      'Arrive 10 minutes early for painless digital check-in—basement valet parking is complimentary.',
    ],
  },
  {
    title: 'After Tooth Extraction / Implant',
    items: [
      'Bite firmly on the sterile gauze pad for 45 minutes; avoid spitting or using a straw for 24 hours.',
      'Stick to cool, soft foods (curd, idli, dal-khichdi, mashed banana) on Day 1.',
      'Avoid smoking or alcohol for at least 72 hours to prevent dry socket.',
    ],
  },
  {
    title: 'Insurance & Cashless OPD Partners',
    items: [
      'OPD Reimbursement Support: MediBuddy, Vidal Health, Bajaj Allianz, HDFC Ergo, ICICI Lombard.',
      '0% EMI Partners: Bajaj Finserv Health Card, HDFC Credit/Debit EMI, ICICI Cardless, ZestMoney.',
      'UPI, RuPay, Visa, Mastercard, and corporate GST-compliant receipts issued instantly.',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'daily-oral-hygiene-indian-diet',
    category: 'Oral Hygiene',
    title: 'Filter Coffee, Masala Chai & Enamel: 5 Habits to Keep Teeth Naturally Bright',
    excerpt:
      'How timing your brushing around morning chai and citrus juices protects enamel thickness without giving up your favorite Indian beverages.',
    author: 'Dr. Priya Sharma, MDS',
    publishedDate: 'November 14, 2026',
    readTime: '4 min read',
    imageSrc: CLINIC_INFO.images.smilePortrait,
    imageAlt: 'Healthy bright smile maintained through proper enamel care',
    sections: [
      {
        heading: 'Why Brushing Immediately After Chai or Lemon Water Can Erode Enamel',
        body: 'Acidic drinks temporarily soften the microscopic mineral layer of your tooth enamel for about 30 minutes. Brushing right after morning lemon-honey water or hot coffee scrubs away softened enamel, exposing the yellower dentin underneath. Instead, swish thoroughly with plain water right after your cup and wait 30 minutes before brushing.',
      },
      {
        heading: 'Turmeric & Tannin Staining vs. Intrinsic Discoloration',
        body: 'Curcumin in daily Indian curries and tannins in filter coffee bind mostly to dental plaque biofilm—not clean enamel itself. That means twice-yearly ultrasonic scaling paired with nightly flossing keeps 80% of extrinsic stains from settling permanently.',
      },
      {
        heading: 'Skip Charcoal Powders & Harsh Baking Soda',
        body: 'Trendy activated charcoal pastes act like fine sandpaper. While they buff away surface stains for a week, they scratch enamel micro-grooves that trap stains even faster later. Choose a gentle RDA-safe fluoride toothpaste instead.',
      },
    ],
    keyTakeaways: [
      'Rinse with plain water after filter coffee or masala chai; wait 30 minutes before brushing.',
      'Use an ultra-soft bristle brush at a 45-degree angle toward the gumline.',
      'Clean between molars nightly—40% of tooth surfaces cannot be reached by a toothbrush.',
    ],
  },
  {
    id: 'blog-2',
    slug: 'clear-aligners-vs-braces-bengaluru',
    category: 'Clear Aligners',
    title: 'Clear Aligners vs. Ceramic Braces: What Working Professionals Should Know in 2026',
    excerpt:
      'An honest orthodontist comparison of timelines, speaking comfort, travel convenience, and real INR pricing in Bengaluru.',
    author: 'Dr. Meera Iyer, MDS Orthodontics',
    publishedDate: 'October 28, 2026',
    readTime: '5 min read',
    imageSrc: CLINIC_INFO.images.teamPortrait,
    imageAlt: 'Dental specialists discussing orthodontic treatment planning',
    sections: [
      {
        heading: 'Do Clear Aligners Work as Fast as Fixed Braces?',
        body: 'For mild-to-moderate crowding, spacing, and relapse after teenage braces, clear aligners often finish 20–30% faster because digital staging moves only targeted teeth rather than shifting the whole arch simultaneously. Complex jaw discrepancies still benefit from fixed self-ligating braces.',
      },
      {
        heading: 'The 22-Hour Rule & Travel Flexibility',
        body: 'Aligners give you total freedom at client dinners and weddings—pop them out, enjoy crispy dosas or biryani, rinse, and wear them again. If you travel frequently out of Bengaluru, aligners require check-ins only every 6–8 weeks.',
      },
      {
        heading: 'Transparent Costs & 0% EMI',
        body: 'Beware of mail-order aligners that skip X-rays and gum checks; moving teeth without checking root bone levels can loosen teeth. Doctor-supervised aligners at our clinic start at ₹65,000 with 0% EMI options from ₹4,500/month.',
      },
    ],
    keyTakeaways: [
      'Always insist on an OPG X-ray and in-person MDS Orthodontist exam before starting aligners.',
      'Wear trays 20–22 hours daily for predictable week-by-week movement.',
      'Never skip post-treatment nighttime retainers—teeth naturally drift throughout life.',
    ],
  },
  {
    id: 'blog-3',
    slug: 'single-sitting-microscopic-rct-guide',
    category: 'Root Canal Care',
    title: 'Why Single-Sitting Microscopic Root Canals Have Changed Tooth Pain Forever',
    excerpt:
      'Inside how 25x Zeiss magnification, digital apex locators, and rubber dams turn a dreaded 4-visit procedure into one calm hour.',
    author: 'Dr. Vikram Rao, MDS Endodontics',
    publishedDate: 'October 09, 2026',
    readTime: '4 min read',
    imageSrc: CLINIC_INFO.images.sterilizationSuite,
    imageAlt: 'Microscopic endodontic dental operatory suite',
    sections: [
      {
        heading: 'Seeing the Invisible 4th Canal',
        body: 'Upper first molars frequently hide a hair-thin fourth canal (MB2) that is nearly impossible to spot with the naked eye. Leaving it uncleaned is the #1 reason older root canals fail years later. At 25x magnification, we locate and disinfect every microscopic branch in the first attempt.',
      },
      {
        heading: 'When Is One Sitting Ideal vs. Two?',
        body: 'Over 90% of deep decay and acute pulpitis cases heal predictably in a single 45–60 minute visit once disinfected ultrasonically. Only teeth with active swelling or pus drainage receive an antibacterial dressing for 5 days before final sealing.',
      },
      {
        heading: 'Why a Crown Is Essential After Molar RCT',
        body: 'A root-canal-treated molar no longer has internal hydration and sustains up to 70 kg of chewing force. Placing a precision zirconia crown shields the tooth from splitting down the middle.',
      },
    ],
    keyTakeaways: [
      'Rubber dam isolation prevents saliva bacteria from contaminating canals during treatment.',
      'Single-sitting RCT saves multiple clinic commutes and minimizes post-op soreness.',
      'Schedule your protective crown within 2 weeks of completing your root canal.',
    ],
  },
];
