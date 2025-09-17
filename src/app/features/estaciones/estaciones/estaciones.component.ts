import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Estacion } from '@models/estacion.model';
import { EstacionService } from '@services/estacion.service';
import { TipoVehiculo, Vehicle } from '@models/vehiculos.model';
import { EstadoTransporte } from '@models/estado.vehiculo';

@Component({
  selector: 'app-estaciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estaciones.component.html',
  styleUrls: ['./estaciones.component.css']
})
export class EstacionesComponent implements OnInit {
  estaciones: Estacion[] = [];
  TipoVehiculo = TipoVehiculo;

  constructor(private estacionService: EstacionService) {}

  ngOnInit(): void {
    this.estaciones = this.estacionService.listar();
  }

  agregarVehiculo(estacionId: string): void {
    const nuevoVehiculo: Vehicle = {
      id: 'V' + Math.floor(Math.random() * 1000),
      tipo: TipoVehiculo.BICICLETA,
      marca: 'MockBrand',
      modelo: 'MockModel',
      year: 2025,
      estado: EstadoTransporte.DISPONIBLE, // DISPONIBLE
      atributos: { tamanoRueda: 27 }
    };

    this.estacionService.agregarVehiculo(estacionId, nuevoVehiculo);
  }

  removerVehiculo(estacionId: string, vehiculoId: string): void {
    this.estacionService.removerVehiculo(estacionId, vehiculoId);
  }

  consultarDisponibilidad(estacionId: string): number {
  return this.estacionService.consultarDisponibilidad(estacionId);
}

}
