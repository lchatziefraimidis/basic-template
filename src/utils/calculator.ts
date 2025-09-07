/**
 * Calculator utility functions for performing mathematical operations
 */

export type Operation = '+' | '-' | '*' | '/' | '=' | 'clear' | 'delete';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: Operation | null;
  waitingForNewValue: boolean;
}

/**
 * Performs addition of two numbers
 */
export const add = (a: number, b: number): number => {
  return a + b;
};

/**
 * Performs subtraction of two numbers
 */
export const subtract = (a: number, b: number): number => {
  return a - b;
};

/**
 * Performs multiplication of two numbers
 */
export const multiply = (a: number, b: number): number => {
  return a * b;
};

/**
 * Performs division of two numbers
 * @throws Error if dividing by zero
 */
export const divide = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
};

/**
 * Performs the specified operation on two numbers
 */
export const performOperation = (a: number, b: number, operation: Operation): number => {
  switch (operation) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
};

/**
 * Formats a number for display, handling decimal places and large numbers
 */
export const formatDisplay = (value: number): string => {
  // Handle very large or very small numbers
  if (Math.abs(value) >= 1e15 || (Math.abs(value) < 1e-10 && value !== 0)) {
    return value.toExponential(6);
  }
  
  // Handle decimal numbers
  if (value % 1 !== 0) {
    // Limit to 10 decimal places to avoid floating point precision issues
    const rounded = Math.round(value * 1e10) / 1e10;
    return rounded.toString();
  }
  
  return value.toString();
};

/**
 * Parses a display string to a number
 */
export const parseDisplay = (display: string): number => {
  const parsed = parseFloat(display);
  if (isNaN(parsed)) {
    throw new Error(`Invalid number: ${display}`);
  }
  return parsed;
};

/**
 * Calculates the result based on current calculator state
 */
export const calculateResult = (state: CalculatorState): CalculatorState => {
  if (state.previousValue === null || state.operation === null) {
    return state;
  }

  try {
    const currentValue = parseDisplay(state.display);
    const result = performOperation(state.previousValue, currentValue, state.operation);
    const formattedResult = formatDisplay(result);
    
    return {
      display: formattedResult,
      previousValue: null,
      operation: null,
      waitingForNewValue: true,
    };
  } catch (error) {
    return {
      display: 'Error',
      previousValue: null,
      operation: null,
      waitingForNewValue: true,
    };
  }
};
