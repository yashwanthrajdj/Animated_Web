import { useRef, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Kinetic Typography Scrub Reveal (Headline)
      const words = gsap.utils.toArray('.kinetic-word');
      gsap.fromTo(words, 
        { y: 100, opacity: 0, rotateX: -80, color: "#333333" },
        { 
          y: 0, opacity: 1, rotateX: 0, color: "#FFFFFF",
          stagger: 0.05, 
          ease: "power3.out",
          force3D: true, // Hardware acceleration
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
            end: "top 30%",
            scrub: 1.5,
          }
        }
      );

      // 2. Sub-text Word-by-Word Reveal
      const subWords = gsap.utils.toArray('.sub-text-word');
      gsap.to(subWords, {
        color: "#FFFFFF",
        stagger: 0.1,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: '.sub-text-container',
          start: "top 85%",
          end: "top 40%",
          scrub: 1
        }
      });

      // 3. The 3D Fold-Up Cards + Header Highlight
      const cards = gsap.utils.toArray('.glass-card-3d');
      cards.forEach((card: any) => {
        const header = card.querySelector('.card-header');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 50%",
            scrub: 1,
          }
        });

        // Fold up the card
        tl.fromTo(card, 
          { y: 150, opacity: 0, rotateX: 45, scale: 0.85 },
          { y: 0, opacity: 1, rotateX: 0, scale: 1, ease: "power2.out", force3D: true }
        )
        // Highlight the header text color smoothly
        .fromTo(header,
          { color: "#333333" },
          { color: header.dataset.color, ease: "none", force3D: true },
          0 
        );

        // Animated pill-background on header badge
        const badge = card.querySelector('.header-badge-bg');
        if (badge) {
          tl.fromTo(badge,
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, ease: "power3.out", force3D: true },
            0.3
          );
        }

        // Animate the top-right corner patterns — Triggered on scroll
        // Draws the lines completely from start to end, once.
        gsap.fromTo(card.querySelectorAll('.corner-comet-1'),
          { strokeDasharray: "400 400", strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power2.out", force3D: true,
            scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" }
          }
        );
        gsap.fromTo(card.querySelectorAll('.corner-comet-2'),
          { strokeDasharray: "400 400", strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power2.out", delay: 0.1, force3D: true,
            scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" }
          }
        );
        gsap.fromTo(card.querySelectorAll('.corner-comet-3'),
          { strokeDasharray: "400 400", strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power2.out", delay: 0.2, force3D: true,
            scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" }
          }
        );
      });

      // 4. "How VolQen Works" — Network Topography Animations
      // Heading reveal
      gsap.fromTo('.works-heading',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, ease: "power3.out", force3D: true,
          scrollTrigger: { trigger: '.works-section', start: "top 82%", end: "top 62%", scrub: 1 }
        }
      );

      // Subtitle word reveal
      const worksWords = gsap.utils.toArray('.works-sub-word');
      gsap.fromTo(worksWords,
        { color: "#333333", y: 15, opacity: 0, filter: "blur(4px)" },
        {
          color: "#FFFFFF", y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.04, ease: 'power2.out', force3D: true,
          scrollTrigger: { trigger: '.works-section', start: "top 75%", end: "top 45%", scrub: 1 }
        }
      );

      // Nucleus pulse — Use Opacity and Y instead of Scale!
      // Scaling a Lottie container to 0 often breaks its internal canvas dimensions,
      // causing the shrinking bug on resize/reload.
      gsap.fromTo('.network-nucleus-inner',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", force3D: true,
          scrollTrigger: { 
            trigger: '.works-section', 
            start: "top 60%", 
            toggleActions: 'play none none none' // Play once, never reverse
          }
        }
      );

      // Network cards & lines
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        // Desktop: Circuit lines draw out (one-shot, not scrubbed)
        gsap.fromTo('.circuit-line',
          { clipPath: 'inset(50% 50% 50% 50%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power2.out', force3D: true,
            scrollTrigger: { 
              trigger: '.works-section', 
              start: 'top 40%', 
              toggleActions: 'play none none none'
            }
          }
        );
        
        // Desktop cards pop in (one-shot)
        gsap.fromTo('.desktop-card',
          { scale: 0.8, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(1.2)', force3D: true,
            scrollTrigger: { 
              trigger: '.works-section', 
              start: 'top 35%', 
              toggleActions: 'play none none none'
            }
          }
        );
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo('.mobile-card',
          { scale: 0.9, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.2)', force3D: true,
            scrollTrigger: {
              trigger: '.works-section',
              start: 'top 70%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = "Building Reliable Digital Systems For Modern Businesses.";
  const subheadline = "VolQen combines cloud, software, IT operations, and strategy to help businesses move faster with confidence.";

  return (
    <section id="about" ref={containerRef} className="min-h-screen w-full bg-base text-text-main rounded-t-[40px] md:rounded-t-[80px] z-20 relative -mt-10 p-8 md:p-24 shadow-2xl border-t border-glass-border">
      <div className="max-w-7xl mx-auto w-full pt-16">
        
        {/* Intro */}
        <div className="flex flex-col mb-24 md:mb-32">
          <h2 ref={textRef} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter max-w-5xl leading-[1.1] mb-12" style={{ perspective: "1000px" }}>
            {headline.split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-3 md:mr-5 pb-2">
                <span className="kinetic-word inline-block origin-bottom will-change-transform">{word}</span>
              </span>
            ))}
          </h2>
          
          <div className="sub-text-container max-w-2xl text-xl md:text-2xl leading-relaxed font-medium">
            {subheadline.split(" ").map((word, i) => (
              <span key={i} className="sub-text-word text-[#333333] inline-block mr-1.5" style={{ willChange: 'color' }}>
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* 3D Fold-Up Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12" style={{ perspective: "1500px" }}>
          {/* Card 1 */}
          <div className="glass-card-3d glass-panel p-12 md:p-16 rounded-[40px] border border-glass-border w-full shadow-[0_30px_60px_rgba(0,0,0,0.4)] transform-gpu md:col-span-2 will-change-transform relative overflow-hidden group">
            {/* Motion Pattern Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#00F0FF]/10 blur-[100px] rounded-full animate-pulse transition-opacity duration-700 group-hover:opacity-100 opacity-50" />
              <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#7B2FFF]/10 blur-[100px] rounded-full animate-pulse transition-opacity duration-700 group-hover:opacity-100 opacity-50" style={{ animationDelay: '2s' }} />
              <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />
              
              {/* Corner Pattern Moving Motion */}
              <svg className="absolute top-0 right-0 w-48 h-48 pointer-events-none z-10 opacity-70" viewBox="0 0 192 192" fill="none">
                <defs>
                  <linearGradient id="comet-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0" />
                    <stop offset="40%" stopColor="#00F0FF" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#00F0FF" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="comet-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7B2FFF" stopOpacity="0" />
                    <stop offset="40%" stopColor="#7B2FFF" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#7B2FFF" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path className="corner-comet-1" d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="url(#comet-cyan)" strokeWidth="2" />
                <path className="corner-comet-2" d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="url(#comet-purple)" strokeWidth="2" />
                <path className="corner-comet-3" d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="url(#comet-cyan)" strokeWidth="2" />
              </svg>
            </div>

            <h3 className="card-header relative z-10 text-sm font-bold tracking-widest uppercase mb-8 inline-flex items-center" data-color="#00F0FF" style={{ willChange: 'color' }}>
              <span className="header-badge-bg absolute inset-0 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 origin-left will-change-transform" style={{ transform: 'scaleX(0)' }} />
              <span className="relative px-5 py-2">Company Story</span>
            </h3>
            <p className="relative z-10 text-2xl md:text-4xl text-text-main leading-tight font-medium">
              VolQen was built with a simple goal: make technology easier, more reliable, and immensely more useful for growing businesses.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="glass-card-3d glass-panel p-10 md:p-14 rounded-[40px] border border-glass-border w-full shadow-[0_30px_60px_rgba(0,0,0,0.4)] transform-gpu will-change-transform relative overflow-hidden group">
            {/* Motion Pattern Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-72 h-72 bg-[#7B2FFF]/15 blur-[80px] rounded-full animate-pulse transition-opacity duration-700 group-hover:opacity-100 opacity-40" />
              <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_bottom_left,black_20%,transparent_70%)]" />
              
              {/* Corner Pattern Moving Motion */}
              <svg className="absolute top-0 right-0 w-48 h-48 pointer-events-none z-10 opacity-70" viewBox="0 0 192 192" fill="none">
                <path d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path className="corner-comet-1" d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="url(#comet-purple)" strokeWidth="2" />
                <path className="corner-comet-2" d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="url(#comet-cyan)" strokeWidth="2" />
                <path className="corner-comet-3" d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="url(#comet-purple)" strokeWidth="2" />
              </svg>
            </div>

            <h3 className="card-header relative z-10 text-sm font-bold tracking-widest uppercase mb-6 inline-flex items-center" data-color="#7B2FFF" style={{ willChange: 'color' }}>
              <span className="header-badge-bg absolute inset-0 rounded-full bg-[#7B2FFF]/10 border border-[#7B2FFF]/20 origin-left will-change-transform" style={{ transform: 'scaleX(0)' }} />
              <span className="relative px-5 py-2">Mission</span>
            </h3>
            <p className="relative z-10 text-xl md:text-3xl text-text-main leading-tight font-medium">
              To help businesses transform raw ideas into scalable, high-performance digital systems.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card-3d glass-panel p-10 md:p-14 rounded-[40px] border border-glass-border w-full shadow-[0_30px_60px_rgba(0,0,0,0.4)] transform-gpu will-change-transform relative overflow-hidden group">
            {/* Motion Pattern Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#00F0FF]/15 blur-[80px] rounded-full animate-pulse transition-opacity duration-700 group-hover:opacity-100 opacity-40" style={{ animationDelay: '1.5s' }} />
              <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
              
              {/* Corner Pattern Moving Motion */}
              <svg className="absolute top-0 right-0 w-48 h-48 pointer-events-none z-10 opacity-70" viewBox="0 0 192 192" fill="none">
                <path d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <path className="corner-comet-1" d="M 0 1 L 151 1 A 40 40 0 0 1 191 41 L 191 192" stroke="url(#comet-cyan)" strokeWidth="2" />
                <path className="corner-comet-2" d="M 16 17 L 151 17 A 24 24 0 0 1 175 41 L 175 176" stroke="url(#comet-purple)" strokeWidth="2" />
                <path className="corner-comet-3" d="M 32 33 L 151 33 A 8 8 0 0 1 159 41 L 159 160" stroke="url(#comet-cyan)" strokeWidth="2" />
              </svg>
            </div>

            <h3 className="card-header relative z-10 text-sm font-bold tracking-widest uppercase mb-6 inline-flex items-center" data-color="#00F0FF" style={{ willChange: 'color' }}>
              <span className="header-badge-bg absolute inset-0 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 origin-left will-change-transform" style={{ transform: 'scaleX(0)' }} />
              <span className="relative px-5 py-2">Vision</span>
            </h3>
            <p className="relative z-10 text-xl md:text-3xl text-text-main leading-tight font-medium">
              To become a trusted technology partner for companies that demand speed, uncompromising quality, and long-term reliability.
            </p>
          </div>
        </div>


        {/* How VolQen Works — Network Topology */}
        <div className="works-section mt-24 md:mt-32 pt-24 md:pt-32 border-t border-glass-border">
          <div className="mb-16 md:mb-20 text-center relative z-20 px-4">
            <h2 className="works-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 will-change-transform">Technology Services Built For Growth</h2>
            <p className="max-w-2xl mx-auto text-lg md:text-2xl leading-relaxed font-medium">
              {"Our delivery culture is practical, transparent, and built for long-term business confidence.".split(" ").map((word, i) => (
                <span key={i}>
                  <span className="works-sub-word text-[#333333] inline">{word}</span>{" "}
                </span>
              ))}
            </p>
          </div>

          {/* Neat Grid Layout Surrounding the Lottie */}
          <div className="relative w-full max-w-7xl mx-auto mt-12 px-4 pb-20">
            
            {/* Desktop: 3 Column Grid with Lottie in Center */}
            <div className="hidden lg:grid grid-cols-3 gap-x-8 gap-y-12 xl:gap-y-16 items-center justify-items-center relative">
              {/* Central Lottie (Spans 2 Rows to eliminate empty gaps) */}
              <div className="col-start-2 row-start-1 row-span-2 flex justify-center items-center w-full h-full relative z-0">
                
                {/* Circuit Lines to Cards */}
                <div className="absolute inset-0 pointer-events-none z-0">
                  {/* To Card 1 (Top Left) */}
                  <div className="circuit-line absolute bottom-[50%] right-[50%] w-[calc(100%+32px)] h-[25%] border-b-2 border-l-2 border-[#00F0FF]/40 shadow-[0_0_10px_rgba(0,240,255,0.5)] rounded-bl-[30px]"></div>
                  
                  {/* To Card 2 (Top Right) */}
                  <div className="circuit-line absolute bottom-[50%] left-[50%] w-[calc(100%+32px)] h-[25%] border-b-2 border-r-2 border-[#7B2FFF]/40 shadow-[0_0_10px_rgba(123,47,255,0.5)] rounded-br-[30px]"></div>
                  
                  {/* To Card 3 (Bottom Left) */}
                  <div className="circuit-line absolute top-[50%] right-[50%] w-[calc(100%+32px)] h-[25%] border-t-2 border-l-2 border-[#00F0FF]/40 shadow-[0_0_10px_rgba(0,240,255,0.5)] rounded-tl-[30px]"></div>
                  
                  {/* To Card 4 (Bottom Right) */}
                  <div className="circuit-line absolute top-[50%] left-[50%] w-[calc(100%+32px)] h-[25%] border-t-2 border-r-2 border-[#7B2FFF]/40 shadow-[0_0_10px_rgba(123,47,255,0.5)] rounded-tr-[30px]"></div>
                  
                  {/* To Card 5 (Bottom Center) */}
                  <div className="circuit-line absolute top-[50%] left-[50%] w-[2px] h-[calc(50%+40px)] border-l-2 border-[#00F0FF]/40 shadow-[0_0_10px_rgba(0,240,255,0.5)] -translate-x-1/2"></div>
                </div>

                <div className="network-nucleus relative w-full max-w-[400px] aspect-square shrink-0 z-20 flex items-center justify-center">
                  {/* Mask background to hide circuit lines crossing the very center point */}
                  <div className="absolute inset-10 bg-[#050505] rounded-full z-0 blur-[10px]"></div>
                  <div className="network-nucleus-inner w-full h-full relative flex items-center justify-center z-10">
                    <DotLottieReact src="/lottie/simple-ai-pulse.json" loop autoplay style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                </div>
              </div>

              {/* Row 1 */}
              <div className="col-start-1 row-start-1 w-full max-w-[260px] mx-auto desktop-card">
                <div className="relative glass-panel px-6 py-8 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md hover:border-[#00F0FF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(0,240,255,0.2)] transition-all duration-300 overflow-hidden cursor-default">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#00F0FF]/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative block text-[10px] font-bold tracking-[0.2em] mb-4 rounded-full w-10 h-10 mx-auto flex items-center justify-center border border-[#00F0FF]/40 text-[#00F0FF] bg-[#00F0FF]/10">01</span>
                  <h4 className="text-lg font-bold text-white mb-2 relative z-10">Reliability</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">Rock-solid uptime & failover systems</p>
                </div>
              </div>
              <div className="col-start-3 row-start-1 w-full max-w-[260px] mx-auto desktop-card">
                <div className="relative glass-panel px-6 py-8 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md hover:border-[#7B2FFF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(123,47,255,0.2)] transition-all duration-300 overflow-hidden cursor-default">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#7B2FFF]/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative block text-[10px] font-bold tracking-[0.2em] mb-4 rounded-full w-10 h-10 mx-auto flex items-center justify-center border border-[#7B2FFF]/40 text-[#7B2FFF] bg-[#7B2FFF]/10">02</span>
                  <h4 className="text-lg font-bold text-white mb-2 relative z-10">Clarity</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">Transparent processes & communication</p>
                </div>
              </div>

              {/* Row 2 */}
              <div className="col-start-1 row-start-2 w-full max-w-[260px] mx-auto desktop-card">
                <div className="relative glass-panel px-6 py-8 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md hover:border-[#00F0FF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(0,240,255,0.2)] transition-all duration-300 overflow-hidden cursor-default">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#00F0FF]/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative block text-[10px] font-bold tracking-[0.2em] mb-4 rounded-full w-10 h-10 mx-auto flex items-center justify-center border border-[#00F0FF]/40 text-[#00F0FF] bg-[#00F0FF]/10">03</span>
                  <h4 className="text-lg font-bold text-white mb-2 relative z-10">Security</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">Enterprise-grade protection at every layer</p>
                </div>
              </div>
              <div className="col-start-3 row-start-2 w-full max-w-[260px] mx-auto desktop-card">
                <div className="relative glass-panel px-6 py-8 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md hover:border-[#7B2FFF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(123,47,255,0.2)] transition-all duration-300 overflow-hidden cursor-default">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#7B2FFF]/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative block text-[10px] font-bold tracking-[0.2em] mb-4 rounded-full w-10 h-10 mx-auto flex items-center justify-center border border-[#7B2FFF]/40 text-[#7B2FFF] bg-[#7B2FFF]/10">04</span>
                  <h4 className="text-lg font-bold text-white mb-2 relative z-10">Long-term Support</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">Partnership beyond the initial delivery</p>
                </div>
              </div>

              {/* Row 3 (Bottom Center) - Ensure it's not cut off */}
              <div className="col-start-2 row-start-3 w-full max-w-[260px] mx-auto desktop-card mt-[-20px] mb-8">
                <div className="relative glass-panel px-6 py-8 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md hover:border-[#00F0FF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(0,240,255,0.2)] transition-all duration-300 overflow-hidden cursor-default">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#00F0FF]/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative block text-[10px] font-bold tracking-[0.2em] mb-4 rounded-full w-10 h-10 mx-auto flex items-center justify-center border border-[#00F0FF]/40 text-[#00F0FF] bg-[#00F0FF]/10">05</span>
                  <h4 className="text-lg font-bold text-white mb-2 relative z-10">Smart Execution</h4>
                  <p className="text-sm text-white/50 leading-relaxed relative z-10">Agile delivery with zero wasted effort</p>
                </div>
              </div>
            </div>

            {/* Mobile / Tablet: Stacked Layout */}
            <div className="flex lg:hidden flex-col items-center gap-6 relative mt-8">
              <div className="network-nucleus relative w-[240px] h-[240px] shrink-0 z-20 mb-4">
                <div className="network-nucleus-inner w-full h-full relative">
                  <DotLottieReact src="/lottie/simple-ai-pulse.json" loop autoplay style={{ width: '100%', height: '100%' }} />
                </div>
              </div>

              {[
                { name: "Reliability", desc: "Rock-solid uptime & failover systems", color: "#00F0FF", hex: "0,240,255" },
                { name: "Clarity", desc: "Transparent processes & communication", color: "#7B2FFF", hex: "123,47,255" },
                { name: "Security", desc: "Enterprise-grade protection at every layer", color: "#00F0FF", hex: "0,240,255" },
                { name: "Long-term Support", desc: "Partnership beyond the initial delivery", color: "#7B2FFF", hex: "123,47,255" },
                { name: "Smart Execution", desc: "Agile delivery with zero wasted effort", color: "#00F0FF", hex: "0,240,255" }
              ].map((val, i) => (
                <div key={i} className="w-full max-w-[280px] mx-auto mobile-card">
                  <div className="relative glass-panel px-5 py-6 rounded-3xl border border-white/10 text-center group bg-[#050505]/80 backdrop-blur-md overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-2" style={{ boxShadow: `0 0 0px 0px rgba(0,0,0,0)` }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 0 30px -5px rgba(${val.hex}, 0.2)`} onMouseLeave={(e) => e.currentTarget.style.boxShadow = `0 0 0px 0px rgba(0,0,0,0)`}>
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ backgroundColor: `${val.color}25` }}></div>
                    <span className="relative z-10 block text-[10px] font-bold tracking-[0.2em] mb-3 rounded-full w-8 h-8 mx-auto flex items-center justify-center border" style={{ borderColor: `${val.color}40`, color: val.color, background: `${val.color}10` }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h4 className="text-base font-bold text-white mb-2 relative z-10">{val.name}</h4>
                    <p className="text-xs text-white/50 leading-relaxed relative z-10">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
