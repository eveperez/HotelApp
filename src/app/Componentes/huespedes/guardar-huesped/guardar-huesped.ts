import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HuespedRequest } from '../../../Entidad/huesped-request';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-huesped',
  imports: [FormsModule],
  templateUrl: './guardar-huesped.html',
  styleUrl: './guardar-huesped.css',
})
export class GuardarHuesped {

  huesped: HuespedRequest = {
    nombre: '',
    email: '',
    telefono: '',
    tipoIdentificacion: 'INE'
  };

  constructor(private router: Router, private service: Servidor) {}

  guardar() {
    this.service.guardarHuesped(this.huesped).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Guardado!',
          text: 'El huesped se guardó con éxito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-huespedes']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para guardar huespedes', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Datos invalidos', 'error');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else {
          Swal.fire('Error', 'No se pudo guardar el huesped', 'error');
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
    this.router.navigate(['listar-huespedes']);
  }

}