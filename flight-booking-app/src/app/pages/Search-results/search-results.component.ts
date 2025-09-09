import { Component, OnInit, OnDestroy } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TranslationService } from '../../services/translation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss']
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  flights: Flight[] = [];
  loading = false;
  error = '';
  filters = { 
    airline: '', 
    maxPrice: 10000, 
    maxStops: 10, 
    sort: 'price', 
    ascending: true 
  };
  
  private destroy$ = new Subject<void>();

  constructor(
    private flightService: FlightService,
    public translationService: TranslationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadFlights();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadFlights() {
    this.loading = true;
    const searchCriteria = {
      origin: 'RUH',
      destination: 'JED',
      departureDate: '2025-09-07',
      passengers: { adults: 1, children: 0, infants: 0 },
      class: 'economy'
    };

    this.flightService.searchFlights(searchCriteria)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (flights: Flight[]) => {
          this.flights = flights;
          this.loading = false;
          console.log('Flights found:', flights.length);
        },
        error: (error: any) => {
          this.error = 'حدث خطأ في تحميل نتائج البحث';
          this.loading = false;
          console.error('Error loading flights:', error);
        }
      });
  }

  viewDetails(flightId: string) {
    this.router.navigate(['/flight', flightId]);
  }

  applyFilters() {
    let filteredFlights = [...this.flights];

    if (this.filters.airline) {
      filteredFlights = filteredFlights.filter(flight => 
        flight.airline.includes(this.filters.airline)
      );
    }

    if (this.filters.maxPrice > 0) {
      filteredFlights = filteredFlights.filter(flight => 
        flight.price <= this.filters.maxPrice
      );
    }

    if (this.filters.maxStops < 10) {
      filteredFlights = filteredFlights.filter(flight => 
        flight.stops <= this.filters.maxStops
      );
    }

    this.flights = filteredFlights;
  }

  applySort() {
    this.flights.sort((a, b) => {
      let valueA: any, valueB: any;

      switch (this.filters.sort) {
        case 'price':
          valueA = a.price;
          valueB = b.price;
          break;
        case 'duration':
          valueA = a.duration;
          valueB = b.duration;
          break;
        case 'airline':
          valueA = a.airline;
          valueB = b.airline;
          break;
        case 'stops':
          valueA = a.stops;
          valueB = b.stops;
          break;
        default:
          valueA = a.price;
          valueB = b.price;
      }

      if (typeof valueA === 'string') {
        return this.filters.ascending 
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      } else {
        return this.filters.ascending 
          ? valueA - valueB
          : valueB - valueA;
      }
    });

    this.filters.ascending = !this.filters.ascending;
  }
formatTime(time: string): string {
    if (time.includes(':')) {
      return time;
    }
    try {
      return new Date(time).toLocaleTimeString('ar-SA', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch {
      return time;
    }
  }
  resetFilters() {
    this.filters = { 
      airline: '', 
      maxPrice: 10000, 
      maxStops: 10, 
      sort: 'price', 
      ascending: true 
    };
    this.loadFlights();
  }

  get dir(): string {
    return this.translationService.getCurrentDirection();
  }

  formatPrice(price: number): string {
    return `${price.toLocaleString()} ريال`;
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}س ${mins}د`;
  }
}