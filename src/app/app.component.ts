import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/service/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'gold-analytics-dashboard';

  constructor(private router: Router, public auth: AuthService,) { }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
