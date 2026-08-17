import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Plus,
  Minus,
  Github,
  Linkedin,
  Instagram,
  Mail,
  Send,
  Download,
  FileText,
  X,
  Printer
} from 'lucide-react';

// ============================================================
// CONSTANTS & RESUME DATA
// ============================================================

const SOCIAL_LINKS = {
  github: 'https://github.com/rubeshtvr4-lgtm',
  linkedin: 'https://www.linkedin.com/in/rubesh-b-908316328?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram: 'https://www.instagram.com/rubesh_19_?igsh=eHF5OXBha3o2bTZi',
  email: 'rubeshtvr4@gmail.com',
  phone: '+91 8220504526',
  location: 'Thiruvarur, Tamil Nadu'
};

const RESUME_DATA = {
  name: 'RUBESH B',
  location: 'Thiruvarur, Tamil Nadu',
  phone: '+91 8220504526',
  email: 'rubeshtvr4@gmail.com',
  linkedin: 'linkedin.com/in/rubesh-b-908316328',
  linkedinUrl: SOCIAL_LINKS.linkedin,
  github: 'github.com/rubeshtvr4-lgtm',
  githubUrl: SOCIAL_LINKS.github,
  pdfUrl: '/Rubesh_B_Resume.pdf',
  objective: 'Aspiring and passionate Computer Engineer seeking a dynamic role in a forward-thinking technology organization where I can apply my knowledge of software development, system design, and emerging technologies to solve real-world problems, contribute to innovative projects, and continuously grow in the field of computing and technology.',
  education: [
    {
      institution: 'K.S.R. College of Engineering, Namakkal',
      degree: 'B.E. – Computer Science and Engineering',
      detail: 'CGPA: 8.2 / 10.00'
    },
    {
      institution: 'New Bharath Higher Secondary School, Thiruvarur',
      degree: 'HSC (12th)',
      detail: '74%'
    },
    {
      institution: 'New Bharath Higher Secondary School, Thiruvarur',
      degree: 'SSLC (10th)',
      detail: '73%'
    }
  ],
  technicalSkills: [
    { category: 'Programming Languages', items: ['C', 'Python', 'Java', 'JavaScript'] },
    { category: 'Web Technologies', items: ['HTML', 'CSS'] },
    { category: 'Database / Cloud', items: ['MongoDB', 'Oracle Cloud Infrastructure'] },
    { category: 'Tools & Technologies', items: ['MATLAB', 'Microsoft Excel', 'WordPress'] }
  ],
  certifications: [
    { title: 'Oracle Certified Foundations Associate', issuer: 'Oracle Cloud Infrastructure 2025' },
    { title: 'NPTEL Elite Certification: Cloud Computing', issuer: '76% (Elite Category)' },
    { title: 'MongoDB Online Course', issuer: 'MongoDB' },
    { title: 'MATLAB Courses', issuer: 'Calculations with Vectors/Matrices, Debugging & Error Handling, MATLAB Onramp, Signal Processing Onramp' },
    { title: 'Coursera Courses', issuer: 'Build a Free Website with WordPress, Intro to MS Excel, Business Analysis & Process Management' }
  ],
  workshops: [
    { title: 'Gen AI and Machine Learning Workshop', venue: 'K.S.R. College of Engineering, Namakkal' },
    { title: 'Design Thinking Workshop', venue: 'K.S.R. College of Engineering, Namakkal' },
    { title: 'Ideathon', venue: 'K.S.R. College of Engineering, Namakkal' },
    { title: 'Symposium', venue: 'Kongu College of Engineering' }
  ],
  activities: [
    'Participated in technical workshops, ideathons, symposiums, and emerging-technology events.',
    'Participated in activities focused on Generative AI, Machine Learning, Design Thinking, and technology innovation.'
  ]
};

