import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { ReservacionResponse } from '../../../Entidad/reservacion-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-reservaciones',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-reservaciones.html',
  styleUrl: './listar-reservaciones.css',
})
export class ListarReservaciones implements OnInit {

  reservaciones: ReservacionResponse[] = [];
  idBusqueda: number | null = null;

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarReservaciones().subscribe({
      next: (data) => {
        this.reservaciones = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar las reservaciones', 'error');
      }
    });
  }

  buscar(id: number) {
    if (!id || id <= 0) {
      this.listar();
      return;
    }
    this.service.buscarReservacion(id).subscribe({
      next: (reservacion) => {
        this.reservaciones = [reservacion];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'La reservacion con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes acceso a esta operacion', 'error');
        } else {
          Swal.fire('Error', 'Error al buscar la reservacion', 'error');
        }
      }
    });
  }

  // Maquina de estados
  cambiarEstado(reservacion: ReservacionResponse, accion: string) {
    let observable;
    let mensaje = '';

    switch(accion) {
      case 'confirmar':
        observable = this.service.confirmarReservacion(reservacion.id);
        mensaje = 'La reservacion ha sido CONFIRMADA';
        break;
      case 'iniciar':
        observable = this.service.iniciarReservacion(reservacion.id);
        mensaje = 'La reservacion esta EN_CURSO';
        break;
      case 'finalizar':
        observable = this.service.finalizarReservacion(reservacion.id);
        mensaje = 'La reservacion ha sido FINALIZADA';
        break;
      case 'cancelar':
        observable = this.service.cancelarReservacion(reservacion.id);
        mensaje = 'La reservacion ha sido CANCELADA';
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
          Swal.fire('Sin permiso', 'No tienes permiso para realizar esta accion', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Transicion de estado invalida', 'error');
        } else {
          Swal.fire('Error', 'No se pudo cambiar el estado', 'error');
        }
      }
    });
  }

  eliminar(reservacion: ReservacionResponse) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: 'La reservacion sera eliminada permanentemente',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#2e8741',
      confirmButtonText: 'Si, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarReservacion(reservacion.id).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Eliminada!',
              text: 'La reservacion ha sido eliminada correctamente',
              icon: 'success',
              showConfirmButton: false,
              timer: 2000
            });
            this.listar();
          },
          error: (err) => {
            if (err.status === 403) {
              Swal.fire('Sin permiso', 'No tienes permiso para eliminar reservaciones', 'warning');
            } else {
              Swal.fire('Error', 'No se pudo eliminar la reservacion', 'error');
            }
          }
        });
      }
    });
  }

}