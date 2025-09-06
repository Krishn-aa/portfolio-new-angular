import { Component } from '@angular/core';
import { PersonalInfo, AboutInfo } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  personalInfo!: PersonalInfo;
  aboutInfo!: AboutInfo;

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.aboutInfo = this.portfolioService.getAboutInfo();
  }
}
