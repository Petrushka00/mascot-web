import { Component, OnInit, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { isActive, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employees.service';


export const fullNameValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = typeof control.value === 'string' ? control.value.trim() : '';
  if (!value) return null;

  const words = value.split(/\s+/);
  return words.length >= 2 ? null : {fullName: true};
};


@Component({
  selector: 'app-employee-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-reactive-form.html',
  styleUrl: './employee-reactive-form.css',
})

export class EmployeeReactiveFormComponent implements OnInit {
   private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly id = input<string>();

  readonly departments = ['Разработка', 'Аналитика', 'Дизайн', 'Тестирование', 'Инфраструктура'];
  readonly isLoadingData = signal(false);
  readonly isSubmitting = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly submitted = signal(false);

  private initialValues = {
    name: '',
    position: '',
    department: 'Разработка',
    evaluation: 80,
    isActive: true,
  };

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), fullNameValidator]
    }),

    position: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),

    department: new FormControl('Разработка', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    evaluation: new FormControl(80, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(100)]
    }),

    isActive: new FormControl(true, {
      nonNullable: true
    })

  });


  ngOnInit(): void {
    const employeeId = this.id();
    if (!employeeId) return;

    this.isLoadingData.set(true);
    this.employeeService
      .fetchById(employeeId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (emp) => {
          this.initialValues = {
            name: emp.name,
            position: emp.position,
            department: emp.department,
            evaluation: emp.evaluation,
            isActive: emp.status === 'active',
          };
          this.form.reset(this.initialValues);
          this.isLoadingData.set(false);
        },
        error: () => {
          this.submitError.set('Не удалось загрузить данные сотрудника для редактирования');
          this.isLoadingData.set(false);
        },
      });
  }

 onSubmit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.invalid || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(null);

    const raw = this.form.getRawValue();
    const dto = {
      name: raw.name.trim(),
      position: raw.position.trim(),
      department: raw.department,
      evaluation: Number(raw.evaluation),
      status: raw.isActive ? ('active' as const) : ('archived' as const),
    };

    const employeeId = this.id();
    const request$ = employeeId
      ? this.employeeService.updateEmployee(employeeId, dto)
      : this.employeeService.createEmployee(dto);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.form.reset(this.initialValues);
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.submitError.set('Ошибка при сохранении. Проверьте соединение с сервером.');
        this.isSubmitting.set(false);
      },
    });
  }

  onReset(): void {
    this.submitted.set(false);
    this.submitError.set(null);
    this.form.reset(this.initialValues);
  }
}
