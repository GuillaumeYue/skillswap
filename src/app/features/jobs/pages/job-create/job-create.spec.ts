import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { JobCreate } from './job-create';

describe('JobCreate', () => {
  let component: JobCreate;
  let fixture: ComponentFixture<JobCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobCreate],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(JobCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
