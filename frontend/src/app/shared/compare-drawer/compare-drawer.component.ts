import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../core/services/property.service';

@Component({
  selector: 'app-compare-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (propertyService.comparedProperties().length > 0) {
      <div class="fixed bottom-0 left-0 right-0 z-40 p-4 bg-slate-950/90 backdrop-blur-2xl border-t border-indigo-500/30 shadow-2xl shadow-indigo-500/20">
        <div class="max-w-6xl mx-auto">
          
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">COMPARE MATRIX</span>
              <h3 class="font-heading text-sm font-semibold text-white">Comparing {{ propertyService.comparedProperties().length }} / 3 Selected Housing Options</h3>
            </div>
            <button (click)="clearAll()" class="text-xs text-slate-400 hover:text-rose-400 transition-colors">Clear All</button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            @for (prop of propertyService.comparedProperties(); track prop.id) {
              <div class="relative p-3 rounded-xl bg-slate-900/80 border border-white/10 text-xs">
                
                <button (click)="remove(prop)" class="absolute top-2 right-2 w-5 h-5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-rose-600 flex items-center justify-center text-[10px]">✕</button>

                <div class="font-semibold text-slate-200 pr-6 truncate">{{ prop.title }}</div>
                <div class="text-cyan-400 font-bold font-mono text-sm mt-1">₹{{ prop.rent_per_month | number }}/mo</div>
                
                <div class="mt-2 pt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-300">
                  <div class="flex justify-between"><span class="text-slate-400">Deposit:</span> <span>₹{{ prop.security_deposit | number }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">Distance:</span> <span class="text-amber-300">{{ prop.distance_to_university_km }} km to Campus</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">AC & WiFi:</span> <span class="text-emerald-400">{{ prop.ac_available && prop.wifi_available ? 'Included' : 'Partial' }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">3 Meals:</span> <span>{{ prop.food_included ? 'Yes' : 'No' }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">Rating:</span> <span class="text-amber-400 font-bold">★ {{ prop.rating_avg }}</span></div>
                </div>

              </div>
            }
          </div>

        </div>
      </div>
    }
  `
})
export class CompareDrawerComponent {
  propertyService = inject(PropertyService);

  remove(prop: any) {
    this.propertyService.toggleCompare(prop);
  }

  clearAll() {
    this.propertyService.comparedProperties.set([]);
  }
}
