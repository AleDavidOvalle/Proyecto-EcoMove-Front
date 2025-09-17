import { Estacion } from '../models/estacion.model';
import { Vehicle, TipoVehiculo } from '../models/vehiculos.model';
import { EstadoTransporte } from '../models/estado.vehiculo';

export const ESTACIONES_MOCK: Estacion[] = [

  {
    id: 'E001',
    nombre: 'Estación Central',
    ubicacion: {
      latitud: 10.987,
      longitud: -74.789,
      direccion: 'Cra. 45 #67-89'
    },
    capacidadTotal: 10,
    transportesDisponibles: [
      {
        id: 'B101',
        tipo: TipoVehiculo.BICICLETA,
        marca: 'GW',
        modelo: 'Urban',
        year: 2022,
        estado: EstadoTransporte.DISPONIBLE,
        atributos: {
          tamanoRueda: 29
        }
      },
    ]
  },
  {
    id: 'E002',
    nombre: 'Estación Norte',
    ubicacion: {
      latitud: 10.456,
      longitud: -74.123,
      direccion: 'Cll. 100 #45-67'
    },
    capacidadTotal: 5,
    transportesDisponibles: [
      {
        id: 'M301',
        tipo: TipoVehiculo.MOTO,
        marca: 'NIU',
        modelo: 'MQi GT',
        year: 2024,
        estado: EstadoTransporte.DISPONIBLE,
        atributos: {
          autonomiaKm: 95
        }
      }
    ]
  },
    {
    id: 'E0054',
    nombre: 'Estación SurOccidental',
    ubicacion: {
      latitud: 10.987,
      longitud: -74.633,
      direccion: 'Avenida. 100 #45-67'
    },
    capacidadTotal: 5,
    transportesDisponibles: [
      {
        id: 'C201',
        tipo: TipoVehiculo.CARRO,
        marca: 'Tesla',
        modelo: 'Model 3',
        year: 2023,
        estado: EstadoTransporte.DISPONIBLE,
        atributos: {
          tipo: 'ELECTRICO',
          pesoKg: 1600
        }
      }
    ]
  }
];
