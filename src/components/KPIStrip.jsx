import { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Database, Award, LayoutGrid, GraduationCap, Cpu } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const kpiData = [
  {
    id: 1,
    tag: 'SYS_QUERY_VOL_01',
    value: 10000,
    suffix: '+',
    label: 'Records Processed',
    icon: Database,
    sparklineData: [
      { val: 1200 }, { val: 2400 }, { val: 4100 }, { val: 5600 }, 
      { val: 6800 }, { val: 8200 }, { val: 10000 }
    ],
    color: 'var(--color-primary)', 
  },
  {
    id: 2,
    tag: 'GPA_METRIC_BTECH',
    value: 8.9,
    decimals: 1,
    suffix: '',
    label: 'CGPA',
    icon: GraduationCap,
    sparklineData: [
      { val: 8.2 }, { val: 8.5 }, { val: 8.4 }, { val: 8.7 }, 
      { val: 8.8 }, { val: 8.9 }, { val: 8.9 }
    ],
    color: 'var(--color-secondary)',
  },
  {
    id: 3,
    tag: 'CREDENTIAL_VAULT',
    value: 5,
    suffix: '+',
    label: 'Certifications',
    icon: Award,
    sparklineData: [
      { val: 1 }, { val: 2 }, { val: 2 }, { val: 3 }, 
      { val: 4 }, { val: 5 }, { val: 6 }
    ],
    color: 'var(--color-primary)',
  },
  {
    id: 4,
    tag: 'BI_SUITE_REPORTS',
    value: 3,
    suffix: '',
    label: 'Analytics Projects',
    icon: LayoutGrid,
    sparklineData: [
      { val: 0 }, { val: 1 }, { val: 1 }, { val: 2 }, 
      { val: 2 }, { val: 3 }, { val: 3 }
    ],
    color: 'var(--color-secondary)',
  },
];

const AnimatedCounter = ({ from = 0, to, duration = 2, decimals = 0, suffix = '' }) => {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? to : from);

  useEffect(() => {
    if (prefersReduced) return;
    const controls = animate(from, to, {
      duration: duration,
      ease: 'easeOut',
      onUpdate: (value) => {
        setCount(value);
      },
    });
    return () => controls.stop();
  }, [from, to, duration, prefersReduced]);

  return <span>{count.toFixed(decimals)}{suffix}</span>;
};

const KPIStrip = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="impact"
      ref={ref}
      className="py-12 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto"
    >
      {/* Dashboard Control Bar Header */}
      <div className="flex flex-wrap justify-between items-center bg-tsurface border border-tborder rounded-xl px-6 py-4 mb-8 font-mono text-[10px] text-ttextMuted gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tsecondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-tsecondary"></span>
          </span>
          <span className="font-bold tracking-widest text-tsecondary">LIVE FEED: DIAGNOSTIC_MONITOR</span>
        </div>
        <div className="flex gap-4 font-semibold uppercase">
          <span>HOST: PORTFOLIO_DB</span>
          <span className="hidden sm:inline">STATUS: CONNECTED</span>
          <span>LATENCY: 12ms</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.id}
              className="bg-tsurface border border-tborder rounded-xl p-5 relative overflow-hidden shadow hover:border-tsecondary/50 hover:shadow-tsecondary/5 transition-all duration-300 flex flex-col justify-between h-48 group interactive-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
            >
              {/* Card Diagnostic Header */}
              <div className="flex justify-between items-center border-b border-tborder pb-2 mb-3">
                <span className="font-mono text-[8px] text-ttextMuted tracking-wider font-semibold">
                  {kpi.tag}
                </span>
                <Cpu className="w-3 h-3 text-ttextMuted opacity-45 group-hover:text-tprimary transition-colors" />
              </div>

              {/* Value and Icon */}
              <div className="flex justify-between items-center">
                <div className="p-2.5 rounded-lg bg-tbg border border-tborder text-ttextMuted group-hover:border-tsecondary/40 transition-colors">
                  <Icon className="w-5 h-5 text-tsecondary group-hover:text-tprimary transition-colors" />
                </div>
                
                <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-ttext group-hover:text-tsecondary transition-colors">
                  {inView ? (
                    <AnimatedCounter
                      from={0}
                      to={kpi.value}
                      duration={2}
                      decimals={kpi.decimals || 0}
                      suffix={kpi.suffix}
                    />
                  ) : (
                    <span>0{kpi.suffix}</span>
                  )}
                </div>
              </div>

              {/* Label */}
              <p className="text-xs font-sans text-ttextMuted font-bold tracking-wide mt-3 text-left uppercase">
                {kpi.label}
              </p>

              {/* Mini Sparkline Chart */}
              <div className="h-10 absolute bottom-0 left-0 right-0 w-full opacity-40">
                {inView && (
                  <ResponsiveContainer width="100%" height={40}>
                    <AreaChart data={kpi.sparklineData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id={`grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={kpi.color} stopOpacity={0.25} />
                          <stop offset="100%" stopColor={kpi.color} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke={kpi.color}
                        strokeWidth={1.5}
                        fill={`url(#grad-${kpi.id})`}
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default KPIStrip;
