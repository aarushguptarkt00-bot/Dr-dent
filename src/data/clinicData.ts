export type CaseCategory =
  | 'All Cases'
  | 'Class II'
  | 'Class III'
  | 'Facial Asymmetry'
  | 'Open Bite'
  | 'Gummy Smile'
  | 'Sleep Apnea';

export type DiagramVariant =
  | 'class2-mandible'
  | 'class3-maxilla'
  | 'asymmetry-cant'
  | 'openbite-anterior'
  | 'gummy-impaction'
  | 'airway-expansion'
  | 'bimax-rotation'
  | 'short-face';

export interface ClinicalCase {
  id: string;
  caseNumber: string;
  patientName: string;
  age: number;
  category: Exclude<CaseCategory, 'All Cases'>;
  diagnosisSummary: string;
  procedure: string;
  image?: string;
  isBeforeAfter?: boolean;
  diagramVariant: DiagramVariant;
  duration: string;
  hospitalStay: string;
  surgeryApproach: string;
  findings: string[];
  outcome: string;
  airwayGain?: string;
}

export const CLINIC_INFO = {
  name: 'Livor Dental Clinic',
  shortName: 'Livor',
  department: 'Department of Orthognathic & Maxillofacial Surgery',
  // Update these contact details anytime in this single file
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  secondaryPhoneDisplay: '+91 11 4025 8910',
  email: 'care@livordentalclinic.com',
  addressLine1: 'Suite 402, Meridian Medical Tower, Sector 18',
  addressLine2: 'New Delhi, NCR — 110017, India',
  hours: [
    { days: 'Monday – Friday', time: '09:30 AM – 07:30 PM' },
    { days: 'Saturday', time: '10:00 AM – 05:30 PM' },
    { days: 'Sunday', time: 'By Prior Appointment' },
  ],
  heroImage: '/src/assets/images/hero_livor_clinic_1797956617644.jpg',
  planningImage: '/src/assets/images/planning_3d_suite_1797956619730.jpg',
};

