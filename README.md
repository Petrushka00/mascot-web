# MASCOT — Multi-Agent System for Corporate Orchestration of Talent

Интерфейс мультиагентной системы по оценке сотрудников и формированию команд. Проект разработан на платформе **Angular** с фиксированной темной раскладкой для настольных компьютеров (PC).

## Выполнено за 25-28 октября 2026


#### 1. Страницы приложения

Помимо главной страницы в `App` подключены три экрана: `EmployeesComponent` (сотрудники), `TeamsComponent` (команды) и `EvaluateComponent` (оценки). Они импортированы в `app.ts` и отображаются через `@switch` в `app.html`, поэтому требование о нескольких страницах помимо главной выполнено.

`ProjectsComponent` и `CreateProjectComponent` пока неготовы, это просто заготовки.

#### 2. Навигация и переключение страниц

Переключение работает следующим образом: sidebar вызывает `selectPage(...)` по событию `(click)`, отправляет выбранный ключ через `pageChanged`, а `App.navigateTo($event)` записывает его в сигнал `currentPage`. `app.html` выбирает нужную страницу с помощью `@switch` и `@case`.

Кнопки навигации находятся в отдельном `SidebarComponent`, а не внутри Header и не непосредственно под ним. Если задание требует именно такого размещения, этот визуальный пункт еще не выполнен буквально.

#### 3. Event Binding, Class Binding и Property Binding

В кнопках sidebar применены привязки:

- `(click)` вызывает обработчик выбора страницы;
- `[class.active]` добавляет класс активному разделу;
- `[disabled]` отключает кнопку уже выбранной страницы;
- `[activePage]` передает sidebar текущую страницу из родительского компонента.

Таким образом, активное состояние выделяется через Class Binding, а Property Binding используется для состояния `disabled`.

#### 4. Массив, `@for`, `track` и `@empty`

Массивы объектов используются на страницах сотрудников и оценок. Их шаблоны обходят записи через `@for`, используют уникальный и стабильный `id` для `track` и показывают пустое состояние через `@empty`.


В `evaluate.component.html` аналогично используется `@for (evaluation of evaluations; track evaluation.id)`; при пустом массиве выводится сообщение «Нет данных об оценках».

#### 5. Ссылка `#variable`

Ссылки на элементы шаблона используются в `teams.component.html`: `#searchKeyEmployees` и `#searchKey`. Их значения читаются в условиях `@if` и выводятся интерполяцией. 


## Выполнено за 01.11.2026

#### 1. Отображение проектов**

- Вывод проектов в виде отдельных карточек с использованием CSS Grid и Flexbox.
- Отображение идентификатора, названия, бюджета и статуса проекта.
- Визуальное разделение активных и архивных проектов с помощью CSS-стилей.

#### 2. Создание проектов**

- Реализована форма добавления проекта с полями названия и бюджета.
- Добавление новых записей в общий список с помощью Angular Signals (`signal`).
- Автоматическое присвоение уникального идентификатора и статуса `active`.
- Проверка заполнения названия и корректности бюджета.

#### 3. Управление проектами**

- Реализована фильтрация проектов по статусу: все проекты или только активные.
- Добавлена возможность архивирования проекта с изменением его статуса на `completed`.
- Реализована очистка всего списка проектов.
- Для изменения и получения данных используются Angular Signals (`signal`) и Computed (`computed`).

#### 4. Аналитика проектов**

- Автоматический подсчёт общего количества проектов.
- Расчёт суммарного бюджета только активных проектов.
- Использование `computed` для автоматического пересчёта показателей при изменении данных.
- Форматирование денежных значений в рублях с помощью Angular CurrencyPipe.


## Выполнено за 08.11.2026 

#### 1. Блок отображения сотрудников

Реализован блок отображения сотрудников в виде компактных горизонтальных карточек.

Каждая карточка содержит основную информацию о сотруднике, его статус и оценку. Дополнительная информация и действия располагаются в отдельной нижней строке.

