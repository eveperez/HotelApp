import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Servidor/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(public router: Router, public authService: AuthService) {}

  isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['login']);
  }

  // Navegacion a huespedes
  listarHuespedes() { this.router.navigate(['listar-huespedes']); }
  guardarHuesped() { this.router.navigate(['guardar-huesped']); }

  // Navegacion a habitaciones
  listarHabitaciones() { this.router.navigate(['listar-habitaciones']); }
  guardarHabitacion() { this.router.navigate(['guardar-habitacion']); }

  // Navegacion a reservaciones
  listarReservaciones() { this.router.navigate(['listar-reservaciones']); }
  crearReservacion() { this.router.navigate(['crear-reservacion']); }

}