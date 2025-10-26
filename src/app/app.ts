import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpenseForm } from "./expense-form/expense-form";
import { ExpenseList } from "./expense-main/expense-main";

@Component({
  selector: 'app-root',
  imports: [ ExpenseList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('expense-tracker');
}
