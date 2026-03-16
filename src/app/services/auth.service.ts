import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface AppUser {
  name: string;
  email: string;
  role: 'admin' | 'student';
  studentId?: string;
  age?: string;
  sex?: string;
  birthday?: string;
  course?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private router: Router) {}

  loginAdmin(email: string, password: string): boolean {
    if (email === 'admin@liceo.edu.ph' && password === 'admin123') {
      const user: AppUser = { name: 'John Doe', email, role: 'admin' };
      localStorage.setItem('qjump_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  loginStudent(identifier: string, password: string): boolean {
    const isEmail = identifier.includes('@liceo.edu.ph');
    const isId = /^\d{7,}$/.test(identifier);
    if ((isEmail || isId) && password.length >= 4) {
      const user: AppUser = {
        name: 'Juan dela Cruz',
        email: isEmail ? identifier : 'juandelacruz@liceo.edu.ph',
        role: 'student',
        studentId: isId ? identifier : '2023001',
        age: '20',
        sex: 'Male',
        birthday: '2004-03-15',
        course: 'BSIT-2'
      };
      localStorage.setItem('qjump_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  registerStudent(name: string, studentId: string, email: string, password: string): boolean {
    if (name && studentId && email.includes('@liceo.edu.ph') && password.length >= 6) {
      const user: AppUser = { name, email, role: 'student', studentId };
      localStorage.setItem('qjump_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('qjump_user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('qjump_user');
  }

  getCurrentUser(): AppUser | null {
    const u = localStorage.getItem('qjump_user');
    return u ? JSON.parse(u) : null;
  }

  updateUser(updated: Partial<AppUser>): void {
    const current = this.getCurrentUser();
    if (current) {
      localStorage.setItem('qjump_user', JSON.stringify({ ...current, ...updated }));
    }
  }
}