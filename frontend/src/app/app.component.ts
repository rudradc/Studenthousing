import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { CompareDrawerComponent } from './shared/compare-drawer/compare-drawer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CompareDrawerComponent],
  template: `
    <div class="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 selection:bg-rose-500 selection:text-white font-sans">
      
      <!-- Top Floating Airbnb White Navbar -->
      <app-header class="absolute top-0 left-0 right-0 z-50"></app-header>
      
      <main class="flex-1 w-full">
        <router-outlet></router-outlet>
      </main>

      <app-compare-drawer></app-compare-drawer>
      
      <app-footer></app-footer>
    </div>
  `
})
export class AppComponent {}
