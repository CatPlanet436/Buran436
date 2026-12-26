import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CrimsonCore from '../components/CrimsonCore';
gsap.registerPlugin(ScrollTrigger);
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero__eyebrow', { y: 18, autoAlpha: 0, duration: .7 })
      .from('.hero__title-line', { yPercent: 110, duration: 1.05, stagger: .08 }, '-=.35')
      .from('.hero__slogan, .hero__description, .hero__identity, .hero__actions', { y: 22, autoAlpha: 0, duration: .7, stagger: .12 }, '-=.55')
      .from('.hero__meta, .scroll-cue', { autoAlpha: 0, duration: .8 }, '-=.4');
    gsap.to('.hero-grid', { yPercent: 15, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 } });
    return () => { tl.kill(); gsap.killTweensOf('.hero-grid'); ScrollTrigger.getAll().filter(trigger => trigger.trigger === document.querySelector('#home')).forEach(trigger => trigger.kill()); };
  }, []);
  return <section className="hero" id="home" ref={root}>
    <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
    <div className="hero__meta mono"><span>IDENTITY / 001</span><span>INDEPENDENTLY EXPLORING TECHNOLOGY</span></div>
    <div className="hero__copy">
      <p className="hero__eyebrow eyebrow"><i /> INTO IT SINCE AGE 9</p>
      <h1 className="hero__title"><span className="hero__title-line">BURAN<span className="hero__number">436</span><b>.</b></span></h1>
      <h2 className="hero__slogan">Beyond the surface.<br /><span>Into the system.</span></h2>
      <p className="hero__description">Exploring technology. Understanding systems.<br />Building ideas into reality.</p>
      <p className="hero__identity mono">TECHNICAL MIND <b>·</b> FULL-STACK ENTHUSIAST <b>·</b> INDEPENDENT TECHNOLOGIST</p>
      <div className="hero__actions"><a className="button button--primary" href="#arsenal">Explore My Arsenal <ArrowUpRight size={16} /></a><a className="button button--quiet" href="#contact">Get in Touch <ArrowUpRight size={16} /></a></div>
    </div>
    <CrimsonCore />
    <a className="scroll-cue mono" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-cue__rail" aria-hidden="true"><span className="scroll-cue__point" /></span></a>
    <span className="hero__index mono">01 — 06</span>
  </section>;
}
