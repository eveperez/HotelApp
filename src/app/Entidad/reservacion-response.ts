export interface ReservacionResponse {
    id: number;
    huespedId: number;
    habitacionId: number;
    fechaInicio: string;
    fechaFin: string;
    total: number;
    estatus: string;
    fechaCreacion: string;
}