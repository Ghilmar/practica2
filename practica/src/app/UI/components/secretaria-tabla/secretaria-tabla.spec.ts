import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SecretariaTabla } from './secretaria-tabla';

describe('SecretariaTabla', () => {
  let component: SecretariaTabla;
  let fixture: ComponentFixture<SecretariaTabla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretariaTabla],
    }).compileComponents();

    fixture = TestBed.createComponent(SecretariaTabla);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
