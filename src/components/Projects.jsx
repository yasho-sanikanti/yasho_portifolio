import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Database, Cpu, Sliders } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area } from 'recharts';

// Data series representing project analytics logs
const chartData1 = [
  { name: 'Jan', val: 32 }, { name: 'Feb', val: 40 }, { name: 'Mar', val: 51 }, 
  { name: 'Apr', val: 45 }, { name: 'May', val: 68 }, { name: 'Jun', val: 82 }, 
  { name: 'Jul', val: 95 }
];
const chartData2 = [
  { name: 'Jan', val: 60 }, { name: 'Feb', val: 55 }, { name: 'Mar', val: 78 }, 
  { name: 'Apr', val: 72 }, { name: 'May', val: 89 }, { name: 'Jun', val: 95 }, 
  { name: 'Jul', val: 110 }
];

const projectsData = [
  {
    id: 1,
    title: 'Zomato Restaurant Data Analysis',
    icon: Database,
    tools: 'SQL, Excel, Power BI, Tableau',
    challenge: 'Cleaning noisy, unstructured data and connecting fragmented regional restaurant ratings and pricing.',
    solution: 'Wrote advanced queries (joins, window functions, GROUP BY) in SQL and designed interactive dashboards.',
    impact: 'Visualized restaurant performance, cuisines, and location-based customer trends to guide strategic decisions.',
    bullets: [
      'Cleaned restaurant datasets using SQL and Excel to uncover customer trends.',
      'Wrote advanced SQL queries to filter, aggregate, and extract key metrics.',
      'Built an interactive Power BI dashboard for pricing and cuisines.',
      'Developed Tableau dashboards with filters and KPIs for data-driven decisions.'
    ],
    tags: ['SQL', 'Excel', 'Power BI', 'Tableau'],
    data: chartData1,
    defaultType: 'area',
    defaultColor: 'var(--color-secondary)'
  },
  {
    id: 2,
    title: 'Smart AI-Based Robot for Obstacle Detection',
    icon: Cpu,
    tools: 'Embedded C, Sensor Integration',
    challenge: 'Processing live distance sensor feeds and executing responsive collision avoidance.',
    solution: 'Programmed AI-based obstacle avoidance logic in Embedded C to control robot navigation.',
    impact: 'Successfully constructed an autonomous robot with reliable real-time navigation capabilities.',
    bullets: [
      'Built an autonomous robot capable of real-time obstacle detection.',
      'Programmed Embedded C to process live sensor inputs and control motors.'
    ],
    tags: ['Embedded C', 'AI Logic', 'Sensors'],
    data: chartData2,
    defaultType: 'line',
    defaultColor: 'var(--color-primary)'
  }
];

// Interactive 3D Tilt Card Component with nested spotlight overlays & tab charts
const TiltCard = ({ project, idx, inView }) => {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [visType, setVisType] = useState(project.defaultType);

  // Mouse coordinate motion values for 3D Tilt
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Mouse coordinate motion values for Spotlight
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);

  // Smooth springs for tilt
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // 3D Tilt offsets
    if (!prefersReduced) {
      x.set(mouseX / width);
      y.set(mouseY / height);
    }

    // Spotlight positions (always active on hover)
    spotlightX.set(mouseX);
    spotlightY.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  const renderActiveChart = () => {
    const color = project.defaultColor;
    switch (visType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={100}>
            <BarChart data={project.data} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id={`barGrad-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.15} />
                </linearGradient>
              </defs>
              <Bar dataKey="val" fill={`url(#barGrad-${project.id})`} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={100}>
            <AreaChart data={project.data} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id={`areaGrad-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="val" stroke={color} fill={`url(#areaGrad-${project.id})`} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'line':
      default:
        return (
          <ResponsiveContainer width="100%" height={100}>
            <LineChart data={project.data} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <Line type="monotone" dataKey="val" stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  const Icon = project.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: prefersReduced ? 0 : rotateX,
        rotateY: prefersReduced ? 0 : rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="bg-tsurface border border-tborder rounded-xl overflow-hidden shadow hover:border-tsecondary/50 transition-all duration-300 group relative flex flex-col justify-between h-[520px] interactive-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: idx * 0.15 }}
    >
      {/* Decorative Gold Header Top Accent on Hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-tprimary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

      {/* Vercel-style Mouse Spotlight effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(180px circle at ${spotlightX}px ${spotlightY}px, rgba(94, 234, 212, 0.08), transparent 80%)`,
        }}
      />

      <div className="z-10 relative">
        {/* Interactive Dashboard Panel Header */}
        <div className="bg-tbg/80 border-b border-tborder px-4 py-2.5 flex items-center justify-between font-mono text-[9px] text-ttextMuted select-none">
          <div className="flex items-center gap-1.5 font-bold">
            <Sliders className="w-3 h-3 text-tsecondary" />
            <span>REPORT_ID: 0{project.id}</span>
          </div>
          
          {/* Chart controls toggle */}
          <div className="flex bg-tsurface border border-tborder rounded overflow-hidden">
            {['line', 'bar', 'area'].map((t) => (
              <button
                key={t}
                onClick={(e) => {
                  e.stopPropagation();
                  setVisType(t);
                }}
                className={`px-1.5 py-0.5 border-r last:border-r-0 border-tborder/40 transition-colors uppercase text-[8px] font-bold focus-ring ${
                  visType === t 
                    ? 'bg-tsecondary text-tsurface font-black' 
                    : 'hover:bg-tbg text-ttextMuted'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Decorative Chart Area */}
        <div className="bg-tbg/40 relative h-[110px] flex items-center justify-center overflow-hidden border-b border-tborder/40">
          {inView && renderActiveChart()}
          <div className="absolute top-2.5 right-2.5 bg-tsurface/80 p-1.5 rounded-full border border-tborder/60 text-ttextMuted shadow-sm">
            <Icon className="w-4 h-4 text-tprimary" />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 text-left">
          <h3 className="font-display font-bold text-lg sm:text-xl text-ttext tracking-wide mb-1 group-hover:text-tprimary transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-[9px] text-ttextMuted block mb-4 uppercase tracking-widest">
            Tools: {project.tools}
          </span>

          <div className="space-y-3 font-sans text-xs sm:text-sm mb-5">
            <div>
              <span className="font-bold text-ttext text-[11px] font-mono tracking-wider block uppercase opacity-85">Challenge:</span>
              <p className="text-ttextMuted leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <span className="font-bold text-ttext text-[11px] font-mono tracking-wider block uppercase opacity-85">Solution:</span>
              <p className="text-ttextMuted leading-relaxed">{project.solution}</p>
            </div>
            <div>
              <span className="font-bold text-ttext text-[11px] font-mono tracking-wider block uppercase opacity-85">Impact:</span>
              <p className="text-ttextMuted leading-relaxed">{project.impact}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Tags */}
      <div className="px-5 pb-5 pt-2 border-t border-tborder/30 flex flex-wrap gap-1.5 text-[9px] font-mono text-tsecondary z-10 relative bg-tsurface/20">
        {project.tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-tbg border border-tborder rounded">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start text-left mb-16">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          PROJECTS
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Featured Analytics <span className="text-tsecondary">Cases</span>
        </h2>
      </div>

      {/* Centered 2-Column Grid */}
      <div 
        className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-8"
        style={{ perspective: 1000 }}
      >
        {projectsData.map((project, idx) => (
          <TiltCard 
            key={project.id} 
            project={project} 
            idx={idx} 
            inView={inView} 
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
