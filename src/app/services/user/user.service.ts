import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class userService {

 
  storeUser(user: any){
    localStorage.setItem('user', JSON.stringify(user));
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

  isStrategy(): boolean {
    const user = this.getUser();
    return user?.role === 'Strategy';
  }
  
  isRiskChampion(): boolean {
    const user = this.getUser();
    return user?.role === 'Risk Champion';
  }

  isExecutive(): boolean {
    const user = this.getUser();
    return user?.role === 'Executive';
  }
  
  
}


