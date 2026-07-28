import { useRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function MagneticButton({ children, className, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);

    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = `translate(0px, 0px)`;
  };

  return (
    <button
      ref={ref}
      className={cn(
        'relative flex items-center justify-center rounded-full px-8 py-4 transition-transform duration-300 ease-out',
        'bg-transparent border border-white/20 hover:border-nebula text-white',
        'overflow-hidden group',
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-nebula/30 to-plasma/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md pointer-events-none" />
      <span className="relative z-10 pointer-events-none tracking-widest uppercase text-sm font-semibold">
        {children}
      </span>
    </button>
  );
}
