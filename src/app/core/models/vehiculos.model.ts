import { EstadoTransporte } from './estado.vehiculo';

export enum TipoVehiculo {
  BICICLETA = 'BICICLETA',
  PATINETA = 'PATINETA',
  SCOOTER = 'SCOOTER',
  MONOCICLO = 'MONOCICLO',
  MOTO = 'MOTO',
  CARRO = 'CARRO'
}

export interface Vehicle {
  id: string;
  tipo: TipoVehiculo;
  marca: string;
  modelo: string;
  year: number;
  estado: EstadoTransporte;
  atributos: {
    [key: string]: any; // Ej: pesoKg, autonomiaKm, velMax, bateriaWh, etc.
  };
}
