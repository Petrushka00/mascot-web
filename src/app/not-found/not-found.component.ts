import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    :host {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 80px);
    }

    .not-found-box {
      text-align: center;
      padding: 40px;
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      max-width: 440px;
      width: 100%;
      color: var(--text-main);
      font-family: var(--font-ui);
    }

    h1 {
      font-size: 72px;
      margin: 0;
      color: var(--accent-color);
      line-height: 1;
    }

    h2 {
      margin: 16px 0 8px 0;
      font-size: 22px;
    }

    p {
      color: var(--text-muted);
      margin: 0 0 28px 0;
      font-size: 14px;
    }

    .btn-home {
      display: inline-block;
      background-color: var(--accent-color);
      color: var(--text-main);
      padding: 12px 24px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      transition: opacity 0.2s;
    }

    .btn-home:hover {
      opacity: 0.9;
    }
  `],
  template: `
    <div class="not-found-box">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>Похоже, вы перешли по несуществующему адресу или страница была перемещена.</p>
      <a routerLink="/" class="btn-home">Вернуться на главную</a>
    </div>
  `,
})
export class NotFoundComponent {}
