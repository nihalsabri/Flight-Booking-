import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslationPipe } from '../../pipes/translation.pipe';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule,TranslationPipe],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  @Input() currentLanguage: string = 'ar';
  constructor(
    public translationService: TranslationService
  ) {}

  currentYear: number = new Date().getFullYear();
  
  footerLinks = {
    company: [
      { label: 'footer.links.about', link: '/about' },
      { label: 'footer.links.blog', link: '/blog' }
    ],
    support: [
      { label: 'footer.links.contact', link: '/contact' },
      { label: 'footer.links.faq', link: '/faq' },
    ],
    legal: [
      { label: 'footer.links.terms', link: '/terms' },
      { label: 'footer.links.privacy', link: '/privacy' },
    ]
  };

  socialLinks = [
    { icon: 'fab fa-facebook-f', link: 'https://facebook.com', label: 'Facebook' },
    { icon: 'fab fa-twitter', link: 'https://twitter.com', label: 'Twitter' },
    { icon: 'fab fa-instagram', link: 'https://instagram.com', label: 'Instagram' },
    { icon: 'fab fa-linkedin-in', link: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: 'fab fa-youtube', link: 'https://youtube.com', label: 'YouTube' }
  ];

  contactInfo = {
    phone: '+966 9200 0000',
    email: 'info@tayaran.com',
    address: 'الرياض، المملكة العربية السعودية'
  };

  getCurrentDirection(): string {
    return this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openSocialLink(link: string): void {
    window.open(link, '_blank');
  }


  getSocialIcon(iconClass: string): string {
  const icons: { [key: string]: string } = {
    'fab fa-facebook-f': '📘',
    'fab fa-twitter': '🐦',
    'fab fa-instagram': '📸',
    'fab fa-linkedin-in': '💼',
    'fab fa-youtube': '📺'
  };
  return icons[iconClass] || '🔗';
}
}