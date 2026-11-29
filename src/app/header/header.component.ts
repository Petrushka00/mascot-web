import { Component, inject } from "@angular/core";
import { AuthService } from '../services/auth.service';

@Component ({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  standalone: true
})

export class HeaderComponent{
  protected authService = inject(AuthService);
}
