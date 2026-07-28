import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Curtain Pull Animations
  const scaleDown = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const dimOverlay = useTransform(scrollYProgress, [0, 1], [0, 0.5]);

  // Scroll-Scrubbed Split Animations
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yUp = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const targetPos = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <div id="home" ref={containerRef} className="relative h-[120vh] w-full bg-base">
      {/* Sticky container that stays fixed while the user scrolls through the 120vh wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        <motion.section 
          className="relative w-full h-full flex flex-col font-sans text-black z-30 rounded-b-[40px] md:rounded-b-[80px] overflow-hidden" 
          style={{ fontFamily: "'Inter', sans-serif", scale: scaleDown }}
        >
          {/* Background Video with Light Cream Tint */}
          <div className="absolute inset-0 z-0 bg-[#FAF9F6]">
            <video 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Subtle cream overlay to ensure black text is readable without hiding the video */}
            <div className="absolute inset-0 bg-[#FAF9F6]/40"></div>
          </div>

          <div className="flex-1"></div>

          {/* BOTTOM SECTION */}
          <div className="relative z-10 px-5 sm:px-8 md:px-12 pb-8 md:pb-12 w-full flex flex-col gap-6 md:gap-12 mt-auto pt-32">
            
            {/* Row A */}
            <div className="flex flex-row items-center justify-between gap-4">
              <motion.p
                custom={5}
                initial="hidden"
                animate="visible"
                style={{ opacity: textOpacity, y: yUp }}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: (i) => ({
                    opacity: 1, y: 0,
                    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                  })
                }}
                className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase max-w-[130px] sm:max-w-[160px] md:max-w-xs leading-relaxed text-black"
              >
                CLOUD, SOFTWARE & <br /> IT OPERATIONS <br /> FOR MODERN TEAMS
              </motion.p>
              
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                custom={6}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
                style={{ opacity: textOpacity, y: yUp }}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: (i) => ({
                    opacity: 1, y: 0,
                    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                  })
                }}
                className="flex items-center gap-1 sm:gap-2 text-base sm:text-xl md:text-2xl text-[#5E0ED7] font-semibold tracking-widest whitespace-nowrap uppercase transition-colors"
              >
                LET'S TALK <motion.div whileHover={{ rotate: 45 }}><ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" /></motion.div>
              </motion.a>
            </div>

            {/* Row B */}
            <div className="flex flex-row items-end justify-between gap-3 sm:gap-4">
              <motion.div
                custom={7}
                initial="hidden"
                animate="visible"
                style={{ opacity: textOpacity, y: yUp }}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: (i) => ({
                    opacity: 1, y: 0,
                    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                  })
                }}
                className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0"
              >
                <p className="text-[9px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-left md:text-right leading-relaxed text-black/80">
                  VOLQEN DELIVERS DIGITAL SOLUTIONS THAT SUPPORT YOUR BUSINESS FROM IDEA TO SCALE.
                </p>
              </motion.div>

              <div className="flex flex-col items-end text-right">
                {["BUILT", "FOR", "GROWTH."].map((word, wordIndex) => {
                  // Determine horizontal translation based on word index
                  let xTransform = undefined;
                  if (wordIndex === 0) xTransform = xLeft;
                  if (wordIndex === 2) xTransform = xRight;

                  return (
                    <div key={word} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        style={{ 
                          opacity: textOpacity, 
                          x: xTransform,
                          fontSize: 'clamp(2.5rem, 8vw, 8rem)', 
                          lineHeight: 0.88 
                        }}
                        transition={{ 
                          delay: 0.4 + wordIndex * 0.14, 
                          duration: 0.7, 
                          ease: [0.22, 1, 0.36, 1] 
                        }}
                        className="font-bold uppercase text-black"
                      >
                        {word}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Dim Overlay that fades in as user scrolls down */}
          <motion.div 
            className="absolute inset-0 bg-black z-40 pointer-events-none rounded-b-[40px] md:rounded-b-[80px]" 
            style={{ opacity: dimOverlay }}
          />
        </motion.section>
      </div>
    </div>
  );
}
