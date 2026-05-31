import React, { useState } from 'react';
import VerticalName from './components/VerticalName';
import PillNav from './components/PillNav/PillNav';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import FlowingMenu from './components/FlowingMenu/FlowingMenu';
import Particles from './components/Particles/Particles';

function App() {
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  const appStyles = isHeroHovered ? {
    '--color-accent': '#00e5ff', // Cyan
    '--color-accent-hover': '#33ebff', // Lighter Cyan
  } : {};

  return (
    <div
      className="bg-[#0e0e0e] min-h-screen text-white font-sans selection:bg-accent selection:text-white transition-colors duration-500 ease-in-out"
      style={appStyles}
    >
      <CustomCursor />
      <VerticalName />
      <PillNav
        pillColor="rgba(14, 14, 14, 0.8)"
        baseColor="#ffffff"
        items={[
          { label: 'Home', href: '#' },
          { label: 'Projects', href: '#portfolio' },
          { label: 'About Me', href: '#about' },
          { label: 'Contact', href: '#contact' },
          { label: 'Resume', href: '/resume.pdf' }, // Assuming resume.pdf will be added later
          { label: 'Testimonials', href: '#testimonials' }
        ]}
      />
      <Particles
        particleColors={['#ffffff', '#ffffff']}
        particleCount={200}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={100}
        moveParticlesOnHover={true}
        alphaParticles={false}
        disableRotation={false}
        className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
      />
      <main className="relative z-10">
        <Hero setIsHeroHovered={setIsHeroHovered} />

        <div className="py-20">
          <FlowingMenu
            items={[
              { text: 'Creative', link: '#', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop' },
              { text: 'Developer', link: '#', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop' },
              { text: 'Designer', link: '#', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop' }
            ]}
          />
        </div>

        <About />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
