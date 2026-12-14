import { componentTest } from '@app/testing/component-test';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadsComponent } from './uploads.component';

describe('UploadsComponent', () => {
  let component: UploadsComponent;
  let fixture: ComponentFixture<UploadsComponent>;

  beforeEach(waitForAsync(() => {
    const setup = componentTest();
    TestBed.configureTestingModule({
      ...setup,
      declarations: [...setup.declarations,  UploadsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
