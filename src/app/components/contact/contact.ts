import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { PersonalInfo } from '../../models/portfolio.interfaces';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  personalInfo!: PersonalInfo;
  contactForm!: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  constructor(
    private portfolioService: PortfolioDataService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.personalInfo = this.portfolioService.getPersonalInfo();
    this.initForm();
  }

  private initForm() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;

      // Simulate form submission
      setTimeout(() => {
        this.submitSuccess = true;
        this.submitMessage = "Message sent successfully! I'll get back to you soon.";
        this.contactForm.reset();
        this.isSubmitting = false;

        // Clear message after 5 seconds
        setTimeout(() => {
          this.submitMessage = '';
        }, 5000);
      }, 2000);
    } else {
      this.submitSuccess = false;
      this.submitMessage = 'Please fill in all fields correctly.';

      setTimeout(() => {
        this.submitMessage = '';
      }, 3000);
    }
  }
}
