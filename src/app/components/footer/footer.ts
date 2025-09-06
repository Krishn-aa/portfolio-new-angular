import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PersonalInfo, SocialLink } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  personalInfo!: PersonalInfo;
  socialLinks: SocialLink[] = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.socialLinks = this.portfolioService.getSocialLinks();
  }
}
