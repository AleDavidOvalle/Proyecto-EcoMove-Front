import { EstadoTransporte } from './estado.vehiculo';
import { Estacion } from './estacion.model';

export interface MedioTransporte {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  estado: EstadoTransporte;
  estacionActual: Estacion | null;
}
