import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeesComponent } from './employees/employees.component';
import { EmployeeDetailsComponent } from './employees/employee-details.component'
import { TeamsComponent } from './teams/teams.component';
import { ProjectsComponent } from './projects/projects.component';
import { EvaluateComponent } from './evaluate/evaluate.component';
import { SettingsComponent } from './settings/settings.component';
import { ProfileSettingsComponent} from './settings/profile-settings.component';
import { SecurityComponent } from './security/security.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { EmployeeReactiveFormComponent } from './employees/employee-reactive-form/employee-reactive-form';
import { EmployeeSignalFormComponent } from './employees/employee-signal-form/employee-signal-form';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: DashboardComponent },
  { path: 'employees', component: EmployeesComponent },

  { path: 'employees/reactive/new', component: EmployeeReactiveFormComponent },
  { path: 'employees/reactive/:id/edit', component: EmployeeReactiveFormComponent },

  { path: 'employees/signal/new', component: EmployeeSignalFormComponent },
  { path: 'employees/signal/:id/edit', component: EmployeeSignalFormComponent },

  { path: 'employees/:id', component: EmployeeDetailsComponent },
  { path: 'teams', component: TeamsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'evaluate',
    loadComponent: () =>
    import('./evaluate/evaluate.component').then((m) => m.EvaluateComponent), },
  {
    path: 'settings',
    canActivate: [authGuard],
    component: SettingsComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'profile' },
      { path: 'profile', component: ProfileSettingsComponent },
      { path: 'security', component: SecurityComponent },
    ]
  },
  { path: '**', component: NotFoundComponent }
];
