import { useEffect, useRef } from 'react';

type BubbleState = 'alive' | 'burst' | 'waiting' | 'grow';
type Droplet = { angle: number; speed: number; radius: number };
type Bubble = { x: number; y: number; radius: number; baseRadius: number; speed: number; alpha: number; fillAlpha: number; phase: number; state: BubbleState; changedAt: number; respawnAt: number; droplets: Droplet[] };

export const BUBBLE_CONFIG = {
  desktop: { count: 7, minDiameter: 30, maxDiameter: 110 },
  mobile: { count: 4, minDiameter: 24, maxDiameter: 70, breakpoint: 760 },
  opacity: { min: 0.25, max: 0.45 },
  fillOpacity: { min: 0.12, max: 0.22 },
  driftSpeedPxPerSecond: { min: 5, max: 12 },
  wobblePhasePerFrame: 0.005,
  wobblePixelsPerFrame: 0.07,
  respawnDelayMs: { min: 3000, max: 5500 },
  automaticPopDelayMs: { min: 15000, max: 25000 },
  popDurationMs: 320,
  popFlashRatio: 0.14,
  popDroplets: { min: 4, max: 6 },
  growDurationMs: 850,
  dprCap: 2,
} as const;
const PALETTE = ['#E8C8DC', '#DED5F2', '#F0D8CE'];

const random = (min: number, max: number) => min + Math.random() * (max - min);
const interactiveTarget = (target: EventTarget | null) => target instanceof Element && Boolean(target.closest('a,button,input,textarea,select,[role="button"],.clay,.project,.robot-guide,.guide-bubble,.guide-menu,.palette'));

