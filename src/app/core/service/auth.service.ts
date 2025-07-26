import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string): boolean {
    const user = JSON.parse(localStorage.getItem(username) || '{}');
    if (user?.password === password) {
      localStorage.setItem('token', username);
      return true;
    }
    return false;
  }

  signup(username: string, password: string, fullName: string): void {
    const user = { username, password, fullName };
    localStorage.setItem(username, JSON.stringify(user));
    localStorage.setItem('token', username);
  }


  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}
