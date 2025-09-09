import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FlightService } from "../../services/flight.service";
import { Flight, SearchCriteria } from '../../models/flight.model';
import { TranslationService } from '../../services/translation.service';
import { TranslationPipe } from '../../pipes/translation.pipe';
import { MatIconModule } from '@angular/material/icon';
interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}
interface FlightSegment {
  origin: string;
  destination: string;
  departureDate: string;
}
interface SearchForm {
  tripType: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: PassengerCount;
  class: string;
  paymentMethod: string;
   flightSegments: FlightSegment[];
}

interface LocationSuggestion {
  name: string;
  code: string;
  city: string;
  country: string;
}

interface ClassOption {
  value: string;
  name: string;
  description: string;
  icon: string;
}

interface PaymentOption {
  value: string;
  name: string;
  icon: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MatIconModule,TranslationPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  popularDestinations: Flight[] = [];
  
  loading = true;
  error: string | null = null;
  activeDropdown: string | null = null;
  
  
  // Search form data
  searchForm: SearchForm = {
    tripType: 'oneWay',
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    passengers: {
      adults: 1,
      children: 0,
      infants: 0
    },
    class: 'economy',
    paymentMethod: '',
    flightSegments: [ 
    {
      origin: '',
      destination: '',
      departureDate: ''
    }
  ]
  };

  // Suggestions data
  showOriginSuggestions = false;
  showDestinationSuggestions = false;
  originSuggestions: LocationSuggestion[] = [
    { name: 'الرياض', code: 'RUH', city: 'الرياض', country: 'المملكة العربية السعودية' },
    { name: 'جدة', code: 'JED', city: 'جدة', country: 'المملكة العربية السعودية' },
    { name: 'الدمام', code: 'DMM', city: 'الدمام', country: 'المملكة العربية السعودية' },
    { name: 'المدينة المنورة', code: 'MED', city: 'المدينة المنورة', country: 'المملكة العربية السعودية' }
  ];
  
  destinationSuggestions: LocationSuggestion[] = [
    { name: 'دبي', code: 'DXB', city: 'دبي', country: 'الإمارات العربية المتحدة' },
    { name: 'القاهرة', code: 'CAI', city: 'القاهرة', country: 'مصر' },
    { name: 'إسطنبول', code: 'IST', city: 'إسطنبول', country: 'تركيا' },
    { name: 'لندن', code: 'LHR', city: 'لندن', country: 'المملكة المتحدة' },
    { name: 'باريس', code: 'CDG', city: 'باريس', country: 'فرنسا' }
  ];

  // Class options
  classOptions: ClassOption[] = [
    {
      value: 'economy',
      name: 'الاقتصادية',
      description: 'الخيار الأفضل للسفر بأسعار منخفضة',
      icon: '💺'
    },
    {
      value: 'premium',
      name: 'الاقتصادية المميزة',
      description: 'مساحة إضافية وخدمات محسنة',
      icon: '🛋️'
    },
    {
      value: 'business',
      name: 'رجال الأعمال',
      description: 'راحة فائقة وخدمة متميزة',
      icon: '🥂'
    },
    {
      value: 'first',
      name: 'الدرجة الأولى',
      description: 'أقصى درجات الفخامة والخصوصية',
      icon: '👑'
    }
  ];

  // Payment options
  paymentOptions: PaymentOption[] = [
    { value: 'credit', name: 'بطاقة ائتمانية', icon: '💳' },
    { value: 'mada', name: 'مدى', icon: '🏦' },
    { value: 'applepay', name: 'Apple Pay', icon: '📱' },
    { value: 'stcpay', name: 'STC Pay', icon: '📲' },
    { value: 'bank', name: 'حوالة بنكية', icon: '🏛️' }
  ];


  constructor(
    private flightService: FlightService,
    public translationService: TranslationService,

    private router: Router
  ) {}

  ngOnInit() {
    this.loadPopularDestinations();
    this.setMinDate();
  }

  // Set minimum date to today
  private setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    this.searchForm.departureDate = today;
  }

  // Load popular destinations
  loadPopularDestinations() {
    this.loading = true;
    const criteria: SearchCriteria = {
      origin: 'RUH',
      destination: 'JED',
      departureDate: '2024-01-15',
      maxPrice: 1000,
      maxStops: 1,
      passengers: { adults: 1, children: 0, infants: 0 },
      class: 'economy'
    };

    this.flightService.searchFlights(criteria).subscribe({
      next: (flights) => {
        this.popularDestinations = flights.slice(0, 6);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'حدث خطأ في تحميل الوجهات الشائعة';
        this.loading = false;
        console.error('Error loading popular destinations:', err);
      }
    });
  }


  // Location selection methods
  selectOrigin(suggestion: LocationSuggestion) {
    this.searchForm.origin = `${suggestion.name} (${suggestion.code})`;
    this.showOriginSuggestions = false;
  }

  selectDestination(suggestion: LocationSuggestion) {
    this.searchForm.destination = `${suggestion.name} (${suggestion.code})`;
    this.showDestinationSuggestions = false;
  }

  // Swap locations
  swapLocations() {
    const temp = this.searchForm.origin;
    this.searchForm.origin = this.searchForm.destination;
    this.searchForm.destination = temp;
  }

  // Dropdown management
  toggleDropdown(type: string) {
    if (this.activeDropdown === type) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = type;
    }
  }

  @HostListener('document:click', ['$event'])
  closeDropdowns(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-container')) {
      this.activeDropdown = null;
    }
  }

