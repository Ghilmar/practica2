import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageSecretaria } from './page-secretaria';

describe('PageSecretaria', () => {
  let component: PageSecretaria;
  let fixture: ComponentFixture<PageSecretaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSecretaria],
    }).compileComponents();

    fixture = TestBed.createComponent(PageSecretaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
