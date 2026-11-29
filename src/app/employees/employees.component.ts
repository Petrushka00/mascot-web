import { Component, signal, computed } from "@angular/core"
import { Employee } from '../models/employee.model';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';
import { ActiveEmployeesFilterComponent } from '../active-employees-filter/active-employees-filter.component';


@Component({
  selector: "app-employees",
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
  standalone: true,

  imports: [
    EmployeeCardComponent,
    ActiveEmployeesFilterComponent,
  ],
})

export class EmployeesComponent {

  employees = signal<Employee[]>([
    {
      id: 1,
      name: 'Меладзе Валерий Шотаевич',
      position: 'Frontend-разработчик',
      department: 'Разработка',
      evaluation: 92,
      status: 'active'
    },
    {
      id: 2,
      name: 'Нагиев Дмитрий Владимирович',
      position: 'Backend-разработчик',
      department: 'Разработка',
      evaluation: 87,
      status: 'active'
    },
    {
      id: 3,
      name: 'Шаляпин Прохор Андреевич',
      position: 'Аналитик',
      department: 'Аналитика',
      evaluation: 78,
      status: 'archived'
    },
    {
      id: 4,
      name: 'Соколова Елена Викторовна',
      position: 'UI/UX-дизайнер',
      department: 'Дизайн',
      evaluation: 95,
      status: 'active'
    },
    {
      id: 5,
      name: 'Кузнецов Артём Андреевич',
      position: 'DevOps-инженер',
      department: 'Инфраструктура',
      evaluation: 89,
      status: 'active'
    },
    {
      id: 6,
      name: 'Морозова Ольга Николаевна',
      position: 'QA-инженер',
      department: 'Тестирование',
      evaluation: 84,
      status: 'active'
    },
    {
      id: 7,
      name: 'Волков Максим Олегович',
      position: 'Системный аналитик',
      department: 'Аналитика',
      evaluation: 91,
      status: 'active'
    },
    {
      id: 8,
      name: 'Лебедева Анна Павловна',
      position: 'HR-менеджер',
      department: 'Управление персоналом',
      evaluation: 88,
      status: 'active'
    },
    {
      id: 9,
      name: 'Козлов Сергей Владимирович',
      position: 'Backend-разработчик',
      department: 'Разработка',
      evaluation: 76,
      status: 'archived'
    },
    {
      id: 10,
      name: 'Новикова Наталья Дмитриевна',
      position: 'Продакт-менеджер',
      department: 'Управление продуктом',
      evaluation: 94,
      status: 'active'
    },
    {
      id: 11,
      name: 'Фёдоров Игорь Алексеевич',
      position: 'Frontend-разработчик',
      department: 'Разработка',
      evaluation: 85,
      status: 'active'
    },
    {
      id: 12,
      name: 'Зайцева Татьяна Юрьевна',
      position: 'Бизнес-аналитик',
      department: 'Аналитика',
      evaluation: 90,
      status: 'active'
    },
    {
      id: 13,
      name: 'Егоров Павел Романович',
      position: 'Инженер по информационной безопасности',
      department: 'Безопасность',
      evaluation: 93,
      status: 'active'
    },
    {
      id: 14,
      name: 'Павлова Юлия Евгеньевна',
      position: 'Рекрутер',
      department: 'Управление персоналом',
      evaluation: 81,
      status: 'active'
    },
    {
      id: 15,
      name: 'Семёнов Денис Константинович',
      position: 'Mobile-разработчик',
      department: 'Разработка',
      evaluation: 88,
      status: 'active'
    },
    {
      id: 16,
      name: 'Голубева Виктория Михайловна',
      position: 'Графический дизайнер',
      department: 'Дизайн',
      evaluation: 74,
      status: 'archived'
    },
    {
      id: 17,
      name: 'Виноградов Роман Сергеевич',
      position: 'Data-инженер',
      department: 'Аналитика',
      evaluation: 96,
      status: 'active'
    },
    {
      id: 18,
      name: 'Богданова Ксения Александровна',
      position: 'Проджект-менеджер',
      department: 'Управление продуктом',
      evaluation: 86,
      status: 'active'
    },
    {
      id: 19,
      name: 'Воробьёв Андрей Игоревич',
      position: 'Автоматизатор тестирования',
      department: 'Тестирование',
      evaluation: 91,
      status: 'active'
    },
    {
      id: 20,
      name: 'Филиппова Светлана Васильевна',
      position: 'Технический писатель',
      department: 'Разработка',
      evaluation: 83,
      status: 'active'
    },
    {
      id: 21,
      name: 'Марков Кирилл Денисович',
      position: 'Системный администратор',
      department: 'Инфраструктура',
      evaluation: 79,
      status: 'archived'
    },
    {
      id: 22,
      name: 'Белова Екатерина Аркадьевна',
      position: 'Продуктовый аналитик',
      department: 'Аналитика',
      evaluation: 94,
      status: 'active'
    },
    {
      id: 23,
      name: 'Комаров Никита Вячеславович',
      position: 'Fullstack-разработчик',
      department: 'Разработка',
      evaluation: 90,
      status: 'active'
    },
    {
      id: 24,
      name: 'Орлова Дарья Станиславовна',
      position: 'Специалист по обучению и развитию',
      department: 'Управление персоналом',
      evaluation: 87,
      status: 'active'
    },
    {
      id: 25,
      name: 'Киселёв Владислав Петрович',
      position: 'Архитектор ПО',
      department: 'Разработка',
      evaluation: 97,
      status: 'active'
    },
    {
      id: 26,
      name: 'Макарова Алина Тимуровна',
      position: 'QA-инженер',
      department: 'Тестирование',
      evaluation: 82,
      status: 'active'
    },
    {
      id: 27,
      name: 'Андреев Евгений Борисович',
      position: 'Backend-разработчик',
      department: 'Разработка',
      evaluation: 71,
      status: 'archived'
    },
    {
      id: 28,
      name: 'Ковалёва Марина Олеговна',
      position: 'UI/UX-дизайнер',
      department: 'Дизайн',
      evaluation: 89,
      status: 'active'
    },
    {
      id: 29,
      name: 'Ильин Антон Геннадьевич',
      position: 'SRE-инженер',
      department: 'Инфраструктура',
      evaluation: 92,
      status: 'active'
    },
    {
      id: 30,
      name: 'Гусева Полина Руслановна',
      position: 'Scrum-мастер',
      department: 'Управление продуктом',
      evaluation: 85,
      status: 'active'
    },
    {
      id: 31,
      name: 'Титов Тимур Маратович',
      position: 'ML-инженер',
      department: 'Аналитика',
      evaluation: 95,
      status: 'active'
    },
    {
      id: 32,
      name: 'Кузьмина Валерия Анатольевна',
      position: 'HR-бизнес-партнёр',
      department: 'Управление персоналом',
      evaluation: 90,
      status: 'active'
    },
    {
      id: 33,
      name: 'Яковлев Глеб Эдуардович',
      position: 'Frontend-разработчик',
      department: 'Разработка',
      evaluation: 77,
      status: 'archived'
    }
  ]);


  onlyActive = signal(false);


  totalEmployees = computed(() => this.employees().length);


  visibleEmployees = computed(() => {
    if (this.onlyActive()) {
      return this.employees().filter(
        employee => employee.status === 'active'
      );
    }

    return this.employees();
  });


  archiveEmployee(id: number) {
  this.employees.update((list: Employee[]) =>
    list.map(employee =>
      employee.id === id
        ? { ...employee, status: 'archived' }
        : employee
    )
  );
}
}

