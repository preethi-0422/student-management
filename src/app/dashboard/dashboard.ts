import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIf],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  username = '';
  totalStudents = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      // Route protection
      const loggedIn = localStorage.getItem('isLoggedIn');
      if (loggedIn !== 'true') {
        this.router.navigate(['/login']);
        return;
      }

      // Get logged-in user
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        this.username = parsedUser.username;
      }

      // Get total students
      const storedStudents = localStorage.getItem('students');
      const students = storedStudents ? JSON.parse(storedStudents) : [];
      this.totalStudents = students.length;
    }
  }

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('isLoggedIn', 'false');
    }
    this.router.navigate(['/login']);
  }
}
