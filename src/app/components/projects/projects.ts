import {
  Component,
  inject,
  signal,
  computed
} from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio.service';

import { Project } from '../../models/project.model';

import { ProjectCard } from '../project-card/project-card';

import { ProjectModal } from '../project-modal/project-modal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ProjectCard,
    ProjectModal
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {

  private portfolioService = inject(PortfolioService);

  categories = [
    'All',
    'E-Commerce',
    'Artificial Intelligence',
    'Web Application'
  ];

  selectedCategory = signal('All');

  selectedProject = signal<Project | null>(null);

  allProjects = this.portfolioService.projects;

  filteredProjects = computed(() => {

    const category = this.selectedCategory();

    const projects = this.allProjects();

    if (category === 'All') {
      return projects;
    }

    return projects.filter(
      project => project.category === category
    );

  });

  changeCategory(category: string): void {

    this.selectedCategory.set(category);

  }

  openProject(project: Project): void {

    this.selectedProject.set(project);

  }

  closeProject(): void {

    this.selectedProject.set(null);

  }
  getCategoryCount(category: string): number {
    if (category === 'All') {
      return this.allProjects().length;
    }

    return this.allProjects().filter(
      project => project.category === category
    ).length;
  }

}