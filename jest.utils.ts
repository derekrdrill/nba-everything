/** jsdom has no matchMedia; this stub answers every media query with `matches`. */
const mockMatchMedia = (matches = false) => {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
};

/** jsdom has no ResizeObserver, which Recharts' ResponsiveContainer needs to mount. */
const mockResizeObserver = () => {
  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    disconnect: jest.fn(),
    observe: jest.fn(),
    unobserve: jest.fn(),
  }));
};

export { mockMatchMedia, mockResizeObserver };
