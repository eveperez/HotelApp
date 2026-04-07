export interface HabitacionRequest {
    numero: number;
    tipo: 'SIMPLE' | 'DOBLE' | 'SUITE';
    precioPorNoche: number;
    capacidad: number;
    piso: number;
    descripcion: string;
}