import '@testing-library/jest-dom';
import { setProjectAnnotations } from '@storybook/react';

import * as preview from './.storybook/preview';
import { mockMatchMedia, mockResizeObserver } from './jest.utils';

// Apply the Storybook decorators (providers, store state, theme) to composed stories
setProjectAnnotations(preview);

beforeEach(() => {
  mockMatchMedia();
  mockResizeObserver();
});

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
    };
  },
  usePathname() {
    return '';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: function Image(props: any) {
    // eslint-disable-next-line @next/next/no-img-element
    return {
      type: 'img',
      props: { ...props, alt: props.alt },
    };
  },
}));

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks();
});
