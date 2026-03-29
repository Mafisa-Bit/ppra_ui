import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class userService {
  private readonly authUrl = `${API_BASE_URL}/auth`;

  constructor(private http: HttpClient) {}

 
  storeUser(user: any){
    localStorage.setItem('user', JSON.stringify(user));
  }

  storeToken(accessToken: string, refreshToken: string): void {
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    if(user){
      return JSON.parse(user);
    }

    return null;
  }
  clearUserData(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }


  switchRole(role: string): void {
    let data = {
      username: '',
      role: role,
    }
    if(role === 'Risk Champion') {
      data.username = 'Yandiswa Mkhize';
      data.role = 'Risk Champion';
    }

    if(role === 'Executive') {
      data.username = 'John Doe';
      data.role = 'Executive';
    }


    if(role === 'Strategy') {
      data.username = 'Londolani';
      data.role = 'Strategy';
    }
    this.storeUser(data);
  }

  login(payload: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.authUrl}/login`, payload).pipe(
      tap((response: any) => {
        this.storeToken(response.access_token, response.refresh_token);
        this.storeUser({
          id: response.user.id,
          username: response.user.username,
          fullName: response.user.full_name,
          role: this.toUiRole(response.user.role)
        });
      })
    );
  }

  loadCurrentUser(): Observable<any> {
    return this.http.get<any>(`${this.authUrl}/me`).pipe(
      tap((user: any) => {
        this.storeUser({
          id: user.id,
          username: user.username,
          fullName: user.full_name,
          role: this.toUiRole(user.role)
        });
      })
    );
  }

  private toUiRole(role: string): string {
    if (role === 'RISK_CHAMPION') {
      return 'Risk Champion';
    }
    if (role === 'EXECUTIVE') {
      return 'Executive';
    }
    return 'Strategy';
  }

  isStrategy(): boolean {
    const user = this.getUser();
    return user?.role === 'Strategy';
  }
  
  isRiskChampion(): boolean {
    const user = this.getUser();
    // return user?.role === 'Risk Champion';
    return true;
    
  }

  isExecutive(): boolean {
    const user = this.getUser();
    return user?.role === 'Executive';
  }
  
  
}
