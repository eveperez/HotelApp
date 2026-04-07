import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HabitacionRequest } from '../../../Entidad/habitacion-request';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-habitacion',
  imports: [FormsModule],
  templateUrl: './guardar-habitacion.html',
  styleUrl: './guardar-habitacion.css',
})
export class GuardarHabitacion {

  habitacion: HabitacionRequest = {
    numero: 0,
    tipo: 'SIMPLE',
    precioPorNoche: 0,
    capacidad: 0,
    piso: 0,
    descripcion: ''
  };

  constructor(private router: Router, private service: Servidor) {}

  guardar() {
    this.service.guardarHabitacion(this.habitacion).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Guardada!',
          text: 'La habitacion se guardó con éxito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-habitaciones']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para guardar habitaciones', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Datos invalidos', 'error');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else {
          Swal.fire('Error', 'No se pudo guardar la habitacion', 'error');
        }
      }
    });
  }

  cancelar() {
    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado el registro',
      icon: 'warning',
    });
    this.router.navigate(['listar-habitaciones']);
  }

}