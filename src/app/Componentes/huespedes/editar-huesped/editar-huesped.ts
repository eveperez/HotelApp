import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HuespedRequest } from '../../../Entidad/huesped-request';
import { HuespedResponse } from '../../../Entidad/huesped-response';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-huesped',
  imports: [FormsModule],
  templateUrl: './editar-huesped.html',
  styleUrl: './editar-huesped.css',
})
export class EditarHuesped implements OnInit {

  huespedId: number = 0;
  huesped: HuespedRequest = {
    nombre: '',
    email: '',
    telefono: '',
    tipoIdentificacion: 'INE'
  };

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    // Carga los datos del huesped desde localStorage
    const huespedGuardado = localStorage.getItem('huesped_key');
    if (huespedGuardado) {
      const huespedResponse: HuespedResponse = JSON.parse(huespedGuardado);
      this.huespedId = huespedResponse.id;
      this.huesped = {
        nombre: huespedResponse.nombre,
        email: huespedResponse.email,
        telefono: huespedResponse.telefono,
        tipoIdentificacion: huespedResponse.tipoIdentificacion as 'INE' | 'PASAPORTE'
      };
    }
  }

  editar() {
    this.service.editarHuesped(this.huespedId, this.huesped).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Editado!',
          text: 'El huesped se editó con éxito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-huespedes']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso para editar huespedes', 'warning');
        } else if (err.status === 400) {
          Swal.fire('Error', err.error.message || 'Datos invalidos', 'error');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesion', 'warning');
        } else {
          Swal.fire('Error', 'No se pudo editar el huesped', 'error');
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
    this.router.navigate(['listar-huespedes']);
  }

}