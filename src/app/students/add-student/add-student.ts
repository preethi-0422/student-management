import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-student.html',
  styleUrls: ['./add-student.css']
})
export class AddStudentComponent {

  name = '';
  roll = '';
  email = '';
  contact = '';
  studentClass = '';

  constructor(private router: Router) {}
ngOnInit() {
  if (typeof window !== 'undefined') {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn !== 'true') {
      this.router.navigate(['/login']);
    }
  }
}


  onAddStudent() {
    if (!this.name || !this.roll || !this.email) {
      alert('Please fill all required fields');
      return;
    }

    const newStudent = {
      id: Date.now(),  
      name: this.name,
      roll: this.roll,
      email: this.email,
      contact: this.contact,
      studentClass: this.studentClass
    };

     
    const storedStudents = localStorage.getItem('students');
    let students = storedStudents ? JSON.parse(storedStudents) : [];

    
    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));

    alert('Student added successfully!');
    this.router.navigate(['/student-list']);
  }
}