#### 2. Структура блока

Блок состоит из двух основных компонентов:

- **EmployeesComponent** — родительский компонент. Хранит список сотрудников и управляет их данными.
- **EmployeeCardComponent** — дочерний компонент. Отвечает за отображение информации об одном сотруднике и передачу события архивации.

#### 3. Модель данных Employee

Для хранения информации о сотрудниках используется интерфейс `Employee`.

```ts
export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  evaluation: number;
  status: 'active' | 'archived';
}
```

#### 4. Хранение данных

В родительском компоненте `EmployeesComponent` список сотрудников хранится с помощью Angular Signals.

```
employees = signal<Employee[]>([
  {
    ...
  }
]);
```

Использование `signal` позволяет реактивно обновлять интерфейс при изменении списка сотрудников.

#### 5. Передача данных в карточку

Для отображения каждого сотрудника используется отдельный компонент `EmployeeCardComponent`.

Данные передаются из родительского компонента через `input.required`.

```
employee = input.required<Employee>();
```

Это позволяет дочернему компоненту получать объект сотрудника и использовать его поля в HTML-шаблоне.

#### 6. Архивация сотрудников

Для реализации архивации используется механизм передачи событий из дочернего компонента в родительский.

В `EmployeeCardComponent` создаётся выходное событие:

```
archive = output<number>();

archiveEmployee() {
  this.archive.emit(this.employee().id);
}
```

При нажатии на кнопку «Архивировать» дочерний компонент передаёт ID сотрудника родительскому компоненту.

В `EmployeesComponent` реализована функция изменения статуса:

```
archiveEmployee(id: number) {
  this.employees.update(list =>
    list.map(employee =>
      employee.id === id
        ? { ...employee, status: 'archived' }
        : employee
    )
  );
}
```

В данном случае используются:

- `update()` — обновление значения сигнала;
- `map()` — перебор массива сотрудников;
- оператор `...` — создание копии объекта с сохранением остальных свойств;
- условие проверки ID — определение сотрудника, которого необходимо архивировать.

При архивации изменяется только статус выбранного сотрудника. Остальные данные остаются без изменений.

#### 7. Передача события в родительский компонент

В HTML-шаблоне родительского компонента дочерняя карточка подключается следующим образом:

```
<div class="employees-grid">
  @for (employee of visibleEmployees(); track employee.id) {
    <app-employee-card
      [employee]="employee"
      (archive)="archiveEmployee($event)"
    />
  } @empty {
    <p>Сотрудники не найдены.</p>
  }
</div>
```

Здесь:

- `@for` — перебирает список сотрудников;
- `track employee.id` — помогает Angular отслеживать элементы по уникальному идентификатору;
- `[employee]="employee"` — передаёт данные сотрудника в карточку;
- `(archive)` — подписывается на событие архивации;
- `$event` — получает ID сотрудника, переданный дочерним компонентом;
- `@empty` — отображает сообщение, если список пуст.

#### 8. Использование ng-content

Для возможности передачи дополнительной информации в карточку используется механизм `ng-content`.

```
<ng-content select="[card-extra]"></ng-content>
```

Он позволяет вставлять дополнительное содержимое в заранее определённое место карточки без изменения её основного шаблона.

Это делает компонент более гибким и позволяет использовать его в разных сценариях.

#### 9. Организация интерфейса

Карточка сотрудника разделена на две части.

Основная строка содержит:

- ID сотрудника;
- ФИО;
- должность;
- отдел;
- статус;
- оценку.

Нижняя строка содержит:

- дополнительную информацию;
- кнопку «Архивировать»;
- кнопку «Подробнее».

Для расположения информации используется CSS Grid. Это позволяет выровнять данные по столбцам и сохранить одинаковую структуру всех карточек.

Статусы сотрудников визуально различаются:

- активный сотрудник — зелёный индикатор;
- сотрудник в архиве — красный индикатор.

Для карточек используется общая цветовая система проекта MASCOT.


