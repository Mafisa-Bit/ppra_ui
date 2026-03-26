import { Component } from '@angular/core';
import { sideMenuService } from './services/sidemenu/sidemenu.service';
import { footerService } from './services/footer/footer.service';
import { navigationService } from './services/navigation/navigation.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FooterComponent } from './core/footer/footer.component';
import { SideMenuComponent } from './core/side-menu/side-menu.component';
import { NavigationComponent } from './core/navigation/navigation.component';
import { userService } from './services/user/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavigationComponent,
    SideMenuComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Intranet';
  constructor(
    public navigationService: navigationService,
    public sideMenuService: sideMenuService,
    public footerService: footerService,
    private userService: userService,
    private router: Router
  ) {}


  redirectToLogin() {
    // Logic to redirect to login page
    if(!this.userService.isRiskChampion() && !this.userService.isExecutive() && !this.userService.isStrategy()){ 
      this.router.navigate(['/auth']);
    }
  }
  
  ngOnInit() {
    this.redirectToLogin();
   
  }
}
