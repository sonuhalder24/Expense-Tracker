import { Component, Input } from '@angular/core';
import { Expense } from '../model/Expense';
import { ExpenseService } from '../services/expense.service';

@Component({
  selector: 'app-expense-card',
  imports: [],
  templateUrl: './expense-card.html',
  styleUrl: './expense-card.css',
})
export class ExpenseCard {
 @Input() expense!: Expense;
 constructor(private expSer:ExpenseService) {}

  deleteExpense() {
    this.expSer.deleteExpense(this.expense);
    alert(this.expense.title+' expense deleted successfully');
  }
}
