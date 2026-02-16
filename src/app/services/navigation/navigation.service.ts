import { Injectable } from '@angular/core';
import { routerService } from '../router/router.service';

@Injectable({
  providedIn: 'root'
})
export class navigationService {
  constructor(
    private routerService: routerService,
  ) { }

  isShowNavigation(): boolean {
    const currentUrl = this.routerService.getUrlPath();
    // Hide side menu on auth page
    if (currentUrl === '/auth') {
      return false;
    }
    return true;
  }
}


