import { describe, expect, it } from 'vitest';
import {
  add,
  subtract,
  multiply,
  divide,
  performOperation,
  formatDisplay,
  parseDisplay,
  calculateResult,
  type CalculatorState,
} from './calculator';

describe('Calculator Utilities', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should add positive and negative numbers', () => {
      expect(add(5, -3)).toBe(2);
    });

    it('should add two negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    it('should add zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 5)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(add(1.5, 2.3)).toBeCloseTo(3.8);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('should subtract positive and negative numbers', () => {
      expect(subtract(5, -3)).toBe(8);
    });

    it('should subtract two negative numbers', () => {
      expect(subtract(-2, -3)).toBe(1);
    });

    it('should subtract zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });

    it('should handle decimal numbers', () => {
      expect(subtract(3.8, 1.5)).toBeCloseTo(2.3);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    it('should multiply positive and negative numbers', () => {
      expect(multiply(3, -4)).toBe(-12);
    });

    it('should multiply two negative numbers', () => {
      expect(multiply(-3, -4)).toBe(12);
    });

    it('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
      expect(multiply(0, 5)).toBe(0);
    });

    it('should multiply by one', () => {
      expect(multiply(5, 1)).toBe(5);
      expect(multiply(1, 5)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(multiply(2.5, 4)).toBe(10);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(divide(12, 3)).toBe(4);
    });

    it('should divide positive and negative numbers', () => {
      expect(divide(12, -3)).toBe(-4);
    });

    it('should divide two negative numbers', () => {
      expect(divide(-12, -3)).toBe(4);
    });

    it('should handle decimal results', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
    });

    it('should handle decimal numbers', () => {
      expect(divide(7.5, 2.5)).toBe(3);
    });
  });

  describe('performOperation', () => {
    it('should perform addition', () => {
      expect(performOperation(2, 3, '+')).toBe(5);
    });

    it('should perform subtraction', () => {
      expect(performOperation(5, 3, '-')).toBe(2);
    });

    it('should perform multiplication', () => {
      expect(performOperation(3, 4, '*')).toBe(12);
    });

    it('should perform division', () => {
      expect(performOperation(12, 3, '/')).toBe(4);
    });

    it('should throw error for unsupported operation', () => {
      expect(() => performOperation(2, 3, '=' as any)).toThrow('Unsupported operation: =');
    });
  });

  describe('formatDisplay', () => {
    it('should format integers', () => {
      expect(formatDisplay(123)).toBe('123');
    });

    it('should format negative integers', () => {
      expect(formatDisplay(-123)).toBe('-123');
    });

    it('should format decimal numbers', () => {
      expect(formatDisplay(123.456)).toBe('123.456');
    });

    it('should format very small decimal numbers', () => {
      expect(formatDisplay(0.0000001)).toBe('1e-7');
    });

    it('should format very large numbers', () => {
      expect(formatDisplay(1e16)).toBe('1.000000e+16');
    });

    it('should handle zero', () => {
      expect(formatDisplay(0)).toBe('0');
    });

    it('should handle floating point precision issues', () => {
      const result = 0.1 + 0.2;
      expect(formatDisplay(result)).toBe('0.3');
    });

    it('should limit decimal places', () => {
      const result = 1 / 3;
      expect(formatDisplay(result)).toBe('0.3333333333');
    });
  });

  describe('parseDisplay', () => {
    it('should parse positive integers', () => {
      expect(parseDisplay('123')).toBe(123);
    });

    it('should parse negative integers', () => {
      expect(parseDisplay('-123')).toBe(-123);
    });

    it('should parse decimal numbers', () => {
      expect(parseDisplay('123.456')).toBe(123.456);
    });

    it('should parse zero', () => {
      expect(parseDisplay('0')).toBe(0);
    });

    it('should parse scientific notation', () => {
      expect(parseDisplay('1e5')).toBe(100000);
    });

    it('should throw error for invalid input', () => {
      expect(() => parseDisplay('abc')).toThrow('Invalid number: abc');
    });

    it('should throw error for empty string', () => {
      expect(() => parseDisplay('')).toThrow('Invalid number: ');
    });
  });

  describe('calculateResult', () => {
    it('should calculate addition result', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 2,
        operation: '+',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('5');
      expect(result.previousValue).toBe(null);
      expect(result.operation).toBe(null);
      expect(result.waitingForNewValue).toBe(true);
    });

    it('should calculate subtraction result', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 5,
        operation: '-',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('2');
    });

    it('should calculate multiplication result', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 4,
        operation: '*',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('12');
    });

    it('should calculate division result', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 12,
        operation: '/',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('4');
    });

    it('should handle division by zero', () => {
      const state: CalculatorState = {
        display: '0',
        previousValue: 5,
        operation: '/',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('Error');
      expect(result.previousValue).toBe(null);
      expect(result.operation).toBe(null);
      expect(result.waitingForNewValue).toBe(true);
    });

    it('should return state unchanged when no operation is pending', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operation: null,
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result).toEqual(state);
    });

    it('should return state unchanged when no previous value', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operation: '+',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result).toEqual(state);
    });

    it('should handle invalid display input', () => {
      const state: CalculatorState = {
        display: 'invalid',
        previousValue: 5,
        operation: '+',
        waitingForNewValue: false,
      };
      
      const result = calculateResult(state);
      expect(result.display).toBe('Error');
      expect(result.previousValue).toBe(null);
      expect(result.operation).toBe(null);
      expect(result.waitingForNewValue).toBe(true);
    });
  });
});
