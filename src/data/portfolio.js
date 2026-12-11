// ─────────────────────────────────────────────────────────────
//  All portfolio content lives in this one file.
//  Edit text here – no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Vadla Prasanna Lakshmi',
  firstName: 'Prasanna',
  headline: ['Aspiring Java Developer', 'Software Developer', 'CSE Graduate'],
  intro:
    'Computer Science Engineering graduate with a strong foundation in Java, Object-Oriented Programming, SQL, and software development. Interested in building practical applications and continuously improving my programming skills.',
  location: 'Hyderabad, India',
  // To change the photo: replace /public/profile.jpg (square image works best)
  photo: 'profile.jpg',
  resume: 'Vadla_Prasanna_Lakshmi_Resume.pdf',
  email: 'vadlaprasannalaxmi65@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prasannalaxmi-vadla-932520257/',
  github: 'https://github.com/prasanna909',
}

export const about = {
  paragraphs: [
    'I am a B.Tech Computer Science Engineering graduate from ACE Engineering College, Hyderabad, with a CGPA of 7.92/10. My main interest is Java development and software engineering — designing clean, object-oriented code that solves real problems.',
    'I enjoy problem solving and programming, and I treat learning as a daily habit. Right now I am deepening my Java skills with Collections, JDBC and Spring Boot, so I can build complete, database-backed applications.',
  ],
  facts: [
    { label: 'Degree', value: 'B.Tech, CSE' },
    { label: 'College', value: 'ACE Engineering College' },
    { label: 'CGPA', value: '7.92 / 10' },
    { label: 'Based in', value: 'Hyderabad' },
  ],
  focus: ['Java development', 'Software engineering', 'Problem solving', 'Continuous learning'],
}

// level: optional label exactly as stated (no invented percentages)
// learning: true = currently learning
export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: '{ }',
    skills: [{ name: 'Java' }, { name: 'C' }, { name: 'Python', level: 'Basic' }],
  },
  {
    title: 'Java Development',
    wide: true, // spans two columns on desktop
    icon: 'J',
    skills: [
      { name: 'Core Java' },
      { name: 'OOP Concepts' },
      { name: 'Classes and Objects' },
      { name: 'Inheritance' },
      { name: 'Polymorphism' },
      { name: 'Encapsulation' },
      { name: 'Abstraction' },
      { name: 'Arrays' },
      { name: 'Strings' },
      { name: 'LinkedList' },
      { name: 'Basic DSA' },
      { name: 'Java Collections', learning: true },
    ],
  },
  {
    title: 'Database',
    icon: 'DB',
    skills: [
      { name: 'SQL' },
      { name: 'DBMS' },
      { name: 'Database Fundamentals' },
      { name: 'CRUD Operations', learning: true },
    ],
  },
  {
    title: 'Web Development',
    icon: '</>',
    skills: [{ name: 'HTML' }, { name: 'CSS' }, { name: 'Responsive Web Design', learning: true }],
  },
  {
    title: 'Frameworks & Tools',
    icon: '⚙',
    skills: [
      { name: 'Git and GitHub' },
      { name: 'FastAPI' },
      { name: 'Streamlit' },
      { name: 'PyTorch' },
      { name: 'OpenCV' },
      { name: 'Spring Boot', learning: true },
      { name: 'JDBC', learning: true },
    ],
  },
  {
    title: 'CS Fundamentals',
    icon: '◎',
    skills: [
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'Networking Fundamentals' },
      { name: 'Linux', level: 'Intermediate' },
    ],
  },
  {
    title: 'Other Skills',
    wide: true,
    icon: '✦',
    skills: [
      { name: 'MS Excel', level: 'Basic' },
      { name: 'Problem Solving' },
      { name: 'Communication' },
      { name: 'Team Collaboration' },
    ],
  },
]

