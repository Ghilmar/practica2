import { TestBed } from '@angular/core/testing';
import { EventCliente } from './event-cliente';

describe('EventCliente', () => {
  let service: EventCliente;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventCliente);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