export const CASE_CATEGORIES: CaseCategory[] = [
  'All Cases',
  'Class II',
  'Class III',
  'Facial Asymmetry',
  'Open Bite',
  'Gummy Smile',
  'Sleep Apnea',
];

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-01',
    caseNumber: 'Case 01',
    patientName: 'Daniel R.',
    age: 28,
    category: 'Class II',
    diagnosisSummary: 'Class II · Crowded upper teeth · Deep overbite',
    procedure: 'Bimaxillary surgery + Orthodontic alignment',
    image: '/src/assets/images/ba_class2_overbite_1797956890202.jpg',
    isBeforeAfter: true,
    diagramVariant: 'class2-mandible',
    duration: '125 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Minimally invasive intraoral approach',
    findings: [
      'Mandibular retrognathia with deep labiomental fold and reduced lower facial height',
      'Narrow posterior airway space contributing to nighttime snoring and daytime fatigue',
      'Compensated occlusal plane requiring counterclockwise rotation',
    ],
    outcome:
      'Restored balanced profile projection, harmonious lip competence at rest, stable Class I dental occlusion, and measurably expanded pharyngeal airway volume.',
    airwayGain: '+64% airway volume',
  },
  {
    id: 'case-02',
    caseNumber: 'Case 02',
    patientName: 'Elena S.',
    age: 25,
    category: 'Class III',
    diagnosisSummary: 'Class III · Underbite · Anterior crossbite',
    procedure: 'Le Fort I osteotomy + BSSO setback refinement',
    image: '/src/assets/images/ba_class3_underbite_1797956890522.jpg',
    isBeforeAfter: true,
    diagramVariant: 'class3-maxilla',
    duration: '110 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Surgery-first protocol with 3D guides',
    findings: [
      'Midfacial deficiency producing flattened paranasal support and anterior crossbite',
      'Over-projected mandibular arch creating functional chewing inefficiency',
      'Visible incisor under-show during relaxed conversational smile',
    ],
    outcome:
      'Achieved balanced maxillary advancement with natural cheekbone support, ideal incisor exposure during smiling, and stable bilateral molar contact.',
    airwayGain: '+18% nasal airway flow',
  },
  {
    id: 'case-03',
    caseNumber: 'Case 03',
    patientName: 'Claire M.',
    age: 31,
    category: 'Facial Asymmetry',
    diagnosisSummary: 'Facial asymmetry · Slanted bite · Midline shift',
    procedure: 'Bimaxillary leveling + Asymmetric BSSO',
    image: '/src/assets/images/ba_asymmetry_midline_1797956891934.jpg',
    isBeforeAfter: true,
    diagramVariant: 'asymmetry-cant',
    duration: '140 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Patient-specific 3D titanium fixation',
    findings: [
      'Unilateral mandibular elongation deviating the chin midline 6.2 mm to the left',
      'Upper jaw cant sloping downward on the right side during full smile',
      'Chronic joint fatigue from uneven left-right occlusal loading',
    ],
    outcome:
      'Midline aligned within 0.5 mm of facial symmetry axis, leveled smile arc, reduced TMJ discomfort, and balanced facial contour from frontal and three-quarter views.',
  },
  {
    id: 'case-04',
    caseNumber: 'Case 04',
    patientName: 'Marcus T.',
    age: 33,
    category: 'Open Bite',
    diagnosisSummary: 'Anterior open bite · Front teeth gap · Misalignment',
    procedure: 'Posterior maxillary impaction + BSSO advancement',
    image: '/src/assets/images/ba_openbite_gap_1797956891194.jpg',
    isBeforeAfter: true,
    diagramVariant: 'openbite-anterior',
    duration: '130 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Virtual osteotomy planning with splints',
    findings: [
      '4.5 mm anterior open bite preventing clean incisor contact when biting food',
      'Elongated lower third requiring effortful lip closure and mouth breathing',
      'Mild posterior crossbite addressed concurrently via segmented Le Fort I',
    ],
    outcome:
      'Complete anterior incisor overlap established, natural relaxed lip seal achieved, clearer articulation, and improved chewing efficiency within 8 weeks.',
  },
  {
    id: 'case-05',
    caseNumber: 'Case 05',
    patientName: 'Rohan K.',
    age: 29,
    category: 'Sleep Apnea',
    diagnosisSummary: 'Gaps & uneven arch · Airway retrusion · Discoloration',
    procedure: 'Maxillomandibular advancement + Full alignment',
    image: '/src/assets/images/ba_crowded_arch_1797956891232.jpg',
    isBeforeAfter: true,
    diagramVariant: 'airway-expansion',
    duration: '145 min surgical time',
    hospitalStay: '36 hours monitored care',
    surgeryApproach: 'Counterclockwise airway-first protocol',
    findings: [
      'Baseline apnea-hypopnea index (AHI) of 38 events per hour unresponsive to CPAP',
      'Retruded maxilla and mandible compressing the retropalatal and retroglossal airway',
      'Pronounced cervical soft-tissue laxity secondary to skeletal retrusion',
    ],
    outcome:
      'Three-dimensional widening of upper airway caliber, post-operative AHI reduced to 4.1, refreshed sleep architecture, and enhanced jawline definition.',
    airwayGain: '+89% minimal cross-section',
  },
  {
    id: 'case-06',
    caseNumber: 'Case 06',
    patientName: 'Ananya V.',
    age: 24,
    category: 'Gummy Smile',
    diagnosisSummary: 'Vertical maxillary excess · Gummy smile · Lip incompetence',
    procedure: 'Le Fort I impaction + Smile leveling',
    image: '/src/assets/images/ba_gummy_smile_1797956889135.jpg',
    isBeforeAfter: true,
    diagramVariant: 'gummy-impaction',
    duration: '95 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Single-jaw precision impaction',
    findings: [
      '6.8 mm excessive gingival display above upper incisors on spontaneous smile',
      'Mentalis muscle strain required to bring lips together at rest',
      'Steep mandibular plane angle lengthening the lower facial third',
    ],
    outcome:
      'Natural 1.5 mm gingival exposure on full smile, effortless passive lip posture, balanced vertical facial proportions, and rapid soft-tissue recovery.',
  },
  {
    id: 'case-07',
    caseNumber: 'Case 07',
    patientName: 'Vikram P.',
    age: 35,
    category: 'Class II',
    diagnosisSummary: 'Class II · Deep overbite · Recessed chin',
    procedure: 'BSSO advancement + Sliding genioplasty',
    diagramVariant: 'short-face',
    duration: '90 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Low-impact intraoral osteotomy',
    findings: [
      'Significant mandibular retrusion with 9 mm overjet and palatal impingement',
      'Deep mentolabial crease accentuated by vertical shortening',
      'Decreased submental definition under lateral profile imaging',
    ],
    outcome:
      'Stronger proportional chin-to-neck angle, elimination of deep bite trauma, and full Class I canine-guided dental stability.',
    airwayGain: '+42% airway volume',
  },
  {
    id: 'case-08',
    caseNumber: 'Case 08',
    patientName: 'Nadia B.',
    age: 27,
    category: 'Class III',
    diagnosisSummary: 'Class III · Prognathic mandible · Edge-to-edge bite',
    procedure: 'Bimaxillary surgery with maxillary advancement',
    diagramVariant: 'bimax-rotation',
    duration: '120 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Surgery-first orthodontic coordination',
    findings: [
      'Concave facial profile caused by combined maxillary retrusion and mandibular excess',
      'Worn incisal edges from chronic end-to-end anterior contact',
      'Paranasal hollowing contributing to tired midfacial appearance',
    ],
    outcome:
      'Harmonious straight-to-gently-convex profile, restored anterior guidance protecting tooth enamel, and balanced upper lip fullness.',
  },
  {
    id: 'case-09',
    caseNumber: 'Case 09',
    patientName: 'Kabir D.',
    age: 26,
    category: 'Facial Asymmetry',
    diagnosisSummary: 'Hemimandibular elongation · Chin deviation · Crossbite',
    procedure: 'Asymmetric bimaxillary correction + Border contouring',
    diagramVariant: 'asymmetry-cant',
    duration: '150 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Custom 3D cutting & positioning guides',
    findings: [
      'Right-sided vertical overgrowth causing lower border bowing and canted smile',
      'Unilateral posterior crossbite limiting balanced bilateral mastication',
      'Dental midlines discordant with facial soft-tissue midline',
    ],
    outcome:
      'Symmetrical mandibular inferior borders, centered dental and chin midlines, and stable bilateral occlusal function verified on 6-month CBCT.',
  },
  {
    id: 'case-10',
    caseNumber: 'Case 10',
    patientName: 'Meera G.',
    age: 22,
    category: 'Open Bite',
    diagnosisSummary: 'Skeletal open bite · Tongue thrust · Class II trend',
    procedure: 'Segmented Le Fort I + BSSO rotation',
    diagramVariant: 'openbite-anterior',
    duration: '135 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Dual-arch virtual surgical sequencing',
    findings: [
      '5 mm anterior skeletal open bite with occlusal contact limited to second molars',
      'Narrow maxillary arch causing mild bilateral crowding',
      'Reduced lower jaw projection accompanying vertical clockwise rotation',
    ],
    outcome:
      'Even tooth contact around the entire arch, coordinated orthodontic finishing in 6 months, and refined facial contour symmetry.',
  },
  {
    id: 'case-11',
    caseNumber: 'Case 11',
    patientName: 'Thomas H.',
    age: 38,
    category: 'Sleep Apnea',
    diagnosisSummary: 'Moderate OSA · Retrognathia · Nasal obstruction',
    procedure: 'Counterclockwise MMA + Septoplasty refinement',
    diagramVariant: 'airway-expansion',
    duration: '155 min surgical time',
    hospitalStay: '36 hours monitored care',
    surgeryApproach: 'Airway-guided 3D virtual simulation',
    findings: [
      'Documented moderate obstructive sleep apnea (AHI 26) with nocturnal desaturation',
      'Reduced nasal valve patency paired with skeletal Class II retrognathia',
      'Persistent daytime somnolence impacting work concentration',
    ],
    outcome:
      'Post-surgical sleep study confirmed AHI of 3.4 without oral appliance or CPAP, improved nasal breathing comfort, and balanced jaw profile.',
    airwayGain: '+72% minimal cross-section',
  },
  {
    id: 'case-12',
    caseNumber: 'Case 12',
    patientName: 'Priya N.',
    age: 26,
    category: 'Gummy Smile',
    diagnosisSummary: 'Vertical excess · Class II tendency · Soft-tissue strain',
    procedure: 'Maxillary impaction + BSSO advancement',
    diagramVariant: 'gummy-impaction',
    duration: '115 min surgical time',
    hospitalStay: '24 hours inpatient care',
    surgeryApproach: 'Minimally invasive orthofacial protocol',
    findings: [
      'Excessive anterior maxillary height creating 5.5 mm gingival exposure',
      'Mild mandibular retrusion exaggerating upper lip prominence',
      'Fatigue around perioral muscles during relaxed closure',
    ],
    outcome:
      'Proportional smile aesthetics, relaxed passive lip seal, enhanced profile harmony, and high patient satisfaction at 1-year review.',
  },
];

