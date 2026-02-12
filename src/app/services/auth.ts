import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private key = 'isLoggedIn';

  login(email: string, password: string): boolean {
    if (email === 'admin@gmail.com' && password === '1234') {
      localStorage.setItem(this.key, 'true');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.key);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.key) === 'true';
  }
}
