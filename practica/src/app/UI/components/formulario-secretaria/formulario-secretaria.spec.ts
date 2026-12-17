import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioSecretaria } from './formulario-secretaria';

describe('FormularioSecretaria', () => {
  let component: FormularioSecretaria;
  let fixture: ComponentFixture<FormularioSecretaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioSecretaria],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioSecretaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
