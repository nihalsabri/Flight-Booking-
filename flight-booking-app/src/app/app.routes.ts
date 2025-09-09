import { Routes } from '@angular/router';
import { HomeComponent } from './pages/Home/home.component';
import { SearchResultsComponent } from './pages/Search-results/search-results.component';
import { FlightDetailsComponent } from './pages/Flight-details/flight-details.component';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent,
    data: { animation: 'HomePage' }
  },
  { 
    path: 'search', 
    component: SearchResultsComponent,
    data: { animation: 'SearchPage' }
  },
  { 
    path: 'flight/:id', 
    component: FlightDetailsComponent,
    data: { animation: 'FlightPage' }
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];