import { Calculator } from './calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  // Test for multiply method
  it('should multiply two numbers correctly', () => {
    const result = calculator.multiply(5, 4);
    expect(result).toBe(20);
    
    // Additional test cases for multiply
    expect(calculator.multiply(0, 5)).toBe(0);
    expect(calculator.multiply(-2, 3)).toBe(-6);
    expect(calculator.multiply(2.5, 2)).toBe(5);
  });

  // Test for divide method
  it('should divide two numbers correctly', () => {
    const result = calculator.divide(10, 2);
    expect(result).toBe(5);
  });

  // Test division by zero
  it('should return null when dividing by zero', () => {
    const result = calculator.divide(10, 0);
    expect(result).toBeNull();
  });
});
