import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { 
    title: "B2B + B2C Ecommerce", 
    category: "Commerce",
    desc: "A unified ecommerce system with customer-specific pricing, admin panel, payments, and product management.",
    tags: ["Next.js", "Payments", "Admin", "Cloud"]
  },
  { 
    title: "Business Portfolio", 
    category: "Web Presence",
    desc: "A fast, SEO-friendly website for companies that want a strong digital presence.",
    tags: ["SEO", "CMS", "Analytics"]
  },
  { 
    title: "News Publishing Platform", 
    category: "Publishing",
    desc: "A responsive news website with categories, article pages, and a simple admin publishing system.",
    tags: ["CMS", "Editorial", "Responsive"]
  },
  { 
    title: "Analytics Dashboard", 
    category: "Analytics",
    desc: "Data dashboards for business KPIs, operations, marketing, and reporting.",
    tags: ["Dashboards", "Reports", "Data"]
  },
  { 
    title: "Cloud Infrastructure Setup", 
    category: "Cloud",
    desc: "Secure, scalable cloud setup for applications, APIs, databases, and monitoring.",
    tags: ["Cloud", "Security", "Monitoring"]
  },
  { 
    title: "Custom Admin Panel", 
    category: "Operations",
    desc: "Role-based dashboards for managing products, users, orders, content, and operations.",
    tags: ["RBAC", "API", "Workflow"]
  }
];

export function ProjectGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      tl.fromTo('.prj-reveal', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      )
      .to('.prj-title-word', {
        y: '0%', opacity: 1, rotateZ: 0, duration: 1.2, stagger: 0.05, ease: 'expo.out', force3D: true
      }, "-=0.8")
      .to('.prj-row', {
        y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out'
      }, "-=0.8");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="relative w-full py-40 bg-[#F8F8F8] text-[#111] z-20 overflow-hidden cursor-crosshair rounded-t-[40px] md:rounded-t-[80px] -mt-10 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
        <h2 className="prj-reveal text-sm font-bold tracking-widest uppercase mb-4 text-[#111]/50">Projects</h2>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-16 max-w-2xl text-[#111]">
          {"Solutions We Build For Real Business Problems.".split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.25em] pb-2 -mb-2">
              <span className="inline-block prj-title-word translate-y-[120%] opacity-0 rotate-[8deg] origin-top-left will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </h3>
        
        <div className="flex flex-col border-t border-black/10 relative">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="prj-row translate-y-16 opacity-0 group flex flex-col lg:flex-row lg:justify-between items-start lg:items-center py-12 md:py-16 border-b border-black/10 hover:px-12 transition-all duration-500 ease-out relative overflow-hidden"
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {/* Animated glass hover background */}
              <div className={`absolute inset-0 bg-black/[0.03] transition-opacity duration-500 pointer-events-none ${activeIdx === idx ? 'opacity-100' : 'opacity-0'}`} />
              
              <div className="flex flex-col z-10 relative max-w-3xl">
                <span className="text-sm font-bold tracking-widest uppercase text-[#7B2FFF] mb-4">{project.category}</span>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase group-hover:text-[#7B2FFF] transition-colors duration-500 mix-blend-multiply">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg text-[#111]/60 max-w-xl group-hover:text-[#111] transition-colors duration-500">{project.desc}</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-bold uppercase tracking-widest bg-white border border-black/10 px-3 py-1 rounded-full text-[#111]/60 group-hover:text-[#111] group-hover:border-black/20 transition-colors duration-500">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col items-start lg:items-end z-10 relative mt-8 lg:mt-0">
                {/* Interaction indicator that slides in */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: activeIdx === idx ? 1 : 0, x: activeIdx === idx ? 0 : -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="mt-2 text-[#00F0FF] mix-blend-multiply font-bold tracking-[0.3em] text-xs uppercase"
                >
                  View Details →
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