## Выполнено за 21.11.2026

#### 1. Сервис управления проектами 

Реализована архитектура разделения ответственности: состояние и бизнес-логика управления проектами вынесены из компонентов в отдельный глобальный сервис `ProjectService` (`src/app/services/project.service.ts`).

Сервис зарегистрирован с областью видимости `providedIn: 'root'`, что делает его единым источником данных (Singleton) для всего приложения.

#### 2. Модель данных Project

Для типизации проектных направлений используется интерфейс `Project`.

```ts
export interface Project {
  id: number;
  name: string;
  status: 'active' | 'completed';
  budget: number;
}
```

#### 3. Конфигурация через InjectionToken 

Для хранения бизнес-ограничений предметной области создан токен `PROJECT_CONFIG` с фабрикой по умолчанию.

```ts
export interface ProjectConfig {
  maxProjects: number;
  minBudget: number;
}

export const PROJECT_CONFIG = new InjectionToken<ProjectConfig>('PROJECT_CONFIG', {
  providedIn: 'root',
  factory: () => ({ maxProjects: 10, minBudget: 1000 })
});
```

Токен внедряется в `ProjectService` через `inject(PROJECT_CONFIG)` и используется для валидации при создании новых проектов.

#### 4. Инкапсуляция состояния и Signals 

Внутри `ProjectService` список проектов хранится в приватном сигнале с автоматической синхронизацией в `localStorage` через `effect()`. Внешним компонентам отдаётся защищённое представление только для чтения и вычисляемые показатели (`computed`).

```ts
private readonly _projects = signal<Project[]>(this.loadProjects());
readonly projects = this._projects.asReadonly();

readonly totalProjectsCount = computed(() => this._projects().length);
readonly totalActiveBudget = computed(() =>
  this._projects()
    .filter(p => p.status === 'active')
    .reduce((total, p) => total + Number(p.budget), 0)
);
```

Использование `.asReadonly()` запрещает компонентам напрямую изменять массив минуя методы сервиса.

#### 5. Операции над проектами 

В `ProjectService` реализованы три иммутабельные операции с проверкой входных данных:

- `createProject(name, budget)` — проверяет непустое название, минимальный бюджет и общий лимит из токена, после чего добавляет новый проект через `[...list, newProject]`;
- `archiveProject(id)` — меняет статус выбранного проекта на `'completed'`;
- `removeProject(id)` / `removeAllProjects()` — удаляет отдельный проект через `.filter()` или очищает список через `.set([])`.

```ts
archiveProject(id: number): void {
  this._projects.update(list =>
    list.map(p => (p.id === id ? { ...p, status: 'completed' } : p))
  );
}
```

#### 6. Синхронное использование в двух компонентах 

Один и тот же экземпляр `ProjectService` внедрён через `inject()` в два независимых компонента:

- **ProjectsComponent** (`src/app/projects/projects.component.ts`) — отвечает за отображение списка, локальную UI-фильтрацию (`onlyActiveProjects`) и вызов методов создания и архивации.
- **DashboardComponent** (`src/app/dashboard/dashboard.component.ts`) — выводит сводную статистику (`totalProjectsCount()` и `totalActiveBudget()`) в карточке метрик «Проекты».

```ts
protected readonly projectService = inject(ProjectService);
```

При добавлении или архивации проекта в `ProjectsComponent` показатели на дашборде обновляются синхронно.

#### 7. Изоляция состояния через локальный Provider 

Для демонстрации иерархии инжекторов создан компонент-песочница `ProjectSandboxComponent` (`src/app/projects/project-sandbox.component.ts`), в метаданных которого указан локальный провайдер:

```ts
@Component({
  selector: 'app-project-sandbox',
  standalone: true,
  providers: [ProjectService],
  // ...
})
```

В данном случае используются два уровня регистрации:

