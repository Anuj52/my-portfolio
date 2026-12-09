import { useEffect, useState } from 'react';
import About from './components/About';
import Approach from './components/Approach';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import OpenSource from './components/OpenSource';
import Projects from './components/projects';
import Skills from './components/Skills';

export type ThemeMode = 'warm-paper' | 'warm-ink';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'warm-ink') {
    return 'warm-ink';
  }
  return 'warm-paper';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'warm-ink') {
      root.dataset.theme = 'warm-ink';
    } else {
      delete root.dataset.theme;
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage restriction
    }
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'warm-ink' ? '#141311' : '#FAF8F4');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'warm-paper' ? 'warm-ink' : 'warm-paper'));
  };

  return (
    <div className="min-h-screen bg-canvas text-fg antialiased transition-colors duration-200">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Projects />
        <OpenSource />
        <Approach />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
