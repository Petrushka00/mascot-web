import { Component, inject } from "@angular/core";
import { AuthService } from "../services/auth.service";

@Component ({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
  standalone: true
})

export class SettingsComponent{
 authService = inject(AuthService);

  onLogout() {
    this.authService.logout();
  }
}
