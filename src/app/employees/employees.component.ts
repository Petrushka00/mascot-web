import { Component, OnInit, DestroyRef, signal, computed, input, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employees.service';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';
import { ActiveEmployeesFilterComponent } from '../active-employees-filter/active-employees-filter.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [RouterLink, FormsModule, EmployeeCardComponent, ActiveEmployeesFilterComponent],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent implements OnInit {
  protected readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly department = input<string>();

  onlyActive = signal(false);
  readonly isSubmitting = signal(false);
  readonly mutationError = signal<string | null>(null);

  // Состояние модального окна (null = создание, string = ID редактируемого)
  readonly isModalOpen = signal(false);
  readonly editingEmployeeId = signal<string | null>(null);

  formName = '';
  formPosition = '';
  formEvaluation = 80;

  totalEmployees = computed(() => this.employeeService.employees().length);

  visibleEmployees = computed(() => {
    let list = this.employeeService.employees();

    if (this.onlyActive()) {
      list = list.filter((emp) => emp.status === 'active');
    }

    const currentDept = this.department();
    if (currentDept) {
      list = list.filter((emp) => emp.department === currentDept);
    }

    return list;
  });

  ngOnInit(): void {
    this.employeeService.loadEmployees();
  }

  // Открыть окно для СОЗДАНИЯ
  openAddModal(): void {
    this.editingEmployeeId.set(null);
    this.formName = '';
    this.formPosition = '';
    this.formEvaluation = 80;
    this.mutationError.set(null);
    this.isModalOpen.set(true);
  }

  // Открыть окно для РЕДАКТИРОВАНИЯ
  openEditModal(emp: Employee): void {
    this.editingEmployeeId.set(emp.id);
    this.formName = emp.name;
    this.formPosition = emp.position;
    this.formEvaluation = emp.evaluation;
    this.mutationError.set(null);
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  // 1. CREATE или UPDATE из модального окна
  submitEmployeeForm(): void {
    if (!this.formName.trim() || !this.formPosition.trim()) {
      return;
    }

    this.isSubmitting.set(true);
    this.mutationError.set(null);

    const payload = {
      name: this.formName.trim(),
      position: this.formPosition.trim(),
      evaluation: Number(this.formEvaluation) || 0,
    };

    const editId = this.editingEmployeeId();

    const request$ = editId
      ? this.employeeService.updateEmployee(editId, payload)
      : this.employeeService.createEmployee({
          ...payload,
          department: this.department() || 'Разработка',
          status: 'active',
        });

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.closeModal();
      },
      error: (err: unknown) => {
        console.error('Ошибка сохранения:', err);
        this.mutationError.set(
          editId ? 'Не удалось обновить данные сотрудника' : 'Не удалось добавить сотрудника'
        );
        this.isSubmitting.set(false);
      },
    });
  }

  // 2. UPDATE — архивация / восстановление
  archiveEmployee(id: string): void {
    this.mutationError.set(null);

    this.employeeService
      .toggleArchiveEmployee(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        error: (err: unknown) => {
          console.error('Ошибка при архивации:', err);
          this.mutationError.set('Не удалось обновить статус сотрудника');
        },
      });
  }

  // 3. DELETE — удаление
  deleteEmployee(id: string): void {
    this.mutationError.set(null);

    this.employeeService
      .deleteEmployee(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        error: (err: unknown) => {
          console.error('Ошибка при удалении:', err);
          this.mutationError.set('Не удалось удалить сотрудника');
        },
      });
  }
}
