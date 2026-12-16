// ─────────────────────────────────────────────────────────────
//  Website content lives here. Edit text, numbers and contact
//  details below — every page picks up the changes automatically.
//  Items marked  TODO  are placeholders: replace with real details.
// ─────────────────────────────────────────────────────────────

// Photos: Unsplash images. To use your own, put the file in public/images/
// and replace the value with e.g. '/images/campus.jpg'.
const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;

export const SITE_URL = 'https://excellencypucollege.com';

const address = 'No. 32/2, Ranganatha Farm, 1st Block, Nadaprabhu Kempegowda Layout, Kodegehalli Main Road, Bengaluru – 560112';
// Google Maps location. For an exact pin, open the campus in Google Maps,
// right-click it, copy the coordinates and paste them here, e.g. '12.9312, 77.4705'.
const coordinates = ''; // TODO
const mapQuery = coordinates || 'Kodigehalli Main Road, Nadaprabhu Kempegowda Layout, Bengaluru 560112';

export const site = {
  name: 'Excellency PU College',
  shortName: 'Excellency PUC',
  tagline: 'Knowledge. Character. Success.',
  motto: 'Excellence in Learning, Ethics in Action, Empathy in Relationships, Entrepreneurship in Thinking, Evolution in Growth.',
  trust: 'Vishwa Manava Trust ®',
  affiliation: 'Affiliated to Department of Pre-University Education (DPUE), Karnataka',
  collegeCode: 'AN-1079',
  logo: '/icon-192.png', // optimised copy of the logo used on the page
  logoFull: '/Excellency_pu_college_logo.jpeg',
  poweredBy: {
    name: 'Disciples India Educational Resources Pvt. Ltd.',
    url: 'https://www.disciplesindia.com',
    address: '#3444, ‘Karma Koushalya Bhavan’, Service Road, Opp. Attiguppe Metro Station, 2nd Stage, Vijayanagar, Bengaluru – 560040',
  },
  contact: {
    address,
    locality: 'Kodegehalli',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560112',
    phone: '+91 99649 09444',
    phoneHref: '+919964909444',
    email: 'director@excellencypucollege.com',
    emails: ['director@excellencypucollege.com', 'excellencypucollege@gmail.com'],
    website: 'www.excellencypucollege.com',
    hours: 'Mon – Sat, 9:00 AM – 5:00 PM', // TODO: confirm
    mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`,
    // Opens Google Maps with turn-by-turn directions from the visitor's location.
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  },
  // Footer social icons. An empty link shows the icon as "coming soon".
  social: {
    instagram: 'https://www.instagram.com/excellency_pu_college',
    facebook: '', // TODO: add Facebook page link
    youtube: '', // TODO: add YouTube channel link
  },
};

// ───────────── About: Trust ─────────────
export const trust = {
  name: 'Vishwa Manava Trust',
  established: '23 February 2009',
  about:
    'Vishwa Manava Trust was established on 23 February 2009 in Bengaluru, Karnataka, with a vision to promote ' +
    'education, social welfare and community development. The Trust is committed to creating opportunities through ' +
    'educational initiatives, youth empowerment, rural development, healthcare support and charitable activities. ' +
    'The Trust believes education, compassion and collective responsibility are the foundations of a progressive society.',
  deedNote: 'The original Trust Deed dated 23 February 2009 identifies the following founding trustees:',
  trustees: [
    { name: 'Shri K. H. Mari Bettaiah', role: 'President' },
    { name: 'Smt. Lalitha', role: 'Vice President' },
    { name: 'Smt. Huchamma', role: 'Trustee' },
    { name: 'Shri Auditor Nagaraj Yalachavadi', role: 'Secretary' },
    { name: 'Smt. Vatsala Nagaraj', role: 'Trustee' },
  ],
  objectives: [
    { icon: 'School', text: 'Establishing and supporting educational institutions.' },
    { icon: 'GraduationCap', text: 'Promoting primary, professional and vocational education.' },
    { icon: 'Presentation', text: 'Organising leadership programmes, workshops and seminars.' },
    { icon: 'Stethoscope', text: 'Conducting rural health camps and village development activities.' },
    { icon: 'HeartHandshake', text: 'Supporting underprivileged communities.' },
    { icon: 'Library', text: 'Promoting libraries, sports, arts and cultural activities.' },
    { icon: 'Home', text: 'Supporting old-age homes and orphanages.' },
    { icon: 'Sprout', text: 'Undertaking charitable and social welfare initiatives.' },
  ],
  commitment: 'Vishwa Manava Trust is committed to Education, Empowerment and Social Transformation.',
  office: 'No. 51/49, 20th ‘B’ Cross, 20th Main, M.C. Layout, Vijayanagar, Bengaluru – 560040',
};

// ───────────── About: College ─────────────
export const college = {
  vision:
    'To be a Centre of Excellence that inspires students to achieve academic success, develop strong character and become future leaders.',
  mission:
    'To provide quality education that nurtures knowledge, confidence, discipline, professionalism and lifelong learning, preparing students for successful careers and responsible citizenship.',
  objectives: [
    { icon: 'Award', title: 'Academic Excellence', text: 'Deliver quality teaching and mentoring to help every student achieve their full academic potential.' },
    { icon: 'Target', title: 'Competitive Examination Preparation', text: 'Prepare students for IIT-JEE, NEET, KCET, IPMAT, CUET, CA Foundation and other competitive examinations.' },
    { icon: 'Users', title: 'Holistic Development', text: 'Develop students’ communication, leadership, critical thinking and personal skills alongside academics.' },
    { icon: 'Briefcase', title: 'Professionalism and Career Readiness', text: 'Build discipline, confidence, accountability and professional conduct.' },
    { icon: 'Lightbulb', title: 'Innovation and Responsible Citizenship', text: 'Encourage creativity, continuous learning, ethical values and social responsibility.' },
  ],
  promise: 'We don’t just prepare students for examinations; we prepare them for education, careers, leadership and life.',
};

// The five E's — institution motto and core values (Home + About College).
export const fiveE = [
  { word: 'Excellence', in: 'in Learning', icon: 'Award', color: 'blue', value: 'Striving for the highest standards in everything we do.' },
  { word: 'Ethics', in: 'in Action', icon: 'ShieldCheck', color: 'teal', value: 'Practising honesty, integrity and responsible behaviour.' },
  { word: 'Empathy', in: 'in Relationships', icon: 'HeartHandshake', color: 'rose', value: 'Showing respect, compassion and understanding towards others.' },
  { word: 'Entrepreneurship', in: 'in Thinking', icon: 'Lightbulb', color: 'gold', value: 'Encouraging innovation, creativity and initiative.' },
  { word: 'Evolution', in: 'in Growth', icon: 'Sprout', color: 'violet', value: 'Embracing continuous learning, growth and adaptability.' },
];

// ───────────── About: Advisory Board ─────────────
// Optional per member: qualification (degrees, shown under the name), photo ('/images/team/<name>.jpg',
// square ~400×400) and linkedin (profile URL).
export const advisoryBoard = [
  {
    name: 'Shri. Auditor Nagaraj Yalachavadi', detail: 'Secretary, Vishwa Manava Trust, Bengaluru', role: 'Chairman',
    photo: '/images/team/nagaraj-yalachavadi.jpg',
  },
  {
    name: 'Dr. A. M. Suresh', qualification: 'MBA, M.Com., M.Phil., Ph.D. (Management), MIMA',
    detail: 'Founder & Managing Director, Disciples India, Bengaluru', role: 'Vice Chairman',
    photo: '/images/team/suresh-am.jpg', linkedin: 'https://www.linkedin.com/in/dr-suresh-a-m-59769829/',
  },
  {
    name: 'Dr. Channaveere Gowda B. N.', qualification: 'M.A., MBA, M.Phil., PGDPM, KSET, Ph.D.',
    detail: 'Principal Consultant, Inspire Management Consultants, Bengaluru', role: 'Member',
    photo: '/images/team/channaveere-gowda-bn.jpg', linkedin: 'https://www.linkedin.com/in/dr-beguru-nanjappa-channaveere-gowda-495957338/',
  },
  {
    name: 'Dr. K. G. Raja', qualification: 'B.E., MBA, M.Phil., Ph.D.',
    detail: 'Director, Disciples Competitive Exams Academy, Bengaluru', role: 'Member',
    photo: '/images/team/raja-kg.jpg', linkedin: 'https://www.linkedin.com/in/dr-raja-kg-25229764/',
  },
  {
    name: 'Shri. Sreeram Murthy Garuda', qualification: 'MBA, SMP (IIM Calcutta), CID (IICA), Ph.D. (pursuing)',
    detail: 'Director & CEO, GNR Robotics Pvt Ltd, Bengaluru', role: 'Member',
    photo: '/images/team/sreeram-murthy-garuda.jpg', linkedin: 'https://www.linkedin.com/in/gsreeramamurthy/',
  },
  { name: 'Mr. Ashwin Chintalapalli', qualification: 'B.Sc., MBA', detail: 'Director, Disciples Abroad, Bengaluru', role: 'Member' },
  {
    name: 'Mr. K. M. Shivaprasad', qualification: 'MBA, M.Com, M.Phil, PGDIT, (PhD)',
    detail: 'Director, Excellency PU College', role: 'Secretary',
    photo: '/images/team/shivaprasad-km.jpg', linkedin: 'https://www.linkedin.com/in/shivaprasad-k-m-65760519/',
  },
  {
    name: 'Mr. M. Satheesh', qualification: 'MBA',
    detail: 'Project Manager, Tata Consultancy Services Ltd, Bengaluru', role: 'Member',
    photo: '/images/team/satheesh-m.jpg', linkedin: 'https://www.linkedin.com/in/satheesh987/',
  },
  { name: 'Principal', detail: 'Excellency PU College', role: 'Joint Secretary' },
];

export const people = {
  director: {
    name: 'K M Shivaprasad',
    role: 'Director',
    qualification: 'MBA, M.Com, M.Phil, PGDIT, (PhD)',
    linkedin: 'https://www.linkedin.com/in/shivaprasad-k-m-65760519/',
    photo: '/images/team/shivaprasad-km.jpg',
    message:
      'Education is the most powerful investment a family can make in a child’s future. Excellency PU College ' +
      'was founded so that every student — irrespective of background — can access rigorous academics, expert ' +
      'career guidance and an environment that builds character. With integrated coaching for IIT-JEE, NEET, CET, ' +
      'IPMAT, CUET and CA Foundation, our students prepare for their board examinations and their dream careers ' +
      'together. Our promise to parents is simple: we will treat your child’s future as our own responsibility.', // TODO: replace with the director's own words
  },
  principal: {
    name: 'Principal', // TODO: principal's name
    role: 'Principal',
    photo: '', // TODO
    message:
      'The two pre-university years decide the direction of a student’s career. At Excellency we combine ' +
      'the DPUE curriculum with integrated coaching for competitive examinations, so that students prepare for ' +
      'board examinations and entrance tests together — without the stress of running between college and ' +
      'tuition. Above all, we nurture discipline, curiosity and integrity. I warmly welcome you to the ' +
      'Excellency family.', // TODO: replace with the principal's own words
  },
};

export const announcements = [
  'Admissions open for I PUC 2027–28 — Science (PCMB, PCMC) & Commerce (EBAC)',
  'Write the Excellency Scholarship Test and earn a fee scholarship',
  'Integrated coaching: IIT-JEE · NEET · CET · IPMAT · CUET · CA Foundation',
];

export const stats = [
  { value: 'AN-1079', label: 'DPUE college code' },
  { value: '2', label: 'Streams: Science & Commerce' },
  { value: '6', label: 'Integrated courses' },
  { value: '60%', label: 'Minimum eligibility' },
];

export const highlights = [
  { icon: 'GraduationCap', title: 'Expert Faculty', text: 'Experienced lecturers and subject experts who mentor every student personally.' },
  { icon: 'Target', title: 'Integrated Coaching', text: 'IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation preparation built into the timetable.' },
  { icon: 'FlaskConical', title: 'Modern Laboratories', text: 'Physics, Chemistry, Biology and Computer labs for hands-on learning.' },
  { icon: 'HeartHandshake', title: 'Values & Discipline', text: 'A safe, disciplined campus that nurtures character, integrity and confidence.' },
];

export const streams = [
  {
    id: 'science',
    icon: 'Atom',
    name: 'Science',
    summary: 'For aspiring doctors, engineers, researchers and technologists.',
    combinations: [
      { code: 'PCMB', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'] },
      { code: 'PCMC', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'] },
    ],
    careers: ['Medicine (NEET)', 'Engineering (IIT-JEE / KCET)', 'Pure & Applied Sciences', 'Pharmacy & Allied Health'],
    courses: ['jee', 'neet', 'cet', 'cuet'],
  },
  {
    id: 'commerce',
    icon: 'BarChart3',
    name: 'Commerce',
    summary: 'For future chartered accountants, managers and entrepreneurs.',
    combinations: [
      { code: 'EBAC', subjects: ['Economics', 'Business Studies', 'Accountancy', 'Computer Science'] },
    ],
    careers: ['CA / CS / CMA', 'B.Com & BBA', 'IPM at IIMs', 'Banking & Finance'],
    courses: ['ca', 'ipmat', 'cuet'],
  },
];

export const languages = ['English (compulsory)', 'Kannada', 'Hindi', 'Sanskrit']; // TODO: confirm offered languages

// Faculty profiles per stream — add entries when ready, e.g.
// { name: 'Dr. A Kumar', subject: 'Physics', qualification: 'M.Sc, Ph.D', experience: '12 years', photo: '/images/faculty/a-kumar.jpg' }
export const faculty = {
  science: [],
  commerce: [],
};

export const facilities = [
  { icon: 'Presentation', title: 'Smart Classrooms', text: 'Spacious, well-lit classrooms with digital teaching aids for interactive learning.' },
  { icon: 'FlaskConical', title: 'Science Laboratories', text: 'Physics, Chemistry and Biology labs that meet DPUE practical requirements.' },
  { icon: 'Monitor', title: 'Computer Lab', text: 'Networked systems with internet access for Computer Science and practice tests.' },
  { icon: 'Library', title: 'Library', text: 'Reference books, competitive-exam material, previous papers and a quiet reading hall.' },
  { icon: 'Trophy', title: 'Sports & Games', text: 'Outdoor and indoor games to keep students active, healthy and team-ready.' },
  { icon: 'Bus', title: 'Transport', text: 'Transport facility on major routes around the campus.' },
  { icon: 'MessageSquare', title: 'Mentoring & Counselling', text: 'Personal mentors and career counselling for academic and personal guidance.' },
  { icon: 'Cctv', title: 'Safe Campus', text: 'CCTV-monitored premises, ID-based entry and attentive staff.' },
];

// Campus photo gallery — add your own photos here when ready, e.g.
// { src: '/images/gallery/annual-day.jpg', caption: 'Annual Day 2027', category: 'Events' }
export const gallery = [];

export const heroImage = u('photo-1571260899304-425eee4c7efc', 1200);
export const aboutImage = u('photo-1682962232755-f1d051ddb638', 1100);
export const studyImage = u('photo-1686624386665-4cd01b96d0f6', 1000);

export const admissionSteps = [
  { icon: 'MessageSquare', title: 'Enquire', text: 'Visit the campus, call us or fill the enquiry form to receive the prospectus.' },
  { icon: 'FileText', title: 'Apply', text: 'Submit the application with SSLC / 10th marks and your preferred combination.' },
  { icon: 'Users', title: 'Counselling', text: 'A short interaction with the student and parent to choose the right stream and course.' },
  { icon: 'BadgeCheck', title: 'Admission', text: 'Submit documents, pay the fee and receive your admission confirmation.' },
];

export const eligibility = [
  'Passed SSLC / CBSE / ICSE 10th standard or an equivalent examination.',
  'Science (PCMB / PCMC): minimum 60% aggregate in 10th standard.',
  'Commerce (EBAC): minimum 60% aggregate in 10th standard.',
  'Admission is subject to seat availability and government reservation norms.',
];

export const documents = [
  'SSLC / 10th marks card (original + 2 copies)',
  'Transfer Certificate (TC) and Conduct Certificate',
  'Migration certificate (for non-Karnataka boards)',
  'Aadhaar card of the student (copy)',
  'Caste & income certificates (if applicable)',
  '4 recent passport-size photographs',
];

export const importantDates = [
  // TODO: confirm dates
  { date: 'Open now', event: 'Enquiry & registration' },
  { date: 'Open now', event: 'Scholarship test (online)' },
  { date: 'May 2027', event: 'Applications & counselling' },
  { date: 'June 2027', event: 'Classes commence for I PUC' },
];

export const notices = [
  // TODO: replace with real notices
  { date: '2026-12-01', title: 'Admissions open for I PUC 2027–28 — Science & Commerce', tag: 'Admissions' },
  { date: '2026-11-25', title: 'Excellency Scholarship Test now open for SSLC / 10th students', tag: 'Scholarship' },
  { date: '2026-11-18', title: 'Orientation on IIT-JEE, NEET, CET, IPMAT, CUET and CA career paths', tag: 'Events' },
];

// ───────────── Careers (/careers) ─────────────
// Both categories open the same application form ("Career Applications" sheet tab).
export const careers = {
  intro: 'Excellency PU College is always looking for committed teachers and staff who share our values of excellence, ethics and empathy. Choose the category you are interested in, fill in the form and upload your résumé — our team will contact shortlisted candidates.',
  categories: [
    {
      id: 'teaching',
      label: 'Teaching Staff',
      icon: 'Presentation',
      summary: 'Lecturers for PUC Science and Commerce, and faculty for integrated competitive-exam coaching.',
      roles: [
        'Physics, Chemistry, Mathematics, Biology lecturers',
        'Computer Science / Electronics lecturers',
        'Accountancy, Business Studies, Economics, Statistics lecturers',
        'English, Kannada, Hindi and Sanskrit lecturers',
        'IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation faculty',
      ],
    },
    {
      id: 'non-teaching',
      label: 'Non-Teaching Staff',
      icon: 'Briefcase',
      summary: 'Administration and support roles that keep the campus running smoothly.',
      roles: [
        'Office administration & front office',
        'Accounts & admissions counselling',
        'Laboratory assistants & librarian',
        'IT support',
        'Housekeeping, security & transport support',
      ],
    },
  ],
  experience: ['Fresher', 'Less than 1 year', '1–3 years', '3–5 years', '5–10 years', 'More than 10 years'],
  resume: { maxMB: 2, accept: '.pdf,.doc,.docx', types: ['pdf', 'doc', 'docx'] },
};

export const enquiryPurposes = [
  'Admission – Science (PCMB / PCMC)',
  'Admission – Commerce (EBAC)',
  'Scholarship test',
  'Integrated course – IIT-JEE',
  'Integrated course – NEET',
  'Integrated course – CET',
  'Integrated course – IPMAT',
  'Integrated course – CUET',
  'Integrated course – CA Foundation',
  'Campus visit',
  'General information',
];

export const navLinks = [
  { to: '/', label: 'Home' },
  {
    label: 'About',
    to: '/about',
    children: [
      { to: '/about/trust', label: 'About Trust' },
      { to: '/about/college', label: 'About College' },
      { to: '/about/advisory-board', label: 'Advisory Board' },
      { to: '/about/director', label: 'Director’s Message' },
      { to: '/about/principal', label: 'Principal’s Message' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { to: '/academics/science', label: 'Science (PCMB · PCMC)' },
      { to: '/academics/commerce', label: 'Commerce (EBAC)' },
      { to: '/academics/faculty/science', label: 'Faculty – Science' },
      { to: '/academics/faculty/commerce', label: 'Faculty – Commerce' },
    ],
  },
  {
    label: 'Integrated Courses',
    to: '/courses',
    children: [
      { to: '/courses/jee', label: 'IIT-JEE' },
      { to: '/courses/neet', label: 'NEET' },
      { to: '/courses/cet', label: 'CET' },
      { to: '/courses/ipmat', label: 'IPMAT' },
      { to: '/courses/cuet', label: 'CUET' },
      { to: '/courses/ca', label: 'CA Foundation' },
    ],
  },
  { to: '/campus', label: 'Campus Life' },
  { to: '/scholarship-test', label: 'Scholarship Test' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];
