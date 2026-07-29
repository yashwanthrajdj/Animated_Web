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
    gsap.to(document.querySelectorAll(`.svc-inner-${index}`), {
      rotateX: -yPct * 8, 
      rotateY: xPct * 8, 
      y: -15, // Pop up out of the stack
      x: -15, // Slide left slightly out of the stack
      scale: 1.05,
      duration: 0.4, 
      ease: 'power2.out', 
      force3D: true
    });
  };

  const handleMouseLeave = () => {
    if (isLight) return;
    gsap.to(document.querySelectorAll(`.svc-inner-${index}`), {
      rotateX: 0, 
      rotateY: 0, 
      y: 0,
      x: 0,
      scale: 1,
      duration: 0.6, 
      ease: 'power2.out', 
      force3D: true
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`svc-card opacity-0 svc-card-${index} ${className} group relative will-change-transform cursor-default`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div 
        className={`svc-inner-${index} relative w-full h-full rounded-2xl overflow-hidden ${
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

function SectionContent({ isLight, className }: { isLight: boolean; className?: string }) {
  const bg = isLight ? 'bg-[#F8F8F8]' : 'bg-[#0A0A0A]';
  const headingColor = isLight ? 'text-black' : 'text-white';
  const descColor = isLight ? 'text-black/70' : 'text-white/70';
  const layerClass = isLight ? 'light-card' : 'dark-card';

  return (
    <div className={`relative w-full h-full flex flex-col p-4 md:p-8 ${bg} ${isLight ? 'layer-light' : 'layer-dark'} ${className || ''}`}>
      <OrbitalLines isLight={isLight} />

      <div className="relative z-10 w-full max-w-7xl mx-auto pt-24 h-full flex flex-col">
        <div className="mb-16 max-w-4xl">
          <h2 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter leading-tight ${headingColor}`}>
            {"Technology Services Built For Growth".split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.25em] pb-2 -mb-2">
                <span className="inline-block awwwards-title-word translate-y-[120%] opacity-0 rotate-[8deg] origin-top-left will-change-transform">
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className={`text-xl md:text-2xl font-light max-w-2xl ${descColor}`}>
            {"End-to-end IT, cloud, software, and cybersecurity solutions tailored to accelerate your business.".split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.2em] pb-1 -mb-1">
                <span className="inline-block awwwards-desc-word translate-y-full opacity-0 will-change-transform">
                  {word}
                </span>
              </span>
            ))}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 flex-grow" style={{ perspective: '2000px' }}>
          {services.map((srv, i) => (
            <ServiceCard key={i} srv={srv} config={cardConfigs[i]} isLight={isLight} index={i} className={layerClass} />
          ))}
        </div>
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
      mm.add("all", () => {
        // Master Timeline for the entire section (Pinned)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=300%', // Scroll 3x viewport height to play the sequence
            scrub: 1.2,
            pin: true,
            anticipatePin: 1
          }
        });

        // 0. Awwwards Style Text Reveal (Scrubbed with the section)
        const darkTitleWords = gsap.utils.toArray('.layer-dark .awwwards-title-word');
        const lightTitleWords = gsap.utils.toArray('.layer-light .awwwards-title-word');
        
        darkTitleWords.forEach((word: any, i: number) => {
          tl.to([word, lightTitleWords[i]], {
            y: '0%',
            opacity: 1,
            rotateZ: 0,
            duration: 1.2,
            ease: 'expo.out',
            force3D: true
          }, i * 0.05); // Manual stagger
        });

        const darkDescWords = gsap.utils.toArray('.layer-dark .awwwards-desc-word');
        const lightDescWords = gsap.utils.toArray('.layer-light .awwwards-desc-word');

        darkDescWords.forEach((word: any, i: number) => {
          tl.to([word, lightDescWords[i]], {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            force3D: true
          }, 0.2 + i * 0.015); // Manual stagger starting slightly after title
        });

        // 1. Mask reveal circle expansion
        tl.fromTo('.mask-circle', { attr: { r: 0 } }, { attr: { r: 4000 }, ease: 'power1.inOut', duration: 2 }, 0);

        // 2. Orbital lines stroke-draw
        const ellipses = gsap.utils.toArray('.orbital-ellipse');
        ellipses.forEach((el: any, i: number) => {
          const length = el.getTotalLength?.() || 2000;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
          tl.to(el, { strokeDashoffset: 0, duration: 1.5, ease: 'none' }, 0 + i * 0.3);
        });

        // 3. 3D Stack of Cards (Dealing into Grid)
        const darkCards = gsap.utils.toArray('.dark-card') as HTMLElement[];
        const lightCards = gsap.utils.toArray('.light-card') as HTMLElement[];
        
        darkCards.forEach((dc, i) => {
          const dcRect = dc.getBoundingClientRect();
          const sectionRect = containerRef.current!.getBoundingClientRect();
          const cardCenterX = (dcRect.left - sectionRect.left) + dcRect.width / 2;
          const cardCenterY = (dcRect.top - sectionRect.top) + dcRect.height / 2;

          // 1. Initial State: 3D Stack of Cards in the Right Space
          const rightSpaceX = window.innerWidth * 0.75 - cardCenterX;
          const rightSpaceY = window.innerHeight * 0.4 - cardCenterY; // Aligned right of the text

          // Calculate stack offsets (i=5 is top of stack, i=0 is bottom)
          const reverseIndex = darkCards.length - 1 - i; 
          const stackShiftX = reverseIndex * 15; // Bottom cards peek out to the right
          const stackShiftY = reverseIndex * 15; // Bottom cards peek out to the bottom
          const stackDepth = reverseIndex * -40; // Bottom cards are deeper in space

          gsap.set([dc, lightCards[i]], {
            x: rightSpaceX + stackShiftX,
            y: rightSpaceY + stackShiftY,
            z: -200 + stackDepth,
            rotationY: -30, // Front three-quarter angle
            rotationX: 20,  // Tilted slightly up
            rotationZ: 5,   // Slight artistic twist
            opacity: 1, 
            scale: 0.55 
          });

          // 2. Fly off the stack one by one from TOP to BOTTOM
          const flyDelay = 0.2 + reverseIndex * 0.15; // Top card (reverseIndex=0) flies first!

          // Train Path: Fly off the stack, swoop around, and land in grid
          tl.to([dc, lightCards[i]], {
            keyframes: [
              // Point 1: Fly off the stack towards the Left
              {
                x: window.innerWidth * 0.25 - cardCenterX, 
                y: window.innerHeight * 0.25 - cardCenterY,
                z: -50,
                rotationZ: -15, 
                rotationY: 20,
                rotationX: -10,
                scale: 0.75,
                duration: 1.0, 
                ease: 'sine.out' 
              },
              // Point 2: Swoop back across to the Right (Lower down)
              {
                x: window.innerWidth * 0.7 - cardCenterX, 
                y: window.innerHeight * 0.65 - cardCenterY,
                z: 100, // Very close to camera!
                rotationZ: 15, 
                rotationY: -20,
                rotationX: 10,
                scale: 0.9,
                duration: 1.0,
                ease: 'sine.inOut'
              },
              // Point 3: Lock into the Grid positions
              {
                x: 0,
                y: 0,
                z: 0,
                rotationZ: 0, 
                rotationY: 0,
                rotationX: 0,
                scale: 1,
                duration: 1.2,
                ease: 'power3.inOut'
              }
            ]
          }, flyDelay); 
        });
      });

      /* ═══ MOBILE (Added back for proper responsive scaling) ═══ */
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=250%',
            scrub: 1,
            pin: true
          }
        });

        tl.fromTo('.mask-circle', { attr: { r: 0 } }, { attr: { r: 2500 }, ease: 'power1.inOut', duration: 1.5 }, 0);

        const darkCards = gsap.utils.toArray('.dark-card') as HTMLElement[];
        const lightCards = gsap.utils.toArray('.light-card') as HTMLElement[];
        
        darkCards.forEach((dc, i) => {
          const dcRect = dc.getBoundingClientRect();
          const sectionRect = containerRef.current!.getBoundingClientRect();
          const cardCenterX = (dcRect.left - sectionRect.left) + dcRect.width / 2;
          const cardCenterY = (dcRect.top - sectionRect.top) + dcRect.height / 2;

          const rightSpaceX = window.innerWidth * 0.7 - cardCenterX;
          const rightSpaceY = window.innerHeight * 0.5 - cardCenterY;

          const reverseIndex = darkCards.length - 1 - i; 
          const stackShiftX = reverseIndex * 10;
          const stackShiftY = reverseIndex * 10;
          const stackDepth = reverseIndex * -30;

          // Initial state
          gsap.set([dc, lightCards[i]], { 
            x: rightSpaceX + stackShiftX,
            y: rightSpaceY + stackShiftY, 
            z: -200 + stackDepth,
            rotationY: -25,
            rotationX: 15,
            rotationZ: 5,
            opacity: 1,
            scale: 0.45
          });
          
          const flyDelay = 0.2 + reverseIndex * 0.12;

          tl.to([dc, lightCards[i]], {
            keyframes: [
              { x: window.innerWidth * 0.2 - cardCenterX, y: window.innerHeight * 0.3 - cardCenterY, z: -50, rotationZ: -15, rotationY: 20, rotationX: -10, scale: 0.65, duration: 1.0, ease: 'sine.out' },
              { x: window.innerWidth * 0.8 - cardCenterX, y: window.innerHeight * 0.7 - cardCenterY, z: 100, rotationZ: 15, rotationY: -20, rotationX: 10, scale: 0.85, duration: 1.0, ease: 'sine.inOut' },
              { x: 0, y: 0, z: 0, rotationZ: 0, rotationY: 0, rotationX: 0, scale: 1, duration: 1.2, ease: 'power3.inOut' }
            ]
          }, flyDelay);
        });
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
