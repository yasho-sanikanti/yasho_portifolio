import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, Mail, ChevronDown, Download, BarChart2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const tickerItems = [
  'SQL', 'POWER BI', 'PYTHON', 'TABLEAU', 'DASHBOARDS', 'DATA ANALYTICS', 'BUSINESS INSIGHTS', 'VISUALIZATION'
];
// Duplicate ticker item list for seamless infinite loop
const doubleTickerItems = [...tickerItems, ...tickerItems, ...tickerItems];

const Hero = () => {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);

  // Mouse Parallax values
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Magnetic CTA hooks
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);

  const pBtnX = useSpring(useMotionValue(0), { stiffness: 120, damping: 15 });
  const pBtnY = useSpring(useMotionValue(0), { stiffness: 120, damping: 15 });
  const sBtnX = useSpring(useMotionValue(0), { stiffness: 120, damping: 15 });
  const sBtnY = useSpring(useMotionValue(0), { stiffness: 120, damping: 15 });

  // Mouse position effect for parallax
  useEffect(() => {
    if (prefersReduced) return;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReduced]);

  // Magnetic button calculations
  const handleMagnetic = (e, btnRef, mX, mY) => {
    if (prefersReduced || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    mX.set((e.clientX - btnCenterX) * 0.25);
    mY.set((e.clientY - btnCenterY) * 0.25);
  };

  const resetMagnetic = (mX, mY) => {
    mX.set(0);
    mY.set(0);
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-tbg px-6 md:px-12 pt-24"
    >
      {/* Background Layer 1: Animated Dashboard Grid */}
      <div className="absolute inset-0 bg-dashboard-grid opacity-30 pointer-events-none" />

      {/* Background Layer 2: Moving Data Flow Lines */}
      {!prefersReduced && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="drifting-data-line top-1/4" style={{ animationDelay: '0s', animationDuration: '30s' }} />
          <div className="drifting-data-line top-1/2" style={{ animationDelay: '5s', animationDuration: '40s' }} />
          <div className="drifting-data-line top-3/4" style={{ animationDelay: '2s', animationDuration: '25s' }} />
        </div>
      )}

      {/* Background Layer 3: Aurora Glow behind hero */}
      <div 
        className="aurora-glow top-[15%] left-[50%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500" 
        style={{ opacity: theme === 'dark' ? 0.08 : 0.05 }} 
      />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12">
        {/* Left Side: Editorial Typography & Actions (7 Cols) */}
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Ticker Row */}
          <div className="w-full overflow-hidden border-y border-tborder/20 py-2 mb-6 pointer-events-none relative select-none">
            <div className="animate-marquee-hero gap-8 flex items-center font-mono text-[9px] font-bold text-ttextMuted tracking-[0.2em] opacity-40">
              {doubleTickerItems.map((item, idx) => (
                <span key={idx} className="flex items-center gap-1.5 flex-shrink-0">
                  <span>{item}</span>
                  <span className="text-tprimary font-black">•</span>
                </span>
              ))}
            </div>
          </div>

          {/* Subtitle Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3"
          >
            ENTRY-LEVEL DATA ANALYST
          </motion.div>

          {/* Name Header */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display font-black text-4xl sm:text-6xl text-ttext tracking-tight leading-[0.95] mb-6"
          >
            Sanikanti <br className="hidden sm:inline" />
            <span className="text-tprimary font-black">Yashokeerthi</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="font-sans text-base sm:text-lg text-ttextMuted leading-relaxed max-w-xl mb-8 font-medium"
          >
            Entry-level Data Analyst with a B.Tech in Electronics and Instrumentation. Skilled in SQL, Python, Power BI, Tableau, and Excel, transforming raw data into actionable insights.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto"
          >
            {/* Primary Button */}
            <motion.button
              ref={primaryBtnRef}
              onClick={() => {
                const el = document.getElementById('projects');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative bg-tprimary hover:bg-tprimary/90 text-tsurface font-bold px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 group shadow-lg shadow-tprimary/10 hover:shadow-tprimary/20 transition-all font-mono text-xs tracking-widest focus-ring"
              style={{ x: pBtnX, y: pBtnY }}
              onMouseMove={(e) => handleMagnetic(e, primaryBtnRef, pBtnX, pBtnY)}
              onMouseLeave={() => resetMagnetic(pBtnX, pBtnY)}
              whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <BarChart2 className="w-4 h-4 text-tsurface" />
              VIEW PROJECTS
            </motion.button>

            {/* Secondary Button */}
            <motion.a
              ref={secondaryBtnRef}
              href="/resume.pdf"
              download="Sanikanti_Yashokeerthi_Resume.pdf"
              className="relative border border-tsecondary/50 hover:bg-tsecondary/5 text-tsecondary font-bold px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 group transition-all font-mono text-xs tracking-widest focus-ring"
              style={{ x: sBtnX, y: sBtnY }}
              onMouseMove={(e) => handleMagnetic(e, secondaryBtnRef, sBtnX, sBtnY)}
              onMouseLeave={() => resetMagnetic(sBtnX, sBtnY)}
              whileHover={{ scale: prefersReduced ? 1 : 1.02, boxShadow: '0 0 15px rgba(94, 234, 212, 0.15)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4" />
              DOWNLOAD RESUME
            </motion.a>
          </motion.div>

          {/* Contact coordinates */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3 font-mono text-[10px] text-ttextMuted font-medium"
          >
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-tglass border border-tborder rounded-full shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-tprimary" />
              <span>Nellore, AP</span>
            </div>
            <a
              href="tel:+917013460326"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-tglass border border-tborder rounded-full hover:border-tsecondary/40 hover:text-ttext transition-colors focus-ring"
            >
              <Phone className="w-3.5 h-3.5 text-tprimary" />
              <span>7013460326</span>
            </a>
            <a
              href="mailto:yashokeerthisanikanti@gmail.com"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-tglass border border-tborder rounded-full hover:border-tsecondary/40 hover:text-ttext transition-colors focus-ring"
            >
              <Mail className="w-3.5 h-3.5 text-tprimary" />
              <span>yashokeerthisanikanti@gmail.com</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Identity Frame (5 Cols) */}
        <div className="lg:col-span-5 flex justify-center items-center h-[460px] relative select-none">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={
              prefersReduced
                ? { scale: 1, opacity: 1 }
                : {
                    scale: 1,
                    opacity: 1,
                    y: [0, -8, 0],
                  }
            }
            transition={
              prefersReduced
                ? { duration: 0.7, delay: 0.4 }
                : {
                    scale: { duration: 0.7, delay: 0.4 },
                    opacity: { duration: 0.7, delay: 0.4 },
                    y: {
                      repeat: Infinity,
                      duration: 6,
                      ease: 'easeInOut',
                    },
                  }
            }
            className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-tglass border border-tborder/60 shadow-2xl p-2.5 flex items-center justify-center overflow-visible"
            style={{
              transform: prefersReduced
                ? 'none'
                : `translate3d(${-mouseOffset.x}px, ${-mouseOffset.y}px, 0)`,
            }}
          >
            {/* Circular transparent-style profile image container */}
            <div className="relative w-full h-full rounded-full overflow-hidden bg-tbg flex items-center justify-center border border-tborder/20 z-10 shadow-inner">
              <img
                src="/profile.png"
                alt="Sanikanti Yashokeerthi Profile"
                className="w-full h-full object-cover opacity-90 object-top rounded-full"
              />
              
              {/* Layer 5: Data Scan Effect */}
              {!prefersReduced && <div className="data-scan-line rounded-full" />}
            </div>

            {/* Orbiting concentric rings and revolving skills badges */}
            {!prefersReduced && (
              <>
                {/* Inner revolving track ring (counter-clockwise) */}
                <div className="absolute inset-[-10px] border border-dashed border-tsecondary/25 rounded-full animate-orbit-counter pointer-events-none z-0" />
                
                {/* Outer solid thin accent ring */}
                <div className="absolute inset-[-20px] border border-tprimary/15 rounded-full pointer-events-none z-0" />

                {/* Orbit track wrapper rotating clockwise */}
                <div className="absolute inset-0 animate-orbit pointer-events-none">
                  {[
                    { name: 'SQL', color: 'var(--color-secondary)', angle: 0 },
                    { name: 'Python', color: 'var(--color-primary)', angle: 72 },
                    { name: 'Power BI', color: 'var(--color-secondary)', angle: 144 },
                    { name: 'Tableau', color: 'var(--color-primary)', angle: 216 },
                    { name: 'Excel', color: 'var(--color-secondary)', angle: 288 },
                  ].map((pill, idx) => {
                    const rad = 150; // Orbit radius
                    const radAngle = (pill.angle * Math.PI) / 180;
                    const dx = Math.cos(radAngle) * rad;
                    const dy = Math.sin(radAngle) * rad;

                    return (
                      <div
                        key={idx}
                        className="absolute w-max pointer-events-auto"
                        style={{
                          left: `calc(50% + ${dx}px - 40px)`,
                          top: `calc(50% + ${dy}px - 14px)`,
                        }}
                      >
                        {/* Subcontainer rotates backward to cancel orientation rotation and keep text straight */}
                        <div className="animate-orbit-counter bg-tglass border border-tborder/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-mono font-bold text-ttext shadow-md flex items-center gap-1.5 whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: pill.color }} />
                          <span>{pill.name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-6 flex flex-col items-center gap-1 text-ttextMuted hover:text-tsecondary transition-colors focus-ring p-2 rounded"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.8 }}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] font-semibold">SCROLL</span>
        <motion.div
          animate={prefersReduced ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-tprimary" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
