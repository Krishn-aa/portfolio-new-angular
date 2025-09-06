import { CommonModule } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Certifications } from './components/certifications/certifications';
import { Contact } from './components/contact/contact';
import { ExperienceComponent } from './components/experience/experience';
import { Footer } from './components/footer/footer';
import { Projects } from './components/projects/projects';
import { VortexCursorDirective } from './directives/cursor.directive';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    Header,
    Hero,
    About,
    Skills,
    ExperienceComponent,
    Projects,
    Certifications,
    Contact,
    Footer,
    VortexCursorDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio-new-angular');

  ngOnInit() {
    this.initScrollEffects();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initAnimations();
    }, 100);
  }

  private initScrollEffects() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe elements after view init
    setTimeout(() => {
      const animateElements = document.querySelectorAll(`
        .hero-card,
        .stat-item,
        .info-card,
        .skill-category,
        .timeline-item,
        .project-card,
        .cert-card,
        .contact-item
      `);

      animateElements.forEach(el => {
        const element = el as HTMLElement;
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
      });
    }, 500);
  }

  private initAnimations() {
    // Stagger animations
    this.staggerAnimation('.timeline-item', 0.2);
    this.staggerAnimation('.skill-category', 0.15);
    this.staggerAnimation('.project-card', 0.1);
  }

  private staggerAnimation(selector: string, delay: number) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
      const el = element as HTMLElement;
      el.style.transitionDelay = `${index * delay}s`;
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.updateActiveNavigation();
    this.handleParallax();
  }

  private updateActiveNavigation() {
    const sections = document.querySelectorAll('section, [id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
      const sectionTop = (section as HTMLElement).offsetTop - 120;
      const sectionHeight = (section as HTMLElement).clientHeight;

      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  private handleParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');

    parallaxElements.forEach(el => {
      const element = el as HTMLElement;
      const speed = 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }
}
