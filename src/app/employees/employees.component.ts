import { Component, signal, computed, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../services/employees.service';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';
import { ActiveEmployeesFilterComponent } from '../active-employees-filter/active-employees-filter.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [RouterLink, EmployeeCardComponent, ActiveEmployeesFilterComponent],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent {
  private employeeService = inject(EmployeeService);

  readonly department = input<string>();

  onlyActive = signal(false);
  totalEmployees = computed(() => this.employeeService.employees().length);

  visibleEmployees = computed(() => {
    let list = this.employeeService.employees();

    if (this.onlyActive()) {
      list = list.filter(emp => emp.status === 'active');
    }

    const currentDept = this.department();
    if (currentDept) {
      list = list.filter(emp => emp.department === currentDept);
    }

    return list;
  });

  archiveEmployee(id: number) {
    this.employeeService.archiveEmployee(id);
  }
}
