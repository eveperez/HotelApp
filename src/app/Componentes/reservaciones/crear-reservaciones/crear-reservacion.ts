import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { ReservacionRequest } from '../../../Entidad/reservacion-request';
import { HuespedResponse } from '../../../Entidad/huesped-response';
import { HabitacionResponse } from '../../../Entidad/habitacion-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-reservaciones',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear-reservacion.html',
  styleUrl: './crear-reservacion.css',
})
export class CrearReservacion implements OnInit {

  reservacion: ReservacionRequest = {
    huespedId: 0,
    habitacionId: 0,
    fechaInicio: '',
    fechaFin: ''
  };

  // Listas para los selectores
  huespedes: HuespedResponse[] = [];
  habitaciones: HabitacionResponse[] = [];

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    // Carga huespedes activos para el selector
    this.service.listarHuespedesActivos().subscribe({
      next: (data) => {
        this.huespedes = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los huespedes', 'error');
      }
    });

    // Carga habitaciones disponibles para el selector
    this.service.listarHabitacionesDisponibles().subscribe({
      next: (data) => {
        this.habitaciones = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar las habitaciones', 'error');
      }
    });
  }

  crear() {
    if (!this.reservacion.huespedId || !this.reservacion.habitacionId
        || !this.reservacion.fechaInicio || !this.reservacion.fechaFin) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }

    this.service.crearReservacion(this.reservacion).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Creada!',
          text: 'La reservacion se creó con éxito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-reservaciones']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para crear reservaciones', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Datos invalidos', 'error');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else {
          Swal.fire('Error', 'No se pudo crear la reservacion', 'error');
        }
      }
    });
  }

  cancelar() {
    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado la creacion',
      icon: 'warning',
    });
    this.router.navigate(['listar-reservaciones']);
  }

}