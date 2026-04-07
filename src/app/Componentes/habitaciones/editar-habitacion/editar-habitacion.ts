import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HabitacionRequest } from '../../../Entidad/habitacion-request';
import { HabitacionResponse } from '../../../Entidad/habitacion-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-habitacion',
  imports: [FormsModule],
  templateUrl: './editar-habitacion.html',
  styleUrl: './editar-habitacion.css',
})
export class EditarHabitacion implements OnInit {

  habitacionId: number = 0;
  habitacion: HabitacionRequest = {
    numero: 0,
    tipo: 'SIMPLE',
    precioPorNoche: 0,
    capacidad: 0,
    piso: 0,
    descripcion: ''
  };

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    // Carga los datos de la habitacion desde localStorage
    const habitacionGuardada = localStorage.getItem('habitacion_key');
    if (habitacionGuardada) {
      const habitacionResponse: HabitacionResponse = JSON.parse(habitacionGuardada);
      this.habitacionId = habitacionResponse.id;
      this.habitacion = {
        numero: habitacionResponse.numero,
        tipo: habitacionResponse.tipo as 'SIMPLE' | 'DOBLE' | 'SUITE',
        precioPorNoche: habitacionResponse.precioPorNoche,
        capacidad: habitacionResponse.capacidad,
        piso: habitacionResponse.piso,
        descripcion: habitacionResponse.descripcion
      };
    }
  }

  editar() {
    this.service.editarHabitacion(this.habitacionId, this.habitacion).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Editada!',
          text: 'La habitacion se editó con éxito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-habitaciones']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para editar habitaciones', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Datos invalidos', 'error');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else {
          Swal.fire('Error', 'No se pudo editar la habitacion', 'error');
        }
      }
    });
  }

  cancelar() {
    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado la edicion',
      icon: 'warning',
    });
    this.router.navigate(['listar-habitaciones']);
  }

}