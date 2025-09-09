
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, Event, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { TranslationService } from './services/translation.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent,MatIconModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  isLoading = false;
  showScrollButton = false;
  currentLanguage: string = 'ar';
  currentDirection: 'ltr' | 'rtl' | 'auto' = 'rtl';
  
  private destroy$ = new Subject<void>();
  private scrollThreshold = 300;

  constructor(
    public translationService: TranslationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.initializeTranslation();
    this.setupLanguageSubscription();
    this.setupScrollListener();
    this.setupRouterEvents();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeTranslation(): void {
    // تحميل الترجمة الافتراضية
    this.translationService.loadTranslations(this.currentLanguage).subscribe({
      next: () => {
        this.updateDocumentAttributes();
      },
      error: (err) => {
        console.error('Failed to load translations:', err);
      }
    });
  }

  private setupLanguageSubscription(): void {
    this.translationService.currentLang$
      .pipe(takeUntil(this.destroy$))
      .subscribe((lang: string) => {
        this.currentLanguage = lang;
        this.currentDirection = lang === 'ar' ? 'rtl' : 'ltr';
        this.updateDocumentAttributes();
      });
  }

  private updateDocumentAttributes(): void {
    document.dir = this.currentDirection;
    document.documentElement.lang = this.currentLanguage;
  }

  private setupScrollListener(): void {
    window.addEventListener('scroll', () => {
      this.showScrollButton = window.scrollY > this.scrollThreshold;
    });
  }

  private setupRouterEvents(): void {
    this.router.events
      .pipe(
        takeUntil(this.destroy$),
        filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

    this.router.events
      .pipe(
        takeUntil(this.destroy$),
        filter((event: Event) => event instanceof NavigationEnd)
      )
      .subscribe((event: Event) => {
        if (event instanceof NavigationEnd) {
          this.isLoading = false;
        }
      });
  }

  switchLanguage(lang: string) {
    this.translationService.loadTranslations(lang).subscribe({
      next: () => {
        this.translationService.setLanguage(lang);
      },
      error: (err) => {
        console.error('Failed to switch language:', err);
      }
    });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('window:error', ['$event'])
  onGlobalError(event: ErrorEvent) {
    console.error('Global error:', event.error);
    this.isLoading = false;
  }

  @HostListener('window:unhandledrejection', ['$event'])
  onUnhandledRejection(event: PromiseRejectionEvent) {
    console.error('Unhandled promise rejection:', event.reason);
    this.isLoading = false;
  }
}