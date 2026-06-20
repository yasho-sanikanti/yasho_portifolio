
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import KPIStrip from './components/KPIStrip';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Strengths from './components/Strengths';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-tbg text-ttext selection:bg-tsecondary/30 selection:text-ttext antialiased overflow-x-hidden">
      {/* Custom Trailing Mouse Cursor */}
      <CustomCursor />

      {/* Background Layer 1: Animated Dashboard Grid Glow intersections */}
      <div className="absolute inset-0 bg-dashboard-grid-glow pointer-events-none opacity-20 z-0" />

      {/* Background Layer 2: Drifting Diagonal Flow packet streams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="drifting-diag-flow" style={{ top: '15%', left: '10%', animationDelay: '0s', animationDuration: '22s' }} />
        <div className="drifting-diag-flow" style={{ top: '45%', left: '40%', animationDelay: '4s', animationDuration: '18s' }} />
        <div className="drifting-diag-flow" style={{ top: '75%', left: '70%', animationDelay: '2s', animationDuration: '25s' }} />
      </div>

      {/* Background Layer 3: Floating Wireframe Trendline Graph (Left) */}
      <div className="hidden xl:block absolute top-[22%] left-[4%] w-80 h-48 floating-analytics-graphic pointer-events-none select-none z-0">
        <svg viewBox="0 0 300 180" className="w-full h-full text-tprimary/10">
          <line x1="20" y1="20" x2="20" y2="160" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="20" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="0.8" />
          <line x1="20" y1="110" x2="280" y2="110" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.5" />
          <line x1="20" y1="60" x2="280" y2="60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.5" />
          <path
            d="M 20 150 Q 70 80 120 120 T 220 50 T 280 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="120" cy="120" r="3" fill="currentColor" />
          <circle cx="220" cy="50" r="3" fill="currentColor" />
          <circle cx="280" cy="80" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* Background Layer 4: Floating Coordinate Scatter network cluster (Right) */}
      <div className="hidden xl:block absolute top-[68%] right-[3%] w-72 h-72 floating-analytics-graphic pointer-events-none select-none z-0" style={{ animationDelay: '3s' }}>
        <svg viewBox="0 0 200 200" className="w-full h-full text-tsecondary/10">
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.7" />
          <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
          <line x1="40" y1="70" x2="70" y2="120" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="70" y1="120" x2="130" y2="150" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="130" y1="150" x2="150" y2="80" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="150" y1="80" x2="100" y2="100" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="100" y1="100" x2="40" y2="70" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <circle cx="40" cy="70" r="4" fill="currentColor" />
          <circle cx="70" cy="120" r="4.5" fill="currentColor" />
          <circle cx="130" cy="150" r="4" fill="currentColor" />
          <circle cx="150" cy="80" r="5" fill="currentColor" />
          <circle cx="100" cy="100" r="3.5" fill="currentColor" />
        </svg>
      </div>

      {/* Background Layer 5: Floating SQL Query snippet (Top Right) */}
      <div 
        className="hidden xl:block absolute top-[8%] right-[5%] font-mono text-[10px] text-ttextMuted opacity-20 pointer-events-none select-none z-0 leading-relaxed floating-analytics-graphic" 
        style={{ animationDelay: '6s', animationDuration: '18s' }}
      >
        <div className="bg-tsurface/30 border border-tborder/40 px-3.5 py-2.5 rounded-lg backdrop-blur-sm shadow-sm">
          <div><span className="text-tprimary font-bold">SELECT</span> avg(revenue), region</div>
          <div><span className="text-tprimary font-bold">FROM</span> sales_ledger</div>
          <div><span className="text-tprimary font-bold">GROUP BY</span> region;</div>
        </div>
      </div>

      {/* Background Layer 6: Floating Regression Formula block (Mid Left) */}
      <div 
        className="hidden xl:block absolute top-[48%] left-[2%] font-mono text-[9px] text-ttextMuted opacity-20 pointer-events-none select-none z-0 leading-relaxed floating-analytics-graphic" 
        style={{ animationDelay: '2s', animationDuration: '16s' }}
      >
        <div className="bg-tsurface/30 border border-tborder/40 px-3.5 py-2.5 rounded-lg backdrop-blur-sm shadow-sm">
          <div>f(y) = &beta;<sub>0</sub> + &beta;<sub>1</sub>x<sub>1</sub> + &epsilon;</div>
          <div className="mt-1 text-tsecondary/80 font-bold">R&sup2; = 0.9482 (p &lt; 0.001)</div>
          <div>MSE = 0.024 | DOF = 998</div>
        </div>
      </div>

      {/* Background Layer 7: Floating Radial Dial Gauge (Mid Right) */}
      <div 
        className="hidden lg:block absolute top-[38%] right-[4%] w-24 h-24 floating-analytics-graphic opacity-10 pointer-events-none select-none z-0" 
        style={{ animationDelay: '4s', animationDuration: '14s' }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-tsecondary">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="180 250" strokeLinecap="round" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="80 180" opacity="0.5" />
          <text x="50" y="55" textAnchor="middle" fill="currentColor" className="font-mono text-[14px] font-bold">92%</text>
        </svg>
      </div>

      {/* Background Layer 8: Floating Bar Chart wireframe (Bottom Left) */}
      <div 
        className="hidden lg:block absolute top-[82%] left-[3%] w-32 h-20 floating-analytics-graphic opacity-10 pointer-events-none select-none z-0" 
        style={{ animationDelay: '8s', animationDuration: '20s' }}
      >
        <svg viewBox="0 0 120 80" className="w-full h-full text-tprimary">
          <rect x="10" y="50" width="12" height="20" rx="1.5" fill="currentColor" opacity="0.6" />
          <rect x="30" y="30" width="12" height="40" rx="1.5" fill="currentColor" opacity="0.8" />
          <rect x="50" y="15" width="12" height="55" rx="1.5" fill="currentColor" />
          <rect x="70" y="40" width="12" height="30" rx="1.5" fill="currentColor" opacity="0.7" />
          <rect x="90" y="25" width="12" height="45" rx="1.5" fill="currentColor" opacity="0.9" />
          <line x1="5" y1="70" x2="115" y2="70" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Sticky Navigation Header */}
      <Nav />

      {/* Page Sections */}
      <main className="w-full">
        {/* HERO SECTION (Includes animated trend-line signature) */}
        <Hero />

        {/* KPI / IMPACT STRIP SECTION */}
        <KPIStrip />

        {/* ABOUT SECTION */}
        <About />

        {/* SKILLS SECTION */}
        <Skills />

        {/* EXPERIENCE SECTION */}
        <Experience />

        {/* PROJECTS SECTION */}
        <Projects />

        {/* EDUCATION SECTION */}
        <Education />

        {/* CERTIFICATIONS SECTION (Verification Console Viewer) */}
        <Certifications />

        {/* STRENGTHS SECTION */}
        <Strengths />

        {/* CONTACT & FOOTER SECTION */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
