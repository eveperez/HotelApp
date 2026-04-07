import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HabitacionResponse } from '../../../Entidad/habitacion-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-habitaciones',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-habitaciones.html',
  styleUrl: './listar-habitaciones.css',
})
export class ListarHabitaciones implements OnInit {

  habitaciones: HabitacionResponse[] = [];
  idBusqueda: number | null = null;

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarHabitaciones().subscribe({
      next: (data) => {
        this.habitaciones = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar las habitaciones', 'error');
      }
    });
  }

  buscar(id: number) {
    if (!id || id <= 0) {
      this.listar();
      return;
    }
    this.service.buscarHabitacion(id).subscribe({
      next: (habitacion) => {
        this.habitaciones = [habitacion];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'La habitacion con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes acceso a esta operacion', 'error');
        } else {
          Swal.fire('Error', 'Error al buscar la habitacion', 'error');
        }
      }
    });
  }

  editar(habitacion: HabitacionResponse) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos de la habitacion se han cargado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      localStorage.setItem('habitacion_key', JSON.stringify(habitacion));
      this.router.navigate(['editar-habitacion']);
    });
  }

  eliminar(habitacion: HabitacionResponse) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: 'La habitacion sera eliminada permanentemente',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#2e8741',
      confirmButtonText: 'Si, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarHabitacion(habitacion.id).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Eliminada!',
              text: 'La habitacion ha sido eliminada correctamente',
              icon: 'success',
              showConfirmButton: false,
              timer: 2000
            });
            this.listar();
          },
          error: (err) => {
            if (err.status === 403) {
              Swal.fire('Sin permiso', 'No tienes permiso para eliminar habitaciones', 'warning');
            } else {
              Swal.fire('Error', 'No se pudo eliminar la habitacion', 'error');
            }
          }
        });
      }
    });
  }

  // Estados
  cambiarEstado(habitacion: HabitacionResponse, accion: string) {
    let observable;
    let mensaje = '';

    switch(accion) {
      case 'ocupar':
        observable = this.service.ocuparHabitacion(habitacion.id);
        mensaje = 'La habitacion ahora esta OCUPADA';
        break;
      case 'liberar':
        observable = this.service.liberarHabitacion(habitacion.id);
        mensaje = 'La habitacion ahora esta DISPONIBLE';
        break;
      case 'mantenimiento':
        observable = this.service.ponerEnMantenimiento(habitacion.id);
        mensaje = 'La habitacion ahora esta en MANTENIMIENTO';
        break;
      case 'terminar-mantenimiento':
        observable = this.service.terminarMantenimiento(habitacion.id);
        mensaje = 'La habitacion ahora esta DISPONIBLE';
        break;
      default:
        return;
    }

    observable.subscribe({
      next: () => {
        Swal.fire({
          title: '¡Estado actualizado!',
          text: mensaje,
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.listar();
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para cambiar el estado', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Transicion de estado invalida', 'error');
        } else {
          Swal.fire('Error', 'No se pudo cambiar el estado', 'error');
        }
      }
    });
  }

}