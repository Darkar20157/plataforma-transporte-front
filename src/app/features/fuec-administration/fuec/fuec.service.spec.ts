import { TestBed } from '@angular/core/testing';

import { FuecService } from './fuec.service';

describe('FuecService', () => {
  let service: FuecService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuecService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
