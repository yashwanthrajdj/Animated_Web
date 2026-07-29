import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      infinite: false,
    });
    
    // Make lenis globally available for navbar scrolling
    (window as any).lenis = lenis;

    // Synchronize Lenis scrolling with GSAP's ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis's requestAnimationFrame to GSAP's ticker
    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);

    // Disable GSAP's lag smoothing to avoid conflicts with Lenis
    gsap.ticker.lagSmoothing(0);

    // CRITICAL: Refresh ScrollTrigger AFTER the preloader finishes (~3s)
    // The preloader covers the page for ~2.5-3s, so GSAP calculates wrong positions.
    // We refresh multiple times to catch: preloader exit, Lottie load, and font load.
    const refresh1 = setTimeout(() => ScrollTrigger.refresh(), 3000);  // After preloader
    const refresh2 = setTimeout(() => ScrollTrigger.refresh(), 4500);  // After Lottie loads
    
    // Also refresh when the browser reports all assets loaded
    const onLoad = () => {
      setTimeout(() => ScrollTrigger.refresh(), 500);
    };
    window.addEventListener('load', onLoad);

    return () => {
      clearTimeout(refresh1);
      clearTimeout(refresh2);
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);
}
