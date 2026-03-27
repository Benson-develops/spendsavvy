import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private baseUrl = 'http://localhost:5000/api/auth';
  constructor(private http: HttpClient) {}
  login(data: any) {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  refreshToken(refreshToken: string) {
    return this.http.post(`${this.baseUrl}/refresh`, { refreshToken });
  }

  getUserbyId(uuid: string) {
    return this.http.get(`${this.baseUrl}/user/${uuid}`);
  }

  saveTokens(access:string, refresh: string) {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  }

  logout() {
    localStorage.clear();
  }
}
