import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

 canActivate(): boolean {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    // Si no está en el navegador, no permitir acceso
    return false;
  }
  const token = localStorage.getItem('access_token');
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');

  if (token) {
    return true;
  } else {
    this.router.navigate(['/error']);
    return false;
  }
}
}
