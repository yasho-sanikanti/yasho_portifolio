import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Cpu, Briefcase, FileCode, GraduationCap, Award, Mail, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FileCode },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const Nav = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background opaque state trigger
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress computation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(progress);

      // Section tracking
      let currentSection = 'home';
      for (const item of navItems) {
        if (item.id === 'home') continue;
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If section covers center of screen
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            currentSection = item.id;
            break;
          }
        }
      }
      if (window.scrollY < 100) {
        currentSection = 'home';
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 90; // offset for nav heights
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <div className="fixed top-4 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none">
        <motion.nav
          className={`w-full max-w-5xl rounded-full border transition-all duration-300 pointer-events-auto overflow-hidden relative ${
            scrolled
              ? 'bg-tglass border-tborder backdrop-blur-xl shadow-lg py-2.5 px-6'
              : 'bg-transparent border-transparent py-4 px-8'
          }`}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Integrated Scroll Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-tborder/20">
            <motion.div
              className="h-full bg-gradient-to-r from-tprimary to-tsecondary"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          <div className="flex justify-between items-center">
            {/* Initials Brand Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-1.5 group text-ttext hover:text-tprimary transition-colors focus-ring rounded-full px-2 py-0.5"
            >
              <span className="font-display font-black text-xs sm:text-sm tracking-widest uppercase">
                YASHO <span className="text-tprimary">KEERTHI</span>
              </span>
            </button>

            {/* Desktop Nav Items */}
            <div className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase font-semibold transition-all duration-350 focus-ring ${
                      isActive
                        ? 'text-ttext font-bold'
                        : 'text-ttextMuted hover:text-ttext hover:bg-tborder/10'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        className="absolute inset-0 bg-tborder/10 rounded-full -z-10 border border-tprimary/30"
                        layoutId="activePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Side: Theme Toggle & Hamburger */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 text-ttextMuted hover:text-ttext hover:bg-tborder/10 rounded-full transition-colors focus-ring"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-tprimary" /> : <Moon className="w-4 h-4 text-tprimary" />}
              </button>

              {/* Mobile Hamburger toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-ttextMuted hover:text-ttext hover:bg-tborder/10 rounded-full transition-colors focus-ring"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-tbg/80 backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-3/4 max-w-xs bg-tsurface border-l border-tborder p-6 flex flex-col justify-center gap-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="flex justify-end absolute top-4 right-4">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-ttextMuted hover:text-ttext rounded-full focus-ring"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-4 text-left">
                {navItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center gap-3 py-2 px-3 rounded-lg font-mono text-xs uppercase font-semibold focus-ring ${
                        isActive
                          ? 'text-tsecondary bg-tborder/20 font-bold'
                          : 'text-ttextMuted hover:text-ttext'
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
