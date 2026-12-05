// Integrated coaching programmes (shown under the "Integrated Courses" menu,
// in this order). `id` is used in the page URL: /courses/<id>.

export const courses = [
  {
    id: 'jee',
    short: 'IIT-JEE',
    name: 'IIT-JEE (Main & Advanced)',
    icon: 'Cog',
    color: 'blue',
    tagline: 'Engineering entrance preparation for IITs, NITs, IIITs and top engineering colleges.',
    for: 'Science – PCMB / PCMC',
    about:
      'The Joint Entrance Examination — JEE Main, conducted by NTA, and JEE Advanced for admission to the IITs — is ' +
      'the gateway to India’s premier engineering institutions. Our integrated programme builds deep conceptual ' +
      'understanding and problem-solving speed alongside the PU syllabus.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    exams: ['JEE Main (NTA)', 'JEE Advanced', 'BITSAT and other engineering entrances'],
    features: [
      'Concept classes integrated with the PU timetable',
      'Daily practice problems and weekly chapter tests',
      'Full-length mock tests on the latest exam pattern',
      'Doubt-clearing sessions and personal performance tracking',
    ],
    careers: ['B.Tech / B.E. at IITs, NITs, IIITs', 'Architecture (B.Arch)', 'Research in Science & Technology'],
  },
  {
    id: 'neet',
    short: 'NEET',
    name: 'NEET-UG',
    icon: 'Stethoscope',
    color: 'teal',
    tagline: 'Medical entrance preparation for MBBS, BDS, AYUSH and allied health courses.',
    for: 'Science – PCMB',
    about:
      'NEET-UG, conducted by NTA, is the single entrance examination for MBBS, BDS, AYUSH and many allied health ' +
      'programmes in India. Our programme builds strong NCERT foundations and exam temperament through regular testing.',
    subjects: ['Physics', 'Chemistry', 'Biology (Botany & Zoology)'],
    exams: ['NEET-UG (NTA)'],
    features: [
      'NCERT line-by-line coverage aligned with PU classes',
      'Topic-wise MCQ practice and weekly tests',
      'Full-length NEET pattern mock tests with analysis',
      'Mentoring for time management and accuracy',
    ],
    careers: ['MBBS / BDS', 'BAMS / BHMS / BUMS', 'B.Pharm, Nursing & Allied Health Sciences'],
  },
  {
    id: 'cet',
    short: 'CET',
    name: 'KCET (Karnataka CET)',
    icon: 'Landmark',
    color: 'violet',
    tagline: 'Karnataka Common Entrance Test preparation for engineering, agriculture, pharmacy and more.',
    for: 'Science – PCMB / PCMC',
    about:
      'The Karnataka Common Entrance Test (KCET), conducted by the Karnataka Examinations Authority (KEA), is used for ' +
      'admission to engineering, agriculture, veterinary, pharmacy, B.Sc (Nursing) and other professional courses in ' +
      'Karnataka. Since KCET is based on the PU syllabus, our integrated preparation strengthens board scores as well.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
    exams: ['KCET (KEA)', 'COMEDK UGET'],
    features: [
      'PU-syllabus-aligned chapter tests in KCET pattern',
      'Speed and accuracy drills for 60-question papers',
      'Previous-year KCET paper practice with analysis',
      'Guidance on KEA counselling and option entry',
    ],
    careers: ['Engineering in Karnataka colleges', 'Agriculture & Veterinary Science', 'B.Pharm, Pharm.D & Allied Health'],
  },
  {
    id: 'ipmat',
    short: 'IPMAT',
    name: 'IPMAT',
    icon: 'Lightbulb',
    color: 'gold',
    tagline: 'Aptitude test preparation for the 5-year Integrated Programme in Management at IIMs.',
    for: 'Science & Commerce',
    about:
      'IPMAT is the entrance test for the five-year Integrated Programme in Management (BBA + MBA) offered by ' +
      'IIM Indore, IIM Rohtak and other institutes. It tests quantitative ability, verbal ability and reasoning.',
    subjects: ['Quantitative Ability', 'Verbal Ability', 'Logical Reasoning'],
    exams: ['IPMAT (IIM Indore)', 'IPMAT (IIM Rohtak)', 'JIPMAT and other integrated management tests'],
    features: [
      'Quantitative and verbal ability foundation classes',
      'Reasoning and reading-comprehension practice',
      'Sectional tests and timed mock exams',
      'Guidance on personal interview and written ability tests',
    ],
    careers: ['Integrated BBA + MBA at IIMs', 'Management & Consulting', 'Entrepreneurship'],
  },
  {
    id: 'cuet',
    short: 'CUET',
    name: 'CUET-UG',
    icon: 'University',
    color: 'green',
    tagline: 'Common University Entrance Test preparation for central and leading universities.',
    for: 'Science & Commerce',
    about:
      'CUET-UG, conducted by NTA, is the common entrance test for undergraduate admission to central universities such ' +
      'as Delhi University, BHU and JNU, and to many state, deemed and private universities. It tests domain subjects, ' +
      'languages and general aptitude.',
    subjects: ['Domain subjects (as per stream)', 'English Language', 'General Aptitude Test'],
    exams: ['CUET-UG (NTA)'],
    features: [
      'Domain-subject preparation aligned with the PU syllabus',
      'Language and reading-comprehension practice',
      'General test: reasoning, quantitative aptitude and current affairs',
      'Guidance on university and programme selection',
    ],
    careers: ['B.A / B.Sc / B.Com at central universities', 'Economics, Psychology & Liberal Arts', 'Law, Journalism & Design pathways'],
  },
  {
    id: 'ca',
    short: 'CA Foundation',
    name: 'CA Foundation',
    icon: 'Calculator',
    color: 'rose',
    tagline: 'Chartered Accountancy foundation preparation alongside the Commerce stream.',
    for: 'Commerce – EBAC',
    about:
      'CA Foundation, conducted by the Institute of Chartered Accountants of India (ICAI), is the first step towards ' +
      'becoming a Chartered Accountant. Our programme prepares commerce students for the foundation papers while ' +
      'they complete II PUC.',
    subjects: ['Accounting', 'Business Laws', 'Quantitative Aptitude', 'Business Economics'],
    exams: ['CA Foundation (ICAI)', 'CS / CMA foundation-level exams'],
    features: [
      'Faculty with professional (CA / CS / CMA) experience',
      'Paper-wise classes integrated with PU commerce subjects',
      'Regular revision tests and ICAI pattern mock papers',
      'Guidance on ICAI registration and exam planning',
    ],
    careers: ['Chartered Accountant', 'Company Secretary / Cost Accountant', 'Finance, Audit & Taxation'],
  },
];
