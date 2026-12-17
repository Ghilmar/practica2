import { TestBed } from '@angular/core/testing';
import { EventSecretaria } from './event-secretaria';

describe('EventSecretaria', () => {
  let service: EventSecretaria;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventSecretaria);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
