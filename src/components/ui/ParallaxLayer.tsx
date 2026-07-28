import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speed?: number; // 1 = normal scroll, < 1 = slower, > 1 = faster
}

export function ParallaxLayer({ children, className, speed = 0.5 }: ParallaxLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    // speed 0.5 means it moves 50% as fast as the scroll
    const yOffset = (1 - speed) * 100;
    
    gsap.fromTo(containerRef.current,
      { y: `${yOffset}vh` },
      {
        y: `-${yOffset}vh`,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={cn('relative w-full h-full will-change-transform', className)}>
      {children}
    </div>
  );
}