- `providedIn: 'root'` — регистрирует сервис в корневом `EnvironmentInjector` и разделяет общее состояние между всеми компонентами приложения;
- локальный `providers: [ProjectService]` — создаёт отдельный экземпляр сервиса в `ElementInjector` конкретного компонента.

Добавление или удаление тестовых проектов внутри песочницы не влияет на основной список проектов в `ProjectsComponent` и аналитику в `DashboardComponent`.

## Выполнено за 28-29.11.2026

### 1. Маршрутизация и навигационное меню (`routerLink` и активное состояние)
* В файле `src/app/app.config.ts` подключён `provideRouter(routes, withComponentInputBinding())`.
* В `src/app/app.routes.ts` настроены маршруты для всех разделов приложения: `/`, `/employees`, `/employees/:id`, `/teams`, `/projects`, `/evaluate`, `/settings`.
* В боковом меню (`src/app/sidebar/sidebar.component.html`) клиентская навигация без перезагрузки страницы реализована через директиву `routerLink`.
* Подсветка текущего активного пункта меню выполнена с помощью `routerLinkActive="active"`. Для корневого маршрута `/` добавлено точное сопоставление `[routerLinkActiveOptions]="{ exact: true }"`, чтобы пункт «Обзор» не оставался активным на вложенных страницах.

### 2. Динамический параметр пути и Query-параметры
* **Динамический параметр пути (`/employees/:id`)**:
  * В компоненте карточки сотрудника (`EmployeeCardComponent`) кнопка «Подробнее →» привязана к маршруту `[routerLink]="['/employees', employee().id]"`.
  * Страница `EmployeeDetailsComponent` получает идентификатор напрямую из URL с помощью реактивного сигнала `input()` с преобразованием строки в число (`transform: (value) => Number(value ?? 0)`) и запрашивает данные сотрудника из `EmployeeService`.
* **Query-параметры (`?department=...`)**:
  * На странице `/employees` реализована панель быстрой фильтрации по отделам (`Разработка`, `Аналитика`, `Дизайн`, `Тестирование`, `Инфраструктура`) с использованием `[queryParams]="{ department: '...' }"`.
  * `EmployeesComponent` считывает параметр `department` через `input<string>()` и через `computed()` объединяет фильтрацию по отделу из URL с локальным фильтром активности сотрудников (`onlyActive`).

### 3. Вложенные маршруты (`children`) с общей оболочкой и собственным `<router-outlet>`
* Раздел `/settings` (`SettingsComponent`) спроектирован как общая оболочка (Layout): он отображает заголовок раздела, локальную навигацию по вкладкам и собственный дочерний `<router-outlet>`.
* В конфигурации маршрута `settings` определены дочерние маршруты `children`:
  * `/settings/profile` (`ProfileSettingsComponent`) — управление данными учётной записи и кнопка выхода из системы.
  * `/settings/security` (`SecurityComponent`) — форма смены пароля и переключатель двухфакторной аутентификации (2FA) на базе `signal()`.

### 4. Редирект (`redirectTo`) и обработка неизвестных URL (`**`)
* **Редирект**: при открытии базового пути `/settings` срабатывает правило `{ path: '', pathMatch: 'full', redirectTo: 'profile' }`, автоматически перенаправляющее пользователя на вкладку профиля (`/settings/profile`).
* **Страница 404**: последним элементом массива `routes` установлен wildcard-маршрут `{ path: '**', component: NotFoundComponent }`. При вводе любого несуществующего адреса отображается центрированная карточка ошибки 404 с кнопкой возврата на главную страницу (`routerLink="/"`).

