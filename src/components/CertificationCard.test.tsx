import '../setupTests';
import React from 'react';
import { test, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import CertificationCard from './CertificationCard';
import { LanguageProvider } from '../context/LanguageContext';

const baseProps = {
  title: 'Certif React',
  issuer: 'OpenClassrooms',
  date: '2026-01-01',
  pdfUrl: '/certifications/react.pdf',
  onClick: () => {}
};

test('renders certification core content', () => {
  render(<CertificationCard {...baseProps} />);

  expect(screen.getByRole('heading', { name: /Certif React/i })).toBeTruthy();
  expect(screen.getByText(/OpenClassrooms/i)).toBeTruthy();
  expect(screen.getByText(/2026-01-01/i)).toBeTruthy();
  expect(screen.getByRole('link', { name: /Voir le PDF/i })).toBeTruthy();
});

test('calls onClick when card is clicked', () => {
  const onClick = vi.fn();
  const { container } = render(<CertificationCard {...baseProps} onClick={onClick} />);

  const card = container.querySelector('.glass-effect');
  expect(card).toBeTruthy();
  if (card) {
    fireEvent.click(card);
  }

  expect(onClick).toHaveBeenCalledTimes(1);
});

test("clicking PDF link does not trigger card's onClick", () => {
  const onClick = vi.fn();
  render(<CertificationCard {...baseProps} onClick={onClick} />);

  const pdfLink = screen.getByRole('link', { name: /Voir le PDF/i });
  fireEvent.click(pdfLink);

  expect(onClick).not.toHaveBeenCalled();
});

test('tilts on mouse move, shows the cursor spotlight and resets on mouse leave', () => {
  const { container } = render(<CertificationCard {...baseProps} />);
  const card = container.querySelector('.glass-effect') as HTMLElement;
  vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
    left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}),
  } as DOMRect);

  fireEvent.mouseEnter(card);
  fireEvent.mouseMove(card, { clientX: 50, clientY: 75 });
  expect(card.style.transform).toContain('rotateX(-3deg)');
  expect(card.style.transform).toContain('rotateY(-3deg)');
  expect(container.querySelector('[style*="radial-gradient"]')).toBeTruthy();

  fireEvent.mouseLeave(card);
  expect(card.style.transform).toContain('rotateX(0deg)');
  expect(container.querySelector('[style*="radial-gradient"]')).toBeNull();
});

test('shows English labels', () => {
  render(
    <LanguageProvider initialLang="en">
      <CertificationCard {...baseProps} />
    </LanguageProvider>
  );
  expect(screen.getByText('Issuer:')).toBeTruthy();
  expect(screen.getByText('Issued on:')).toBeTruthy();
  expect(screen.getByRole('link', { name: /View PDF/ })).toBeTruthy();
  expect(screen.getByAltText('PDF Certification icon')).toBeTruthy();
});
