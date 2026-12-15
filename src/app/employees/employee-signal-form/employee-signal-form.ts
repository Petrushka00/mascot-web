import { Component, OnInit, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import {
  form,
  FormField,
  required,
  minLength,
  min,
  max,
  validate,
  submit,
} from '@angular/forms/signals';
import { EmployeeService } from '../../services/employees.service';

interface EmployeeFormModel{
  name: string;
  position: string;
  department: string;
  evaluation: number;
  isActive: boolean;
}

@Component({
  selector: 'app-employee-signal-form',
  standalone: true,
  templateUrl: './employee-signal-form.html',
  styleUrl: './employee-signal-form.css',
  imports: [FormField, RouterLink],
})

export class EmployeeSignalFormComponent implements OnInit{
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly id = input<string>();
  readonly departments = ['Разработка', 'Аналитика', 'Дизайн', 'Тестирование', 'Инфраструктура'];
  readonly isLoadingData = signal(false);
  readonly submitError = signal<string | null>(null);

  private initialValues: EmployeeFormModel ={
    name: '',
    position: '',
    department: 'Разработка',
    evaluation: 80,
    isActive: true
  };

  readonly model = signal<EmployeeFormModel>({...this.initialValues})

  readonly employeeForm = form(this.model, path =>{
    required(path.name, {message: "Введите ФИО"});
    minLength(path.name, 3, {message: "Минимум три символа"});
    validate(path.name, ({value}) =>{
      const trimmed = value().trim();
      if (!trimmed) return null;
      const words = trimmed.split(/\s+/);
      return words.length >=2 ? null : {kind: "fullName,  message: 'Укажите минимум фамилию и имя через пробел'"}
  })
  required(path.position, {message: "Введите должность"});
  minLength(path.position, 2, {message: "Минимум 2 символа"});

  required(path.department, {message: "Выберете отдел"});

  required(path.evaluation, {message: "Введите оценку"});
  min(path.evaluation, 0, {message: "Оценка должна быть от 0 до 100"});
  max(path.evaluation, 100, {message: "Оценка должна быть от 0 до 100"});
  });

  ngOnInit(): void{
    const employeeId = this.id();
    if (!employeeId) return;

    this.isLoadingData.set(true);
    this.employeeService.fetchById(employeeId).pipe(takeUntilDestroyed(this.destroyRef)).
    subscribe({
      next: (emp) =>{
        this.initialValues = {
            name: emp.name,
            position: emp.position,
            department: emp.department,
            evaluation: emp.evaluation,
            isActive: emp.status === "active",
        }
      this.employeeForm().reset({ ...this.initialValues });
          this.isLoadingData.set(false);
      },
      error: () => {
          this.submitError.set('Не удалось загрузить данные сотрудника для редактирования');
          this.isLoadingData.set(false);
        },
    })
  }
    async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.submitError.set(null);

    await submit(this.employeeForm, async (field) => {
      const raw = field().value();
      const dto = {
        name: raw.name.trim(),
        position: raw.position.trim(),
        department: raw.department,
        evaluation: Number(raw.evaluation),
        status: raw.isActive ? ('active' as const) : ('archived' as const),
      };

      const employeeId = this.id();
      try {
        if (employeeId) {
          await firstValueFrom(this.employeeService.updateEmployee(employeeId, dto));
        } else {
          await firstValueFrom(this.employeeService.createEmployee(dto));
        }

        this.employeeForm().reset({ ...this.initialValues });
        await this.router.navigate(['/employees']);
      } catch {

        this.submitError.set('Ошибка при сохранении. Проверьте соединение с сервером.');
      }
    });
  }
    onReset(): void {
    this.submitError.set(null);
    this.employeeForm().reset({ ...this.initialValues });
    }

}

