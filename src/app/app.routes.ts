import { Routes } from '@angular/router';
import { Login } from './Componentes/login/login';
import { ListarHuespedes } from './Componentes/huespedes/listar-huespedes/listar-huespedes';
import { GuardarHuesped } from './Componentes/huespedes/guardar-huesped/guardar-huesped';
import { EditarHuesped } from './Componentes/huespedes/editar-huesped/editar-huesped';
import { ListarHabitaciones } from './Componentes/habitaciones/listar-habitaciones/listar-habitaciones';
import { GuardarHabitacion } from './Componentes/habitaciones/guardar-habitacion/guardar-habitacion';
import { EditarHabitacion } from './Componentes/habitaciones/editar-habitacion/editar-habitacion';
import { ListarReservaciones } from './Componentes/reservaciones/listar-reservaciones/listar-reservaciones';
import { CrearReservacion } from './Componentes/reservaciones/crear-reservaciones/crear-reservacion';

export const routes: Routes = [
    { 
        path: '', 
        redirectTo: 'login', 
        pathMatch: 'full' 
    },
    { 
        path: 'login',
        component: Login 
    },
    { 
        path: 'listar-huespedes', 
        component: ListarHuespedes 
    },
    { 
        path: 'guardar-huesped', 
        component: GuardarHuesped 
    },
    { 
        path: 'editar-huesped', 
        component: EditarHuesped 
    },
    { 
        path: 'listar-habitaciones', 
        component: ListarHabitaciones 
    },
    { 
        path: 'guardar-habitacion', 
        component: GuardarHabitacion 
    },
    { 
        path: 'editar-habitacion', 
        component: EditarHabitacion 
    },
    { 
        path: 'listar-reservaciones', 
        component: ListarReservaciones 
    },
    { 
        path: 'crear-reservacion', 
        component: CrearReservacion
    },
];