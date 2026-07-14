import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BarChart2, Database, Cpu, PieChart, TrendingUp } from 'lucide-react';

const About = () => {
  const prefersReduced = useReducedMotion();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const nodes = [
    { id: 'SQL', x: 200, y: 100, icon: Database, label: 'SQL', color: 'var(--color-secondary)' },
    { id: 'Python', x: 320, y: 180, icon: Cpu, label: 'Python', color: 'var(--color-primary)' },
    { id: 'PowerBI', x: 280, y: 320, icon: BarChart2, label: 'Power BI', color: 'var(--color-secondary)' },
    { id: 'Tableau', x: 120, y: 300, icon: PieChart, label: 'Tableau', color: 'var(--color-primary)' },
    { id: 'Excel', x: 100, y: 160, icon: TrendingUp, label: 'Excel', color: 'var(--color-secondary)' },
  ];

  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 0 },
    { from: 1, to: 3 },
    { from: 0, to: 2 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto"
    >
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Left Side: Bio & Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left bg-tsurface border border-tborder rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-md">
          {/* Diagnostic Window Header */}
          <div className="absolute top-0 left-0 right-0 h-[30px] bg-tbg/60 border-b border-tborder px-4 flex items-center justify-between font-mono text-[9px] text-ttextMuted select-none">
            <span>METRIC_LOGGER: ABOUT_ME.SYS</span>
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-tsecondary" />
              <span className="w-1.5 h-1.5 rounded-full bg-tprimary" />
            </div>
          </div>

          <div className="mt-6 flex items-stretch gap-4 w-full">
            {/* Fake Code Line Numbers */}
            <div className="hidden sm:flex flex-col font-mono text-[11px] text-ttextMuted opacity-25 select-none text-right pr-3 border-r border-tborder/50 leading-relaxed font-semibold">
              <span>01</span>
              <span>02</span>
              <span>03</span>
              <span>04</span>
              <span>05</span>
              <span>06</span>
              <span>07</span>
              <span>08</span>
              <span>09</span>
            </div>

            <div className="flex-1">
              {/* Eyebrow */}
              <motion.div
                variants={textVariants}
                className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3"
              >
                ABOUT ME
              </motion.div>

              {/* Heading */}
              <motion.h2
                variants={textVariants}
                className="font-display font-bold text-2xl sm:text-4xl text-ttext mb-6 leading-tight tracking-tight"
              >
                Data That Drives Better Decisions
              </motion.h2>

              {/* Bio Paragraph */}
              <motion.div variants={textVariants} className="text-ttextMuted font-sans text-sm sm:text-base leading-relaxed">
                <p>
                  I am an <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">Entry-level Data Analyst</strong> with a B.Tech in Electronics and Instrumentation and hands-on experience across <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">SQL</strong>, <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">Python</strong>, <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">Power BI</strong>, <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">Tableau</strong>, and <strong className="text-ttext font-medium bg-tborder/20 px-1 py-0.5 rounded">Excel</strong>.
                </p>
                <p className="mt-3">
                  I specialize in cleaning and analyzing large datasets, building interactive dashboards, and translating raw data into actionable business insights. With strong analytical thinking, fast learning capability, and a proactive problem-solving mindset, I seek to drive data-informed decisions in an entry-level data analytics role.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Side: Animated Connection Constellation */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[380px] lg:h-[420px] bg-tsurface/60 border border-tborder rounded-2xl overflow-hidden shadow-inner">
          {/* Subtle Glow */}
          <div className="glow-bg absolute w-64 h-64 opacity-25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          <motion.div
            className="relative w-[400px] h-[400px] flex justify-center items-center"
            animate={prefersReduced ? {} : { rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 35,
              ease: 'linear',
            }}
          >
            <svg viewBox="0 0 420 420" className="w-[340px] h-[340px] overflow-visible">
              <defs>
                <filter id="aboutNodeGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Draw connection lines */}
              {connections.map((conn, idx) => {
                const p1 = nodes[conn.from];
                const p2 = nodes[conn.to];
                return (
                  <motion.line
                    key={idx}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="var(--color-border)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                );
              })}

              {/* Draw Nodes */}
              {nodes.map((node, idx) => {
                const NodeIcon = node.icon;
                return (
                  <motion.g
                    key={node.id}
                    className="cursor-pointer group pointer-events-auto"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ type: 'spring', stiffness: 120, delay: 0.1 * idx }}
                    whileHover={{ scale: 1.15 }}
                  >
                    {/* Circle Node wrapper */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      fill="var(--color-surface)"
                      stroke={node.color}
                      strokeWidth="1.5"
                      filter="url(#aboutNodeGlow)"
                      className="group-hover:stroke-tprimary transition-colors"
                    />

                    {/* Node Text tag */}
                    <text
                      x={node.x}
                      y={node.y + 35}
                      textAnchor="middle"
                      fill="var(--color-text-muted)"
                      className="font-mono text-[9px] tracking-wider font-semibold pointer-events-none group-hover:fill-ttext transition-colors"
                    >
                      {node.label}
                    </text>

                    {/* Node Icon */}
                    <g transform={`translate(${node.x - 9}, ${node.y - 9})`}>
                      <NodeIcon
                        className="w-[18px] h-[18px] transition-colors"
                        style={{ color: node.color }}
                      />
                    </g>
                  </motion.g>
                );
              })}
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
