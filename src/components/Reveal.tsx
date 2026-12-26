import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
interface Props { children: ReactNode; className?: string; delay?: number; y?: number }
export default function Reveal({ children, className = '', delay = 0, y = 24 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current; if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => { gsap.fromTo(node, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: .85, delay, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 88%', once: true } }); }, node);
    return () => ctx.revert();
  }, [delay, y]);
  return <div ref={ref} className={className}>{children}</div>;
}
