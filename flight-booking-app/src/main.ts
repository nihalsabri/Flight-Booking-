
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from '../src/app/app.config';
import { AppComponent } from '../src/app/app.component';

// يتم تحميل AppComponent داخل <app-root>
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));