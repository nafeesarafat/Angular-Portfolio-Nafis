import {
  Component,
  inject,
  signal,
  computed
} from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {

  private portfolioService = inject(PortfolioService);

  categories = [
    'All',
    'Frontend',
    'Backend',
    'Database'
  ];

  selectedCategory = signal('All');

  allSkills = this.portfolioService.skills;

  filteredSkills = computed(() => {

    const category = this.selectedCategory();

    const skills = this.allSkills();

    if (category === 'All') {
      return skills;
    }

    return skills.filter(
      skill => skill.category === category
    );

  });

  changeCategory(category: string): void {

    this.selectedCategory.set(category);

  }

}