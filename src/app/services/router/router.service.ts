import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class routerService {

  constructor(private router: Router) {}

  getUrlPath(): string {
    return this.router.url;
  }
}


