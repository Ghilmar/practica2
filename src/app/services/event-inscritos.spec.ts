import { TestBed } from '@angular/core/testing';
import { EventInscritos } from './event-inscritos';

describe('EventInscritos', () => {
  let service: EventInscritos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventInscritos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
