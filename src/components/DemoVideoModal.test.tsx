import '../setupTests';
import React from 'react';
import { test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DemoVideoModal from './DemoVideoModal';
import { LanguageProvider } from '../context/LanguageContext';

const video = { src: '/projects/demo.mp4', poster: '/projects/poster.webp', duration: '1 min' };

test('plays the demo video with its poster, title and duration', () => {
  render(<DemoVideoModal isOpen onClose={vi.fn()} title="Mon jeu" video={video} />);

  const player = document.body.querySelector('video') as HTMLVideoElement;
  expect(player.getAttribute('src')).toBe(video.src);
  expect(player.getAttribute('poster')).toBe(video.poster);
  expect(player.autoplay).toBe(true);
  expect(player.controls).toBe(true);
  expect(screen.getByRole('heading', { name: 'Mon jeu' })).toBeTruthy();
  expect(screen.getByText(/Démo de gameplay • 1 min/)).toBeTruthy();
  expect(screen.getByRole('dialog', { name: 'Vidéo de démo : Mon jeu' })).toBeTruthy();
});

test('close button calls onClose', () => {
  const onClose = vi.fn();
  render(<DemoVideoModal isOpen onClose={onClose} title="Mon jeu" video={video} />);
  fireEvent.click(screen.getByRole('button', { name: 'Fermer la vidéo' }));
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('shows a fallback message over the poster when the video cannot be loaded', () => {
  render(<DemoVideoModal isOpen onClose={vi.fn()} title="Mon jeu" video={video} />);
  fireEvent.error(document.body.querySelector('video') as HTMLVideoElement);

  expect(document.body.querySelector('video')).toBeNull();
  expect(screen.getByRole('status').textContent).toMatch(/pas disponible/);
  expect(document.body.querySelector(`img[src="${video.poster}"]`)).toBeTruthy();
});

test('shows English labels', () => {
  render(
    <LanguageProvider initialLang="en">
      <DemoVideoModal isOpen onClose={vi.fn()} title="My game" video={{ src: '/demo.mp4' }} />
    </LanguageProvider>
  );
  expect(screen.getByText('Gameplay demo')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Close video' })).toBeTruthy();
  expect(screen.getByRole('dialog', { name: 'Demo video: My game' })).toBeTruthy();
});
