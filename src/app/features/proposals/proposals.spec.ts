import { TestBed } from '@angular/core/testing';

import { Proposals } from './proposals';

describe('Proposals', () => {
  let service: Proposals;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Proposals);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