### 5. Функциональный Route Guard (`CanActivateFn`)
* В файле `src/app/guards/auth.guard.ts` реализован функциональный гард `authGuard: CanActivateFn`.
* Гард использует функцию `inject()` для доступа к `AuthService` и `Router`.
* Если `auth.isLoggedIn()` возвращает `true`, переход в защищённый раздел `/settings` (и все его дочерние маршруты) разрешается. Если `false` — гард прерывает навигацию и возвращает `router.createUrlTree(['/'])` для перенаправления на главную страницу.
* **Интерактивная проверка в UI (`HeaderComponent`)**: в верхней панели приложения (`src/app/header/`) добавлена кнопка-переключатель (toggle) «Войти» / «Выйти», связанная с сигналом `AuthService.isLoggedIn()`. С её помощью можно в один клик менять статус авторизации прямо в браузере, проверять блокировку доступа к `/settings` в неавторизованном режиме и автоматический редирект на `/` при выходе из системы.

### 6. Ленивая загрузка (`Lazy Loading`)
* Раздел оценки персонала (`/evaluate`) подключён асинхронно через `loadComponent`:
  ```typescript
  {
    path: 'evaluate',
    loadComponent: () =>
      import('./evaluate/evaluate.component').then((m) => m.EvaluateComponent),
  }
  ```

  ## Выполнено за 08.12.2026

### 1. Подключение тестового backend (`JSON Server`) и `HttpClient`
* **Тестовый API**: в корень проекта добавлен файл `db.json` с коллекцией `employees` (идентификаторы `id` приведены к строковому типу в соответствии с `json-server@1.0.0-beta.3`). В `package.json` добавлен скрипт `"server": "json-server db.json --port 3000"`.
* **Конфигурация `HttpClient`**: в `src/app/app.config.ts` в массив `providers` добавлен `provideHttpClient(withInterceptors([loggingInterceptor]))`.

### 2. Функциональный HTTP Interceptor (`loggingInterceptor`)
* В файле `src/app/interceptors/logging.interceptor.ts` реализован перехватчик `loggingInterceptor: HttpInterceptorFn`.
* Перехватчик перехватывает все исходящие HTTP-запросы и входящие ответы, логируя в консоль браузера HTTP-метод (`GET`, `POST`, `PATCH`, `DELETE`), полный URL запроса (`req.urlWithParams`) и статус ответа (`event.status`).

### 3. API-сервис и полный CRUD (`EmployeeService`)
* Вся работа с `HttpClient` вынесена из компонентов в `src/app/services/employees.service.ts` (адрес API: `http://localhost:3000/employees`), модель `Employee` в `src/app/models/employee.model.ts` переведена на `id: string`.
* Реализованы все операции CRUD с реактивным обновлением локального сигнала `employees = signal<Employee[]>([])`:
  * **Получение списка (`GET /employees`)**: метод `loadEmployees()` загружает коллекцию с сервера и записывает её в сигнал `employees`.
  * **Получение одного элемента (`GET /employees/:id`)**: метод `fetchById(id: string)` возвращает `Observable<Employee>` для загрузки детальной карточки по ID.
  * **Создание (`POST /employees`)**: метод `createEmployee(dto: CreateEmployeeDto)` отправляет нового сотрудника на сервер и добавляет созданный объект в конец массива `employees` через `employees.update()`.
  * **Редактирование (`PATCH /employees/:id`)**: метод `updateEmployee(id: string, changes: Partial<Employee>)` частично обновляет данные сотрудника на сервере и заменяет обновлённую запись в сигнале `employees`. Дополнительно реализован метод `toggleArchiveEmployee(id: string)` для переключения статуса `active` ↔ `archived`.
  * **Удаление (`DELETE /employees/:id`)**: метод `deleteEmployee(id: string)` удаляет запись на сервере и отфильтровывает её из локального сигнала `employees`.

### 4. Автозагрузка, обновление UI без перезагрузки и отписка (`EmployeesComponent` и `EmployeeCardComponent`)
* **Автозагрузка при открытии**: в `src/app/employees/employees.component.ts` в хуке жизненного цикла `ngOnInit()` вызывается `this.employeeService.loadEmployees()`.
* **UI для CRUD-операций**:
  * В `EmployeesComponent` и `src/app/employees/employees.component.html` реализовано модальное окно (`isModalOpen`, `FormsModule` / `[(ngModel)]`) с полями ввода **ФИО**, **должности** и **оценки (%)**, которое работает в двух режимах: создание нового сотрудника (`openAddModal()`) и редактирование выбранного (`openEditModal(emp)`).
  * В `src/app/employee-card/employee-card.component.ts` и `employee-card.component.html` добавлены выходные события `edit = output<Employee>()` и `remove = output<string>()`
  * После успешного ответа от сервера интерфейс обновляется мгновенно без перезагрузки страницы (`F5`).
