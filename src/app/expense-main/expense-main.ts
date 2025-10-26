import { Component, Input, OnInit } from '@angular/core';
import { ExpenseCard } from "../expense-card/expense-card";
import { ExpenseForm } from "../expense-form/expense-form";
import { CommonModule } from '@angular/common';
import { Expense } from '../model/Expense';
import { ExpenseService } from '../services/expense.service';
import { ExpenseSummery } from "../expense-summery/expense-summery";

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseCard, ExpenseForm, CommonModule, ExpenseSummery],
  templateUrl: './expense-main.html',
  styleUrl: './expense-main.css',
})
export class ExpenseList implements OnInit{
  expenses: Expense[] = [];

  constructor(private expenseService: ExpenseService) {}

  ngOnInit() {
    this.expenses = this.expenseService.getExpense();
  }

}
