import { Injectable } from '@angular/core';
import { PortfolioData } from '../models/portfolio.interfaces';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  private portfolioData: PortfolioData = {
    personal: {
      name: "Krishna Anand",
      title: "Software Developer",
      subtitle: "Software Engineer L2",
      tagline: "Building innovative web solutions with Angular, .NET, and modern technologies. Passionate about creating seamless user experiences and robust backend systems.",
      description: "Get to know more about my journey and passion for technology",
      location: "Hyderabad, Telangana, India",
      email: "krishnaanand0001@gmail.com",
      phone: "+91 7004155601",
      linkedin: "linkedin.com/in/krishna-anand-99ba13202",
      github: "https://github.com/Krishn-aa",
      avatar: "KA"
    },
    about: {
      description: "I'm a passionate Software Developer with over 2 years of experience in full-stack development. Currently working as a Software Engineer L2 at Predigle, I specialize in creating modern web applications using Angular, .NET Framework, and various database technologies.",
      journey: "My journey began at KIIT University where I earned my B.Tech in Computer Science and Engineering. Since then, I've had the privilege of working with companies like Tezo, HighRadius, and Unacademy, where I've developed everything from employee directory applications to ML-powered prediction models.",
      interests: "When I'm not coding, you'll find me exploring game development with Unity and Unreal Engine, or creating 3D models in Blender. I'm also an active problem solver on platforms like LeetCode and HackerRank, constantly sharpening my algorithmic thinking.",
      education: {
        degree: "B.Tech Computer Science & Engineering",
        institution: "KIIT University",
        duration: "2020-2024"
      },
      codingProfiles: [
        {name: "GitHub", username: "Krishn-aa", url: "https://github.com/Krishn-aa", icon: "fab fa-github"},
        {name: "LeetCode", username: "code_krishna", url: "https://leetcode.com/code_krishna", icon: "fas fa-code"},
        {name: "HackerRank", username: "krishnaanand0001", url: "https://hackerrank.com/krishnaanand0001", icon: "fab fa-hackerrank"}
      ]
    },
    stats: [
      {number: "2", label: "Years Experience", suffix: "+"},
      {number: "15", label: "Projects Completed", suffix: "+"},
      {number: "3", label: "Companies Worked", suffix: ""},
      {number: "5", label: "Certifications", suffix: "+"}
    ],
    skills: [
      {
        category: "Frontend Development",
        icon: "fas fa-laptop-code",
        skills: ["Angular", "TypeScript", "HTML5", "CSS3", "SCSS", "JavaScript", "Bootstrap", "Responsive Design"]
      },
      {
        category: "Backend Development", 
        icon: "fas fa-server",
        skills: [".NET Framework", "C#", "Java", "Node.js", "Python", "RESTful APIs", "Entity Framework", "ADO.NET"]
      },
      {
        category: "Database & Cloud",
        icon: "fas fa-database", 
        skills: ["SQL Server", "MongoDB", "PostgreSQL", "AWS", "Cloud Computing", "Database Design"]
      },
      {
        category: "Tools & Technologies",
        icon: "fas fa-tools",
        skills: ["Git/GitHub", "Docker", "Postman", "Visual Studio", "VS Code", "JIRA", "Unity", "Blender"]
      }
    ],
    experience: [
      {
        title: "Software Engineer L2",
        company: "Predigle",
        location: "Chennai, Tamil Nadu, India",
        duration: "November 2024 - Present",
        description: "Working as a Software Engineer developing innovative solutions and contributing to cutting-edge projects.",
        type: "current"
      },
      {
        title: "Full Stack Developer Intern",
        company: "Tezo", 
        location: "Hyderabad, Telangana, India",
        duration: "January 2024 - July 2024",
        description: "Designed and implemented highly interactive employee directory web app using Angular with industry-standard patterns. Developed backend services using .NET and SQL Server, implementing ADO.NET and Entity Framework for efficient data access.",
        type: "past"
      },
      {
        title: "Product Development Intern",
        company: "HighRadius",
        location: "Bhubaneswar, Odisha, India", 
        duration: "July 2023 - November 2023",
        description: "Worked as Java backend developer contributing to Autonomous Collections Software. Built advanced ML model for customer order amount prediction and designed Invoice management system with elegant UI.",
        type: "past"
      },
      {
        title: "Content Creator",
        company: "Unacademy",
        location: "Remote",
        duration: "September 2022 - March 2023", 
        description: "Created educational materials using Microsoft Office tools and managed digital marketing with Canva for social media promotions.",
        type: "past"
      }
    ],
    projects: [
      {
        title: "Employee Directory System",
        description: "Multi-page interactive employee directory with modern UI patterns and backend integration using Angular and .NET.",
        technologies: ["Angular", ".NET", "SQL Server", "TypeScript", "SCSS"],
        links: {
          github: "#",
          demo: "#"
        }
      },
      {
        title: "Invoice Management System", 
        description: "Backend-enabled invoice management system with clean UI and robust functionality built with Java Spring framework.",
        technologies: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "HTML/CSS"],
        links: {
          github: "#",
          demo: "#"
        }
      },
      {
        title: "ML Prediction Model",
        description: "Advanced machine learning model for predicting customer order amounts with high accuracy and performance optimization.",
        technologies: ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy"],
        links: {
          github: "#",
          demo: "#"
        }
      }
    ],
    certifications: [
      {
        title: "Web Development with HTML, CSS, JavaScript",
        issuer: "Various Platforms",
        icon: "fas fa-code"
      },
      {
        title: "AWS Fundamentals Specialization", 
        issuer: "Amazon Web Services",
        icon: "fab fa-aws"
      },
      {
        title: "Certificate of Participation in Namma Yatri Open Mobility Challenge",
        issuer: "Namma Yatri",
        icon: "fas fa-certificate"
      },
      {
        title: "Introduction to Cloud Computing",
        issuer: "IBM",
        icon: "fas fa-cloud"
      },
      {
        title: "Flipkart GRiD 5.0 - Software Development Track",
        issuer: "Flipkart",
        icon: "fas fa-trophy"
      }
    ],
    socialLinks: [
      {name: "LinkedIn", url: "https://linkedin.com/in/krishna-anand-99ba13202", icon: "fab fa-linkedin"},
      {name: "GitHub", url: "https://github.com/Krishn-aa", icon: "fab fa-github"},
      {name: "Email", url: "mailto:krishnaanand0001@gmail.com", icon: "fas fa-envelope"}
    ],
    navigation: [
      {label: "Home", href: "#home"},
      {label: "About", href: "#about"},
      {label: "Skills", href: "#skills"},
      {label: "Experience", href: "#experience"}, 
      {label: "Projects", href: "#projects"},
      {label: "Contact", href: "#contact"}
    ]
  };

  getPortfolioData(): PortfolioData {
    return this.portfolioData;
  }

  getPersonalInfo() {
    return this.portfolioData.personal;
  }

  getAboutInfo() {
    return this.portfolioData.about;
  }

  getStats() {
    return this.portfolioData.stats;
  }

  getSkills() {
    return this.portfolioData.skills;
  }

  getExperience() {
    return this.portfolioData.experience;
  }

  getProjects() {
    return this.portfolioData.projects;
  }

  getCertifications() {
    return this.portfolioData.certifications;
  }

  getSocialLinks() {
    return this.portfolioData.socialLinks;
  }

  getNavigation() {
    return this.portfolioData.navigation;
  }
}
