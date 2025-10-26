import { Component, OnInit,ViewChild } from '@angular/core';
import { BaseChartDirective, NgChartsModule } from 'ng2-charts';
import { ChartData, ChartType } from 'chart.js';
import { Expense } from '../model/Expense';
import { ExpenseService } from '../services/expense.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-expense-summery',
  imports: [NgChartsModule],
  standalone: true,
  templateUrl: './expense-summery.html',
  styleUrl: './expense-summery.css',
})
export class ExpenseSummery implements OnInit {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  expenses: Expense[] = [];
   // Chart data variables
  pieChartData!: ChartData<'pie'>;
  barChartData!: ChartData<'bar'>;

  // Chart options
  pieChartType: ChartType = 'pie';
  barChartType: ChartType = 'bar';

  private exp!: Subscription;

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.exp=this.expenseService.expenses$.subscribe((expenses) => {
      this.updateChartData(expenses);
    });
  }
  updateChartData(expenses: any[]) {

    if (!expenses || expenses.length === 0) {
      this.pieChartData = { labels: [], datasets: [] };
      this.barChartData = { labels: [], datasets: [] };
      return;
    }
    // 🔹 Group expenses by category
    const categoryTotals: { [key: string]: number } = {};
    expenses.forEach(exp => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    // Pie Chart
    this.pieChartData = {
      labels,
      datasets: [
        { data, backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#8bc34a', '#9c27b0', '#ff9800'] }
      ]
    };

    // Bar Chart
    this.barChartData = {
      labels,
      datasets: [
        { label: 'Expense by Category', data, backgroundColor: '#112f9bff' }
      ]
    };
  }

  ngOnDestroy(): void {
    if (this.exp) this.exp.unsubscribe();
  }
  
}


