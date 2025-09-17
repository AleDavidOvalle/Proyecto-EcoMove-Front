import { Ubicacion } from './ubicacion.model';
import { Vehicle } from './vehiculos.model';

export interface Estacion {
  id: string;
  nombre: string;
  ubicacion: Ubicacion;
  capacidadTotal: number;
  transportesDisponibles: Vehicle[];
}
