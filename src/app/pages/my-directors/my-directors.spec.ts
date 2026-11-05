import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyDirectors } from './my-directors';

describe('MyDirectors', () => {
  let component: MyDirectors;
  let fixture: ComponentFixture<MyDirectors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyDirectors],
    }).compileComponents();

    fixture = TestBed.createComponent(MyDirectors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
