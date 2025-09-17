import { MedioTransporte } from './medio.trasporte.model';

export interface CarroElectrico extends MedioTransporte {
  bateriaWh: number;
  autonomiaKm: number;
  numPlazas: number;
  potenciaMotorHP: number;
}
