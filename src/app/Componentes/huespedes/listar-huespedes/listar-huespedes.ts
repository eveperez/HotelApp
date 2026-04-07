import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HuespedResponse } from '../../../Entidad/huesped-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-huespedes',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-huespedes.html',
  styleUrl: './listar-huespedes.css',
})
export class ListarHuespedes implements OnInit {

  huespedes: HuespedResponse[] = [];
  idBusqueda: number | null = null;

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarHuespedes().subscribe({
      next: (data) => {
        this.huespedes = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los huespedes', 'error');
      }
    });
  }

  buscar(id: number) {
    if (!id || id <= 0) {
      this.listar();
      return;
    }
    this.service.buscarHuesped(id).subscribe({
      next: (huesped) => {
        this.huespedes = [huesped];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'El huesped con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes acceso a esta operacion', 'error');
        } else {
          Swal.fire('Error', 'Error al buscar el huesped', 'error');
        }
      }
    });
  }

  editar(huesped: HuespedResponse) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos del huesped se han cargado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      localStorage.setItem('huesped_key', JSON.stringify(huesped));
      this.router.navigate(['editar-huesped']);
    });
  }

  eliminar(huesped: HuespedResponse) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: 'El huesped sera marcado como inactivo',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#2e8741',
      confirmButtonText: 'Si, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarHuesped(huesped.id).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Eliminado!',
              text: 'El huesped ha sido marcado como inactivo',
              icon: 'success',
              showConfirmButton: false,
              timer: 2000
            });
            this.listar();
          },
          error: (err) => {
            if (err.status === 403) {
              Swal.fire('Sin permiso', 'No tienes permiso para eliminar huespedes', 'warning');
            } else {
              Swal.fire('Error', 'No se pudo eliminar el huesped', 'error');
            }
          }
        });
      }
    });
  }

}