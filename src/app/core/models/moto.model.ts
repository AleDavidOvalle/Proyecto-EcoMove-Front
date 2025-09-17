import { MedioTransporte } from './medio.trasporte.model';

export interface MotoElectrica extends MedioTransporte {
  bateriaWh: number;
  autonomiaKm: number;
  cilindradaEquivalente: number;
  velMax: number;
}
