import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SkillCategory } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  skills: SkillCategory[] = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.skills = this.portfolioService.getSkills();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initSkillHoverEffects();
    }, 1000);
  }

  private initSkillHoverEffects() {
    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach(item => {
      const element = item as HTMLElement;

      element.addEventListener('mouseenter', () => {
        element.style.background = 'linear-gradient(135deg, #8b5cf6, #06b6d4)';
        element.style.color = 'white';
      });

      element.addEventListener('mouseleave', () => {
        element.style.background = 'var(--bg-tertiary)';
        element.style.color = 'var(--text-primary)';
      });
    });
  }
}
