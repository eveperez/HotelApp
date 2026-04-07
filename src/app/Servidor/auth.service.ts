import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthService {

    constructor(private http: HttpClient) { }

    // Guarda las credenciales en localStorage para que el interceptor las use
    login(username: string, password: string) {
        localStorage.setItem('username', username);
        localStorage.setItem('password', password);
    }

    // Elimina las credenciales del localStorage
    logout() {
        localStorage.removeItem('username');
        localStorage.removeItem('password');
    }

    // Verifica si hay un usuario logueado
    isLoggedIn(): boolean {
        return !!localStorage.getItem('username');
    }

    // Obtiene el username del localStorage
    getUsername(): string {
        return localStorage.getItem('username') || '';
    }

}