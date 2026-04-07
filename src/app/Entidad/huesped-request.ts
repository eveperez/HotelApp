export interface HuespedRequest {
    nombre: string;
    email: string;
    telefono: string;
    tipoIdentificacion: 'INE' | 'PASAPORTE';
}