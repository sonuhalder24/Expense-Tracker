import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseSummery } from './expense-summery';

describe('ExpenseSummery', () => {
  let component: ExpenseSummery;
  let fixture: ComponentFixture<ExpenseSummery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseSummery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseSummery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
