import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Cloud Computing",
    desc: "Scalable cloud architecture, deployment, migration, and optimization for modern businesses.",
  },
  {
    title: "Managed IT Services",
    desc: "End-to-end IT monitoring, maintenance, troubleshooting, and proactive support.",
  },
  {
    title: "Software Development",
    desc: "Custom web platforms, dashboards, admin panels, APIs, and business applications.",
  },
  {
    title: "Cybersecurity",
    desc: "Security-first infrastructure, access control, monitoring, and data protection.",
  },
  {
    title: "Network Infrastructure",
    desc: "Reliable network setup, optimization, cloud connectivity, and infrastructure planning.",
  },
  {
    title: "IT Consulting",
    desc: "Clear technology roadmaps, architecture decisions, and digital transformation strategy.",
  },
  {
    title: "Automation Systems",
    desc: "Workflow automation, internal tools, integrations, and process optimization systems.",
  }
];

const cardConfigs = [
  { gradient: 'linear-gradient(135deg, #0EA5E9, #06B6D4)', accent: '#0EA5E9' },
  { gradient: 'linear-gradient(135deg, #10B981, #059669)', accent: '#10B981' },
  { gradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', accent: '#8B5CF6' },
  { gradient: 'linear-gradient(135deg, #EF4444, #B91C1C)', accent: '#EF4444' },
  { gradient: 'linear-gradient(135deg, #F97316, #EA580C)', accent: '#F97316' },
  { gradient: 'linear-gradient(135deg, #EAB308, #CA8A04)', accent: '#EAB308' },
  { gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', accent: '#3B82F6' },
];

// Fan positions: where cards end up after spreading
const fanPositions = [
  { x: -900, y: 150, rotation: -15, scale: 0.8 },
  { x: -600, y: 60,  rotation: -10, scale: 0.85 },
  { x: -300, y: 10,  rotation: -5,  scale: 0.9 },
  { x: 0,    y: -20, rotation: 0,   scale: 1 },
  { x: 300,  y: 10,  rotation: 5,   scale: 0.9 },
  { x: 600,  y: 60,  rotation: 10,  scale: 0.85 },
  { x: 900,  y: 150, rotation: 15,  scale: 0.8 },
];

function ServiceCard({ srv, config, index, isLight, className }: {
  srv: typeof services[0]; config: typeof cardConfigs[0]; index: number; isLight: boolean; className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const num = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || isLight) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(document.querySelectorAll(`.svc-card-${index}`), {
      rotateX: -yPct * 8, rotateY: xPct * 8, scale: 1.04,
      duration: 0.4, ease: 'power2.out', force3D: true
    });
  };

  const handleMouseLeave = () => {
    if (isLight) return;
    gsap.to(document.querySelectorAll(`.svc-card-${index}`), {
      rotateX: 0, rotateY: 0, scale: 1,
      duration: 0.6, ease: 'power2.out', force3D: true
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`svc-card svc-card-${index} ${className} group relative rounded-2xl overflow-hidden will-change-transform cursor-default ${
        isLight
          ? 'bg-white shadow-[0_8px_40px_rgba(0,0,0,0.08)]'
          : 'bg-[#111]/60 shadow-[0_8px_40px_rgba(0,0,0,0.5)] border border-white/[0.08] backdrop-blur-md'
      }`}
      style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
    >
      {/* Gradient Visual Header */}
      <div className="relative h-40 md:h-48 overflow-hidden" style={{ background: config.gradient }}>
        <span className="absolute top-3 right-5 text-7xl md:text-8xl font-black text-white/[0.12] select-none leading-none tracking-tighter">{num}</span>
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full opacity-25 blur-3xl" style={{ backgroundColor: '#fff' }} />
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle_at_30%_60%,white_1px,transparent_1px)] bg-[size:18px_18px]" />
        {/* Glow on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.06] transition-all duration-500" />
      </div>

      {/* Content */}
      <div className="p-5 md:p-7">
        <h3 className={`text-base md:text-lg font-bold mb-2 tracking-tight ${isLight ? 'text-[#111]' : 'text-white'}`}>{srv.title}</h3>
        <p className={`text-xs md:text-sm leading-relaxed mb-4 ${isLight ? 'text-[#666]' : 'text-white/55'}`}>{srv.desc}</p>
        <a href="#contact" className={`inline-flex items-center text-[10px] md:text-xs font-bold tracking-[0.15em] uppercase transition-colors duration-300 ${
          isLight ? 'text-[#333] hover:text-[#7B2FFF]' : 'text-white/50 hover:text-[#00F0FF]'
        }`}>
          Discuss This <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
}

/* ─── Orbital Ellipse Decoration ─── */
function OrbitalLines({ isLight }: { isLight: boolean }) {
  const stroke = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)';
  const stroke2 = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.025)';
  return (
    <svg className="orbital-lines absolute inset-0 w-full h-full pointer-events-none z-[1]" preserveAspectRatio="none" viewBox="0 0 1400 900">
      <ellipse className="orbital-ellipse" cx="700" cy="450" rx="620" ry="260" stroke={stroke} fill="none" strokeWidth="1" transform="rotate(-12 700 450)" />
      <ellipse className="orbital-ellipse" cx="700" cy="450" rx="500" ry="180" stroke={stroke2} fill="none" strokeWidth="1" transform="rotate(8 700 450)" />
      <ellipse className="orbital-ellipse" cx="700" cy="450" rx="380" ry="120" stroke={stroke} fill="none" strokeWidth="0.5" transform="rotate(-5 700 450)" />
    </svg>
  );
}

