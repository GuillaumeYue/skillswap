import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { MyBids } from './my-bids';

describe('MyBids', () => {
  let component: MyBids;
  let fixture: ComponentFixture<MyBids>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyBids],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MyBids);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