const PROJECTS = [
  {
    id: 1,
    number: '01',
    title: 'HOUSE PRICE PREDICTION',
    category: 'Real Estate Analytics',
    year: '2025',
    type: 'FULL STACK',
    image: './images/project-01.png',
    description: 'Precision Indian real estate valuation engine providing market price estimations across major metros (Chennai, Bengaluru, Salem, Mumbai & Hyderabad) with integrated home loan EMI analytics.',
    tags: ['React', 'TypeScript', 'Analytics', 'Tailwind CSS', 'Finance'],
    demoUrl: 'https://rubeshtvr4-lgtm.github.io/house-price-prediction/',
    githubUrl: 'https://github.com/rubeshtvr4-lgtm/house-price-prediction',
    featured: true
  },
  {
    id: 2,
    number: '02',
    title: 'DOCUMENT ANALYZER',
    category: 'Smart Document Processing',
    year: '2025',
    type: 'FRONTEND',
    image: './images/project-02.png',
    description: 'Smart document analysis & distillation platform featuring drag-and-drop file intake (.pdf, .docx, .txt, .csv), instant text distillation, and an interactive report canvas editor.',
    tags: ['React', 'TypeScript', 'NLP', 'PDF Parsing', 'Tailwind CSS'],
    demoUrl: 'https://rubeshtvr4-lgtm.github.io/document-analyzer/',
    githubUrl: 'https://github.com/rubeshtvr4-lgtm/document-analyzer',
    featured: true
  },
  {
    id: 3,
    number: '03',
    title: 'ATLAS API',
    category: 'Content Platform',
    year: '2023',
    type: 'BACKEND',
    image: './images/project-03.png',
    description: 'Production FastAPI architecture featuring async database pooling, automated schema validation, and background processing.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Redis'],
    demoUrl: '#',
    githubUrl: SOCIAL_LINKS.github,
    featured: true
  }
];

const SKILLS = [
  {
    number: '01',
    name: 'Programming Languages (C, Python, Java, JavaScript)',
    description: 'Core logic development, algorithms, object-oriented principles, and web scripting.'
  },
  {
    number: '02',
    name: 'Web Technologies (HTML, CSS, React, TypeScript)',
    description: 'Building responsive user interfaces, structured semantic layouts, and clean component architectures.'
  },
  {
    number: '03',
    name: 'Database & Cloud (MongoDB, Oracle Cloud Infrastructure)',
    description: 'Database design, query management, NoSQL collections, and cloud infrastructure foundations.'
  },
  {
    number: '04',
    name: 'Tools & Analytics (MATLAB, Microsoft Excel)',
    description: 'Vector computations, matrix calculations, data analysis, and process debugging.'
  },
  {
    number: '05',
    name: 'CMS & Digital Solutions (WordPress)',
    description: 'Website setup, content management systems, business process analysis, and workflow optimization.'
  }
];

const REPOSITORIES = [
  {
    name: 'house-price-prediction',
    description: 'Precision Indian real estate market valuation engine & loan analytics platform.',
    stars: 2400,
    lang: 'TypeScript'
  },
  {
    name: 'document-analyzer',
    description: 'Smart document analysis & distillation engine with report canvas workflows.',
    stars: 1890,
    lang: 'TypeScript'
  },
  {
    name: 'mono-ui',
    description: 'Sharp, modern React primitives for focused product interfaces.',
    stars: 3200,
    lang: 'React'
  }
];

const CATEGORIES = ['ALL', 'FULL STACK', 'FRONTEND', 'BACKEND'];

// ============================================================
// NAVIGATION (LEFT-ALIGNED CLEAN MENU BAR)
// ============================================================

