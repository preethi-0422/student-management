import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private storageKey = 'students';

  constructor() {}
 
  getStudents(): Student[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
 
  addStudent(student: Student): void {
    const students = this.getStudents();
    students.push(student);
    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }
 
  deleteStudent(id: number): void {
    const students = this.getStudents().filter(s => s.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }

  
  getStudentById(id: number): Student | undefined {
    return this.getStudents().find(s => s.id === id);
  }
 
  updateStudent(updatedStudent: Student): void {
    const students = this.getStudents().map(s =>
      s.id === updatedStudent.id ? updatedStudent : s
    );
    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }
}
