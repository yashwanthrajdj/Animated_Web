import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Cloud Computing",
    desc: "Scalable cloud architecture, deployment, migration, optimization, and support for modern businesses.",
    bullets: ["Cloud migration", "Infrastructure planning", "Performance optimization", "Monitoring and support"]
  },
  {
    title: "Managed IT Services",
    desc: "End-to-end IT monitoring, maintenance, troubleshooting, and support so your team stays productive.",
    bullets: ["Device and system support", "Proactive monitoring", "Troubleshooting", "Maintenance planning"]
  },
  {
    title: "Software Development",
    desc: "Custom web platforms, dashboards, admin panels, APIs, automation tools, and business applications.",
    bullets: ["Web applications", "Admin panels", "APIs and integrations", "Business dashboards"]
  },
  {
    title: "Cybersecurity",
    desc: "Security-first infrastructure, access control, monitoring, audits, and data protection for your systems.",
    bullets: ["Security audits", "Access control", "Data protection", "Risk monitoring"]
  },
  {
    title: "Network Infrastructure",
    desc: "Reliable network setup, optimization, cloud connectivity, and infrastructure planning.",
    bullets: ["Network setup", "Cloud connectivity", "Infrastructure audits", "Reliability planning"]
  },
  {
    title: "IT Consulting",
    desc: "Clear technology roadmaps, product planning, architecture decisions, and digital transformation consulting.",
    bullets: ["Technology roadmaps", "Product planning", "Architecture reviews", "Transformation strategy"]
  },
  {
    title: "Automation Systems",
    desc: "Workflow automation, internal tools, integrations, and process systems that reduce manual operations.",
    bullets: ["Workflow automation", "Internal tools", "Process integrations", "Operations dashboards"]
  },
  {
    title: "Website & Ecommerce",
    desc: "Fast websites and ecommerce platforms built with conversion, structure, and long-term scale in mind.",
    bullets: ["Business websites", "Ecommerce platforms", "Payment gateway", "SEO-ready structure"]
  }
];

export function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Pure Math Calculation to prevent Safari/Chrome flexbox width clamping
  const getCalculatedWidth = () => {
    if (typeof window === 'undefined') return 4000;
    const isDesktop = window.innerWidth >= 768;
    const cardW = isDesktop ? 450 : 320; 
    const gap = isDesktop ? 64 : 32;     
    const pad = isDesktop ? (window.innerWidth * 0.25) : 64; 
    return (cardW * 8) + (gap * 7) + pad;
  };

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;
    
    const ctx = gsap.context(() => {
      const track = scrollRef.current;
      const exactWidth = getCalculatedWidth();
      
      // FORCIBLY set the width so the browser cannot clamp it
      gsap.set(track, { width: exactWidth });
      
      gsap.to(track, {
        x: () => -(exactWidth - window.innerWidth), 
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${exactWidth}`, // Pin exactly for the math width
          pin: true,
          scrub: 1, 
          invalidateOnRefresh: true,
        }
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="relative w-full h-screen bg-base text-text-main overflow-hidden border-t border-glass-border flex flex-col">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-purple/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />

      {/* Heading Section */}
      <div className="pt-16 md:pt-24 px-8 md:px-16 z-20 w-full max-w-4xl flex-shrink-0">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Technology Services Built For Growth</h2>
        <p className="text-xl md:text-2xl text-text-muted font-medium">End-to-end IT, cloud, software, and cybersecurity solutions tailored to accelerate your business.</p>
      </div>

      {/* 
        Scroll Container 
        Using w-max on the inner track forces the browser to respect the physical width of all 8 cards.
      */}
      <div className="flex-1 w-full z-10 relative overflow-visible flex items-center">
        <div ref={scrollRef} className="flex flex-nowrap w-max gap-8 md:gap-16 pl-8 md:pl-[20vw] pr-8 md:pr-[5vw]">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="service-card glass-panel w-[320px] md:w-[450px] h-[450px] md:h-[500px] rounded-[30px] p-8 md:p-10 flex flex-col justify-between flex-shrink-0 transition-transform duration-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(123,47,255,0.15)] border border-glass-border relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <span className="text-6xl md:text-8xl font-black text-transparent [-webkit-text-stroke:1px_var(--color-glass-border)] opacity-30 mb-8 block">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 group-hover:text-accent-cyan transition-colors duration-500">{service.title}</h3>
                <p className="text-base md:text-lg text-text-muted mb-8">{service.desc}</p>
                <ul className="flex flex-col gap-3">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs md:text-sm font-medium tracking-wide text-text-muted">
                      <div className="w-1.5 h-1.5 bg-accent-purple rounded-full" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="relative z-10 w-full flex justify-end">
                <button className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-accent-cyan hover:text-text-main transition-colors mt-8">Discuss This Service →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