function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'about', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'projects', label: 'WORK' },
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <>
      {/* Fixed MENU Button — Top Left */}
      <div className="fixed top-6 left-6 z-50 flex items-center gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2.5 bg-[#101010] border border-white/15 px-5 py-3 rounded-full backdrop-blur-lg hover:border-white/30 transition-all duration-300 shadow-lg shadow-black/40"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-[3px] w-4">
            <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0 scale-0' : ''}`} />
            <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            MENU
          </span>
        </button>
      </div>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />

            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="fixed top-20 left-6 z-50 bg-[#111111] border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden min-w-[220px]"
            >
              <div className="p-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.25 }}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 group ${
                      activeSection === item.id
                        ? 'bg-white/8 text-white font-bold'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 ${
                      activeSection === item.id ? 'bg-[#FF3632] scale-100' : 'bg-transparent scale-0 group-hover:bg-white/30 group-hover:scale-100'
                    }`} />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                      {item.label}
                    </span>
                  </motion.button>
                ))}

                <div className="my-1 border-t border-white/10 pt-2">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenResume();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-white bg-white/5 hover:bg-[#FF3632]/20 border border-white/10 hover:border-[#FF3632]/50 transition-all duration-200"
                  >
                    <FileText size={14} className="text-[#FF3632]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                      VIEW FULL RESUME
                    </span>
                  </button>
                </div>
              </div>

              <div className="h-[2px] bg-gradient-to-r from-transparent via-[#FF3632]/40 to-transparent" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================================
// HERO SECTION
// ============================================================

function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <div className="inline-flex items-center gap-2.5 bg-[#FF3632]/10 border border-[#FF3632]/40 px-4 py-2 rounded-full backdrop-blur-md shadow-lg shadow-[#FF3632]/15">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3632] animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-white uppercase">
              PORTFOLIO OF <span className="text-[#FF3632] font-black underline decoration-[#FF3632]/60 underline-offset-4">RUBESH B</span>
            </span>
          </div>
          <span className="text-xs uppercase tracking-widest text-gray-400 font-mono">
            / COMPUTER ENGINEER & FULL-STACK DEVELOPER / 2025
          </span>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-6 text-white"
            >
              BUILDING RELIABLE PRODUCTS, SHARP INTERFACES, AND THE SYSTEMS BEHIND THEM.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm md:text-base text-gray-400 max-w-2xl font-light leading-relaxed mb-8"
            >
              I craft performant web applications, clean API architectures, and resilient developer tools using React, TypeScript, Python, and Node.js.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-[#FF3632] hover:bg-[#e02d29] text-white px-8 py-4 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm"
              >
                START A PROJECT
              </button>

              <button
                onClick={() => scrollToSection('projects')}
                className="border border-white/20 hover:border-white text-white px-8 py-4 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm"
              >
                VIEW WORK
              </button>

              {/* Highlighted PDF Download Button */}
              <a
                href={RESUME_DATA.pdfUrl}
                download="Rubesh_B_Resume.pdf"
                className="bg-[#FF3632] hover:bg-[#e02d29] text-white px-7 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-sm shadow-xl shadow-[#FF3632]/30 flex items-center gap-2.5 border border-[#FF3632] hover:scale-[1.02]"
              >
                <Download size={15} />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>

              <button
                onClick={onOpenResume}
                className="border border-white/20 hover:border-white text-gray-300 hover:text-white px-6 py-4 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm flex items-center gap-2"
              >
                <FileText size={14} className="text-[#FF3632]" />
                <span>VIEW RESUME</span>
              </button>
            </motion.div>
          </div>

          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative group"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-white/5 relative">
                <img
                  src="./images/portrait.png"
                  alt="Rubesh B"
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                />

                {/* Floating Rubesh B Portrait Signature Tag */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#0c0c0c]/90 border border-[#FF3632]/40 p-3 backdrop-blur-md rounded-sm flex items-center justify-between shadow-xl">
                  <div>
                    <p className="text-[11px] font-mono font-bold tracking-widest text-white uppercase">
                      RUBESH <span className="text-[#FF3632]">B</span>
                    </p>
                    <p className="text-[10px] font-mono text-gray-400">Computer Science Engineer</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#FF3632] animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PROJECTS SECTION
// ============================================================

function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredProjects = activeCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter(p => p.type.toUpperCase() === activeCategory.toUpperCase());

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3632] block mb-2">
              SELECTED WORK / 002
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              FEATURED PROJECTS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-widest transition-all duration-300 rounded-sm ${
                  activeCategory === category
                    ? 'bg-white text-black font-bold'
                    : 'text-gray-400 hover:text-white border border-white/10 hover:border-white/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-24">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="grid md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
              <div className={`md:col-span-7 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="group relative aspect-[16/10] overflow-hidden rounded-sm border border-white/10 bg-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.demoUrl}
                      className="bg-white text-black p-3 rounded-full hover:bg-[#FF3632] hover:text-white transition-colors duration-300"
                      aria-label="View demo"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-mono text-[#FF3632]">{project.number}</span>
                  <span className="h-px w-8 bg-white/20" />
                  <span className="text-xs font-mono text-gray-400 uppercase">{project.category}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-gray-300 bg-white/5 border border-white/10 px-3 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6">
                  <a
                    href={project.demoUrl}
                    className="text-xs font-bold tracking-widest text-white uppercase flex items-center gap-2 hover:text-[#FF3632] transition-colors"
                  >
                    LIVE DEMO <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="text-xs font-bold tracking-widest text-gray-400 uppercase hover:text-white transition-colors"
                  >
                    GITHUB
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT SECTION
// ============================================================

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3632] block mb-2">
              ABOUT / 003
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              NOT JUST FEATURES.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-8">
            <p className="text-base md:text-lg font-light leading-relaxed text-gray-200">
              I believe web applications should be fast, reliable, and straightforward to maintain. I focus on clean component abstractions, typed APIs, and scalable infrastructure.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                  FRONTEND ARCHITECTURE
                </h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Building modular React & TypeScript applications with atomic component patterns, robust state flow, and smooth animations.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                  BACKEND & INFRASTRUCTURE
                </h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Designing RESTful APIs and real-time backend services using FastAPI and Node.js with automated deployment workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SKILLS & TECH ARSENAL SECTION
