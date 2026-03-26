import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { routerService } from 'src/app/services/router/router.service';
import { storeService } from 'src/app/services/store-service/store.service';
import { userService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatRippleModule,
    MatMenuModule
  ],
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent {
 url_path = '';
  private routerSubscription!: Subscription;

  constructor(
    private router: Router, 
    public userService: userService, 
    private store: storeService,
    private routerService: routerService
  ) {}

  
  getPath(){
    if(this.routerService.getUrlPath() === '/'){
      return ' / Dashboard'
    }
    return this.routerService.getUrlPath().replaceAll('-', ' ').replaceAll('/', ' / ')
  }

  switchRole(role: string){
    this.userService.switchRole(role);
    // this.router.navigate(['/dashboard']);
  }
  
  logout(){
    this.userService.clearUserData();
    this.router.navigate(['/auth']);
  }
  // Notification methods
  viewNotification(notification: any): void {

    // Add navigation logic here if needed
  }

  getNotificationList(){
   let list:any = [];
    return list;
  }


  ngOnInit(): void {
  
  }
}
