import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Search, MessageSquare, ShieldCheck, TrendingUp, Presentation } from 'lucide-react';

const strengthsData = [
  {
    id: 1,
    title: 'Data-Driven Decision Making',
    icon: TrendingUp,
    description: 'Guiding corporate strategy based on clean statistical confidence and robust data pipelines.'
  },
  {
    id: 2,
    title: 'Analytical Thinking',
    icon: Brain,
    description: 'Deconstructing complex operational challenges into clear, solvable data metrics.'
  },
  {
    id: 3,
    title: 'Problem Solving',
    icon: ShieldCheck,
    description: 'Troubleshooting database joining errors and optimizing query execution speeds.'
  },
  {
    id: 4,
    title: 'Attention To Detail',
    icon: Search,
    description: 'Auditing datasets for edge-case anomalies to ensure absolute metric reporting accuracy.'
  },
  {
    id: 5,
    title: 'Business Reporting',
    icon: Presentation,
    description: 'Distilling granular query outputs into high-level dashboard summaries for executives.'
  },
  {
    id: 6,
    title: 'Communication Skills',
    icon: MessageSquare,
    description: 'Bridging technical instrumentation systems and client-facing business goals.'
  }
];

const Strengths = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="strengths"
      ref={ref}
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start text-left mb-16">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          STRENGTHS
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Core <span className="text-tsecondary">Pillars</span>
        </h2>
      </div>

      {/* 6-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {strengthsData.map((strength, idx) => {
          const Icon = strength.icon;
          return (
            <motion.div
              key={strength.id}
              className="bg-tsurface border border-tborder rounded-xl p-5 hover:border-tsecondary/50 shadow-sm hover:shadow-tsecondary/5 transition-all duration-300 hover:-translate-y-1 relative group flex flex-col justify-between h-48 text-left interactive-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="p-2.5 bg-tbg border border-tborder rounded-lg text-tprimary group-hover:text-tsecondary transition-colors self-start shadow-sm">
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-ttext mb-1 leading-tight group-hover:text-tprimary transition-colors">
                  {strength.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-ttextMuted leading-relaxed">
                  {strength.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Strengths;
