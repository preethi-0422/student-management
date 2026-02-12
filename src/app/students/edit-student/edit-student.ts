import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-student',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-student.html',
  styleUrls: ['./edit-student.css']
})
export class EditStudentComponent implements OnInit {

  studentId!: number;
  name = '';
  roll = '';
  email = '';
  contact = '';
  studentClass = '';
  students: any[] = [];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('isLoggedIn');
      if (loggedIn !== 'true') {
        this.router.navigate(['/login']);
        return;
      }
 
      this.studentId = Number(this.route.snapshot.paramMap.get('id'));
      const storedStudents = localStorage.getItem('students');
      this.students = storedStudents ? JSON.parse(storedStudents) : [];

      
      const student = this.students.find(s => s.id === this.studentId);
      if (student) {
        this.name = student.name;
        this.roll = student.roll;
        this.email = student.email;
        this.contact = student.contact;
        this.studentClass = student.studentClass;
      } else {
        alert('Student not found');
        this.router.navigate(['/student-list']);
      }
    }
  }

  onUpdateStudent() {
    if (!this.name || !this.roll || !this.email) {
      alert('Please fill all required fields');
      return;
    }

    const index = this.students.findIndex(s => s.id === this.studentId);
    if (index !== -1) {
      this.students[index] = {
        id: this.studentId,
        name: this.name,
        roll: this.roll,
        email: this.email,
        contact: this.contact,
        studentClass: this.studentClass
      };
      localStorage.setItem('students', JSON.stringify(this.students));
      alert('Student updated successfully!');
      this.router.navigate(['/student-list']);
    }
  }
}
