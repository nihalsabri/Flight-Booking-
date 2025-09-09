import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { Flight, SearchCriteria } from '../models/flight.model';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private apiUrl = 'https://your-api-url.com/api/flights';

  constructor(private http: HttpClient) {}

  private mockFlights: Flight[] = [
    {
      id: '1', 
      airline: 'الخطوط السعودية',
      flightNumber: 'SV101',
      origin: { code: 'RUH', name: 'مطار الملك خالد', city: 'الرياض', country: 'السعودية' },
      destination: { code: 'JED', name: 'مطار الملك عبدالعزيز', city: 'جدة', country: 'السعودية' },
      departure: { date: '2025-09-07', time: '08:00', airport: 'RUH' },
      arrival: { date: '2025-09-07', time: '10:00', airport: 'JED' },
      duration: 120,
      price: 450,
      stops: 0,
      aircraft: 'Boeing 737',
      amenities: ['وجبة', 'مشروبات', 'تلفزيون'],
      refundable: true,
      baggageAllowance: 30
    },
    {
      id: '2', 
      airline: 'الطيران الإماراتي',
      flightNumber: 'EK203',
      origin: { code: 'DXB', name: 'مطار دبي الدولي', city: 'دبي', country: 'الإمارات' },
      destination: { code: 'RUH', name: 'مطار الملك خالد', city: 'الرياض', country: 'السعودية' },
      departure: { date: '2025-09-08', time: '14:00', airport: 'DXB' },
      arrival: { date: '2025-09-08', time: '16:30', airport: 'RUH' },
      duration: 150,
      price: 890,
      stops: 0,
      aircraft: 'Airbus A380',
      amenities: ['وجبة', 'مشروبات', 'تلفزيون', 'واي فاي'],
      refundable: false,
      baggageAllowance: 35
    }
  ];

  getFlightById(id: string): Observable<Flight> {
    const flight = this.mockFlights.find(f => f.id === id);
    if (flight) {
      return of(flight).pipe(delay(500));
    }
    return throwError(() => new Error('Flight not found'));
  }

  searchFlights(criteria: SearchCriteria): Observable<Flight[]> {
    const filteredFlights = this.mockFlights.filter(flight => 
      this.matchesCriteria(flight, criteria)
    );
    
    return of(filteredFlights).pipe(delay(800));
  }


private matchesCriteria(flight: Flight, criteria: SearchCriteria): boolean {

  const matchesOrigin = flight.origin.code === criteria.origin;
  const matchesDestination = flight.destination.code === criteria.destination;
  const matchesDate = flight.departure.date === criteria.departureDate;
  
  if (!matchesOrigin || !matchesDestination || !matchesDate) {
    return false;
  }


  const matchesStops = !criteria.maxStops || flight.stops <= criteria.maxStops;
  const matchesPrice = !criteria.maxPrice || flight.price <= criteria.maxPrice;
  const matchesDirect = !criteria.directFlightsOnly || flight.stops === 0;
  const matchesRefundable = !criteria.refundableOnly || flight.refundable === true;
  const matchesBaggage = !criteria.baggageAllowance || 
                        (flight.baggageAllowance !== undefined && flight.baggageAllowance >= criteria.baggageAllowance);

  // إزالة التحقق من preferredAircraft حيث أنه غير موجود في SearchCriteria
  return matchesStops && matchesPrice && matchesDirect && matchesRefundable && matchesBaggage;
}
  getRelatedFlights(flight: Flight): Observable<Flight[]> {
    const related = this.mockFlights.filter(f => 
      f.destination.code === flight.destination.code && f.id !== flight.id
    ).slice(0, 3);
    return of(related).pipe(delay(600));
  }

  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }
}