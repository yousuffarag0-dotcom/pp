import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavberComponent } from './navber.component';

describe('NavberComponent', () => {
  let component: NavberComponent;
  let fixture: ComponentFixture<NavberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavberComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
