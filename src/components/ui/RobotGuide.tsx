import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';

type Point = { x: number; y: number };
type Placement = { left: number; top: number };
type RobotGuideProps = { visible: boolean; onVisibleChange: (visible: boolean) => void };

const GUIDE_POSITION_KEY = 'portfolio-guide-position';
const EDGE_MARGIN = 8;
const CLICK_DRAG_THRESHOLD = 6;
const KEY_NUDGE = 16;
const KEY_NUDGE_SHIFT = 48;
const sectionLines: Record<string, string> = {
  hero: "Hi, I'm Bhoomi's assistant. Explore the work below.",
  about: 'A quick intro: final-year AI & ML, 8.83/10 average.',
  work: 'These are the projects. Click one for the full case study.',
  gallery: 'More experiments, from retail analytics to NLP.',
  pipeline: 'This is the ML workflow I follow, step by step.',
  skills: 'Hover a node to see its group of skills.',
  experience: 'Two internships: AI/ML at Labmentix, design at InAmigos.',
  education: 'B.E. in AI & ML at Lokmanya Tilak College of Engineering.',
  certificates: 'Certificates in data analytics, generative AI, Python programming and web development.',
  contact: "Let's talk. Email or LinkedIn works best.",
};
const orderedSections = Object.keys(sectionLines);

