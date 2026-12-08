import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUserSubject = new BehaviorSubject<string | null>(
    sessionStorage.getItem('voz-publica-user')
  );
  readonly currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): string | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  login(username: string): void {
    const normalizedUsername = username.trim();
    if (!normalizedUsername) {
      throw new Error('El nombre de usuario no puede estar vacío.');
    }

    sessionStorage.setItem('voz-publica-user', normalizedUsername);
    this.currentUserSubject.next(normalizedUsername);
  }

  logout(): void {
    sessionStorage.removeItem('voz-publica-user');
    this.currentUserSubject.next(null);
  }
}
