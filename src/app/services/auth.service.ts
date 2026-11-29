import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  isLoggedIn = signal<boolean>(true);

  toggleAuth(): void {
    this.isLoggedIn.update((value) => !value);
  };

  logout(): void {
    this.isLoggedIn.set(false);
    this.router.navigate(['/']);
  }
}
