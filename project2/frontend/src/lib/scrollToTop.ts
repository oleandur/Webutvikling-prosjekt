// utils/scrollToTop.ts
export function scrollToTop() {
  // Kandidater i typiske React/Router-layouts
  const candidates: (HTMLElement | Element | null)[] = [
    document.scrollingElement,           // <html> i moderne browsere
    document.documentElement,            // fallback
    document.body,                       // fallback
    document.querySelector('#root'),     // Vite/CRA root
    document.querySelector('main'),      // ofte scroller
    document.querySelector('.container') // hvis du har en wrapper med overflow
  ];

  const target = candidates.find(
    (el) => el instanceof HTMLElement && el.scrollHeight > el.clientHeight
  ) as HTMLElement | undefined;

  if (target && 'scrollTo' in target) {
    target.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    // fallback til window (fungerer hvis vinduet faktisk scroller)
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
