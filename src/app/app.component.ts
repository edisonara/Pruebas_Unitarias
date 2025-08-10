import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalculatorDisplayComponent } from './calculator-display/calculator-display.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CalculatorDisplayComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Calculadora Angular';
}