// ── Projects ────────────────────────────────────────────────
// status: 'completed' | 'planned'
// To ACTIVATE a planned project once you have built it:
//   1. change status to 'completed'
//   2. paste the repository URL into github
//   3. (optional) add a screenshot to /public/projects/ and set image: '/projects/your-file.png'
//   4. (optional) add a live demo URL in demo
export const projects = [
  {
    id: 'deepshield',
    title: 'DeepShield AI',
    subtitle: 'Deepfake Detection System',
    status: 'completed',
    featured: true,
    description:
      'An AI-based system that detects deepfake images. A fine-tuned ResNet-18 model reaches 96% validation accuracy, served through a FastAPI REST API with an interactive Streamlit dashboard.',
    highlights: [
      'AI-based deepfake detection',
      '96% validation accuracy',
      'REST API built with FastAPI',
      'Interactive Streamlit dashboard',
      'Image processing using OpenCV',
    ],
    tech: ['Python', 'PyTorch', 'ResNet-18', 'FastAPI', 'Streamlit', 'OpenCV'],
    github: 'https://github.com/prasanna909',
    demo: '',
    image: '',
    accent: ['#7c5cff', '#2f80ff'],
  },
  {
    id: 'student-mgmt',
    title: 'Student Management System',
    status: 'planned',
    description: 'A Java application to manage student records with add, update, delete and search operations.',
    highlights: ['Student record management', 'Add, update, delete and search records'],
    tech: ['Java', 'OOP', 'SQL'],
    github: '',
    accent: ['#5b6cff', '#22c1ee'],
  },
  {
    id: 'employee-mgmt',
    title: 'Employee Management System',
    status: 'planned',
    description: 'A JDBC + MySQL application for employee registration and record management.',
    highlights: ['Employee registration', 'Update employee details', 'Delete and retrieve records'],
    tech: ['Java', 'JDBC', 'MySQL'],
    github: '',
    accent: ['#9b5cff', '#ff5cc8'],
  },
  {
    id: 'banking',
    title: 'Banking Management System',
    status: 'planned',
    description: 'A Core Java console banking app modelled with OOP and Collections.',
    highlights: ['Account creation', 'Deposit and withdrawal', 'Balance checking'],
    tech: ['Core Java', 'OOP', 'Collections'],
    github: '',
    accent: ['#2f80ff', '#36d6a8'],
  },
  {
    id: 'library',
    title: 'Library Management System',
    status: 'planned',
    description: 'A database-backed system for issuing, returning and tracking books.',
    highlights: ['Database management', 'Book issue and return', 'Book availability tracking'],
    tech: ['Java', 'SQL'],
    github: '',
    accent: ['#7c5cff', '#ffb35c'],
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    status: 'planned',
    description: 'A responsive website showcasing my projects and skills — the site you are looking at.',
    highlights: ['Responsive design', 'Project and skills showcase'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '',
    accent: ['#4f46e5', '#a855f7'],
  },
  {
    id: 'quiz',
    title: 'Java Quiz Application',
    status: 'planned',
    description: 'A multiple-choice quiz app with scoring and a results screen.',
    highlights: ['Multiple-choice questions', 'Score calculation', 'Result display'],
    tech: ['Java', 'OOP', 'Collections'],
    github: '',
    accent: ['#22c1ee', '#7c5cff'],
  },
]

export const certifications = [
  { title: 'Introduction to Networks', area: 'Networking' },
  { title: 'Switching, Routing, and Wireless Essentials', area: 'Networking' },
  { title: 'Enterprise Networking, Security, and Automation', area: 'Networking' },
  { title: 'Introduction to Cybersecurity', area: 'Security' },
]

export const education = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    school: 'ACE Engineering College, Hyderabad',
    score: '7.92 CGPA',
  },
  { degree: 'Intermediate – MPC', school: 'Sri Chaitanya Junior College', score: '7.6 CGPA' },
  { degree: 'SSC', school: 'Ravindra Bharathi High School', score: '8.8 CGPA' },
]

export const learning = [
  { title: 'Advanced Java', note: 'Going beyond Core Java fundamentals' },
  { title: 'Java Collections', note: 'Lists, Sets, Maps and when to use each' },
  { title: 'JDBC', note: 'Connecting Java applications to databases' },
  { title: 'MySQL', note: 'Schema design, queries and CRUD' },
  { title: 'Spring Boot', note: 'Building REST APIs and backend services' },
  { title: 'JavaScript', note: 'Interactive, dynamic web pages' },
  { title: 'Software Development', note: 'Clean code, version control, real projects' },
]
