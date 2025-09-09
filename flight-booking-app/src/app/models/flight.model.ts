export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface FlightTime {
  date: string;
  time: string;
  airport: string;
  terminal?: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departure: FlightTime;
  arrival: FlightTime;
  duration: number;
  price: number;
  stops: number;
  aircraft: string;
  amenities: string[];
  refundable?: boolean;
  baggageAllowance?: number;
  availableSeats?: number;
}

export interface PassengerDetails {
  adults: number;
  children: number;
  infants: number;
}

export interface SearchCriteria {
  // Basic search parameters
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  
  // Passenger information
  passengers: PassengerDetails;
  
  // Travel class
  class: string;
  
  // Flight filtering options
  maxStops?: number;
  maxPrice?: number;
  minPrice?: number;
  airlines?: string[];
  directFlightsOnly?: boolean;
  
  // Time preferences
  departureTimeRange?: {
    start: string;
    end: string;
  };
  arrivalTimeRange?: {
    start: string;
    end: string;
  };
  
  // Advanced preferences
  baggageAllowance?: number;
  refundableOnly?: boolean;
}