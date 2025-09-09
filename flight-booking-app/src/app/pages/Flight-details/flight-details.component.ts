import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { TranslationPipe } from '../../pipes/translation.pipe';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [CommonModule, TranslationPipe],
  templateUrl: './flight-details.component.html',
  styleUrls: ['./flight-details.component.scss']
})
export class FlightDetailsComponent implements OnInit {
  flight: Flight | undefined;
  relatedFlights: Flight[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private flightService: FlightService,
    public translationService: TranslationService
  ) {}

  ngOnInit() {
    this.loadFlightDetails();
  }

  loadFlightDetails() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.loading = true;
      this.error = null;
      
      this.flightService.getFlightById(idParam).subscribe({
        next: (data) => {
          this.flight = data;
          this.loading = false;
          if (data) {
            this.loadRelatedFlights(data);
          } else {
            this.error = 'الرحلة غير موجودة';
          }
        },
        error: (err) => {
          this.error = 'حدث خطأ في تحميل بيانات الرحلة';
          this.loading = false;
          console.error('Error loading flight:', err);
        }
      });
    } else {
      this.router.navigate(['/']);
    }
  }

  loadRelatedFlights(flight: Flight) {

    this.flightService.getRelatedFlights(flight).subscribe({
      next: (flights) => {
        this.relatedFlights = flights;
      },
      error: (err) => {
        console.error('Error loading related flights:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/search']);
  }

  bookFlight() {
    if (this.flight) {
      this.router.navigate(['/booking', this.flight.id]);
    }
  }

  shareFlight() {
    if (this.flight) {
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({
          title: `رحلة ${this.flight.airline} - ${this.flight.flightNumber}`,
          url: url
        });
      } else {
        navigator.clipboard.writeText(url).then(() => {
          alert('تم نسخ رابط الرحلة');
        });
      }
    }
  }

  formatPrice(price: number): string {
    return `${price.toLocaleString()} ريال`;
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

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}س ${mins}د`;
  }

  getFlightStatus(): string {
    if (!this.flight) return '';
    
    const departureDate = new Date(`${this.flight.departure.date}T${this.flight.departure.time}`);
    const now = new Date();
    
    return now > departureDate ? 'انطلقت' : 'في الوقت المحدد';
  }

  isFlightSoon(): boolean {
    if (!this.flight) return false;
    
    const departureDate = new Date(`${this.flight.departure.date}T${this.flight.departure.time}`);
    const now = new Date();
    
    return (departureDate.getTime() - now.getTime()) < 24 * 60 * 60 * 1000;
  }

  selectRelatedFlight(flight: Flight) {
    this.router.navigate(['/flight', flight.id]);
  }

  getAmenitiesIcon(amenity: string): string {
    const icons: { [key: string]: string } = {
      'وجبة': '🍽️',
      'مشروبات': '☕',
      'تلفزيون': '📺',
      'واي فاي': '📶',
      'مقاعد مريحة': '💺',
      'شحن': '🔌'
    };
    return icons[amenity] || '✅';
  }
}