import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, Observable, tap } from 'rxjs';
import { Employee } from '../models/employee.model';

export type CreateEmployeeDto = Omit<Employee, 'id'>;

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/employees';

  readonly employees = signal<Employee[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  // 1. READ — загрузка всего списка
  loadEmployees(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http
      .get<Employee[]>(this.apiUrl)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => this.employees.set(data),
        error: (err) => {
          console.error('Ошибка загрузки сотрудников:', err);
          this.error.set('Не удалось загрузить список сотрудников');
        },
      });
  }

  // 2. READ — поиск в локальном состоянии
  getById(id: string): Employee | undefined {
    return this.employees().find((emp) => emp.id === id);
  }

  // 2.1. READ — загрузка одного сотрудника с сервера по ID
  fetchById(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  // 3. CREATE — добавление нового сотрудника
  createEmployee(dto: CreateEmployeeDto): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, dto).pipe(
      tap((created) => {
        this.employees.update((list) => [...list, created]);
      })
    );
  }

  // 4. UPDATE — частичное обновление данных сотрудника
  updateEmployee(id: string, changes: Partial<Employee>): Observable<Employee> {
    return this.http.patch<Employee>(`${this.apiUrl}/${id}`, changes).pipe(
      tap((updated) => {
        this.employees.update((list) =>
          list.map((emp) => (emp.id === id ? updated : emp))
        );
      })
    );
  }

  // 4.1. UPDATE — архивация сотрудника
  toggleArchiveEmployee(id: string): Observable<Employee> {
    const current = this.getById(id);
    const nextStatus = current?.status === 'archived' ? 'active' : 'archived';

    return this.updateEmployee(id, { status: nextStatus });
  }

  // 5. DELETE — удаление сотрудника
  deleteEmployee(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.employees.update((list) => list.filter((emp) => emp.id !== id));
      })
    );
  }
}
