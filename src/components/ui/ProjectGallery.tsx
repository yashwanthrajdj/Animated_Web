import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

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

  return (
    <section id="projects" ref={containerRef} className="relative w-full py-40 bg-base text-text-main z-20 overflow-hidden cursor-crosshair rounded-t-[40px] md:rounded-t-[80px] -mt-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
        <h2 className="text-sm font-bold tracking-widest uppercase mb-4 text-text-muted">Projects</h2>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-16 max-w-2xl text-text-main">Solutions We Build For Real Business Problems.</h3>
        
        <div className="flex flex-col border-t border-glass-border relative">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="group flex flex-col lg:flex-row lg:justify-between items-start lg:items-center py-12 md:py-16 border-b border-glass-border hover:px-12 transition-all duration-500 ease-out relative overflow-hidden"
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {/* Animated glass hover background */}
              <div className={`absolute inset-0 bg-glass transition-opacity duration-500 pointer-events-none ${activeIdx === idx ? 'opacity-100' : 'opacity-0'}`} />
              
              <div className="flex flex-col z-10 relative max-w-3xl">
                <span className="text-sm font-bold tracking-widest uppercase text-accent-purple mb-4">{project.category}</span>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase group-hover:text-accent-cyan transition-colors duration-500 mix-blend-difference">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg text-text-muted max-w-xl group-hover:text-text-main transition-colors duration-500">{project.desc}</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-bold uppercase tracking-widest bg-base border border-glass-border px-3 py-1 rounded-full text-text-muted">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col items-start lg:items-end z-10 relative mt-8 lg:mt-0">
                {/* Interaction indicator that slides in */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: activeIdx === idx ? 1 : 0, x: activeIdx === idx ? 0 : -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="mt-2 text-accent-cyan font-bold tracking-[0.3em] text-xs uppercase"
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
