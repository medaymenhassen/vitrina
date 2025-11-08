import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

interface Testimonial {
  content: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FormData {
  id: number;
  companyName: string;
  fullName: string;
  email: string;
  revenue: string;
  timestamp: string;
  userAgent: string;
}

@Component({
  selector: 'app-vitrine',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './vitrine.component.html',
  styleUrl: './vitrine.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VitrineComponent implements OnInit {
  private isBrowser: boolean;

  // Data for pricing tiers
  pricingTiers: PricingTier[] = [
    {
      name: 'Starter',
      price: 'Custom',
      description: 'Perfect for small teams',
      features: [
        'Up to 5,000 transactions/month',
        'Basic AI automation',
        'Email support',
        'Standard compliance package'
      ],
      cta: 'Get Started'
    },
    {
      name: 'Professional',
      price: 'Custom',
      description: 'For growing finance teams',
      features: [
        'Up to 50,000 transactions/month',
        'Advanced AI follow-ups',
        'Priority support',
        'Enhanced security features',
        'Custom workflows'
      ],
      cta: 'Schedule Demo',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Unlimited scale & support',
      features: [
        'Unlimited transactions',
        'Full API access',
        'Dedicated account manager',
        'White-label options',
        '24/7 phone support'
      ],
      cta: 'Contact Sales'
    }
  ];

  // Testimonials data
  testimonials: Testimonial[] = [
    {
      content: 'Cognitiex helped us recover €2.3M in missed opportunities within 90 days. The automation is seamless and compliance-ready.',
      author: 'Marie Dubois',
      role: 'VP Sales',
      company: 'FinanceFlow GmbH',
      rating: 5
    },
    {
      content: 'The deployment was completed in just 5 days. Our team is now processing 3x more leads with half the manual effort.',
      author: 'Johan Andersson',
      role: 'Operations Lead',
      company: 'Nordic Credit Solutions',
      rating: 5
    },
    {
      content: 'Security compliance was our biggest concern. Cognitiex delivered enterprise-grade security without disrupting our workflow.',
      author: 'Lucia Ferrari',
      role: 'Compliance Officer',
      company: 'BancaSud Italia',
      rating: 5
    }
  ];

  // Feature highlights
  features: Feature[] = [
    {
      icon: '⚡',
      title: 'AI-Powered Automation',
      description: 'Intelligent follow-ups that feel personal, not robotic'
    },
    {
      icon: '🔒',
      title: 'Compliance-Grade Security',
      description: 'GDPR, ISO 27001, PCI-DSS compliant out of the box'
    },
    {
      icon: '📊',
      title: 'Measurable ROI',
      description: '90-day revenue guarantee or money back'
    },
    {
      icon: '⏱️',
      title: 'Lightning-Fast Deployment',
      description: 'From feasibility check to live in 7 days'
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private titleService: Title,
    private metaService: Meta
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    // Set page metadata (SEO)
    this.initializePageMetadata();

    // Initialize animations
    if (this.isBrowser) {
      this.initScrollAnimations();
      this.initNumberAnimations();
      this.initFormHandler();
    }
  }

  /**
   * Initialize all page metadata for SEO and social sharing
   */
  private initializePageMetadata(): void {
    // Set title
    this.titleService.setTitle('Cognitiex: Boost Revenue with AI-Powered Sales & Guaranteed Follow-ups');

    // Set meta tags
    this.metaService.updateTag({
      name: 'description',
      content: 'Recover lost revenue fast with Cognitiex: AI automation, secure workflows, and guaranteed ROI for medium-sized finance teams.'
    });

    this.metaService.updateTag({
      name: 'viewport',
      content: 'width=device-width, initial-scale=1'
    });

    // Open Graph tags
    this.metaService.updateTag({
      property: 'og:title',
      content: 'Cognitiex: AI Sales Automation & Secure Follow-ups'
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: 'Stop losing deals. Automate follow-ups and secure revenue recovery. Guaranteed results in 90 days.'
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: 'https://cognitiex.com'
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: 'https://example.com/assets/og-image.png'
    });

    // Twitter tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: 'Cognitiex: AI-Powered Sales & Follow-ups'
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: 'Boost revenue with AI automation, compliance-ready security, and guaranteed results.'
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: 'https://example.com/assets/twitter-card.png'
    });

    this.metaService.updateTag({
      name: 'theme-color',
      content: '#0b66ff'
    });

    // Structured data (JSON-LD)
    this.addStructuredData();
  }

  /**
   * Add structured data for Schema.org
   */
  private addStructuredData(): void {
    if (!this.isBrowser) return;

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Cognitiex',
      'url': 'https://cognitiex.com',
      'logo': 'https://example.com/logo.png',
      'sameAs': [
        'https://linkedin.com/company/cognitiex',
        'https://twitter.com/cognitiex'
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }

  /**
   * Initialize scroll animations using IntersectionObserver
   */
  private initScrollAnimations(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    });

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));
  }

  /**
   * Initialize number animations with broken mirror effect
   */
  private initNumberAnimations(): void {
    window.addEventListener('load', () => {
      setTimeout(() => this.animateNumbers(), 500);

      // Repeat animation every 5 seconds
      setInterval(() => this.loopAnimation(), 5000);
    });
  }

  /**
   * Animate numbers with target effect
   */
  private animateNumbers(): void {
    const stats = document.querySelectorAll('.stat .big[data-target]');

    stats.forEach(stat => {
      const target = parseInt((stat as HTMLElement).getAttribute('data-target') || '0');
      const content = (stat as HTMLElement).textContent || '';
      const prefix = content.includes('+') ? '+' : '';
      const suffix = content.includes('K') ? 'K' : content.includes('%') ? '%' : '';
      let current = 0;
      const increment = target / 50; // 50 steps

      const updateNumber = () => {
        current += increment;
        if (current < target) {
          (stat as HTMLElement).textContent = prefix + Math.floor(current) + suffix;
          requestAnimationFrame(updateNumber);
        } else {
          (stat as HTMLElement).textContent = prefix + target + suffix;
        }
      };

      (stat as HTMLElement).classList.add('animate');
      updateNumber();
    });
  }

  /**
   * Loop animation for repeated effect
   */
  private loopAnimation(): void {
    const stats = document.querySelectorAll('.stat .big[data-target]');

    stats.forEach(stat => {
      (stat as HTMLElement).classList.add('animate');

      setTimeout(() => {
        (stat as HTMLElement).classList.remove('animate');
      }, 2000);
    });
  }

  /**
   * Initialize form handler with localStorage
   */
  private initFormHandler(): void {
    const form = document.getElementById('pilotForm') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData: FormData = {
        id: Date.now(),
        companyName: (document.getElementById('companyName') as HTMLInputElement).value,
        fullName: (document.getElementById('fullName') as HTMLInputElement).value,
        email: (document.getElementById('email') as HTMLInputElement).value,
        revenue: (document.getElementById('revenue') as HTMLInputElement).value || 'N/A',
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      };

      try {
        // Save to localStorage
        let leads: FormData[] = JSON.parse(localStorage.getItem('cognitiex_leads') || '[]');
        leads.push(formData);
        localStorage.setItem('cognitiex_leads', JSON.stringify(leads));

        // Download as JSON
        this.downloadJSON(leads);

        // Show success message
        this.showNotification('✅ Lead saved! Data stored locally.', 'success');

        // Reset form
        form.reset();
      } catch (error) {
        console.error('Error:', error);
        this.showNotification('❌ Error saving form.', 'error');
      }
    });
  }

  /**
   * Download leads data as JSON file
   */
  private downloadJSON(leads: FormData[]): void {
    const dataStr = JSON.stringify(leads, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'forms.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Show notification toast
   */
  private showNotification(message: string, type: 'success' | 'error'): void {
    const notification = document.createElement('div');
    const isSuccess = type === 'success';

    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(90deg, ${isSuccess ? '#06c270, #00a37a' : '#ff5a5f, #ff3b3f'});
      color: white;
      padding: 16px 20px;
      border-radius: 10px;
      box-shadow: 0 10px 30px ${isSuccess ? 'rgba(6,194,112,0.3)' : 'rgba(255,90,95,0.3)'};
      z-index: 9999;
      font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.5s';
      setTimeout(() => notification.remove(), 500);
    }, 4000);
  }

  /**
   * CTA handlers
   */
  handleCtaClick(action: string): void {
    console.log(`CTA clicked: ${action}`);
    // Implement your CTA logic (navigation, modal, etc.)
  }

  handleScheduleDemo(): void {
    console.log('Schedule demo clicked');
    // Implement demo scheduling logic
  }

  handleContactSales(): void {
    console.log('Contact sales clicked');
    // Implement sales contact logic
  }

  /**
   * Smooth scroll to element
   */
  scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
