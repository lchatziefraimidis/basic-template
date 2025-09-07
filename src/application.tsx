import { Calculator } from './calculator-simple';

export const Application = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Calculator App</h1>
        <Calculator />
      </div>
    </div>
  );
};
