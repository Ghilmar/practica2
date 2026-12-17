import { Component, inject, OnInit } from '@angular/core';
import { PracticaService } from '../../../services/practica-service';

@Component({
  imports: [],
  selector: 'app-util',
  styleUrl: './util.scss',
  templateUrl: './util.html',
})
export class Util implements OnInit {
  practicaService = inject(PracticaService);

  ngOnInit(): void {
    this.restar();
  }

  restar() {
    this.practicaService.num1 = 30;
    
    this.practicaService.restar();
  }

  cambiarValores() {
    this.practicaService.num1 = 50;
    this.practicaService.num2 = 20;
  }
}
