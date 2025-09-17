import { Injectable } from '@angular/core';
import { Estacion } from '../models/estacion.model';
import { ESTACIONES_MOCK } from '../mocks/estaciones.mock';
import { Vehicle } from '../models/vehiculos.model';

@Injectable({
  providedIn: 'root'
})
export class EstacionService {
  private estaciones: Estacion[] = ESTACIONES_MOCK;

  listar(): Estacion[] {
    return this.estaciones;
  }

  buscarPorId(id: string): Estacion | undefined {
    return this.estaciones.find(e => e.id === id);
  }

  agregarVehiculo(estacionId: string, vehiculo: Vehicle): void {
    const estacion = this.buscarPorId(estacionId);
    if (estacion && estacion.transportesDisponibles.length < estacion.capacidadTotal) {
      estacion.transportesDisponibles.push(vehiculo);
    }
  }

  removerVehiculo(estacionId: string, vehiculoId: string): void {
    const estacion = this.buscarPorId(estacionId);
    if (estacion) {
      estacion.transportesDisponibles = estacion.transportesDisponibles.filter(
        (v: Vehicle) => v.id !== vehiculoId
      );
    }
  }

  consultarDisponibilidad(estacionId: string): number {
    const estacion = this.buscarPorId(estacionId);
    return estacion
      ? estacion.capacidadTotal - estacion.transportesDisponibles.length
      : 0;
  }
}