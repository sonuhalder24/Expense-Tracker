import { Injectable } from "@angular/core";
import { Expense } from "../model/Expense";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'   // ✅ This makes Angular automatically provide it everywhere
})
export class ExpenseService{

    expenses:Expense[]=[];
    private expenseSubject = new BehaviorSubject<Expense[]>([]);

    expenses$ = this.expenseSubject.asObservable();

    constructor(){
        const data=localStorage.getItem('expenses')||'[]';
        if(data){
            
            this.expenses=JSON.parse(data);
            this.expenseSubject.next(this.expenses); // ✅ emit on load
        }
    }
    //expense-list
    getExpense():Expense[] {
        return this.expenses;
    }
    //expense-form
    addExpense(expense: Expense) {
        this.expenses.push(expense);
        this.saveData();
    }  
    //expense-card  
    deleteExpense(expense: Expense) {
        const index=this.expenses.indexOf(expense);
        this.expenses.splice(index,1);
        this.saveData();
    }
    //common method added in addExpense and deleteExpense
    private saveData(){  
        
        localStorage.setItem('expenses',JSON.stringify(this.expenses));
        this.expenseSubject.next(this.expenses);
    }
}