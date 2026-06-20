import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const skillCategories = [
  {
    title: 'Programming & Querying',
    skills: [
      { name: 'SQL', percent: 90 },
      { name: 'Python', percent: 85 },
    ],
  },
  {
    title: 'Business Intelligence',
    skills: [
      { name: 'Power BI', percent: 92 },
      { name: 'Tableau', percent: 85 },
    ],
  },
  {
    title: 'Data Analysis & Processing',
    skills: [
      { name: 'Data Cleaning', percent: 92 },
      { name: 'Data Modelling', percent: 85 },
      { name: 'DAX', percent: 82 },
      { name: 'Power Query (M)', percent: 80 },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Advanced Excel', percent: 95 },
      { name: 'MS Office', percent: 90 },
      { name: 'HTML', percent: 65 },
      { name: 'CSS', percent: 65 },
      { name: 'JavaScript', percent: 60 },
    ],
  },
];

// Core highlights data for the Donut Chart
const donutData = [
  { name: 'Power BI', value: 92, color: 'var(--color-primary)' },
  { name: 'SQL', value: 90, color: 'var(--color-secondary)' },
  { name: 'Python', value: 85, color: 'var(--color-primary)' },
  { name: 'Tableau', value: 85, color: 'var(--color-secondary)' },
  { name: 'Excel', value: 95, color: 'var(--color-primary)' },
];

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start text-left mb-12">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          CORE SKILLS
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Analytics Skill <span className="text-tsecondary">Dashboard</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left: Skill Progress Cards (7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              className="bg-tsurface border border-tborder rounded-xl p-5 flex flex-col justify-between hover:border-tsecondary/30 transition-all shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            >
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-ttext mb-4 tracking-wide text-left">
                  {category.title}
                </h3>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="group relative">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs sm:text-sm font-sans font-medium text-ttextMuted group-hover:text-ttext transition-colors">
                          {skill.name}
                        </span>
                        
                        {/* Glow proficiency badge on hover */}
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-tsecondary text-tsurface font-mono text-[9px] font-black px-1.5 py-0.5 rounded shadow shadow-tsecondary/25">
                          {skill.percent}%
                        </span>
                      </div>

                      {/* Progress bar container */}
                      <div className="h-2 bg-tbg border border-tborder/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-tprimary to-tsecondary shadow-sm shadow-tsecondary/15"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: skillIdx * 0.05 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Pie Donut Chart widget (5 Cols) */}
        <motion.div
          className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-tsurface border border-tborder rounded-xl relative overflow-hidden shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glow-bg absolute w-56 h-56 opacity-25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <h3 className="font-mono text-xs tracking-widest text-ttextMuted font-bold mb-6">
            CORE SKILLS MATRIX
          </h3>

          {/* Donut Container with centered overlay text */}
          <div className="relative w-full h-[280px] flex items-center justify-center">
            {inView && (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '11px',
                      color: 'var(--color-text)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}

            {/* Centered Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
              <span className="font-mono text-[9px] text-ttextMuted tracking-wider font-semibold uppercase">Toolkit</span>
              <span className="font-display font-bold text-lg text-ttext">Core Skills</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
