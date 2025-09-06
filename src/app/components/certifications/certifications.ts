import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-certifications',
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss'
})
export class Certifications {
  certifications:any = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.certifications = this.portfolioService.getCertifications();
  }
}
