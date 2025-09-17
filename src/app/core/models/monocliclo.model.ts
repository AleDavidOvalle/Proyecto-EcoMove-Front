import { MedioTransporte } from './medio.trasporte.model';

export interface MonocicloElectrico extends MedioTransporte {
  bateriaWh: number;
  velMax: number;
  giroscopio: boolean;
}
