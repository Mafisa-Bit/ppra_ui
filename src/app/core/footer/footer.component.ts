import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { storeService } from 'src/app/services/store-service/store.service';
import { userService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  constructor(
    private router: Router, 
    public userService: userService, 
    private store: storeService
  ) {}
  private routerSubscription!: Subscription;
  url_path = '';
   ngOnInit(): void {
      // Initial route
      this.url_path = this.router.url;
  
      // Subscribe to route changes
      this.routerSubscription = this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: any) => {
          this.url_path = event.urlAfterRedirects;
        });
    }
}