* **Управление подписками**: в `EmployeesComponent` инжектирован `DestroyRef`, а все HTTP-подписки (`submitEmployeeForm`, `archiveEmployee`, `deleteEmployee`) завершаются через `.pipe(takeUntilDestroyed(this.destroyRef))` для предотвращения утечек памяти при уходе со страницы.

### 5. Обработка состояний интерфейса, ошибок и `rxResource`
* **4 состояния списка (`src/app/employees/employees.component.html`)**:
  1. **Загрузка (`@if (employeeService.loading())`)** — отображает текст «Загрузка списка сотрудников...»; флаг `loading` гарантированно сбрасывается через оператор `finalize()` в сервисе.
  2. **Ошибка загрузки (`@else if (employeeService.error())`)** — выводит сообщение об ошибке и кнопку «Повторить попытку» (`loadEmployees()`).
  3. **Пустой список (`@empty`)** — отображает заглушку «Сотрудники не найдены.».
  4. **Успешное отображение (`@for`)** — рендерит список карточек `<app-employee-card>`.
* **Обработка ошибок мутаций и блокировка кнопки**: при ошибках `POST`, `PATCH` или `DELETE` в блоке `error:` устанавливается сигнал `mutationError`, который выводится пользователю над списком. На время выполнения запроса сохранения кнопка «Сохранить» блокируется через `[disabled]="isSubmitting()"`.
* **Детальная страница через `rxResource` (`src/app/employees/employee-details.component.ts`)**: загрузка сотрудника на маршруте `/employees/:id` переведена на `rxResource()`, который автоматически вызывает `employeeService.fetchById(id)` при изменении параметра пути и отображает состояния `isLoading()`, `error()` (если ID не найден) и `hasValue()`.


## Выполнено за 15.12.2026

### 1. Маршрутизация и навигация для обеих страниц форм (`app.routes.ts`, `employees.component.html`, `employee-card.component.html`)
* В файле `src/app/app.routes.ts` добавлены маршруты для создания и редактирования сотрудника обоими подходами (размещены строго выше динамического маршрута `employees/:id` для корректного сопоставления путей):
  * `employees/reactive/new` и `employees/reactive/:id/edit` → `EmployeeReactiveFormComponent`.
  * `employees/signal/new` и `employees/signal/:id/edit` → `EmployeeSignalFormComponent`.
* В шапке списка сотрудников (`src/app/employees/employees.component.html`) добавлены кнопки-ссылки `+ Reactive Form` и `+ Signal Form` для быстрого перехода к созданию записи.
* В карточке сотрудника (`src/app/employee-card/employee-card.component.html` и `.css`) добавлены ссылки `Ред. (Reactive)` и `Ред. (Signal)` для перехода к редактированию выбранной карточки, а стили `.card-actions a` унифицированы с кнопками действий.

### 2. Первая страница формы — Reactive Forms (`src/app/employees/employee-reactive-form/`)
* **Типизированная структура (`employee-reactive-form.ts`)**: создана строгая типизированная форма на базе `new FormGroup` и `new FormControl` с опцией `{ nonNullable: true }` для 5 полей разных типов:
  * `name` (`<input type="text">`) — ФИО сотрудника.
  * `position` (`<input type="text">`) — должность.
  * `department` (`<select>`) — выбор отдела из списка (`Разработка`, `Аналитика`, `Дизайн`, `Тестирование`, `Инфраструктура`).
  * `evaluation` (`<input type="number">`) — оценка эффективности (0–100).
  * `isActive` (`<input type="checkbox">`) — статус активности (при сохранении преобразуется в `status: 'active' | 'archived'`).
