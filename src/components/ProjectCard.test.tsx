import React from 'react';
import { test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProjectCard from './ProjectCard';
import { LanguageProvider } from '../context/LanguageContext';

const baseProps = {
  title: 'Test Project',
  description: 'This is a test project description.',
  mediaUrl: 'https://example.com/media.png',
  mediaType: 'image' as const,
  technologies: [
    { name: 'React', icon: 'https://cdn.example/react.svg' },
    { name: 'TypeScript', icon: '' },
  ],
  onClick: () => {}
};

test('renders title and description', () => {
  const { container } = render(<ProjectCard {...baseProps} />);
  // title is an h3
  const heading = screen.getByRole('heading', { name: /Test Project/i });
  expect(heading).toBeTruthy();
  expect(screen.getByText('This is a test project description.')).toBeTruthy();
  // ensure the root card container exists
  expect(container.querySelector('.glass-effect')).toBeTruthy();
});

test('renders image when mediaType is image', () => {
  render(<ProjectCard {...baseProps} mediaType="image" mediaUrl="/img.png" />);
  const img = screen.getByAltText(/Test Project/i) as HTMLImageElement;
  expect(img).toBeTruthy();
  expect(img.src).toContain('/img.png');
});

test('renders video when mediaType is video', () => {
  render(<ProjectCard {...baseProps} mediaType="video" mediaUrl="/video.mp4" />);
  const video = screen.getByTitle(/Test Project/i) as HTMLVideoElement;
  expect(video).toBeTruthy();
  expect(video.src).toContain('/video.mp4');
});

test('calls onClick when card is clicked', () => {
  const onClick = vi.fn();
  const { container } = render(<ProjectCard {...baseProps} onClick={onClick} />);
  const card = container.querySelector('.glass-effect');
  expect(card).toBeTruthy();
  if (card) fireEvent.click(card);
  expect(onClick).toHaveBeenCalled();
});

test("clicking code/demo links doesn't trigger card's onClick", () => {
  const onClick = vi.fn();
  render(<ProjectCard {...baseProps} onClick={onClick} codeLink="https://code" demoLink="https://demo" />);
  const codeLink = screen.getByRole('link', { name: /Code/i });
  const demoLink = screen.getByRole('link', { name: /Voir le site/i });

  fireEvent.click(codeLink);
  fireEvent.click(demoLink);

  expect(onClick).not.toHaveBeenCalled();
});

// Rectangle fictif : jsdom ne calcule pas la mise en page
const mockRect = (el: Element) =>
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}),
  } as DOMRect);

test('tilts on mouse move, shows the cursor spotlight and resets on mouse leave', () => {
  const { container } = render(<ProjectCard {...baseProps} />);
  const card = container.querySelector('.glass-effect') as HTMLElement;
  mockRect(card);

  fireEvent.mouseEnter(card);
  fireEvent.mouseMove(card, { clientX: 150, clientY: 25 });
  expect(card.style.transform).toContain('rotateX(3deg)');
  expect(card.style.transform).toContain('rotateY(3deg)');
  expect(container.querySelector('[style*="radial-gradient"]')).toBeTruthy();

  fireEvent.mouseLeave(card);
  expect(card.style.transform).toContain('rotateX(0deg)');
  expect(container.querySelector('[style*="radial-gradient"]')).toBeNull();
});

test('shows English labels', () => {
  render(
    <LanguageProvider initialLang="en">
      <ProjectCard {...baseProps} demoLink="https://demo" />
    </LanguageProvider>
  );
  expect(screen.getByText('View Details')).toBeTruthy();
  expect(screen.getByText('Source code on request')).toBeTruthy();
  expect(screen.getByRole('link', { name: /Visit site/ })).toBeTruthy();
});

test('uses the project link label when the link is a download, not a site', () => {
  render(<ProjectCard {...baseProps} demoLink="https://example.com/releases/latest" demoLinkLabel="Télécharger (Windows)" />);
  const link = screen.getByRole('link', { name: /Télécharger \(Windows\)/ });
  expect(link.getAttribute('href')).toBe('https://example.com/releases/latest');
  expect(screen.queryByRole('link', { name: /Voir le site/ })).toBeNull();
});

const demoVideo = { src: '/demo.mp4', poster: '/poster.webp', duration: '1 min' };

test('shows the "Test Démo" button with its duration; clicking it opens the demo, not the card', () => {
  const onClick = vi.fn();
  const onDemoClick = vi.fn();
  render(<ProjectCard {...baseProps} onClick={onClick} demoVideo={demoVideo} onDemoClick={onDemoClick} />);

  const demoButton = screen.getByRole('button', { name: /Test Démo/ });
  expect(demoButton.textContent).toContain('1 min');
  fireEvent.click(demoButton);

  expect(onDemoClick).toHaveBeenCalledTimes(1);
  expect(onClick).not.toHaveBeenCalled();
});

test('hides the demo button without a demo video or without a handler', () => {
  const { unmount } = render(<ProjectCard {...baseProps} onDemoClick={vi.fn()} />);
  expect(screen.queryByRole('button', { name: /Test Démo/ })).toBeNull();
  unmount();

  render(<ProjectCard {...baseProps} demoVideo={demoVideo} />);
  expect(screen.queryByRole('button', { name: /Test Démo/ })).toBeNull();
});

test('labels the demo button in English', () => {
  render(
    <LanguageProvider initialLang="en">
      <ProjectCard {...baseProps} demoVideo={demoVideo} onDemoClick={vi.fn()} />
    </LanguageProvider>
  );
  expect(screen.getByRole('button', { name: /Watch Demo/ })).toBeTruthy();
});
