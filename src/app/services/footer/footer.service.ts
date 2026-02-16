import { Injectable } from '@angular/core';
import { routerService } from '../router/router.service';

@Injectable({
  providedIn: 'root'
})
export class footerService {
  constructor(
    private routerService: routerService,
  ) { }

  isShowFooter(): boolean {
    const currentUrl = this.routerService.getUrlPath();
    // Hide side menu on auth page
    if (currentUrl === '/auth') {
      return false;
    }
    return true;
  } 
}


