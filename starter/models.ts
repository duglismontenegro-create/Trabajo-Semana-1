
export type AreaCultural = 'Teatro' | 'Galería' | 'Taller de Pintura';


export type EstadoActividad = 'Disponible' | 'Agotado' | 'En Montaje' | 'Vendido';



export interface Artista {
    id: number;
    nombre: string;
    especialidad: 'Pintura' | 'Escultura' | 'Teatral';
    biografia: string;
}

export interface ObraArte {
    id: string;
    titulo: string;
    artistaId: number;
    precio: number;
    estado: EstadoActividad;
    esExposicion: boolean; 
}

export interface FuncionTeatro {
    id: string;
    obraNombre: string;
    salaAforo: number;
    boletosVendidos: number;
    precioBoleto: number;
    patrocinador?: string; 
}