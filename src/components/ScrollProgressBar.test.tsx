import '../setupTests';
import React from 'react';
import { test, expect } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import ScrollProgressBar from './ScrollProgressBar';

test('renders scroll progress bar with initial width', () => {
  const { container } = render(<ScrollProgressBar />);
  const barWrapper = container.querySelector('[aria-hidden="true"]');
  expect(barWrapper).toBeTruthy();

  const bar = barWrapper?.querySelector('div');
  expect(bar).toBeTruthy();
  expect(bar?.style.width).toBe('0%');
});

test('follows the scroll position and stays between 0 and 100%', () => {
  const root = document.documentElement;
  const setMetric = (name: string, value: number) =>
    Object.defineProperty(root, name, { configurable: true, writable: true, value });

  const { container } = render(<ScrollProgressBar />);
  const bar = container.querySelector('[aria-hidden="true"] > div') as HTMLElement;

  try {
    setMetric('scrollHeight', 2000);
    setMetric('clientHeight', 1000);
    setMetric('scrollTop', 500);
    fireEvent.scroll(window);
    expect(bar.style.width).toBe('50%');

    setMetric('scrollTop', 5000);
    fireEvent.scroll(window);
    expect(bar.style.width).toBe('100%');

    // Page plus courte que la fenêtre : la barre ne bouge pas
    setMetric('scrollHeight', 1000);
    setMetric('scrollTop', 0);
    fireEvent.scroll(window);
    expect(bar.style.width).toBe('100%');
  } finally {
    ['scrollHeight', 'clientHeight', 'scrollTop'].forEach((name) => {
      delete (root as unknown as Record<string, unknown>)[name];
    });
  }
});
