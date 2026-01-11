
import React, { useState } from 'react';
import * as math from 'mathjs';
import FunctionInput from '../components/FunctionInput';
import Visualizer3D from '../components/Visualizer3D';
import { DerivativeResult } from '../types';
import { BookOpen, Map, MousePointer2, Lightbulb } from 'lucide-react';

const PartialDerivPage: React.FC = () => {
  const [result, setResult] = useState<DerivativeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = ({ expression, x, y }: { expression: string; x: number; y: number }) => {
    try {
      setError(null);
      const dfdx = math.derivative(expression, 'x').toString();
      const dfdy = math.derivative(expression, 'y').toString();
      
      const valX = math.evaluate(dfdx, { x, y });
      const valY = math.evaluate(dfdy, { x, y });

      setResult({
        expression,
        derivativeX: dfdx,
        derivativeY: dfdy,
        valueX: valX,
        valueY: valY,
        atPoint: { x, y }
      });
    } catch (err) {
      setError("Oops! This recipe is too complex. Check your math syntax!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="font-display text-4xl text-matcha mb-2">Partial <span className="text-strawberry">Pours</span></h2>
            <p className="text-gray-600 italic">Exploring how a single variable changes the landscape.</p>
          </div>

          <div className="bg-matcha-light/10 p-5 rounded-[2rem] border-2 border-matcha-border/30 flex gap-4 items-start shadow-inner">
            <Lightbulb className="w-8 h-8 text-matcha shrink-0" />
            <div>
              <p className="font-bold text-matcha text-sm">Kitchen Tip: The Constant Rule</p>
              <p className="text-xs text-gray-600 leading-relaxed">To perform a partial derivative, pretend all other variables are frozen. If you are finding fx, treat every y in the expression as if it were a plain number like 5. The derivative of a constant (like y^2) becomes zero!</p>
            </div>
          </div>

          <FunctionInput onCalculate={handleCalculate} />

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl border-2 border-red-100 font-bold">
              {error}
            </div>
          )}

          {result && (
            <div className="bg-white p-6 rounded-3xl shadow-xl border-l-8 border-matcha space-y-4 animate-in fade-in slide-in-from-left duration-500">
              <h3 className="font-bold text-matcha border-b border-matcha/20 pb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Calculations
              </h3>
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-matcha-light/10 rounded-xl border border-matcha-border/20">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Partial w.r.t x (Keeping Y constant)</p>
                  <p className="font-mono text-lg text-matcha">fx = {result.derivativeX}</p>
                  <p className="text-strawberry font-bold mt-1">Value at ({result.atPoint?.x}, {result.atPoint?.y}): {result.valueX?.toFixed(4)}</p>
                </div>
                <div className="p-3 bg-matcha-light/10 rounded-xl border border-matcha-border/20">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Partial w.r.t y (Keeping X constant)</p>
                  <p className="font-mono text-lg text-matcha">fy = {result.derivativeY}</p>
                  <p className="text-strawberry font-bold mt-1">Value at ({result.atPoint?.x}, {result.atPoint?.y}): {result.valueY?.toFixed(4)}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-dashed border-gray-100">
                <p className="text-xs leading-relaxed text-gray-600">
                  <strong className="text-matcha">Chef's Evaluation:</strong> At the point ({result.atPoint?.x}, {result.atPoint?.y}), the surface has a slope of {result.valueX?.toFixed(2)} when traveling exactly parallel to the <b>Red X-Axis</b>. This means for every small step in X, the height f(x,y) changes by this factor.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-8">
          <Visualizer3D 
            expression={result?.expression || 'x^2 + y^2'} 
            point={result?.atPoint} 
            mode="partial"
          />
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-matcha-light relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Map className="w-20 h-20 text-matcha" />
            </div>
            <h3 className="font-display text-2xl text-matcha mb-6 flex items-center gap-2">
              <MousePointer2 className="w-5 h-5" /> How to Read the 3D Map
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-700">The Red Axis (X)</p>
                    <p className="text-gray-500">Represents your first variable. The partial derivative fx is the slope of the "path" if you only walk along this axis.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-4 h-4 rounded-full bg-green-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-700">The Green Axis (Y)</p>
                    <p className="text-gray-500">Represents your second variable. fy is the slope found by slicing the mountain parallel to this line.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-4 h-4 rounded-full bg-blue-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-700">The Blue Axis (f(x,y)/Output)</p>
                    <p className="text-gray-500">The height of the cafe surface. This represents the resulting value of f(x,y) (e.g., sweetness, heat, or profit).</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-4 h-4 rounded-full bg-strawberry mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-gray-700">The Strawberry Dot</p>
                    <p className="text-gray-500">This is your exact location on the surface. Try rotating the camera to see if you're on a peak, a valley, or a steep slope!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartialDerivPage;
