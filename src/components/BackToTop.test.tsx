import '../setupTests';
import React from 'react';
import { test, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import BackToTop from './BackToTop';
import { LanguageProvider } from '../context/LanguageContext';

test('renders back to top button with accessibility label', () => {
  render(<BackToTop />);
  const button = screen.getByRole('button', { name: /Retourner en haut de la page/i });
  expect(button).toBeTruthy();
});

test('scrolls to top when clicked', () => {
  const scrollToSpy = vi.fn();
  window.scrollTo = scrollToSpy;

  render(<BackToTop />);
  const button = screen.getByRole('button', { name: /Retourner en haut de la page/i });
  fireEvent.click(button);

  expect(scrollToSpy).toHaveBeenCalledWith({
    top: 0,
    behavior: 'smooth',
  });
});

test('appears after scrolling down 350px and hides again near the top', () => {
  render(<BackToTop />);
  const button = screen.getByRole('button', { name: /Retourner en haut de la page/i });
  const setScrollY = (value: number) =>
    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value });

  try {
    setScrollY(400);
    fireEvent.scroll(window);
    expect(button.className).toContain('opacity-100');

    setScrollY(100);
    fireEvent.scroll(window);
    expect(button.className).toContain('opacity-0');
  } finally {
    setScrollY(0);
  }
});

test('has an English label', () => {
  render(
    <LanguageProvider initialLang="en">
      <BackToTop />
    </LanguageProvider>
  );
  expect(screen.getByRole('button', { name: 'Back to top of page' })).toBeTruthy();
});
