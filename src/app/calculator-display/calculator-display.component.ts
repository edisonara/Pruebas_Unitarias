import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Calculator } from '../calculator';

@Component({
  selector: 'app-calculator-display',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator-display.component.html',
  styleUrls: ['./calculator-display.component.css']
})
export class CalculatorDisplayComponent {
  number1: number = 0;
  number2: number = 0;
  result: number | null = null;
  operation: string = 'add';
  errorMessage: string = '';
  
  private calculator = new Calculator();

  calculate(): void {
    this.errorMessage = '';
    
    try {
      switch (this.operation) {
        case 'add':
          this.result = this.number1 + this.number2;
          break;
        case 'subtract':
          this.result = this.number1 - this.number2;
          break;
        case 'multiply':
          this.result = this.calculator.multiply(this.number1, this.number2);
          break;
        case 'divide':
          const divisionResult = this.calculator.divide(this.number1, this.number2);
          if (divisionResult === null) {
            this.errorMessage = 'Cannot divide by zero';
            this.result = null;
          } else {
            this.result = divisionResult;
          }
          break;
      }
    } catch (error) {
      this.errorMessage = 'An error occurred during calculation';
      this.result = null;
    }
  }
  
  clear(): void {
    this.number1 = 0;
    this.number2 = 0;
    this.result = null;
    this.errorMessage = '';
  }
}
