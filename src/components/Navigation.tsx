import { useEffect, useState } from 'react';
import { navigation } from '../content/site';
export default function Navigation() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const nodes = navigation.map(item => document.getElementById(item.id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, .1, .25, .5] });
    nodes.forEach(node => observer.observe(node));
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  return <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
    <a className="brand" href="#home" aria-label="Buran436 home"><span className="brand__mark">B</span><span>BURAN<span className="accent">436</span></span></a>
    <nav className="site-nav__links" aria-label="Main navigation">{navigation.map(item => <a key={item.id} className={active === item.id ? 'is-active' : ''} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}><small>{item.number}</small>{item.label}</a>)}</nav>
    <a className="nav-contact" href="https://t.me/buran436" target="_blank" rel="noreferrer">LET'S TALK <span>↗</span></a>
  </header>;
}