function robotDimensions() {
  if (window.innerWidth < 480) return { width: 84, height: 88 };
  if (window.innerWidth <= 1100) return { width: 100, height: 106 };
  return { width: 120, height: 126 };
}
function clampPoint(point: Point): Point {
  const { width, height } = robotDimensions();
  return {
    x: Math.max(EDGE_MARGIN, Math.min(window.innerWidth - width - EDGE_MARGIN, point.x)),
    y: Math.max(EDGE_MARGIN, Math.min(window.innerHeight - height - EDGE_MARGIN, point.y)),
  };
}
function homePoint(): Point {
  const { width, height } = robotDimensions();
  return { x: Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN), y: Math.max(EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN) };
}
function readPosition(): Point {
  try {
    const raw = localStorage.getItem(GUIDE_POSITION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Point;
      if (Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) return clampPoint(parsed);
    }
  } catch { /* Storage may be disabled. */ }
  return homePoint();
}
function savePosition(point: Point) {
  try { localStorage.setItem(GUIDE_POSITION_KEY, JSON.stringify(point)); } catch { /* Storage may be disabled. */ }
}
export function RobotGuide({ visible, onVisibleChange }: RobotGuideProps) {
  const [initial] = useState(readPosition);
  const x = useMotionValue(initial.x);
  const y = useMotionValue(initial.y);
  const [section, setSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [bubble, setBubble] = useState(sectionLines.hero);
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [settling, setSettling] = useState(false);
  const [bubblePlacement, setBubblePlacement] = useState<Placement>({ left: 8, top: 8 });
  const [menuPlacement, setMenuPlacement] = useState<Placement>({ left: 8, top: 8 });
  const rootRef = useRef<HTMLElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const settleRef = useRef<number | undefined>(undefined);
  const sectionRef = useRef(section);
  const pointerRef = useRef<{ id: number; startX: number; startY: number; originX: number; originY: number; moved: boolean; minimized: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const lastTapRef = useRef(0);

  const currentPoint = () => ({ x: x.get(), y: y.get() });
  const persistPoint = () => savePosition(clampPoint(currentPoint()));
  const isReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const nodes = orderedSections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const ratios = new Map<string, number>();
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
      const next = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0];
      if (next && next[1] > 0 && next[0] !== sectionRef.current) {
        sectionRef.current = next[0];
        setSection(next[0]);
      }
    }, { rootMargin: '-12% 0px -34% 0px', threshold: [0, .15, .35, .6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setBubble(sectionLines[section] ?? sectionLines.hero);
    setBubbleVisible(!dragging);
    setMenuOpen(false);
    window.clearTimeout(timerRef.current);
    if (!dragging) timerRef.current = window.setTimeout(() => setBubbleVisible(false), 4000);
    return () => window.clearTimeout(timerRef.current);
  }, [section, dragging]);

  useEffect(() => {
    const resize = () => {
      const safe = clampPoint(currentPoint());
      x.set(safe.x); y.set(safe.y); savePosition(safe);
      if (window.innerWidth < 480) setMobileExpanded(false);
    };
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    return () => { window.removeEventListener('resize', resize); window.removeEventListener('orientationchange', resize); };
  }, [x, y]);

  const findPlacement = (node: HTMLElement): Placement | null => {
    const rect = node.getBoundingClientRect();
    const guide = rootRef.current?.getBoundingClientRect();
    if (!guide) return null;
    const gap = 12;
    const centeredX = guide.left + guide.width / 2 - rect.width / 2;
    const centeredY = guide.top + guide.height / 2 - rect.height / 2;
    const candidates = [
      { left: guide.right + gap, top: centeredY },
      { left: guide.left - rect.width - gap, top: centeredY },
      { left: centeredX, top: guide.top - rect.height - gap },
      { left: centeredX, top: guide.bottom + gap },
    ];
    const important = [...document.querySelectorAll<HTMLElement>('h1,h2,h3,p,a,button,img,.hero-portrait,.about-photos,.contact-portrait')]
      .filter((item) => !item.closest('.robot-guide') && item.getClientRects().length > 0);
    for (const candidate of candidates) {
      const inside = candidate.left >= EDGE_MARGIN && candidate.top >= EDGE_MARGIN && candidate.left + rect.width <= window.innerWidth - EDGE_MARGIN && candidate.top + rect.height <= window.innerHeight - EDGE_MARGIN;
      if (!inside) continue;
      const overlaps = important.some((item) => {
        const box = item.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && box.left < candidate.left + rect.width && box.right > candidate.left && box.top < candidate.top + rect.height && box.bottom > candidate.top;
      });
      if (!overlaps) return candidate;
    }
    return null;
  };

  useEffect(() => {
    const schedule = () => requestAnimationFrame(() => {
      if (bubbleVisible && !menuOpen && bubbleRef.current) {
        const next = findPlacement(bubbleRef.current);
        if (next) setBubblePlacement(next); else setBubbleVisible(false);
      }
      if (menuOpen && menuRef.current) {
        const next = findPlacement(menuRef.current);
        if (next) setMenuPlacement(next); else setMenuOpen(false);
      }
    });
    const frame = schedule();
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', schedule); };
  }, [bubbleVisible, menuOpen, bubble, section]);

  useEffect(() => {
    const react = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.hero .button,.contact .button')) rootRef.current?.classList.add('guide-happy');
    };
    const calm = () => rootRef.current?.classList.remove('guide-happy');
    document.addEventListener('pointerover', react);
    document.addEventListener('pointerout', calm);
    return () => { document.removeEventListener('pointerover', react); document.removeEventListener('pointerout', calm); };
  }, []);

  useEffect(() => {
    const reset = () => {
      setMenuOpen(false); setBubbleVisible(false);
      const target = homePoint();
      if (isReducedMotion()) { x.set(target.x); y.set(target.y); savePosition(target); return; }
      animate(x, target.x, { type: 'spring', stiffness: 190, damping: 22 });
      animate(y, target.y, { type: 'spring', stiffness: 190, damping: 22, onComplete: () => savePosition(target) });
    };
    window.addEventListener('portfolio-guide-reset', reset);
    return () => window.removeEventListener('portfolio-guide-reset', reset);
  }, [x, y]);

  const scrollToIndex = (index: number) => {
    const available = orderedSections.filter((id) => document.getElementById(id));
    document.getElementById(available[index])?.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth' });
    setMenuOpen(false);
  };
  const availableSections = orderedSections.filter((id) => document.getElementById(id));
  const sectionIndex = Math.max(0, availableSections.indexOf(section));

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (!(event.target as HTMLElement).closest('.guide-toggle,.robot-guide-minimized')) return;
    const target = event.target as HTMLElement;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerRef.current = { id: event.pointerId, startX: event.clientX, startY: event.clientY, originX: x.get(), originY: y.get(), moved: false, minimized: Boolean(target.closest('.robot-guide-minimized')) };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const pointer = pointerRef.current;
    if (pointer && pointer.id === event.pointerId) {
      const dx = event.clientX - pointer.startX;
      const dy = event.clientY - pointer.startY;
      if (!pointer.moved && Math.hypot(dx, dy) >= CLICK_DRAG_THRESHOLD) {
        pointer.moved = true; setDragging(true); setMenuOpen(false); setBubbleVisible(false); setSettling(false);
      }
      if (pointer.moved) {
        rootRef.current?.style.setProperty('--guide-tilt', `${Math.max(-8, Math.min(8, dx * .12))}deg`);
        const safe = clampPoint({ x: pointer.originX + dx, y: pointer.originY + dy });
        x.set(safe.x); y.set(safe.y);
      }
      return;
    }
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect) {
      rootRef.current?.style.setProperty('--look-x', `${Math.max(-2, Math.min(2, (event.clientX - rect.left - rect.width / 2) / rect.width * 8))}px`);
      rootRef.current?.style.setProperty('--look-y', `${Math.max(-2, Math.min(2, (event.clientY - rect.top - rect.height / 2) / rect.height * 7))}px`);
    }
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    if (pointer.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
      setDragging(false); setSettling(true);
      rootRef.current?.style.setProperty('--guide-tilt', '0deg');
      window.clearTimeout(settleRef.current);
      settleRef.current = window.setTimeout(() => setSettling(false), 480);
      persistPoint();
    } else {
      const now = performance.now();
      if (lastTapRef.current && now - lastTapRef.current < 360) {
        lastTapRef.current = 0;
        setMenuOpen(false);
        window.dispatchEvent(new Event('portfolio-guide-reset'));
      } else {
        lastTapRef.current = now;
        if (pointer.minimized) { onVisibleChange(true); setMobileExpanded(true); }
        else { if (window.innerWidth < 480) setMobileExpanded(true); setMenuOpen((open) => !open); setBubbleVisible(false); }
      }
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
    pointerRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const onPointerCancel = () => { pointerRef.current = null; setDragging(false); };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') { setMenuOpen(false); return; }
    if (!event.target || !(event.target as HTMLElement).closest('.guide-toggle,.robot-guide-minimized')) return;
    const delta = event.shiftKey ? KEY_NUDGE_SHIFT : KEY_NUDGE;
    const moves: Record<string, Point> = { ArrowLeft: { x: -delta, y: 0 }, ArrowRight: { x: delta, y: 0 }, ArrowUp: { x: 0, y: -delta }, ArrowDown: { x: 0, y: delta } };
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      const safe = clampPoint({ x: x.get() + move.x, y: y.get() + move.y });
      x.set(safe.x); y.set(safe.y); savePosition(safe);
    }
  };
  const clickRobot = () => {
    if (suppressClickRef.current) { suppressClickRef.current = false; return; }
    if (window.innerWidth < 480) setMobileExpanded(true);
    setMenuOpen((open) => !open); setBubbleVisible(false);
  };
  const resetPosition = () => {
    setMenuOpen(false); setBubbleVisible(false);
    const target = homePoint();
    if (isReducedMotion()) { x.set(target.x); y.set(target.y); savePosition(target); }
    else {
      animate(x, target.x, { type: 'spring', stiffness: 190, damping: 22 });
      animate(y, target.y, { type: 'spring', stiffness: 190, damping: 22, onComplete: () => savePosition(target) });
    }
  };
  const compact = window.matchMedia('(max-width: 479px)').matches && !mobileExpanded;

  return <motion.aside ref={rootRef} className={`robot-guide pose-${section} ${dragging ? 'is-dragging' : ''} ${settling ? 'is-settling' : ''} ${compact ? 'is-compact' : ''}`} aria-label="Portfolio guide" style={{ x, y }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel} onKeyDown={onKeyDown}>
    {!visible ? <button className="robot-guide-minimized glass" aria-label="Show portfolio guide" onClick={() => { onVisibleChange(true); setMobileExpanded(true); }} onDoubleClick={resetPosition} /> : <>
      {!menuOpen && !compact && <div ref={bubbleRef} className={`guide-bubble glass ${bubbleVisible ? 'is-visible' : ''}`} style={{ left: bubblePlacement.left, top: bubblePlacement.top }}><span aria-live="polite">{bubble}</span></div>}
      {menuOpen && <div ref={menuRef} className="guide-menu glass" role="group" aria-label="Guide actions" style={{ left: menuPlacement.left, top: menuPlacement.top }}>
        <button onClick={() => scrollToIndex(Math.min(sectionIndex + 1, availableSections.length - 1))}>Next section</button>
        <button onClick={() => scrollToIndex(0)}>Back to top</button>
        <button onClick={() => { onVisibleChange(false); setMenuOpen(false); }}>Hide guide</button>
        <button onClick={resetPosition}>Reset position</button>
      </div>}
      <button className="guide-toggle" aria-label="Portfolio guide" aria-expanded={menuOpen} onClick={clickRobot} onDoubleClick={resetPosition}>
        <span className="guide-art" aria-hidden="true"><svg viewBox="0 0 180 190"><defs><linearGradient id="guideBody" x2=".9" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#fbc7df"/></linearGradient><linearGradient id="guideGlass" x2="1" y2="1"><stop stopColor="#c8b6ff"/><stop offset="1" stopColor="#ff6fa9"/></linearGradient></defs><ellipse cx="91" cy="174" rx="51" ry="9" fill="#7a4a6b" opacity=".18"/><path d="M89 35V19m0 0q-5-13 8-12" fill="none" stroke="#7a4a6b" strokeWidth="6" strokeLinecap="round"/><circle cx="100" cy="8" r="8" fill="#ff6fa9"/><rect x="40" y="34" width="100" height="78" rx="28" fill="url(#guideBody)" stroke="#fff" strokeWidth="4"/><rect x="48" y="45" width="84" height="54" rx="22" fill="url(#guideGlass)"/><g className="guide-eyes"><circle cx="75" cy="72" r="8" fill="#3a1230"/><circle cx="106" cy="72" r="8" fill="#3a1230"/><circle cx="77" cy="69" r="2.5" fill="#fff"/><circle cx="108" cy="69" r="2.5" fill="#fff"/></g><path className="guide-mouth" d={dragging ? 'M78 91q13-14 26 0' : 'M79 88q12 10 24 0'} fill="none" stroke="#3a1230" strokeWidth="3" strokeLinecap="round"/><rect x="57" y="112" width="68" height="48" rx="18" fill="url(#guideBody)" stroke="#fff" strokeWidth="4"/><circle cx="91" cy="135" r="9" fill="#f0508f"/><path className="guide-arm guide-arm-left" d="M56 122Q31 115 23 135" fill="none" stroke="#fbc7df" strokeWidth="13" strokeLinecap="round"/><path className="guide-arm guide-arm-right" d="M126 122q25-9 32 12" fill="none" stroke="#fbc7df" strokeWidth="13" strokeLinecap="round"/><circle cx="22" cy="137" r="9" fill="#fff"/><circle cx="158" cy="136" r="9" fill="#fff"/><path className="guide-document" d="M144 111h19v25h-19z" fill="#fff3f8" stroke="#a98da7" strokeWidth="2"/><path d="M73 158l-4 12m42-12 4 12" stroke="#7a4a6b" strokeWidth="8" strokeLinecap="round"/></svg></span>
      </button>
    </>}
  </motion.aside>;
}
