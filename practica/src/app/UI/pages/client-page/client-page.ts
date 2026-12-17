import { Component, inject, OnInit } from '@angular/core';
import { EventCliente } from '../../../services/event-cliente';
import { ClientTable } from '../../components/client-table/client-table';

@Component({
  imports: [ClientTable],
  selector: 'app-client-page',
  styleUrl: './client-page.scss',
  templateUrl: './client-page.html',
})
export class ClientPage implements OnInit {
  eventCliente = inject(EventCliente);

  ngOnInit(): void {
    this.getAllClientes();
  }

  getAllClientes() {
    this.eventCliente.getAll();
  }

  addCliente() {
    const item = {
      nombre: 'Joel',
      apellido: 'Perez',
      direccion: 'Calle Falsa 123',
      celular: '010101',
      ci: '666666'
    }
    this.eventCliente.addNuevo(item);
  }

}