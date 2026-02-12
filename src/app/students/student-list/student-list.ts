import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentListComponent implements OnInit {

  students: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('isLoggedIn');
      if (loggedIn !== 'true') {
        this.router.navigate(['/login']);
        return;
      }

      const storedStudents = localStorage.getItem('students');
      this.students = storedStudents ? JSON.parse(storedStudents) : [];
    }
  }

  deleteStudent(index: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.students.splice(index, 1);
      localStorage.setItem('students', JSON.stringify(this.students));
    }
  }

  editStudent(id: number) {
    this.router.navigate(['/edit-student', id]); // will implement edit later
  }
}