/* ─── Shared Section Content (renders both dark & light) ─── */
function SectionContent({ isLight, className }: { isLight: boolean; className?: string }) {
  const bg = isLight ? 'bg-[#F2F2F2]' : 'bg-[#0A0A0A]';
  const bigTextColor = isLight ? 'text-[#E0E0E0]' : 'text-white/[0.03]';
  const subtitleColor = isLight ? 'text-black/40' : 'text-white/30';
  const headingColor = isLight ? 'text-[#111]' : 'text-white';
  const descColor = isLight ? 'text-[#555]' : 'text-white/60';
  const layerClass = isLight ? 'light-card' : 'dark-card';

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center relative overflow-hidden ${bg} ${className || ''}`}>
      <OrbitalLines isLight={isLight} />

      {/* Giant Parallax Background Typography */}
      <div className="absolute inset-0 pointer-events-none select-none z-[2] overflow-hidden">
        <span className={`services-bg-text-left absolute left-[-4vw] top-[8%] text-[16vw] md:text-[14vw] font-black ${bigTextColor} leading-none tracking-[-0.04em] whitespace-nowrap will-change-transform`}>
          SERVICES
        </span>
        <span className={`services-bg-text-right absolute right-[-4vw] bottom-[10%] text-[16vw] md:text-[14vw] font-black ${bigTextColor} leading-none tracking-[-0.04em] whitespace-nowrap will-change-transform`}>
          GROWTH
        </span>
      </div>

      {/* Centered Subtitle */}
      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 z-[3] text-center pointer-events-none">
        <p className={`services-subtitle text-[10px] md:text-xs font-medium tracking-[0.3em] uppercase ${subtitleColor} will-change-transform`}>
          Technology Services For Growth
        </p>
      </div>

      {/* Card Stack (Fan Animation Target) */}
      <div className="relative z-[5] w-full h-[50vh] md:h-[60vh] flex items-center justify-center mt-10" style={{ perspective: '2000px' }}>
        {services.map((srv, i) => (
          <div key={i} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[280px] md:max-w-[320px]">
            <ServiceCard srv={srv} config={cardConfigs[i]} index={i} isLight={isLight} className={layerClass} />
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="relative z-[5] w-full max-w-6xl mx-auto px-4 md:px-8 mt-10 md:mt-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className={`services-bottom-text text-sm md:text-base font-medium max-w-md leading-relaxed will-change-transform ${descColor}`}>
          End-to-end IT, cloud, software, and cybersecurity solutions built to accelerate modern businesses.
        </p>
        <a href="#contact" className={`services-bottom-cta inline-flex items-center text-xs font-bold tracking-[0.15em] uppercase transition-colors duration-300 will-change-transform ${
          isLight ? 'text-[#333] hover:text-[#7B2FFF]' : 'text-white/60 hover:text-[#00F0FF]'
        }`}>
          Explore All Services
          <span className="ml-3 w-8 h-[1px] inline-block transition-all duration-300 group-hover:w-12" style={{ backgroundColor: isLight ? '#333' : 'rgba(255,255,255,0.4)' }} />
          <span className="ml-1">→</span>
        </a>
      </div>
    </div>
  );
}

/* ─── Main Export ─── */
export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ═══ DESKTOP ═══ */
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=220%',
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
          }
        });

        // Parallax BG text drift
        tl.to('.services-bg-text-left', { y: -180, x: 60, ease: 'none' }, 0);
        tl.to('.services-bg-text-right', { y: 160, x: -60, ease: 'none' }, 0);

        // Mask reveal circle expansion
        tl.fromTo('.mask-circle', { attr: { r: 0 } }, { attr: { r: 3500 }, ease: 'power1.inOut', duration: 1 }, 0);

        // Orbital lines stroke-draw
        const ellipses = gsap.utils.toArray('.orbital-ellipse');
        ellipses.forEach((el: any, i: number) => {
          const length = el.getTotalLength?.() || 2000;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
          tl.to(el, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' }, 0.05 + i * 0.06);
        });

        // Subtitle fade-in
        tl.fromTo('.services-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.02);

        // Cards: stacked at center -> fan spread
        const darkCards = gsap.utils.toArray('.dark-card') as HTMLElement[];
        const lightCards = gsap.utils.toArray('.light-card') as HTMLElement[];

        // Initial entry: fade in as a messy stack
        tl.fromTo(
          [...darkCards, ...lightCards],
          { opacity: 0, scale: 0.8, y: 100 },
          { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.02 },
          0.1
        );

        // Spread into fan
        for (let i = 0; i < darkCards.length; i++) {
          const fp = fanPositions[i];
          tl.to(
            [darkCards[i], lightCards[i]],
            {
              x: fp.x, 
              y: fp.y, 
              rotationZ: fp.rotation,
              scale: fp.scale,
              duration: 0.5,
              ease: 'power2.out',
              force3D: true,
            },
            0.4 // After the stack fades in
          );
        }

        // Bottom text + CTA
        tl.fromTo('.services-bottom-text', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.55);
        tl.fromTo('.services-bottom-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.6);
      });

      /* ═══ MOBILE ═══ */
      mm.add("(max-width: 767px)", () => {
        const darkCards = gsap.utils.toArray('.dark-card') as HTMLElement[];
        const lightCards = gsap.utils.toArray('.light-card') as HTMLElement[];
        
        // Simple vertical spread on mobile
        gsap.fromTo([...darkCards, ...lightCards],
          { opacity: 0, y: 60, scale: 0.9 },
          {
            opacity: 1, y: (i) => (i % 7) * 40 - 120, scale: 1,
            duration: 0.7, stagger: 0.1, ease: 'power2.out', force3D: true,
            scrollTrigger: { trigger: containerRef.current, start: 'top 75%', toggleActions: 'play none none none' }
          }
        );
      });

      // Slow orbital rotation (continuous, independent of scroll)
      gsap.to('.orbital-lines', { rotation: 360, duration: 120, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen overflow-hidden" style={{ perspective: '1500px' }}>

      {/* SVG Liquid Edge Filter & Mask */}
      <svg className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <filter id="liquid-edge-svc" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <mask id="blob-mask-svc" maskContentUnits="userSpaceOnUse">
            <circle className="mask-circle" cx="100" cy="100" r="0" fill="white" filter="url(#liquid-edge-svc)" />
          </mask>
        </defs>
      </svg>

      {/* Layer 1: Dark (bottom) */}
      <SectionContent isLight={false} />

      {/* Layer 2: Light (top, masked) */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{ mask: 'url(#blob-mask-svc)', WebkitMask: 'url(#blob-mask-svc)' }}
      >
        <SectionContent isLight={true} />
      </div>
    </section>
  );
}
