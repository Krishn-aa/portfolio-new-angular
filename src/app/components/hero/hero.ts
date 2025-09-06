import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PersonalInfo, Stat, SocialLink } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  personalInfo!: PersonalInfo;
  stats: Stat[] = [];
  socialLinks: SocialLink[] = [];

  constructor(private portfolioService: PortfolioDataService) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.stats = this.portfolioService.getStats();
    this.socialLinks = this.portfolioService.getSocialLinks();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initHeroAnimations();
    }, 500);
  }

  private initHeroAnimations() {
    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    const nameTitle = document.querySelector('.name-title');
    
    if (heroTitle && nameTitle) {
      const introText = heroTitle.textContent || '';
      const nameText = nameTitle.textContent || '';
      
      heroTitle.textContent = '';
      nameTitle.textContent = '';
      
      (heroTitle as HTMLElement).style.opacity = '1';
      (nameTitle as HTMLElement).style.opacity = '1';

      // First type the intro
      let i = 0;
      const typeIntro = () => {
        if (i < introText.length) {
          heroTitle.textContent += introText.charAt(i);
          i++;
          setTimeout(typeIntro, 50);
        } else {
          // After intro is done, type the name
          let j = 0;
          const typeName = () => {
            if (j < nameText.length) {
              nameTitle.textContent += nameText.charAt(j);
              j++;
              setTimeout(typeName, 50);
            }
          };
          setTimeout(typeName, 200); // Small pause before starting name
        }
      };
      setTimeout(typeIntro, 500);
    }

    // Counter animation for stats
    this.animateCounters();

    // Floating animation for hero card
    this.initFloatingAnimation();
  }

  private animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach((stat, index) => {
      const target = parseInt(this.stats[index].number);
      const suffix = this.stats[index].suffix;
      let count = 0;
      const increment = target / 50;

      const updateCount = () => {
        if (count < target) {
          count += increment;
          stat.textContent = Math.floor(count) + suffix;
          setTimeout(updateCount, 40);
        } else {
          stat.textContent = target + suffix;
        }
      };

      setTimeout(updateCount, index * 200);
    });
  }

  private initFloatingAnimation() {
    const heroCard = document.querySelector('.hero-card') as HTMLElement;
    if (heroCard) {
      let floatDirection = 1;

      setInterval(() => {
        const currentTransform = heroCard.style.transform || 'translateY(0px)';
        const match = currentTransform.match(/-?\d+/);
        const currentY = parseInt(match ? match[0] : '0');
        const newY = currentY + (floatDirection * 2);

        if (Math.abs(newY) > 10) {
          floatDirection *= -1;
        }

        heroCard.style.transform = `translateY(${newY}px)`;
      }, 100);
    }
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
  }
}
