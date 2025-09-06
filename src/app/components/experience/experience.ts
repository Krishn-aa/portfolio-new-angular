import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { Experience } from '../../models/portfolio.interfaces';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent {
  experience: Experience[] = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.experience = this.portfolioService.getExperience();
  }
}
