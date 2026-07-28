import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export function TextReveal({ text, className }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.word-inner');
    
    gsap.fromTo(elements, 
      { y: '120%', rotateZ: 4 },
      {
        y: '0%', 
        rotateZ: 0,
        duration: 1.2,
        stagger: 0.04,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 95%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={cn('flex flex-wrap gap-x-[0.3em] gap-y-[0.05em]', className)}>
      {words.map((word, wordIdx) => (
        <div key={wordIdx} className="overflow-hidden inline-flex py-1">
          <span className="word-inner inline-block transform will-change-transform origin-bottom-left">
            {word}
          </span>
        </div>
      ))}
    </div>
  );
}
