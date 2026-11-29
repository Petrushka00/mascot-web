import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeesComponent } from './employees/employees.component';
import { EmployeeDetailsComponent } from './employees/employee-details.component'
import { TeamsComponent } from './teams/teams.component';
import { ProjectsComponent } from './projects/projects.component';
import { EvaluateComponent } from './evaluate/evaluate.component';
import { SettingsComponent } from './settings/settings.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: DashboardComponent },
  { path: 'employees', component: EmployeesComponent },
   { path: 'employees/:id', component: EmployeeDetailsComponent },
  { path: 'teams', component: TeamsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'evaluate', component: EvaluateComponent },
  { path: 'settings', canActivate: [authGuard], component: SettingsComponent },
  { path: '**', redirectTo: '' }
];