// ============================================================

function StackSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3632] block mb-2">
              SYSTEMS & TOOLKIT / 004
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              TECH ARSENAL
            </h2>
          </div>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {SKILLS.map((skill, index) => (
            <div key={skill.number} className="py-6 transition-colors duration-300">
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-xs font-mono text-[#FF3632]">{skill.number}</span>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-[#FF3632] transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <div className="p-2 text-gray-400 group-hover:text-white">
                  {expandedIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pl-12 md:pl-20 pt-4 text-gray-400 font-light max-w-2xl leading-relaxed text-sm md:text-base">
                      {skill.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// OPEN SOURCE REPOSITORIES SECTION
// ============================================================

function OpenSourceSection() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3632] block mb-2">
              OPEN SOURCE / 004
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              PUBLIC REPOSITORIES
            </h2>
          </div>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold tracking-widest text-white uppercase flex items-center gap-2 hover:text-[#FF3632] transition-colors"
          >
            VIEW GITHUB <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REPOSITORIES.map((repo) => (
            <div
              key={repo.name}
              className="bg-white/5 border border-white/10 p-6 rounded-sm hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#FF3632]">{repo.lang}</span>
                  <span className="text-xs font-mono text-gray-400">★ {repo.stars.toLocaleString()}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{repo.name}</h3>
                <p className="text-sm font-light text-gray-400 leading-relaxed">{repo.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-mono text-gray-500">MIT LICENSE</span>
                <Github size={16} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// RESUME MODAL & PRINTABLE VIEW
// ============================================================

function ResumeModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-[#121212] border border-white/20 rounded-lg shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Action Bar */}
          <div className="bg-[#181818] border-b border-white/10 px-6 py-4 flex items-center justify-between shrink-0 no-print">
            <div className="flex items-center gap-3">
              <FileText size={20} className="text-[#FF3632]" />
              <h3 className="text-sm font-bold uppercase tracking-widest text-white">
                RUBESH B — CURRICULUM VITAE
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={RESUME_DATA.pdfUrl}
                download="Rubesh_B_Resume.pdf"
                className="bg-[#FF3632] hover:bg-[#e02d29] text-white px-4 py-2 rounded text-xs uppercase font-mono font-semibold tracking-wider flex items-center gap-2 transition-all shadow-md"
              >
                <Download size={14} />
                <span>DOWNLOAD PDF</span>
              </a>

              <button
                onClick={handlePrint}
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded text-xs uppercase font-mono font-semibold tracking-wider flex items-center gap-2 transition-all"
              >
                <Printer size={14} />
                <span>PRINT</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Document Content Scroll Area */}
          <div className="p-6 sm:p-10 overflow-y-auto bg-white text-black font-sans leading-normal" id="printable-resume">
            
            {/* Resume Header */}
            <div className="text-center pb-4 mb-4">
              <h1 className="text-3xl font-extrabold tracking-wide uppercase text-black mb-2">
                {RESUME_DATA.name}
              </h1>
              <p className="text-sm text-gray-800 mb-1 font-medium">
                {RESUME_DATA.location} &nbsp;|&nbsp; {RESUME_DATA.phone} &nbsp;|&nbsp; {RESUME_DATA.email}
              </p>
              <p className="text-xs text-gray-700">
                LinkedIn: <a href={RESUME_DATA.linkedinUrl} target="_blank" rel="noreferrer" className="underline text-black">{RESUME_DATA.linkedin}</a> &nbsp;|&nbsp; GitHub: <a href={RESUME_DATA.githubUrl} target="_blank" rel="noreferrer" className="underline text-black">{RESUME_DATA.github}</a>
              </p>
            </div>

            <hr className="border-t-2 border-black mb-5" />

            {/* Career Objective */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-2">
                CAREER OBJECTIVE
              </h2>
              <p className="text-xs text-gray-900 leading-relaxed text-justify">
                {RESUME_DATA.objective}
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-3">
                EDUCATION
              </h2>
              <div className="space-y-3">
                {RESUME_DATA.education.map((edu, idx) => (
                  <div key={idx}>
                    <div className="text-xs font-bold text-black">{edu.institution}</div>
                    <div className="text-xs text-gray-800">
                      <span className="font-semibold">{edu.degree}</span> &nbsp;|&nbsp; {edu.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-3">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-1.5 text-xs text-gray-900">
                {RESUME_DATA.technicalSkills.map((sk, idx) => (
                  <div key={idx}>
                    <span className="font-bold">{sk.category}:</span> {sk.items.join(', ')}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Courses */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-3">
                CERTIFICATIONS & COURSES
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs text-gray-900">
                {RESUME_DATA.certifications.map((cert, idx) => (
                  <li key={idx}>
                    <span className="font-bold">{cert.title}</span> — {cert.issuer}
                  </li>
                ))}
              </ul>
            </div>

            {/* Workshops & Events */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-3">
                WORKSHOPS & EVENTS
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs text-gray-900">
                {RESUME_DATA.workshops.map((ws, idx) => (
                  <li key={idx}>
                    <span className="font-bold">{ws.title}</span> — {ws.venue}
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional Activities */}
            <div className="mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1 mb-3">
                ADDITIONAL ACTIVITIES
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs text-gray-900">
                {RESUME_DATA.activities.map((act, idx) => (
                  <li key={idx}>{act}</li>
                ))}
              </ul>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ============================================================
// CONTACT SECTION
// ============================================================

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [successStatus, setSuccessStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSuccessStatus(null);

    const subject = `Portfolio Inquiry from ${formData.name}`;
    const bodyText = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;

    try {
      // Direct AJAX send to rubeshtvr4@gmail.com using FormSubmit API
      const response = await fetch("https://formsubmit.co/ajax/rubeshtvr4@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: subject,
          _template: 'table'
        })
      });

      if (response.ok) {
        setSuccessStatus('Message sent successfully to rubeshtvr4@gmail.com!');
      } else {
        // Fallback to mailto link
        window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
        setSuccessStatus('Opened email client for rubeshtvr4@gmail.com');
      }
    } catch {
      // Fallback to mailto link
      window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      setSuccessStatus('Opened email client for rubeshtvr4@gmail.com');
    } finally {
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3500);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 border-b border-white/[0.14]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3632] block mb-2">
              START A CONVERSATION / 005
            </span>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-4">
              HAVE A GOOD ONE !
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-6">
              Have a product to build, a system to untangle, or a team that needs senior engineering energy? Drop me a message.
            </p>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${SOCIAL_LINKS.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-mono text-white bg-white/5 border border-white/10 hover:border-[#FF3632] hover:bg-[#FF3632]/10 px-4 py-2.5 rounded-sm transition-all duration-300 mb-8"
              title="Click to open Gmail directly"
            >
              <Mail size={16} className="text-[#FF3632]" />
              <span>{SOCIAL_LINKS.email}</span>
            </a>

            <div className="flex items-center gap-6">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-mono text-gray-400 mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Name"
                  className="w-full bg-white/5 border-b border-white/20 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF3632] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-mono text-gray-400 mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border-b border-white/20 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF3632] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-mono text-gray-400 mb-2">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border-b border-white/20 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF3632] transition-colors resize-none"
                />
              </div>

              {successStatus && (
                <div className="p-3 bg-[#FF3632]/10 border border-[#FF3632]/40 rounded-sm text-xs font-mono text-[#FF3632]">
                  ✓ {successStatus}
                </div>
              )}

              <button
                type="submit"
                disabled={submitted}
                className="bg-[#FF3632] hover:bg-[#e02d29] text-white px-8 py-4 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-sm flex items-center gap-2"
              >
                {submitted ? 'SENDING MESSAGE...' : 'SEND MESSAGE'} <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs font-mono text-gray-400">
          CRAFTED FOR <span className="text-white font-bold tracking-widest bg-white/5 border border-[#FF3632]/40 px-2 py-0.5 rounded-sm">RUBESH <span className="text-[#FF3632]">B</span></span> © {new Date().getFullYear()}. ALL RIGHTS RESERVED.
        </p>

        <button
          onClick={scrollToTop}
          className="text-xs font-mono text-gray-400 hover:text-white uppercase tracking-widest flex items-center gap-2 transition-colors"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}

// ============================================================
// MAIN APP COMPONENT
// ============================================================

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="bg-[#080808] text-white font-sans min-h-screen">
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />
      <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
      <ProjectsSection />
      <AboutSection />
      <StackSection />
      <OpenSourceSection />
      <ContactSection />
      <Footer />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
