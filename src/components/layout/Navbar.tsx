import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = ["Home", "About", "Services", "Projects", "Blog", "Contact"];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { 
        // Create a horizontal line exactly in the middle of the screen
        rootMargin: "-49% 0px -50% 0px", 
        threshold: 0 
      }
    );

    // Observe all elements with an ID (our sections)
    const sections = document.querySelectorAll("section[id], div[id='home']");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMenuOpen(false);
    
    // Fallback if they click "Blog" which might not have a section yet
    if (targetId === '#blog') return;

    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(targetId, { offset: 0, duration: 1.5 });
    } else {
      const target = document.querySelector(targetId);
      if (target) {
        const targetPos = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-[100] flex justify-center w-full px-4 mix-blend-difference pointer-events-none">
        <div className="glass-pill flex items-center justify-between px-6 py-3 w-full max-w-5xl border border-glass-border shadow-[0_10px_40px_rgba(0,0,0,0.5)] pointer-events-auto bg-white/10 backdrop-blur-md rounded-full text-white">
          <a href="#" className="text-xl font-bold tracking-tighter cursor-pointer hover:scale-105 transition-transform z-10 relative">
            VolQen.
          </a>
          
          <ul className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.toLowerCase();
              return (
                <li key={link} className="relative">
                  <a 
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
                    className={`relative z-10 block px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${isActive ? 'text-black' : 'text-white hover:opacity-70'}`}
                  >
                    {link}
                  </a>
                  {/* Color Sensing Background Animation Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 bg-white rounded-full z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <motion.a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs font-bold tracking-widest uppercase border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-300 block"
            >
              Let's Talk
            </motion.a>
          </div>

          <button 
            className="md:hidden flex flex-col gap-1.5 p-2 z-50 relative"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }} className="w-6 h-0.5 bg-white block origin-left transition-transform" />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="w-6 h-0.5 bg-white block transition-opacity" />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }} className="w-6 h-0.5 bg-white block origin-left transition-transform" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] bg-[#050505] pt-32 px-8 pb-12 flex flex-col md:hidden"
          >
            <ul className="flex flex-col gap-8 items-center text-center mt-12">
              {navLinks.map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
                    className="text-3xl font-bold tracking-tight text-white hover:text-[#00F0FF] transition-colors uppercase"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex justify-center">
              <motion.a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, '#contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-12 py-4 rounded-full font-bold text-sm uppercase tracking-widest w-full max-w-sm text-center block"
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
