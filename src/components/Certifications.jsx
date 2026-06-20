import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Award, 
  CheckCircle, 
  Database, 
  LayoutGrid, 
  Brain, 
  GraduationCap, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  X, 
  Code, 
  Cloud, 
  RefreshCw 
} from 'lucide-react';

// 25 official certificates in E:\certificates, organized logically by tracks
const certificatesData = [
  // IBM Front-End Developer Path
  { 
    id: 1, 
    category: 'ibm-web',
    name: 'IBM Front-End Developer Professional Certificate', 
    issuer: 'IBM (Coursera)', 
    icon: Award,
    description: 'A comprehensive 11-course path covering all aspects of client-side web application development, including software engineering principles, responsive UI/UX, version control, frameworks, and deployment.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.09 PM.jpeg' 
  },
  { 
    id: 2, 
    category: 'ibm-web',
    name: 'Introduction to Software Engineering', 
    issuer: 'IBM (Coursera)', 
    icon: Code,
    description: 'Core concepts of the software development lifecycle (SDLC), engineering methodologies, cloud architecture, and development principles.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (5).jpeg' 
  },
  { 
    id: 3, 
    category: 'ibm-web',
    name: 'Getting Started with Front-End and Web Development', 
    issuer: 'IBM (Coursera)', 
    icon: Code,
    description: 'Fundamental building blocks of front-end web development, including HTML5 layout structure, semantic elements, and core style guides.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (6).jpeg' 
  },
  { 
    id: 4, 
    category: 'ibm-web',
    name: 'Introduction to HTML, CSS, & JavaScript', 
    issuer: 'IBM (Coursera)', 
    icon: Code,
    description: 'Practical database queries, style declarations, scripting logic, DOM manipulations, and event handling for interactive websites.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (9).jpeg' 
  },
  { 
    id: 5, 
    category: 'ibm-web',
    name: 'Developing Websites and Front-Ends with Bootstrap', 
    issuer: 'IBM (Coursera)', 
    icon: LayoutGrid,
    description: 'Responsive layout grids, interactive web components, navigation bars, and style systems using the Bootstrap CSS framework.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (8).jpeg' 
  },
  { 
    id: 6, 
    category: 'ibm-web',
    name: 'Getting Started with Git and GitHub', 
    issuer: 'IBM (Coursera)', 
    icon: Award,
    description: 'Version control workflows, local repositories, remote branches, merging, pull requests, and collaborative pipeline management.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (10).jpeg' 
  },
  { 
    id: 7, 
    category: 'ibm-web',
    name: 'Designing User Interfaces and Experiences (UI/UX)', 
    issuer: 'IBM (Coursera)', 
    icon: Brain,
    description: 'User-centered design principles, wireframing, high-fidelity UI mockup prototyping, usability testing, and interaction design standards.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (7).jpeg' 
  },
  { 
    id: 8, 
    category: 'ibm-web',
    name: 'Developing Front-End Apps with React', 
    issuer: 'IBM (Coursera)', 
    icon: Code,
    description: 'Component-based state management, Virtual DOM optimization, custom React hooks, prop validation, and single-page routing workflows.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (11).jpeg' 
  },
  { 
    id: 9, 
    category: 'ibm-web',
    name: 'Intermediate Web and Front-End Development', 
    issuer: 'IBM (Coursera)', 
    icon: Code,
    description: 'Advanced responsive page styling, bundle builds, package dependencies, environment configurations, and debugging pipelines.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (12).jpeg' 
  },
  { 
    id: 10, 
    category: 'ibm-web',
    name: 'Get Started with Cloud Native, DevOps, Agile, and NoSQL', 
    issuer: 'IBM (Coursera)', 
    icon: Cloud,
    description: 'Modern development fundamentals: cloud architecture, microservices, continuous integration pipelines, Agile sprints, and document-store databases.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (13).jpeg' 
  },
  { 
    id: 11, 
    category: 'ibm-web',
    name: 'Front-End Development Capstone Project', 
    issuer: 'IBM (Coursera)', 
    icon: Award,
    description: 'Synthesized comprehensive developer skills to design, code, test, optimize, and deploy a fully functional front-end web application.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (15).jpeg' 
  },
  { 
    id: 12, 
    category: 'ibm-web',
    name: 'Software Developer Career Guide and Interview Preparation', 
    issuer: 'IBM (Coursera)', 
    icon: Brain,
    description: 'Technical preparation for software engineering reviews: algorithmic code tasks, engineering scenarios, and professional portfolio planning.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (14).jpeg' 
  },
  { 
    id: 13, 
    category: 'ibm-web',
    name: 'SQL: A Practical Introduction for Querying Databases', 
    issuer: 'IBM (Coursera)', 
    icon: Database,
    description: 'Structured Query Language fundamentals: schema tables creation, data queries, joins relations, sorting, filters, and subquery commands.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (16).jpeg' 
  },

  // Microsoft Power BI Data Analyst Path
  { 
    id: 14, 
    category: 'powerbi',
    name: 'Microsoft Power BI Data Analyst Professional Certificate', 
    issuer: 'Microsoft (Coursera)', 
    icon: Award,
    description: 'Comprehensive 8-course track establishing complete capability to prepare, model, visualize, analyze, deploy, and maintain business assets with Power BI.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.09 PM (2).jpeg' 
  },
  { 
    id: 15, 
    category: 'powerbi',
    name: 'Preparing Data for Analysis with Microsoft Excel', 
    issuer: 'Microsoft (Coursera)', 
    icon: LayoutGrid,
    description: 'Data ingestion, cleaning structures, column schema formatting, and formulas to prepare raw datasets for robust analytics dashboards.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (17).jpeg' 
  },
  { 
    id: 16, 
    category: 'powerbi',
    name: 'Harnessing the Power of Data with Power BI', 
    issuer: 'Microsoft (Coursera)', 
    icon: LayoutGrid,
    description: 'Designing key visual representations, connecting to external datasources, and publishing workspace reports.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (18).jpeg' 
  },
  { 
    id: 17, 
    category: 'powerbi',
    name: 'Extract, Transform and Load Data in Power BI', 
    issuer: 'Microsoft (Coursera)', 
    icon: Database,
    description: 'Building custom data connections, cleaning tables schema, combining folders, and configuring Power Query transformations.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (21).jpeg' 
  },
  { 
    id: 18, 
    category: 'powerbi',
    name: 'Data Modeling in Power BI', 
    issuer: 'Microsoft (Coursera)', 
    icon: Database,
    description: 'Establishing schema cardinality relations, defining star schemas, optimizing calculations, and writing DAX formulas.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (19).jpeg' 
  },
  { 
    id: 19, 
    category: 'powerbi',
    name: 'Creative Designing in Power BI', 
    issuer: 'Microsoft (Coursera)', 
    icon: Brain,
    description: 'Incorporating dashboard UI/UX concepts, custom branding, structured themes, custom visual charts, and layout consistency.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.07 PM.jpeg' 
  },
  { 
    id: 20, 
    category: 'powerbi',
    name: 'Data Analysis and Visualization with Power BI', 
    issuer: 'Microsoft (Coursera)', 
    icon: LayoutGrid,
    description: 'Constructing interactive enterprise dashboards using conditional formats, bookmark actions, and custom parameters.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (20).jpeg' 
  },
  { 
    id: 21, 
    category: 'powerbi',
    name: 'Deploy and Maintain Power BI Assets and Capstone project', 
    issuer: 'Microsoft (Coursera)', 
    icon: Cloud,
    description: 'Workspace administration, row-level security configuration, scheduling gateway refresh parameters, and final project synthesis.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.09 PM (1).jpeg' 
  },
  { 
    id: 22, 
    category: 'powerbi',
    name: 'Microsoft PL-300 Exam Preparation and Practice', 
    issuer: 'Microsoft (Coursera)', 
    icon: Award,
    description: 'Comprehensive review of Microsoft PL-300 certification subjects: planning datasets, analysis measures, security configurations, and practice runs.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.07 PM (1).jpeg' 
  },

  // Internships and Job Simulations
  { 
    id: 23, 
    category: 'internships',
    name: 'Data Engineering Virtual Internship', 
    issuer: 'AWS Academy / EduSkills', 
    icon: GraduationCap,
    description: 'Hands-on project experience in designing and implementing data engineering pipelines on AWS, configuring databases, storage layers, and analytics instances.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.09 PM (3).jpeg' 
  },
  { 
    id: 24, 
    category: 'internships',
    name: 'Data Analytics and Visualization Job Simulation', 
    issuer: 'Accenture (Forage)', 
    icon: GraduationCap,
    description: 'Simulated professional client engagements: cleansing data values, creating interactive visualization summaries, and formulating executive dashboard presentations.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (2).jpeg' 
  },
  { 
    id: 25, 
    category: 'internships',
    name: 'Data Visualisation: Empowering Business with Effective Insights', 
    issuer: 'Tata (Forage)', 
    icon: GraduationCap,
    description: 'Designing visual stories for senior leadership, matching chart types to business queries, and extracting actionable database insights.',
    path: '/certificates/WhatsApp Image 2026-06-14 at 8.02.06 PM (3).jpeg' 
  }
];

