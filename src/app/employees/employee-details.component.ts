import { Component, input, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../services/employees.service';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="padding: 24px; color: var(--text-main); font-family: var(--font-ui); max-width: 600px;">
      <a routerLink="/employees" style="color: var(--accent-color); text-decoration: none; font-size: 14px;">
        ← Назад к списку сотрудников
      </a>

      @if (employeeResource.isLoading()) {
        <div style="margin-top: 20px; background: var(--bg-card); padding: 24px; border-radius: 12px; border: 1px solid var(--border-color);">
          <p>Загрузка данных сотрудника...</p>
        </div>
      } @else if (employeeResource.error()) {
        <div style="margin-top: 20px; background: var(--bg-card); padding: 24px; border-radius: 12px; border: 1px solid var(--border-color);">
          <h3>Сотрудник с ID #{{ id() }} не найден</h3>
        </div>
      } @else if (employeeResource.hasValue()) {
        @let emp = employeeResource.value();
        <div style="margin-top: 20px; background: var(--bg-card); padding: 28px; border-radius: 12px; border: 1px solid var(--border-color);">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;">
            <div>
              <span style="color: var(--text-muted); font-size: 13px;">ID #{{ emp.id }}</span>
              <h2 style="margin: 4px 0 0 0;">{{ emp.name }}</h2>
            </div>
            <span style="background: var(--accent-color); padding: 4px 12px; border-radius: 20px; font-size: 13px;">
              Оценка: {{ emp.evaluation }}%
            </span>
          </div>

          <div style="display: grid; gap: 12px; border-top: 1px solid var(--border-color); padding-top: 16px; margin-top: 16px;">
            <div><strong style="color: var(--text-muted);">Должность:</strong> {{ emp.position }}</div>
            <div><strong style="color: var(--text-muted);">Отдел:</strong> {{ emp.department }}</div>
            <div>
              <strong style="color: var(--text-muted);">Статус:</strong>
              {{ emp.status === 'active' ? 'Активен' : 'В архиве' }}
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class EmployeeDetailsComponent {
  private employeeService = inject(EmployeeService);

  readonly id = input<string>('');

  readonly employeeResource = rxResource({
    params: () => this.id() || undefined,
    stream: ({ params: id }) => this.employeeService.fetchById(id)
  });
}

