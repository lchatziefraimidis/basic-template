import { useReducer } from 'react';
import { calculateResult, parseDisplay, type CalculatorState, type Operation } from './utils/calculator';

type CalculatorAction =
  | { type: 'INPUT_NUMBER'; payload: string }
  | { type: 'INPUT_OPERATION'; payload: Operation }
  | { type: 'CLEAR' }
  | { type: 'DELETE' }
  | { type: 'EQUALS' };

const initialState: CalculatorState = {
  display: '0',
  previousValue: null,
  operation: null,
  waitingForNewValue: false,
};

function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case 'INPUT_NUMBER': {
      const number = action.payload;
      
      // If we're waiting for a new value (after an operation), replace the display
      if (state.waitingForNewValue) {
        return {
          ...state,
          display: number,
          waitingForNewValue: false,
        };
      }
      
      // Prevent multiple decimal points
      if (number === '.' && state.display.includes('.')) {
        return state;
      }
      
      // Handle initial zero
      if (state.display === '0' && number !== '.') {
        return {
          ...state,
          display: number,
        };
      }
      
      // Prevent display from getting too long
      if (state.display.length >= 15) {
        return state;
      }
      
      return {
        ...state,
        display: state.display + number,
      };
    }
    
    case 'INPUT_OPERATION': {
      const operation = action.payload;
      
      // If there's already a pending operation, calculate it first
      if (state.operation && state.previousValue !== null && !state.waitingForNewValue) {
        const result = calculateResult(state);
        if (result.display === 'Error') {
          return result;
        }
        return {
          ...result,
          operation,
          waitingForNewValue: false,
        };
      }
      
      // Store the current value and operation
      const currentValue = parseDisplay(state.display);
      return {
        ...state,
        previousValue: currentValue,
        operation,
        waitingForNewValue: true,
      };
    }
    
    case 'EQUALS': {
      if (state.operation && state.previousValue !== null) {
        return calculateResult(state);
      }
      return state;
    }
    
    case 'CLEAR': {
      return initialState;
    }
    
    case 'DELETE': {
      if (state.display.length === 1) {
        return {
          ...state,
          display: '0',
        };
      }
      
      return {
        ...state,
        display: state.display.slice(0, -1),
      };
    }
    
    default:
      return state;
  }
}

// Calculator component with useReducer
export const Calculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);
  
  const handleNumberClick = (number: string) => {
    dispatch({ type: 'INPUT_NUMBER', payload: number });
  };
  
  const handleOperationClick = (operation: Operation) => {
    dispatch({ type: 'INPUT_OPERATION', payload: operation });
  };
  
  const handleEquals = () => {
    dispatch({ type: 'EQUALS' });
  };
  
  const handleClear = () => {
    dispatch({ type: 'CLEAR' });
  };
  
  const handleDelete = () => {
    dispatch({ type: 'DELETE' });
  };
  
  const buttonClasses = "bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
  const operationButtonClasses = "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2";
  const equalsButtonClasses = "bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2";
  const clearButtonClasses = "bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2";
  
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-6" role="application" aria-label="Calculator">
      <div className="mb-4">
        <div 
          className="bg-gray-100 text-right text-3xl font-mono p-4 rounded-lg min-h-[4rem] flex items-center justify-end"
          aria-live="polite"
          aria-label={`Display: ${state.display}`}
        >
          {state.display}
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <button
          className={clearButtonClasses}
          onClick={handleClear}
          aria-label="Clear all"
        >
          C
        </button>
        <button
          className={buttonClasses}
          onClick={handleDelete}
          aria-label="Delete last character"
        >
          ⌫
        </button>
        <button
          className={operationButtonClasses}
          onClick={() => handleOperationClick('/')}
          aria-label="Divide"
        >
          ÷
        </button>
        <button
          className={operationButtonClasses}
          onClick={() => handleOperationClick('*')}
          aria-label="Multiply"
        >
          ×
        </button>
        
        {/* Row 2 */}
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('7')}
          aria-label="Seven"
        >
          7
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('8')}
          aria-label="Eight"
        >
          8
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('9')}
          aria-label="Nine"
        >
          9
        </button>
        <button
          className={operationButtonClasses}
          onClick={() => handleOperationClick('-')}
          aria-label="Subtract"
        >
          −
        </button>
        
        {/* Row 3 */}
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('4')}
          aria-label="Four"
        >
          4
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('5')}
          aria-label="Five"
        >
          5
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('6')}
          aria-label="Six"
        >
          6
        </button>
        <button
          className={operationButtonClasses}
          onClick={() => handleOperationClick('+')}
          aria-label="Add"
        >
          +
        </button>
        
        {/* Row 4 */}
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('1')}
          aria-label="One"
        >
          1
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('2')}
          aria-label="Two"
        >
          2
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('3')}
          aria-label="Three"
        >
          3
        </button>
        <button
          className={`${equalsButtonClasses} row-span-2`}
          onClick={handleEquals}
          aria-label="Equals"
        >
          =
        </button>
        
        {/* Row 5 */}
        <button
          className={`${buttonClasses} col-span-2`}
          onClick={() => handleNumberClick('0')}
          aria-label="Zero"
        >
          0
        </button>
        <button
          className={buttonClasses}
          onClick={() => handleNumberClick('.')}
          aria-label="Decimal point"
        >
          .
        </button>
      </div>
    </div>
  );
};