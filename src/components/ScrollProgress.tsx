import { useEffect, useRef } from 'react';
export default function ScrollProgress() {
  const barRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const max = document.documentElement.scrollHeight - window.innerHeight; if (barRef.current) barRef.current.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`; }); };
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><i ref={barRef} /></div>;
}
