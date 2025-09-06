import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { Project } from '../../models/portfolio.interfaces';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects: Project[] = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.projects = this.portfolioService.getProjects();
  }
}
