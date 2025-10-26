import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExpenseService } from '../services/expense.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-form',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm implements OnInit{ 


categories: string[] = ['Food', 'Transport', 'Rent', 'Entertainment', 'Healthcare', 'Other'];
complexForm!: FormGroup;

emptyTitlemsg: string='You must enter a title';
emptyAmountmsg: string='You must enter an amount';
emptyCategorymsg: string='You must select a category';

constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.complexForm=new FormGroup({
      title:new FormControl('',[Validators.required]),
      amount:new FormControl(null,[Validators.required]),
      category:new FormControl('',[Validators.required])
    });
  }


onSubmit():void {
  if(this.complexForm.valid){
    console.log("Form submitted!");
      const expense={
        id:Date.now(),//unique id based on timestamp
        title: this.complexForm.value.title,
        amount: this.complexForm.value.amount,
        category:this.complexForm.value.category
      }
      this.expenseService.addExpense(expense);
      alert(expense.title+' expense saved successfully');
      this.complexForm.reset();
  }else{
    this.complexForm.markAllAsTouched();
  }
}

}
