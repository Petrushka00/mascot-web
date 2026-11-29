import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  template: `
    <div class="settings-card">
      <h3>Основные настройки профиля</h3>
      <div class="form-group">
        <label>Имя пользователя</label>
        <input type="text" value="Администратор" />
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" value="admin@mascot-web.ru" />
      </div>
      <div class="actions">
        <button class="btn-save">Сохранить</button>
        <button class="btn-logout" (click)="authService.logout()">Выйти из аккаунта</button>
      </div>
    </div>
  `,
  styleUrl: './settings.component.css'
})
export class ProfileSettingsComponent {
  authService = inject(AuthService);
}
