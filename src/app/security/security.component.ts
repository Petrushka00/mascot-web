import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-security',
  standalone: true,
  imports: [],
  templateUrl: './security.component.html',
  styleUrl: './security.component.css',
})
export class SecurityComponent {
  twoFactorEnabled = signal(false);

  saveSecurity() {
    alert('Параметры безопасности сохранены!');
  }
}
