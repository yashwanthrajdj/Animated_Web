import { Preloader } from './components/layout/Preloader';
import { HeroSection } from './components/layout/HeroSection';
import { HorizontalScroll } from './components/layout/HorizontalScroll';
import { ProjectGallery } from './components/ui/ProjectGallery';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/layout/AboutSection';
import { ServicesSection } from './components/layout/ServicesSection';
import { ContactSection } from './components/layout/ContactSection';
import { Footer } from './components/layout/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  return (
    <div className="relative w-full min-h-screen bg-base text-text-main selection:bg-accent-cyan selection:text-base font-sans">
      <Preloader />
      <CustomCursor />
      <Navbar />
      
      {/* Global Background (Clean solid color, 3D fluid/grid removed as requested) */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-base"></div>
      
      <main className="relative z-10 w-full block">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectGallery />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
