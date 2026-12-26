import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './components/Loader';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';
import About from './sections/About';
import Arsenal from './sections/Arsenal';
import Exploring from './sections/Exploring';
import Evolving from './sections/Evolving';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
gsap.registerPlugin(ScrollTrigger);
export default function App() {
  useEffect(() => { document.documentElement.classList.add('app-ready'); return () => { ScrollTrigger.getAll().forEach(trigger => trigger.kill()); }; }, []);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Loader /><ScrollProgress /><Navigation /><main id="main-content"><Hero /><About /><Arsenal /><Exploring /><Evolving /><Contact /></main><Footer /></>;
}
