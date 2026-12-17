import { Component, inject, OnInit } from '@angular/core';
import { EventCliente } from '../../../services/event-cliente';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  selector: 'app-formulario',
  styleUrl: './formulario.scss',
  templateUrl: './formulario.html',
})
export class Formulario implements OnInit {

  eventCliente = inject(EventCliente);
  clientForm = this.eventCliente.clientForm;


  ngOnInit(): void {
  }

  addCliente() {
    this.eventCliente.addNuevo(this.clientForm.value);
  }


}
