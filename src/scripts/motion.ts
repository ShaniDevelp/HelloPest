import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
document.documentElement.classList.add('motion-ready');
const rtl = document.documentElement.dir === 'rtl';
const start = rtl ? 'right' : 'left';
const end = rtl ? 'left' : 'right';

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set('[data-reveal], [data-split], [data-msg]', { opacity: 1, y: 0, clearProps: 'transform' });
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // ---- Headline split reveal (line-masked words) ----
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'pb-[0.06em]' });
    gsap.set(el, { opacity: 1 });
    gsap.from(split.words, {
      yPercent: 110,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.045,
      delay: el.dataset.split === 'hero' ? 0.1 : 0,
      scrollTrigger: el.dataset.split === 'hero' ? undefined : { trigger: el, start: 'top 85%', once: true },
    });
  });

  // ---- Underline doodles draw in ----
  document.querySelectorAll<SVGPathElement>('[data-draw]').forEach((path) => {
    const len = path.getTotalLength();
    gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: 'power3.inOut', delay: 0.7 });
  });

  // ---- Generic scroll reveals ----
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  // ---- Number counters ----
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count!.replace(/,/g, ''));
    const decimals = (el.dataset.count!.split('.')[1] || '').length;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = obj.v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })),
    });
  });

  // ---- Progress line (how-it-works) ----
  document.querySelectorAll<HTMLElement>('[data-line]').forEach((line) => {
    gsap.fromTo(line, { scaleX: 0 }, {
      scaleX: 1, ease: 'none', transformOrigin: `${start} center`,
      scrollTrigger: { trigger: line.parentElement, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
    });
  });

  // ---- Parallax decorations ----
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: parseFloat(el.dataset.parallax || '-20'), ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // ---- Hero chat conversation ----
  const chat = document.querySelector<HTMLElement>('[data-chat]');
  if (chat) {
    const msgs = chat.querySelectorAll<HTMLElement>('[data-msg]');
    const typing = chat.querySelector<HTMLElement>('[data-typing]');
    gsap.set(msgs, { display: 'none' });
    const tl = gsap.timeline({ delay: 0.5 });
    msgs.forEach((m, i) => {
      const incoming = m.dataset.msg === 'in';
      if (incoming && typing) {
        tl.call(() => m.before(typing))
          .set(typing, { display: 'flex' })
          .fromTo(typing, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25 })
          .to({}, { duration: 0.85 })
          .set(typing, { display: 'none' });
      } else if (i > 0) {
        tl.to({}, { duration: 0.6 });
      }
      tl.set(m, { display: m.classList.contains('flex') ? 'flex' : 'block' })
        .fromTo(m, { opacity: 0, y: 14, scale: 0.96, transformOrigin: incoming ? `${start} bottom` : `${end} bottom` },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' });
    });
  }

  // ---- Magnetic buttons (fine pointers only) ----
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
});

// ---- Header: hide on scroll down, show on scroll up (all users; no motion needed to be useful) ----
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  ScrollTrigger.create({
    start: 'top -120',
    onUpdate: (self) => header.classList.toggle('-translate-y-full', self.direction === 1 && self.scroll() > 400),
    onToggle: (self) => header.classList.toggle('is-scrolled', self.isActive),
  });
}
