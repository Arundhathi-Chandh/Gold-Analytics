import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  step: 'select' | 'login' | 'signup' = 'select';

  // Shared
  username = '';
  password = '';
  error = '';
  loading = false;

  // Signup
  fullName = '';
  confirmPassword = '';
  signupSuccess = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  nextStep(choice: 'login' | 'signup') {
    this.step = choice;
    this.error = '';
  }

  login() {
    if (!this.username || !this.password) {
      this.error = 'Username and password are required';
      return;
    }

    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      const success = this.auth.login(this.username, this.password);

      if (success) {
        this.snackBar.open('Login successful!', 'Close', {
          duration: 3000,
          panelClass: 'success-snackbar'
        });
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Invalid username or password';
      }
    }, 1000);
  }

  signup() {
    if (!this.fullName || !this.username || !this.password || !this.confirmPassword) {
      this.error = 'Please fill all fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;
    setTimeout(() => {
      this.auth.signup(this.username, this.password, this.fullName);
      this.loading = false;
      this.signupSuccess = true;
      this.snackBar.open('Signup successful! Please log in.', 'Close', {
        duration: 3000,
        panelClass: 'success-snackbar'
      });

      setTimeout(() => {
        this.step = 'login';
        this.signupSuccess = false;
        this.error = '';
      }, 2000);
    }, 1000);
  }
}
