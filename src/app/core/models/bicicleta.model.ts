import { MedioTransporte } from './medio.trasporte.model';

export enum TipoBicicleta {
  ESTANDAR = 'ESTANDAR',
  ELECTRICA = 'ELECTRICA'
}

export interface Bicicleta extends MedioTransporte {
  tipo: TipoBicicleta;
  pesoKg: number;
  tamanoRueda: number;
}