// دالة إضافة رحلة جديدة
addFlightSegment(): void {
  this.searchForm.flightSegments.push({
    origin: '',
    destination: '',
    departureDate: ''
  });
}

// دالة حذف رحلة
removeFlightSegment(index: number): void {
  if (this.searchForm.flightSegments.length > 1) {
    this.searchForm.flightSegments.splice(index, 1);
  }
}

// تحديث دالة تغيير نوع الرحلة
onTripTypeChange() {
  if (this.searchForm.tripType !== 'roundTrip') {
    this.searchForm.returnDate = '';
  }
  
  // إعادة تعيين segments إذا لم يكن multi-city
  if (this.searchForm.tripType !== 'multiCity') {
    this.searchForm.flightSegments = [{
      origin: '',
      destination: '',
      departureDate: ''
    }];
  }
}

// دالة البحث للوجهات المتعددة
performMultiCitySearch(): void {
  const queryParams: any = {
    tripType: 'multiCity',
    adults: this.searchForm.passengers.adults,
    children: this.searchForm.passengers.children,
    infants: this.searchForm.passengers.infants,
    class: this.searchForm.class
  };


  this.searchForm.flightSegments.forEach((segment, index) => {
    queryParams[`origin${index}`] = this.extractAirportCode(segment.origin);
    queryParams[`destination${index}`] = this.extractAirportCode(segment.destination);
    queryParams[`date${index}`] = segment.departureDate;
  });

  this.router.navigate(['/search'], { queryParams });
}

// تحديث دالة التحقق من صحة النموذج
isFormValid(): boolean {
  if (this.searchForm.tripType === 'multiCity') {
    // التحقق من أن جميع segments صحيحة
    return this.searchForm.flightSegments.every(segment => 
      segment.origin && segment.destination && segment.departureDate
    );
  }
  
  return !!(
    this.searchForm.origin &&
    this.searchForm.destination &&
    this.searchForm.departureDate &&
    (this.searchForm.tripType !== 'roundTrip' || this.searchForm.returnDate)
  );
}



  // Passenger count management
  updatePassengerCount(type: keyof PassengerCount, change: number) {
    const currentValue = this.searchForm.passengers[type];
    const newValue = Math.max(0, currentValue + change);
    
    // Validation rules
    if (type === 'adults' && newValue < 1) return;
    if (type === 'infants' && newValue > this.searchForm.passengers.adults) return;
    
    this.searchForm.passengers[type] = newValue;
  }

  applyPassengerSelection() {
    this.activeDropdown = null;
  }

  getPassengersText(): string {
    const { adults, children, infants } = this.searchForm.passengers;
    let text = '';
    
    if (adults > 0) text += `${adults} بالغ`;
    if (children > 0) text += (text ? '، ' : '') + `${children} طفل`;
    if (infants > 0) text += (text ? '، ' : '') + `${infants} رضيع`;
    
    return text || '1 بالغ';
  }

  // Class selection
  selectClass(classValue: string) {
    this.searchForm.class = classValue;
    this.activeDropdown = null;
  }

  getClassText(): string {
    const selectedClass = this.classOptions.find(option => option.value === this.searchForm.class);
    return selectedClass ? selectedClass.name : 'الاقتصادية';
  }

  // Payment selection
  selectPayment(paymentValue: string) {
    this.searchForm.paymentMethod = paymentValue;
    this.activeDropdown = null;
  }

  getPaymentText(): string {
    const selectedPayment = this.paymentOptions.find(option => option.value === this.searchForm.paymentMethod);
    return selectedPayment ? selectedPayment.name : 'اختر طريقة الدفع';
  }


swapSegmentLocations(index: number): void {
  const segment = this.searchForm.flightSegments[index];
  const temp = segment.origin;
  segment.origin = segment.destination;
  segment.destination = temp;
}



  // Search execution
  performSearch() {
    if (!this.isFormValid()) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    // Prepare search criteria
    const searchCriteria: SearchCriteria = {
      origin: this.extractAirportCode(this.searchForm.origin),
      destination: this.extractAirportCode(this.searchForm.destination),
      departureDate: this.searchForm.departureDate,
      returnDate: this.searchForm.returnDate || undefined,
      passengers: this.searchForm.passengers,
      class: this.searchForm.class
    };

    // Navigate to search results
    const queryParams: any = {
      origin: searchCriteria.origin,
      destination: searchCriteria.destination,
      departureDate: searchCriteria.departureDate,
      adults: this.searchForm.passengers.adults,
      children: this.searchForm.passengers.children,
      infants: this.searchForm.passengers.infants,
      class: this.searchForm.class,
      tripType: this.searchForm.tripType
    };

    if (searchCriteria.returnDate) {
      queryParams.returnDate = searchCriteria.returnDate;
    }

    this.router.navigate(['/search'], { queryParams });
  }

  // Helper method to extract airport code from location string
  private extractAirportCode(location: string): string {
    const match = location.match(/\(([A-Z]{3})\)/);
    return match ? match[1] : location;
  }

  // Get stars for testimonials
  getStars(rating: number): string[] {
    return Array(rating).fill('⭐');
  }



hideOriginSuggestions(): void {
  setTimeout(() => {
    this.showOriginSuggestions = false;
  }, 200);
}

hideDestinationSuggestions(): void {
  setTimeout(() => {
    this.showDestinationSuggestions = false;
  }, 200);
}

  
}