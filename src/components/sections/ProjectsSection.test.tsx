import '../../setupTests';
import React from 'react';
import { test, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import ProjectsSection from './ProjectsSection';
import { getProjectsData } from '../../data/portfolioData';

const projects = getProjectsData('fr');

test('renders all project categories and filters projects on click', () => {
  const onProjectClick = vi.fn();
  render(
    <ProjectsSection
      projects={projects}
      onProjectClick={onProjectClick}
    />
  );

  // Vérifier la présence des onglets de filtre
  expect(screen.getByRole('tab', { name: /Tous/i })).toBeTruthy();
  expect(screen.getByRole('tab', { name: /Web Full-Stack/i })).toBeTruthy();
  expect(screen.getByRole('tab', { name: /Back-End & API/i })).toBeTruthy();
  expect(screen.getByRole('tab', { name: /Mobile & Jeux/i })).toBeTruthy();

  // Initialement, tous les projets sont visibles
  expect(screen.getByText(/Mon Portfolio/i)).toBeTruthy();
  expect(screen.getByText(/Jeu mobile Unity/i)).toBeTruthy();
  expect(screen.getByText(/Site vitrine HA Service Nettoyage/i)).toBeTruthy();

  // Le site vitrine client apparaît dans le filtre Web Full-Stack
  fireEvent.click(screen.getByRole('tab', { name: /Web Full-Stack/i }));
  expect(screen.getByText(/Site vitrine HA Service Nettoyage/i)).toBeTruthy();
  // Le lanceur de jeux Hub (React + Node/Electron) aussi
  expect(screen.getByText(/Hub, lanceur de jeux/i)).toBeTruthy();
  expect(screen.queryByText(/Jeu mobile Unity/i)).toBeNull();
  expect(screen.queryByText(/Jeu Run & Gun 2.5D/i)).toBeNull();

  // Filtrer par Mobile & Jeux : les deux jeux (Unity et Godot)
  const mobileTab = screen.getByRole('tab', { name: /Mobile & Jeux/i });
  fireEvent.click(mobileTab);

  expect(screen.getByText(/Jeu mobile Unity/i)).toBeTruthy();
  expect(screen.getByText(/Jeu Run & Gun 2.5D/i)).toBeTruthy();
  expect(screen.queryByText(/Mon Portfolio/i)).toBeNull();

  // Revenir à Tous
  const allTab = screen.getByRole('tab', { name: /Tous/i });
  fireEvent.click(allTab);
  expect(screen.getByText(/Mon Portfolio/i)).toBeTruthy();
});

test('displays the most recently added project first, numbered "Projet 1"', () => {
  render(<ProjectsSection projects={projects} onProjectClick={vi.fn()} />);

  const newestId = Math.max(...projects.map((p) => p.id));
  const cardTitles = screen.getAllByRole('heading', { level: 3 });

  expect(projects[0].id).toBe(newestId);
  expect(cardTitles[0].textContent).toBe(projects[0].title);
  expect(cardTitles[0].textContent).toMatch(/^Projet 1: /);
});

test('the game card "Test Démo" button sends the game project to onDemoClick', () => {
  const onProjectClick = vi.fn();
  const onDemoClick = vi.fn();
  render(<ProjectsSection projects={projects} onProjectClick={onProjectClick} onDemoClick={onDemoClick} />);

  const demoButtons = screen.getAllByRole('button', { name: /Test Démo/ });
  expect(demoButtons).toHaveLength(projects.filter((p) => p.demoVideo).length);
  fireEvent.click(demoButtons[0]);

  expect(onDemoClick).toHaveBeenCalledWith(expect.objectContaining({ title: expect.stringMatching(/Jeu Run & Gun 2.5D/) }));
  expect(onProjectClick).not.toHaveBeenCalled();
});
