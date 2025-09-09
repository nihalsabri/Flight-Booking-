
import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { TranslationPipe } from '../../pipes/translation.pipe';
import { TranslationService } from '../../services/translation.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule,TranslationPipe],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Output() languageChange = new EventEmitter<string>();
  @Input() currentLanguage: string = 'ar';
  constructor(
    private router: Router,
      public translationService: TranslationService,

    private breakpointObserver: BreakpointObserver
  ) {
    this.isHandset$ = this.breakpointObserver.observe(Breakpoints.Handset)
      .pipe(
        map(result => result.matches),
        shareReplay()
      );
  }
  mobileMenuOpen = false;
  currentDirection = 'rtl';

  isHandset$: Observable<boolean>;

  ngOnInit(): void {
    this.currentDirection = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.dir = this.currentDirection;
    document.documentElement.lang = this.currentLanguage;
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
    this.mobileMenuOpen = false;
  }

  switchLanguage(language: string): void {
    if (this.currentLanguage !== language) {
      this.currentLanguage = language;
      this.currentDirection = language === 'ar' ? 'rtl' : 'ltr';
      
      document.dir = this.currentDirection;
      document.documentElement.lang = language;
      localStorage.setItem('selectedLanguage', language);
      
      this.languageChange.emit(language);
      this.mobileMenuOpen = false;
    }
  }

  getCurrentLanguageLabel(): string {
    return this.currentLanguage === 'ar' ? 'العربية' : 'English';
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}