export function BubbleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{ bubbles: Bubble[]; width: number; height: number; dpr: number; reduce: boolean; visible: boolean; hidden: boolean; frame: number; last: number; nextAuto: number; hovered: number }>({ bubbles: [], width: 0, height: 0, dpr: 1, reduce: false, visible: false, hidden: document.hidden, frame: 0, last: 0, nextAuto: 0, hovered: -1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const state = stateRef.current;
    const marginX = (width: number, radius: number) => {
      if (Math.random() < .5) return random(radius, Math.max(radius, Math.min(width - radius, width * .18)));
      const start = Math.min(width - radius, Math.max(radius, width * .82));
      return random(start, Math.max(start, width - radius));
    };
    const makeBubble = (width: number, height: number, y = random(0, height)): Bubble => {
      const config = window.innerWidth < BUBBLE_CONFIG.mobile.breakpoint ? BUBBLE_CONFIG.mobile : BUBBLE_CONFIG.desktop;
      const radius = random(config.minDiameter / 2, config.maxDiameter / 2);
      return { x: marginX(width, radius), y, radius, baseRadius: radius, speed: random(BUBBLE_CONFIG.driftSpeedPxPerSecond.min, BUBBLE_CONFIG.driftSpeedPxPerSecond.max), alpha: random(BUBBLE_CONFIG.opacity.min, BUBBLE_CONFIG.opacity.max), fillAlpha: random(BUBBLE_CONFIG.fillOpacity.min, BUBBLE_CONFIG.fillOpacity.max), phase: random(0, Math.PI * 2), state: 'alive', changedAt: 0, respawnAt: 0, droplets: [] };
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      state.width = Math.max(1, Math.round(rect.width));
      state.height = Math.max(1, Math.round(rect.height));
      state.dpr = Math.min(window.devicePixelRatio || 1, BUBBLE_CONFIG.dprCap);
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      context.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      const config = window.innerWidth < BUBBLE_CONFIG.mobile.breakpoint ? BUBBLE_CONFIG.mobile : BUBBLE_CONFIG.desktop;
      state.bubbles = Array.from({ length: config.count }, (_, index) => makeBubble(state.width, state.height, index < Math.min(5, config.count) ? random(12, Math.max(13, state.height - 12)) : random(0, state.height)));
      draw(performance.now());
      if (!state.reduce) start();
    };
    const pop = (bubble: Bubble, now: number) => {
      if (state.reduce || bubble.state !== 'alive') return;
      bubble.state = 'burst'; bubble.changedAt = now;
      bubble.droplets = Array.from({ length: Math.floor(random(BUBBLE_CONFIG.popDroplets.min, BUBBLE_CONFIG.popDroplets.max + 1)) }, () => ({ angle: random(0, Math.PI * 2), speed: random(18, 55), radius: random(.7, 1.7) }));
    };
    const drawBubble = (bubble: Bubble, now: number) => {
      const ctx = context;
      if (bubble.state === 'waiting') {
        if (now >= bubble.respawnAt) {
          bubble.state = 'grow'; bubble.changedAt = now; bubble.radius = bubble.baseRadius * .68;
          bubble.x = marginX(state.width, bubble.baseRadius);
          bubble.y = state.height + bubble.baseRadius;
        } else return;
      }
      if (bubble.state === 'grow') {
          const t = Math.min(1, (now - bubble.changedAt) / BUBBLE_CONFIG.growDurationMs);
        const eased = 1 - (1 - t) ** 3;
        bubble.radius = bubble.baseRadius * (.68 + .32 * eased);
        bubble.y -= bubble.speed * .016;
        if (t >= 1) bubble.state = 'alive';
      } else if (bubble.state === 'alive' && !state.reduce) {
        bubble.y -= bubble.speed * .016;
        bubble.phase += BUBBLE_CONFIG.wobblePhasePerFrame;
        bubble.x += Math.sin(bubble.phase) * BUBBLE_CONFIG.wobblePixelsPerFrame;
        if (bubble.y < -bubble.radius * 1.5) { bubble.y = state.height + bubble.radius; bubble.x = marginX(state.width, bubble.radius); }
      }
      if (bubble.state === 'burst') {
        const t = Math.min(1, (now - bubble.changedAt) / BUBBLE_CONFIG.popDurationMs);
        if (t < BUBBLE_CONFIG.popFlashRatio) {
          const swell = 1 + .04 * Math.sin((t / BUBBLE_CONFIG.popFlashRatio) * Math.PI / 2);
          drawGlass(bubble, swell, 1 - t * 1.8);
          ctx.beginPath(); ctx.arc(bubble.x, bubble.y, bubble.radius * 1.08, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,243,248,${.08 * (1 - t / BUBBLE_CONFIG.popFlashRatio)})`; ctx.fill();
        } else {
          const burstT = (t - BUBBLE_CONFIG.popFlashRatio) / (1 - BUBBLE_CONFIG.popFlashRatio);
          ctx.beginPath(); ctx.arc(bubble.x, bubble.y, bubble.radius * (1.04 + burstT * .85), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(232,200,220,${.32 * (1 - burstT)})`; ctx.lineWidth = Math.max(.6, 1.1 * (1 - burstT)); ctx.stroke();
          for (const [index, drop] of bubble.droplets.entries()) {
            const distance = drop.speed * burstT;
            ctx.beginPath(); ctx.arc(bubble.x + Math.cos(drop.angle) * distance, bubble.y + Math.sin(drop.angle) * distance, drop.radius * (1 - burstT * .45), 0, Math.PI * 2);
          const color = PALETTE[index % PALETTE.length]; ctx.fillStyle = `${color}${Math.round(120 * (1 - burstT)).toString(16).padStart(2, '0')}`; ctx.fill();
          }
        }
        if (t >= 1) { bubble.state = 'waiting'; bubble.respawnAt = now + random(BUBBLE_CONFIG.respawnDelayMs.min, BUBBLE_CONFIG.respawnDelayMs.max); }
        return;
      }
      drawGlass(bubble, 1 + Math.sin(bubble.phase * 1.8) * .012, bubble.alpha);
    };
    const drawGlass = (bubble: Bubble, scale: number, opacity: number) => {
      const ctx = context;
      const r = bubble.radius * scale;
      const fill = ctx.createRadialGradient(bubble.x - r * .3, bubble.y - r * .34, r * .04, bubble.x, bubble.y, r);
      fill.addColorStop(0, `rgba(255,247,251,${bubble.fillAlpha * opacity})`);
      fill.addColorStop(.48, `rgba(230,210,235,${bubble.fillAlpha * .82 * opacity})`);
      fill.addColorStop(1, `rgba(200,185,222,${bubble.fillAlpha * .55 * opacity})`);
      ctx.save(); ctx.filter = 'blur(.7px)'; ctx.shadowColor = `rgba(185,167,255,${.08 * opacity})`; ctx.shadowBlur = Math.max(3, r * .12);
      ctx.beginPath(); ctx.arc(bubble.x, bubble.y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = `rgba(255,250,253,${.35 * opacity})`; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.filter = 'blur(.5px)'; ctx.beginPath(); ctx.ellipse(bubble.x - r * .31, bubble.y - r * .34, r * .11, r * .045, -.5, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,255,255,${.22 * opacity})`; ctx.fill(); ctx.restore();
    };
    const draw = (now: number) => {
      context.clearRect(0, 0, state.width, state.height);
      for (const bubble of state.bubbles) drawBubble(bubble, now);
    };
    const tick = (now: number) => {
      state.frame = 0;
      if (!state.visible || state.hidden) return;
      if (state.last && now - state.last < 16) { state.frame = requestAnimationFrame(tick); return; }
      state.last = now;
      if (!state.reduce) {
        if (now >= state.nextAuto) {
          const alive = state.bubbles.filter((bubble) => bubble.state === 'alive');
          if (alive.length) pop(alive[Math.floor(Math.random() * alive.length)], now);
          state.nextAuto = now + random(BUBBLE_CONFIG.automaticPopDelayMs.min, BUBBLE_CONFIG.automaticPopDelayMs.max);
        }
      }
      draw(now);
      if (!state.reduce) state.frame = requestAnimationFrame(tick);
    };
    function start() {
      if (state.frame || state.hidden || !state.visible || state.reduce) return;
      state.nextAuto = state.nextAuto || performance.now() + random(BUBBLE_CONFIG.automaticPopDelayMs.min, BUBBLE_CONFIG.automaticPopDelayMs.max);
      state.frame = requestAnimationFrame(tick);
    }
    const stop = () => { if (state.frame) cancelAnimationFrame(state.frame); state.frame = 0; };
    const hit = (event: PointerEvent) => {
      if (state.reduce || interactiveTarget(event.target)) return -1;
      for (let i = state.bubbles.length - 1; i >= 0; i--) {
        const bubble = state.bubbles[i];
        if (bubble.state === 'alive' && (event.clientX - bubble.x) ** 2 + (event.clientY - bubble.y) ** 2 <= bubble.radius ** 2) return i;
      }
      return -1;
    };
    let lastHover = -1;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const index = hit(event);
      if (index >= 0 && index !== lastHover) { pop(state.bubbles[index], performance.now()); start(); }
      lastHover = index;
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      const index = hit(event);
      if (index >= 0) { pop(state.bubbles[index], performance.now()); start(); }
    };
    const onVisibility = () => { state.hidden = document.hidden; if (state.hidden) stop(); else start(); };
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => { state.reduce = media.matches; if (state.reduce) { stop(); draw(performance.now()); } else start(); };
    const observer = new IntersectionObserver((entries) => {
      state.visible = entries.some((entry) => entry.isIntersecting);
      if (state.visible) { draw(performance.now()); start(); } else stop();
    });
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    media.addEventListener('change', onMotion);
    state.reduce = media.matches;
    state.hidden = document.hidden;
    resize();
    return () => {
      stop(); observer.disconnect();
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('visibilitychange', onVisibility); media.removeEventListener('change', onMotion);
    };
  }, []);

  return <canvas ref={canvasRef} className="bubble-canvas" aria-hidden="true" />;
}
