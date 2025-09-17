import { MedioTransporte } from './medio.trasporte.model';

export interface Scooter extends MedioTransporte {
  bateriaWh: number;
  potenciaMotorW: number;
  velMax: number;
}