* **Валидация (`employee-reactive-form.ts` и `.html`)**:
  * Подключены встроенные валидаторы `Validators.required`, `Validators.minLength(3)`, `Validators.minLength(2)`, `Validators.min(0)` и `Validators.max(100)`.
  * Реализован собственный валидатор `fullNameValidator: ValidatorFn`, проверяющий наличие минимум двух слов через пробел (фамилия и имя).
  * Сообщения об ошибках выводятся в шаблоне после потери фокуса (`touched`) или попытки отправки (`submitted()`).
* **Загрузка, отправка и сброс**:
  * При открытии маршрута `:id/edit` в `ngOnInit()` через `EmployeeService.fetchById(id)` (с отпиской через `takeUntilDestroyed`) загружаются актуальные данные сотрудника и заполняют форму (`form.reset(initialValues)`).
  * При отправке (`onSubmit()`) данные передаются в `EmployeeService.createEmployee()` или `updateEmployee()`. На время запроса кнопки блокируются сигналом `isSubmitting()`, при ошибке API выводится сообщение `submitError()` без потери введённых данных, а кнопка «Сбросить» возвращает форму к исходным значениям (`onReset()`).

### 3. Вторая страница формы — Signal Forms (`src/app/employees/employee-signal-form/`)
* **Модель и дерево полей (`employee-signal-form.ts` и `.html`)**:
  * Источником данных выступает `WritableSignal` (`model = signal<EmployeeFormModel>(...)`), на основе которого через `form(this.model, path => ...)` построено дерево полей `employeeForm` и привязано к шаблону директивой `[formField]` из `@angular/forms/signals`.
  * Вёрстка (`employee-signal-form.html`) и стили (`employee-signal-form.css`) полностью идентичны странице на Reactive Forms.
* **Схема валидации**:
  * В callback-функции схемы зарегистрированы встроенные правила `required`, `minLength`, `min`, `max` и кастомное правило `validate(path.name, ...)` с проверкой наличия пробела между фамилией и именем.
  * Состояние полей и вывод ошибок реализованы реактивно через сигналы `invalid()`, `touched()` и `errors()`.
* **Отправка, предзаполнение и сброс**:
  * При редактировании данные загружаются в `ngOnInit()` и применяются через `employeeForm().reset(...)`.
  * Отправка выполняется через функцию `submit(this.employeeForm, async field => ...)` с вызовом `EmployeeService` через `firstValueFrom()`, автоматической блокировкой кнопок во время выполнения (`employeeForm().submitting()`) и сохранением введённых данных при сетевой ошибке (`submitError()`).



## Команды разработки (Development Guide)

Этот проект был сгенерирован с помощью [Angular CLI](https://github.com/angular/angular-cli). Ниже приведены основные команды для работы:

### Установка зависимостей
Перед первым запуском обязательно установите пакеты с флагом обхода строгих peer-контрактов для стабильной сборки дерева npm:
```bash
npm install --legacy-peer-deps
```

### Запуск сервера (Development server)
Для запуска локального сервера разработки выполните:
```bash
ng serve --open
```
После компиляции приложение автоматически откроется в браузере по адресу: `http://localhost:4200/`. Страница будет автоматически перезагружаться при изменении любых исходных файлов.

### Создание новых компонентов (Code scaffolding)
Чтобы сгенерировать новый компонент, страницу, директиву или сервис, используйте встроенные инструменты генерации:
```bash
ng generate component component-name
```
Для получения полного списка доступных шаблонов генерации запустите `ng generate --help`.

### Сборка проекта (Building)
Чтобы собрать проект для продакшена, выполните:
```bash
ng build
```
Скомпилированные файлы проекта будут сохранены в директории `dist/`. По умолчанию сборка оптимизирует приложение для максимальной производительности и скорости работы.
