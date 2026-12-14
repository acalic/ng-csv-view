import { componentTest } from '@app/testing/component-test';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsItemComponent } from './stats-item.component';

describe('StatsItemComponent', () => {
  let component: StatsItemComponent;
  let fixture: ComponentFixture<StatsItemComponent>;

  beforeEach(waitForAsync(() => {
    const setup = componentTest();
    TestBed.configureTestingModule({
      ...setup,
      declarations: [...setup.declarations,  StatsItemComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatsItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
