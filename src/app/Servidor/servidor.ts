import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HuespedRequest } from '../Entidad/huesped-request';
import { HuespedResponse } from '../Entidad/huesped-response';
import { HabitacionRequest } from '../Entidad/habitacion-request';
import { HabitacionResponse } from '../Entidad/habitacion-response';
import { ReservacionRequest } from '../Entidad/reservacion-request';
import { ReservacionResponse } from '../Entidad/reservacion-response';

@Injectable({
    providedIn: 'root',
})
export class Servidor {

    constructor(private http: HttpClient) { }

    // URL base del API Gateway — punto unico de entrada
    private urlHuespedes = 'http://localhost:9999/huespedes';
    private urlHabitaciones = 'http://localhost:9999/habitaciones';
    private urlReservaciones = 'http://localhost:9999/reservaciones';

    // -----HUESPEDES-----

    listarHuespedes(): Observable<HuespedResponse[]> {
        return this.http.get<HuespedResponse[]>(this.urlHuespedes);
    }

    listarHuespedesActivos(): Observable<HuespedResponse[]> {
        return this.http.get<HuespedResponse[]>(this.urlHuespedes + '/activos');
    }

    guardarHuesped(huesped: HuespedRequest): Observable<HuespedResponse> {
        return this.http.post<HuespedResponse>(this.urlHuespedes, huesped);
    }

    buscarHuesped(id: number): Observable<HuespedResponse> {
        return this.http.get<HuespedResponse>(this.urlHuespedes + '/' + id);
    }

    editarHuesped(id: number, huesped: HuespedRequest): Observable<HuespedResponse> {
        return this.http.put<HuespedResponse>(this.urlHuespedes + '/' + id, huesped);
    }

    eliminarHuesped(id: number): Observable<void> {
        return this.http.delete<void>(this.urlHuespedes + '/' + id);
    }

    // -----HABITACIONES-----

    listarHabitaciones(): Observable<HabitacionResponse[]> {
        return this.http.get<HabitacionResponse[]>(this.urlHabitaciones);
    }

    listarHabitacionesDisponibles(): Observable<HabitacionResponse[]> {
        return this.http.get<HabitacionResponse[]>(this.urlHabitaciones + '/disponibles');
    }

    guardarHabitacion(habitacion: HabitacionRequest): Observable<HabitacionResponse> {
        return this.http.post<HabitacionResponse>(this.urlHabitaciones, habitacion);
    }

    buscarHabitacion(id: number): Observable<HabitacionResponse> {
        return this.http.get<HabitacionResponse>(this.urlHabitaciones + '/' + id);
    }

    editarHabitacion(id: number, habitacion: HabitacionRequest): Observable<HabitacionResponse> {
        return this.http.put<HabitacionResponse>(this.urlHabitaciones + '/' + id, habitacion);
    }

    eliminarHabitacion(id: number): Observable<void> {
        return this.http.delete<void>(this.urlHabitaciones + '/' + id);
    }

    // Maquina de estados de habitaciones
    ocuparHabitacion(id: number): Observable<HabitacionResponse> {
        return this.http.put<HabitacionResponse>(this.urlHabitaciones + '/' + id + '/ocupar', {});
    }

    liberarHabitacion(id: number): Observable<HabitacionResponse> {
        return this.http.put<HabitacionResponse>(this.urlHabitaciones + '/' + id + '/liberar', {});
    }

    ponerEnMantenimiento(id: number): Observable<HabitacionResponse> {
        return this.http.put<HabitacionResponse>(this.urlHabitaciones + '/' + id + '/mantenimiento', {});
    }

    terminarMantenimiento(id: number): Observable<HabitacionResponse> {
        return this.http.put<HabitacionResponse>(this.urlHabitaciones + '/' + id + '/terminar-mantenimiento', {});
    }

    // -----RESERVACIONES-----

    listarReservaciones(): Observable<ReservacionResponse[]> {
        return this.http.get<ReservacionResponse[]>(this.urlReservaciones);
    }

    crearReservacion(reservacion: ReservacionRequest): Observable<ReservacionResponse> {
        return this.http.post<ReservacionResponse>(this.urlReservaciones, reservacion);
    }

    buscarReservacion(id: number): Observable<ReservacionResponse> {
        return this.http.get<ReservacionResponse>(this.urlReservaciones + '/' + id);
    }

    confirmarReservacion(id: number): Observable<ReservacionResponse> {
        return this.http.put<ReservacionResponse>(this.urlReservaciones + '/' + id + '/confirmar', {});
    }

    iniciarReservacion(id: number): Observable<ReservacionResponse> {
        return this.http.put<ReservacionResponse>(this.urlReservaciones + '/' + id + '/iniciar', {});
    }

    finalizarReservacion(id: number): Observable<ReservacionResponse> {
        return this.http.put<ReservacionResponse>(this.urlReservaciones + '/' + id + '/finalizar', {});
    }

    cancelarReservacion(id: number): Observable<ReservacionResponse> {
        return this.http.put<ReservacionResponse>(this.urlReservaciones + '/' + id + '/cancelar', {});
    }

    eliminarReservacion(id: number): Observable<void> {
        return this.http.delete<void>(this.urlReservaciones + '/' + id);
    }

}