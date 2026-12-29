import { useEffect, useRef } from "react";

/** ذرات ذهبية طايرة (Canvas) — بتقف لما تخرج من الشاشة وبتتعطّل مع "تقليل الحركة" */
export default function GoldDust({ count = 36, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 768) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const weak = (navigator.hardwareConcurrency || 8) <= 4;
    const n = Math.max(8, Math.round(count * (window.innerWidth < 640 ? 0.5 : 1) * (weak ? 0.6 : 1)));
    let hidden = document.hidden;
    const onVis = () => { hidden = document.hidden; };
    document.addEventListener("visibilitychange", onVis);
    let w = 0, h = 0, raf = 0, visible = true;
    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(c);
    const P = Array.from({ length: n }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.5,
      s: Math.random() * 0.00009 + 0.00004, a: Math.random() * 6.28,
      sw: Math.random() * 0.0006 + 0.0002, o: Math.random() * 0.45 + 0.25,
    }));
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || hidden) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of P) {
        p.y -= p.s * 16;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        const x = (p.x + Math.sin(t * p.sw + p.a) * 0.02) * w, y = p.y * h, R = p.r * 4;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, `rgba(224,188,122,${p.o})`);
        g.addColorStop(1, "rgba(224,188,122,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.283); ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [count]);
  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}
