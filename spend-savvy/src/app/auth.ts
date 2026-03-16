import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  login(credentials: any): Observable<any> {
    const { email, password } = credentials;
    if (email === 'admin@mail.com' && password === 'pass@123') {
      const token = 'dummy-jwt-token';
      localStorage.setItem('token', token);
      return of({ success: true });
    } else {
      return of({ success: false});
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
