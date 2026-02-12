import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgIf, CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NgIf],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';
  error = false;

  constructor(private router: Router) {}

  onLogin() {

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      this.error = true;
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (
      this.username === parsedUser.username ||this.username===parsedUser.email &&
      this.password === parsedUser.password
    ) {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }
  }
}
