import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { DashboardComponent } from './dashboard/dashboard';
 import { AddStudentComponent } from './students/add-student/add-student';
import { StudentListComponent } from './students/student-list/student-list';
 import { EditStudentComponent } from './students/edit-student/edit-student';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'add-student', component: AddStudentComponent },
  { path: 'student-list', component: StudentListComponent },
  { path: 'edit-student/:id', component: EditStudentComponent }, 
  { path: '**', redirectTo: 'login' }
];