export const PLANNING_STEPS = [
  {
    number: '01',
    title: '3D CBCT & Facial Scanning',
    description:
      'Low-dose cone-beam CT combined with optical dental scans builds an exact millimeter-accurate digital twin of bone, teeth, airway, and soft tissue.',
  },
  {
    number: '02',
    title: 'Virtual Osteotomy Simulation',
    description:
      'Your surgeon models exact skeletal movements in 3D before surgery, reviewing bite alignment, airway expansion, and balanced facial proportions with you.',
  },
  {
    number: '03',
    title: 'Minimally Invasive Surgery',
    description:
      'Custom 3D-printed surgical guides and intraoral access minimize incisions, swelling, and operative time with predictable skeletal fixation.',
  },
  {
    number: '04',
    title: 'Guided Recovery & Follow-Up',
    description:
      'Structured nutrition protocols, direct WhatsApp post-operative check-ins, and coordinated orthodontic refinement ensure lasting functional stability.',
  },
];

export const PROCEDURES = [
  {
    title: 'Bimaxillary Surgery',
    detail: 'Simultaneous upper and lower jaw repositioning to resolve severe Class II, Class III, open bite, or asymmetry.',
  },
  {
    title: 'Le Fort I Osteotomy',
    detail: 'Precision correction of maxillary hypoplasia, gummy smile vertical excess, or upper arch canting.',
  },
  {
    title: 'BSSO Mandibular Surgery',
    detail: 'Bilateral sagittal split advancement or refinement to balance chin projection and bite harmony.',
  },
  {
    title: 'Airway & Sleep Apnea Surgery',
    detail: 'Maxillomandibular advancement (MMA) engineered to permanently expand narrowed pharyngeal airways.',
  },
  {
    title: 'Surgery-First Protocol',
    detail: 'Accelerated care pathway allowing skeletal correction prior to final orthodontic tooth detailing.',
  },
  {
    title: 'Mentoplasty / Genioplasty',
    detail: 'Tailored three-dimensional chin repositioning complementing functional orthognathic jaw harmony.',
  },
];

export const CLINIC_METRICS = [
  { value: '2,400+', label: 'Orthognathic cases completed' },
  { value: '3D', label: 'Virtual CBCT surgical planning' },
  { value: '24 hrs', label: 'Typical inpatient recovery stay' },
  { value: 'Mon – Sat', label: 'Direct & video consultations' },
];
