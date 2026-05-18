import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  reserva = {
    nombreCliente: '',
    fechaIngreso: '',
    numeroNoches: null,
    numeroHabitacion: ''
  };

  minDate: string = '';

  constructor() {
    const today = new Date();
    const tzOffset = today.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(today.getTime() - tzOffset)).toISOString().slice(0, 10);
    this.minDate = localISOTime;
  }

  ngOnInit() {
  }

  onSubmit(formulario: NgForm) {
    console.log('ok');
    console.log('--- Datos de la Reserva ---');
    console.log('Cliente:', this.reserva.nombreCliente);
    console.log('Fecha de ingreso:', this.reserva.fechaIngreso);
    console.log('Número de noches:', this.reserva.numeroNoches);
    console.log('Número de habitación:', this.reserva.numeroHabitacion);
    console.log('Formulario válido:', formulario.valid);
    console.log('Objeto completo:', this.reserva);
  }
}
