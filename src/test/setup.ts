import '@testing-library/jest-dom/vitest';

// jsdom doesn't implement matchMedia; useReducedMotion() (and any future
// prefers-reduced-motion checks) would throw without this.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
