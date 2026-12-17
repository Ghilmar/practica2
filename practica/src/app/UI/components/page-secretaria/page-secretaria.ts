import { Component, inject } from '@angular/core';
import { FormularioSecretaria } from '../formulario-secretaria/formulario-secretaria';
import { EventSecretaria } from '../../../services/event-secretaria';
import { MatDialog } from '@angular/material/dialog';
import { SecretariaTabla } from '../secretaria-tabla/secretaria-tabla';

@Component({
  imports: [
    FormularioSecretaria,
    SecretariaTabla
],
  selector: 'app-page-secretaria',
  styleUrl: './page-secretaria.scss',
  templateUrl: './page-secretaria.html',
})
export class PageSecretaria {
  
dialog = inject(MatDialog)

opendialog(){
  this.dialog.open(FormularioSecretaria)
}
  
}
