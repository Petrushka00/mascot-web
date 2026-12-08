import { Component, input, output } from '@angular/core'
import { Employee } from '../models/employee.model';
import { RouterLink } from '@angular/router'


@Component({
  selector: 'app-employee-card',
  templateUrl: './employee-card.component.html',
  styleUrl: './employee-card.component.css',
  imports: [RouterLink],
  standalone: true,
})

export class EmployeeCardComponent{

  employee = input.required<Employee>();

  archive = output<string>();
  remove = output<string>();
  edit = output<Employee>();

  archiveEmployee(){
    this.archive.emit(this.employee().id);
  };

   removeEmployee() {
    this.remove.emit(this.employee().id);
  }

  editEmployee() {
    this.edit.emit(this.employee());
  }
}
