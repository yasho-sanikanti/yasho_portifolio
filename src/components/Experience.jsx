import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experienceData = [
  {
    id: 1,
    role: 'Data Analyst Intern',
    company: 'Aivariant (AI Variant)',
    dates: 'Oct 2025 – Apr 2026',
    bulletPoints: [
      'Cleaned and analyzed a dataset of 10,000+ records using Python (Pandas) and Excel, improving data accuracy and reducing manual reporting errors.',
      'Built interactive Power BI dashboards to track KPIs and business metrics, enabling faster, data-driven decisions for stakeholders.'
    ]
  },
  {
    id: 2,
    role: 'Data Analytics & Visualization Job Simulation',
    company: 'Forage',
    dates: 'May 2024 – Jun 2024',
    bulletPoints: [
      'Analyzed multiple business datasets and designed dashboards to communicate insights clearly to non-technical stakeholders.',
      'Applied data visualization best practices to surface key trends and patterns, improving clarity of reporting.'
    ]
  },
  {
    id: 3,
    role: 'Data Visualization Business Insights',
    company: 'Forage',
    dates: 'May 2024 – Jun 2024',
    bulletPoints: [
      'Converted raw operational data into visual reports, delivering actionable business insights for decision-makers.'
    ]
  },
  {
    id: 4,
    role: 'Salesforce Developer Virtual Internship',
    company: 'SmartInternz',
    dates: 'May 2023 – Jul 2023',
    bulletPoints: [
      'Learned enterprise workflow design and data handling within the Salesforce CRM environment.'
    ]
  }
];

const Experience = () => {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Track scroll progress within the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  return (
    <section
      id="experience"
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-5xl mx-auto text-left"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start mb-16">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          EXPERIENCE
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Professional <span className="text-tsecondary">Timeline</span>
        </h2>
      </div>

      {/* Timeline Wrapper */}
      <div ref={containerRef} className="relative ml-4 md:ml-8 pl-8 sm:pl-10 space-y-12">
        {/* Base Timeline Line (Subtle Border Color) */}
        <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-tborder rounded-full" />

        {/* Dynamic FIll Timeline Line (Grows on Scroll) */}
        {!prefersReduced && (
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-tprimary origin-top rounded-full z-10"
          />
        )}

        {/* Timeline Items */}
        {experienceData.map((item, idx) => (
          <div key={item.id} className="relative group">
            {/* Timeline Node Point (Pulse Animated) */}
            <div className="absolute -left-[41px] md:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-tsurface border-2 border-tprimary flex items-center justify-center z-20">
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tprimary opacity-75"></span>
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tprimary"></span>
              </span>
            </div>

            {/* Glass-styled Card */}
            <motion.div
              className="bg-tglass border border-tborder rounded-xl p-6 hover:border-tsecondary/50 shadow shadow-black/5 hover:shadow-tsecondary/5 transition-all duration-300 transform group-hover:-translate-y-1 backdrop-blur-md interactive-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Card Title & Meta details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-ttext tracking-wide">
                    {item.role}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Briefcase className="w-3.5 h-3.5 text-tsecondary" />
                    <span className="font-mono text-[10px] text-tsecondary font-bold tracking-wider uppercase">
                      {item.company}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-center bg-tbg/60 border border-tborder/50 px-3 py-1 rounded-full font-mono text-[9px] text-ttextMuted font-bold uppercase select-none">
                  <Calendar className="w-3.5 h-3.5 text-tprimary" />
                  <span>{item.dates}</span>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-ttextMuted">
                {item.bulletPoints.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-tprimary font-bold mt-1 select-none">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
