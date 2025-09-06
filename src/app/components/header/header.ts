import { Component, HostListener } from '@angular/core';
import { NavItem } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
personalInfo: any;
  navigation: NavItem[] = [];
  isScrolled = false;
  mobileMenuOpen = false;
  activeSection = 'home';

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.navigation = this.portfolioService.getNavigation();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 100;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu && !hamburger.contains(target) && !navMenu.contains(target)) {
      this.mobileMenuOpen = false;
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  smoothScroll(event: Event, targetId: string) {
    event.preventDefault();
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = (targetSection as HTMLElement).offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }

    this.mobileMenuOpen = false;
    this.activeSection = targetId.substring(1);
  }
}
