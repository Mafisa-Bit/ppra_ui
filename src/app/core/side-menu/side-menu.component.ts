import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { routerService } from 'src/app/services/router/router.service';
import { userService } from 'src/app/services/user/user.service';
@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatButtonModule,
    MatRippleModule
  ],
  styleUrls: ['./side-menu.component.css']
})
export class SideMenuComponent {
  constructor(
    private router: Router, 
    public routerService: routerService,
    public userService: userService
  ) { }
  private routerSubscription!: Subscription;
  isMenuToggled = false;

  // Toggle to minimize Side Menu
  toggleSideMenu() {
    // if (this.isMenuToggled) {
    //   this.isMenuToggled = false;
    //   (document.querySelector('body') as HTMLElement).classList.remove('side-menu-toggled');
    //   return;
    // }
    // this.isMenuToggled = true;
    // (document.querySelector('body') as HTMLElement).classList.add('side-menu-toggled');
  }


  
  
  ngOnDestroy(): void {
    // Prevent memory leaks
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