const categories = [
  { id: 'all', name: 'All Credentials' },
  { id: 'ibm-web', name: 'IBM Web Dev' },
  { id: 'powerbi', name: 'Power BI Analyst' },
  { id: 'internships', name: 'Internships & Simulations' }
];

const Certifications = () => {
  const [ref] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [showScrollLeft, setShowScrollLeft] = useState(false);
  const [showScrollRight, setShowScrollRight] = useState(true);

  const scrollRef = useRef(null);

  // Filter certificates based on active tab
  const filteredCerts = activeCategory === 'all' 
    ? certificatesData 
    : certificatesData.filter(cert => cert.category === activeCategory);

  // Scroll function for buttons
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      const targetScroll = direction === 'left' 
        ? scrollLeft - scrollAmount 
        : scrollLeft + scrollAmount;
      
      scrollRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  // Monitor scroll position to hide/show scroll buttons
  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowScrollLeft(scrollLeft > 10);
      setShowScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollPosition();
    window.addEventListener('resize', checkScrollPosition);
    return () => window.removeEventListener('resize', checkScrollPosition);
  }, [filteredCerts]);

  // Adjust scroll state on tab switch
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
      checkScrollPosition();
    }
  }, [activeCategory]);

  const openLightbox = (path) => {
    setActiveLightboxImage(path);
    setZoomScale(1);
  };

  const closeLightbox = () => {
    setActiveLightboxImage(null);
  };

  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.25, 0.75));
  const handleZoomReset = () => setZoomScale(1);

  const activeCertIndex = certificatesData.findIndex(c => c.path === activeLightboxImage);
  const activeCertObj = activeCertIndex !== -1 ? certificatesData[activeCertIndex] : null;

  const navigateLightbox = (direction) => {
    if (activeCertIndex === -1) return;
    let nextIndex = activeCertIndex + direction;
    if (nextIndex < 0) nextIndex = certificatesData.length - 1;
    if (nextIndex >= certificatesData.length) nextIndex = 0;
    setActiveLightboxImage(certificatesData[nextIndex].path);
    setZoomScale(1);
  };

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-24 bg-tbg relative z-10 w-full border-t border-tborder overflow-hidden"
    >
      {/* HUD Background glow grid detail */}
      <div className="absolute inset-0 pointer-events-none opacity-5 z-0" />

      <div className="max-w-7xl mx-auto px-6 mb-12 text-center sm:text-left relative z-10">
        {/* Section Header */}
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold mb-3 block uppercase">
          CREDENTIALS
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ttext leading-tight">
              Verified <span className="text-tsecondary">Certifications</span>
            </h2>
            <p className="text-sm font-sans text-ttextMuted mt-3 max-w-2xl leading-relaxed">
              Explore the vault of {certificatesData.length} credentials earned from IBM, Microsoft, AWS, and simulations. Use the filters to view specific tracks, slide to browse cards, and click any card to inspect the full scan.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mt-8 border-b border-tborder/40 pb-4 select-none justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-mono font-bold tracking-wider rounded-xl transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-tsecondary/10 border-tsecondary text-tsecondary shadow-sm shadow-tsecondary/5'
                  : 'bg-tsurface/40 border-tborder text-ttextMuted hover:border-tborder/80 hover:text-ttext'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sliding Cards Carousel Area */}
      <div className="relative max-w-7xl mx-auto px-6 z-10 select-none">
        
        {/* Carousel Prev/Next Buttons */}
        <AnimatePresence>
          {showScrollLeft && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => scroll('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-3 bg-tsurface/90 border border-tborder/80 hover:border-tsecondary text-ttext hover:text-tsecondary rounded-full shadow-lg backdrop-blur-md transition-colors focus-ring"
              title="Slide Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showScrollRight && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => scroll('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-3 bg-tsurface/90 border border-tborder/80 hover:border-tsecondary text-ttext hover:text-tsecondary rounded-full shadow-lg backdrop-blur-md transition-colors focus-ring"
              title="Slide Right"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          onScroll={checkScrollPosition}
          className="flex gap-6 overflow-x-auto py-6 px-1 scroll-smooth no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredCerts.map((cert) => {
            const CertIcon = cert.icon;
            return (
              <div
                key={cert.id}
                onClick={() => openLightbox(cert.path)}
                className="w-[310px] sm:w-[340px] flex-shrink-0 bg-tsurface/40 border border-tborder hover:border-tsecondary/40 rounded-2xl p-4 cursor-pointer hover:shadow-xl hover:shadow-tsecondary/5 group transition-all duration-300 flex flex-col justify-between snap-start"
              >
                {/* Certificate Scan Preview */}
                <div className="relative w-full h-[180px] rounded-xl overflow-hidden bg-tbg/60 border border-tborder/30 flex items-center justify-center select-none mb-4">
                  <img
                    src={cert.path}
                    alt={cert.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                  />
                  {/* Subtle hover shadow vignette overlay */}
                  <div className="absolute inset-0 bg-tbg/10 group-hover:bg-transparent transition-colors duration-300" />
                  
                  {/* Visual target bracket overlay */}
                  <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-tsecondary/40 rounded-tl group-hover:border-tsecondary/80 transition-colors pointer-events-none" />
                  <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-tsecondary/40 rounded-tr group-hover:border-tsecondary/80 transition-colors pointer-events-none" />
                  <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-tsecondary/40 rounded-bl group-hover:border-tsecondary/80 transition-colors pointer-events-none" />
                  <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-tsecondary/40 rounded-br group-hover:border-tsecondary/80 transition-colors pointer-events-none" />

                  {/* Indicator showing verified */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 font-mono text-[8px] text-tsecondary font-bold uppercase tracking-wider bg-tsurface/90 border border-tsecondary/20 px-2 py-0.5 rounded-full backdrop-blur-sm shadow-sm">
                    <CheckCircle className="w-2 h-2" /> VERIFIED
                  </div>
                </div>

                {/* Details Footer */}
                <div className="flex-1 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1 rounded-md bg-tsecondary/5 text-tsecondary border border-tsecondary/10">
                        <CertIcon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[9px] text-ttextMuted tracking-wider uppercase">
                        {cert.issuer}
                      </span>
                    </div>
                    
                    <h3 className="font-sans font-bold text-sm text-ttext group-hover:text-tsecondary transition-colors line-clamp-2 leading-snug">
                      {cert.name}
                    </h3>
                    
                    <p className="font-sans text-xs text-ttextMuted mt-1.5 leading-relaxed line-clamp-3 opacity-90">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-tborder/40 flex justify-between items-center font-mono text-[9px] text-ttextMuted">
                    <span>ID_REF // 0{cert.id}</span>
                    <span className="text-tsecondary font-bold group-hover:underline flex items-center gap-1">
                      VIEW FULLSCAN &rarr;
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered high-fidelity fullscreen lightbox Viewer popup */}
      <AnimatePresence>
        {activeLightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-tbg/95 z-[999] flex flex-col items-center justify-center p-4 backdrop-blur-md select-none"
          >
            {/* Background elements in the lightbox */}
            <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
              <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-tsecondary/5 rounded-full blur-[100px]" />
              <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-tprimary/5 rounded-full blur-[100px]" />
            </div>

            {/* Lightbox HUD header */}
            <div className="absolute top-4 left-4 right-4 flex flex-col sm:flex-row justify-between items-center gap-3 z-50">
              <div className="flex items-center gap-2 bg-tsurface/90 border border-tborder px-4 py-2 rounded-xl backdrop-blur-sm shadow-md">
                <Award className="w-4 h-4 text-tsecondary animate-pulse" />
                <span className="font-mono text-[10px] text-ttext tracking-wider font-bold uppercase">
                  VERIFICATION_SYS // CONSOLE_0{activeCertIndex + 1}
                </span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 bg-tsurface/90 border border-tborder p-1.5 rounded-xl backdrop-blur-sm shadow-md">
                <button
                  onClick={handleZoomOut}
                  className="p-2 text-ttextMuted hover:text-ttext hover:bg-tborder/20 rounded-lg transition-colors focus-ring"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomReset}
                  className="p-2 text-ttextMuted hover:text-ttext hover:bg-tborder/20 rounded-lg transition-colors focus-ring"
                  title="Reset Zoom"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomIn}
                  className="p-2 text-ttextMuted hover:text-ttext hover:bg-tborder/20 rounded-lg transition-colors focus-ring"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <div className="w-[1px] h-6 bg-tborder/40 mx-1" />
                <button
                  onClick={closeLightbox}
                  className="p-2 text-ttextMuted hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all focus-ring"
                  title="Close Console"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Left navigation arrow */}
            <button
              onClick={() => navigateLightbox(-1)}
              className="absolute left-6 p-4 bg-tsurface/90 border border-tborder/85 hover:border-tsecondary text-ttextMuted hover:text-tsecondary rounded-full z-10 shadow-lg backdrop-blur-sm transition-colors focus-ring hidden md:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Centered Image Container stage */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative max-w-full max-h-[72vh] flex items-center justify-center overflow-hidden z-10 p-2"
            >
              <img
                src={activeLightboxImage}
                alt="Credential Scan View"
                style={{ transform: `scale(${zoomScale})` }}
                className="max-w-[90vw] max-h-[70vh] object-contain border border-tborder rounded-xl shadow-2xl transition-transform duration-200"
              />
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={() => navigateLightbox(1)}
              className="absolute right-6 p-4 bg-tsurface/90 border border-tborder/85 hover:border-tsecondary text-ttextMuted hover:text-tsecondary rounded-full z-10 shadow-lg backdrop-blur-sm transition-colors focus-ring hidden md:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Bottom active chip index details panel */}
            {activeCertObj && (
              <div className="absolute bottom-6 left-6 right-6 flex flex-col items-center gap-3 z-50 pointer-events-none">
                <div className="bg-tsurface/95 border border-tborder p-4 rounded-2xl max-w-2xl text-center pointer-events-auto backdrop-blur-sm shadow-xl flex flex-col gap-2">
                  <div className="flex items-center justify-center gap-2 border-b border-tborder/40 pb-2">
                    <span className="font-mono text-[9px] text-tsecondary font-bold bg-tsecondary/5 px-2 py-0.5 rounded-full border border-tsecondary/10">
                      IBM/MICROSOFT VERIFIED RECORD
                    </span>
                    <span className="font-mono text-[9px] text-ttextMuted">
                      {activeCertIndex + 1} of {certificatesData.length}
                    </span>
                  </div>
                  
                  <h4 className="font-sans font-bold text-sm text-ttext">
                    {activeCertObj.name}
                  </h4>
                  
                  <p className="font-sans text-[11px] text-ttextMuted max-w-xl leading-relaxed">
                    {activeCertObj.description}
                  </p>
                  
                  <div className="pt-2 flex justify-center gap-4">
                    <a
                      href={activeLightboxImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 bg-tborder/10 border border-tborder hover:border-tsecondary hover:text-tsecondary text-[10px] font-mono font-bold tracking-wider rounded-lg transition-all"
                    >
                      OPEN RAW IMAGE
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Click backdrop to exit */}
            <div className="absolute inset-0 z-[5]" onClick={closeLightbox} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
