import { TestBed } from '@angular/core/testing';
import { EventAdmin } from './event-admin';

describe('EventAdmin', () => {
  let service: EventAdmin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventAdmin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
