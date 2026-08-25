import { Routes } from '@angular/router';
import { LandingComponent } from './features/public/landing/landing.component';
import { ExploreComponent } from './features/properties/explore/explore.component';
import { DetailComponent } from './features/properties/detail/detail.component';
import { StudentDashboardComponent } from './features/student/dashboard/dashboard.component';
import { OwnerDashboardComponent } from './features/owner/dashboard/dashboard.component';
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'explore', component: ExploreComponent },
  { path: 'properties/:id', component: DetailComponent },
  { path: 'student', component: StudentDashboardComponent },
  { path: 'owner', component: OwnerDashboardComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: '**', redirectTo: '' }
];
