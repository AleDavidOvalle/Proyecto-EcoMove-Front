import { MedioTransporte } from './medio.trasporte.model';

export interface Patineta extends MedioTransporte {
  bateriaWh: number;
  autonomiaKm: number;
  velMax: number;
}
