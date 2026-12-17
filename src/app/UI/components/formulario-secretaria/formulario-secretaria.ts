import { Component, inject, OnInit } from '@angular/core';
import { EventSecretaria } from '../../../services/event-secretaria';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  imports: [CommonModule,
    ReactiveFormsModule, MatDialogModule],
  selector: 'app-formulario-secretaria',
  styleUrl: './formulario-secretaria.scss',
  templateUrl: './formulario-secretaria.html',
})
export class FormularioSecretaria  implements OnInit{
  eventSecretaria = inject(EventSecretaria)

  secretariaForm = this.eventSecretaria.secretariaForm;

  ngOnInit(): void {
  }

  addSecretaria(){
    this.eventSecretaria.addNueva(this.secretariaForm.value)
  }

}
