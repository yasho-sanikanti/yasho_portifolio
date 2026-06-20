import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send, CheckCircle2, X } from 'lucide-react';

const Contact = () => {
  const [ref] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({ name: '', email: '', query: '' });
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.query) {
      alert('Please fill out all fields.');
      return;
    }

    const submittedDetails = {
      name: formData.name,
      email: formData.email,
      query: formData.query.length > 50 ? formData.query.slice(0, 50) + '...' : formData.query,
      id: Math.random().toString(36).substring(2, 11).toUpperCase()
    };

    // Show toast immediately with user sent details
    setToast(submittedDetails);
    
    // Clear inputs immediately so user can see form again empty
    setFormData({ name: '', email: '', query: '' });
    
    // Fire submission request asynchronously in the background
    setIsSubmitting(true);
    fetch("https://formsubmit.co/ajax/yashokeerthisanikanti@gmail.com", {
      method: "POST",
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: submittedDetails.name,
        email: submittedDetails.email,
        message: formData.query,
        _subject: `New Portfolio Query from ${submittedDetails.name}`
      })
    })
    .then(() => {
      setIsSubmitting(false);
    })
    .catch((error) => {
      console.error("Background submission error:", error);
      setIsSubmitting(false);
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 bg-tbg px-6 md:px-12 relative z-10 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Layer Trend Line graphic at low opacity */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0 flex items-center justify-center">
        <svg viewBox="0 0 1200 500" className="w-full h-full max-w-7xl">
          <path
            d="M 50 450 C 250 430, 350 200, 650 350 C 950 500, 1050 150, 1150 100"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Section Header */}
      <div className="flex flex-col items-start text-left mb-12 relative z-10">
        <span className="font-mono text-xs tracking-wider text-tprimary font-bold uppercase mb-3">
          CONTACT
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ttext leading-tight">
          Let's Discuss <br />
          <span className="text-tsecondary">Data & Insights</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left relative z-10">
        {/* Left Side: Contact Information Cards */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-sm font-sans text-ttextMuted leading-relaxed max-w-md">
            Have a dataset that needs modeling, or a project requiring visual dashboards? Send a query directly or reach out via the coordinates below.
          </p>

          <div className="space-y-4">
            {/* Location */}
            <div className="flex items-center gap-4 p-4 bg-tglass border border-tborder rounded-xl shadow-sm backdrop-blur-md">
              <div className="p-3 bg-tbg border border-tborder rounded-lg text-tprimary shadow-inner">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[8px] text-ttextMuted block tracking-widest font-bold">LOCATION</span>
                <span className="font-sans text-sm text-ttext font-semibold">SPSR Nellore, Andhra Pradesh</span>
              </div>
            </div>

            {/* Phone */}
            <a
              href="tel:+917013460326"
              className="flex items-center gap-4 p-4 bg-tglass border border-tborder rounded-xl hover:border-tsecondary/50 hover:shadow-md hover:shadow-tsecondary/5 transition-all group focus-ring block backdrop-blur-md"
            >
              <div className="p-3 bg-tbg border border-tborder rounded-lg text-tprimary group-hover:text-tsecondary transition-colors shadow-inner">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[8px] text-ttextMuted block tracking-widest font-bold">PHONE</span>
                <span className="font-mono text-sm text-ttext font-bold group-hover:text-tprimary transition-colors">
                  7013460326
                </span>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:yashokeerthisanikanti@gmail.com"
              className="flex items-center gap-4 p-4 bg-tglass border border-tborder rounded-xl hover:border-tsecondary/50 hover:shadow-md hover:shadow-tsecondary/5 transition-all group focus-ring block backdrop-blur-md"
            >
              <div className="p-3 bg-tbg border border-tborder rounded-lg text-tprimary group-hover:text-tsecondary transition-colors shadow-inner">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[8px] text-ttextMuted block tracking-widest font-bold">EMAIL ADDRESS</span>
                <span className="font-mono text-sm text-ttext font-bold group-hover:text-tprimary transition-colors truncate">
                  yashokeerthisanikanti@gmail.com
                </span>
              </div>
            </a>
          </div>

          {/* Social Links Row */}
          <div className="flex gap-4 pt-2">
            <a
              href="https://linkedin.com/in/sanikanti-yashokeerthi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-tsurface border border-tborder hover:border-tsecondary text-ttextMuted hover:text-tsecondary rounded-lg transition-colors focus-ring shadow-sm"
              title="LinkedIn Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-tsurface border border-tborder hover:border-tsecondary text-ttextMuted hover:text-tsecondary rounded-lg transition-colors focus-ring shadow-sm"
              title="GitHub Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Database Query Contact Form */}
        <div className="lg:col-span-7 bg-tsurface border border-tborder rounded-xl p-6 relative shadow-lg">
          {/* Header query layout */}
          <div className="flex justify-between items-center border-b border-tborder pb-4 mb-6">
            <span className="font-mono text-[9px] text-ttextMuted uppercase tracking-widest font-bold">
              QUERY BUILDER
            </span>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-tnegative" />
              <span className="w-2.5 h-2.5 rounded-full bg-tprimary" />
              <span className="w-2.5 h-2.5 rounded-full bg-tsecondary" />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name field */}
              <div className="flex flex-col gap-1.5 text-left">
                <label htmlFor="name" className="font-mono text-[9px] text-ttextMuted font-bold uppercase">
                  INSERT INTO sender.name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className="bg-tbg border border-tborder focus:border-tsecondary rounded-lg px-4 py-3 font-sans text-sm text-ttext placeholder-ttextMuted/60 focus-ring shadow-inner"
                  required
                />
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-1.5 text-left">
                <label htmlFor="email" className="font-mono text-[9px] text-ttextMuted font-bold uppercase">
                  INSERT INTO sender.email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. john@example.com"
                  className="bg-tbg border border-tborder focus:border-tsecondary rounded-lg px-4 py-3 font-sans text-sm text-ttext placeholder-ttextMuted/60 focus-ring shadow-inner"
                  required
                />
              </div>
            </div>

            {/* Query message field */}
            <div className="flex flex-col gap-1.5 text-left">
              <label htmlFor="query" className="font-mono text-[9px] text-ttextMuted font-bold uppercase">
                UPDATE portfolio.message_body
              </label>
              <textarea
                id="query"
                name="query"
                rows="4"
                value={formData.query}
                onChange={handleInputChange}
                placeholder="Write details of your business case, dataset description, or hiring details..."
                className="bg-tbg border border-tborder focus:border-tsecondary rounded-lg px-4 py-3 font-sans text-sm text-ttext placeholder-ttextMuted/60 focus-ring resize-none shadow-inner"
                required
              />
            </div>

            {/* Submit query button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-tprimary hover:bg-tprimary/90 text-tsurface font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 group shadow-md shadow-tprimary/10 hover:shadow-tprimary/20 transition-all font-mono text-xs tracking-widest focus-ring disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-tsurface transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              {isSubmitting ? 'EXECUTING QUERY...' : 'EXECUTE QUERY'}
            </button>
          </form>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="mt-20 pt-8 border-t border-tborder/60 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] text-ttextMuted">
        <div className="flex items-center gap-1.5">
          <span className="text-tsecondary">©</span>
          <span>{currentYear} Sanikanti Yashokeerthi. All rights reserved.</span>
        </div>
        <div className="font-semibold text-tprimary text-right select-none max-w-md leading-relaxed">
          Turning Data into Decisions Through Analytics & Visualization
        </div>
      </div>

      {/* Success Side Card (Toast) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-6 right-6 z-[9999] max-w-sm w-[90vw] bg-tsurface/95 border border-tborder p-4 rounded-2xl shadow-2xl backdrop-blur-md select-none text-left"
          >
            {/* Visual target bracket overlay */}
            <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-tsecondary/40 rounded-tl pointer-events-none" />
            <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-tsecondary/40 rounded-tr pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-tsecondary/40 rounded-bl pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-tsecondary/40 rounded-br pointer-events-none" />

            <div className="flex items-start gap-3">
              <div className="p-2 bg-tsecondary/10 border border-tsecondary/20 rounded-lg text-tsecondary flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center gap-2">
                  <span className="font-mono text-[9px] text-tsecondary font-bold uppercase tracking-wider">
                    QUERY EXECUTED
                  </span>
                  <button 
                    onClick={() => setToast(null)}
                    className="text-ttextMuted hover:text-rose-500 transition-colors pointer-events-auto"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h4 className="font-sans font-bold text-xs text-ttext mt-1">
                  Query sent to database
                </h4>
                
                {/* Micro SQL output detail card */}
                <div className="mt-2.5 p-2.5 bg-tbg/60 border border-tborder/40 rounded-lg font-mono text-[9px] text-ttextMuted space-y-1 select-text">
                  <p><span className="text-tsecondary">SENDER:</span> {toast.name}</p>
                  <p><span className="text-tprimary">EMAIL:</span> {toast.email}</p>
                  <p className="truncate"><span className="text-ttext">BODY:</span> {toast.query}</p>
                  <p className="text-[8px] opacity-60 mt-1">TRANSACTION_ID: {toast.id}</p>
                </div>

                {/* Progress bar countdown */}
                <div className="w-full h-1 bg-tborder/20 rounded-full mt-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: 4.8, ease: 'linear' }}
                    className="h-full bg-tsecondary"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
