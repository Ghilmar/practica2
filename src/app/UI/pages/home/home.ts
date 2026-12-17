import { Component, EventEmitter, inject, input, Input, OnInit, output, Output, signal } from '@angular/core';
import { Utilidades } from '../../../clases/utilidades';
import { Util } from '../../components/util/util';
import { PracticaService } from '../../../services/practica-service';
import { EventInscritos } from '../../../services/event-inscritos';
import { InscritosModel } from '../../../../domain/models/inscritos_model';
import { EventAdmin } from '../../../services/event-admin';
import { ClientPage } from '../client-page/client-page';
import { Formulario } from '../../components/formulario/formulario';
import { FormularioSecretaria } from '../../components/formulario-secretaria/formulario-secretaria';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'

@Component({
  imports: [
    Util,
    ClientPage,
    Formulario,
    FormularioSecretaria,
    MatDialogModule
],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit { 
  utilidades: Utilidades = new Utilidades();
  //enventInscritos = inject(EventInscritos);
  eventAdmin = inject(EventAdmin);
  dialog = inject(MatDialog)
  
  
  constructor(private eventIncritos : EventInscritos){ }
  
ngOnInit(): void {
  this.admin()
}
  
  admin(){
    this.eventIncritos.getAll();
    this.eventAdmin.getAll();
  }
  addItem(){
    const item : InscritosModel = {
      nombre : 'Joel',
      celular : '010101',
      ci : '666666'
    }
    this.eventAdmin.addItem(item);
  }

  openFormClient(){
    this.dialog.open(FormularioSecretaria, {
      width: '600px'
    })
  }


}
