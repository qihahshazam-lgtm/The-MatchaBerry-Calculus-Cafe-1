
import React, { useState } from 'react';
import * as math from 'mathjs';
import FunctionInput from '../components/FunctionInput';
import Visualizer3D from '../components/Visualizer3D';
import { DirectionalResult } from '../types';
import { Compass, MoveUpRight, Navigation, Target, Layers, Calculator, MapPin } from 'lucide-react';

const DirectionalDerivPage: React.FC = () => {
  const [result, setResult] = useState<DirectionalResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = ({ expression, x, y, u, v }: { expression: string; x: number; y: number; u?: number; v?: number }) => {
    try {
      setError(null);
      const ux = u === undefined ? 1 : u;
      const vy = v === undefined ? 0 : v;
      
      const dfdx = math.derivative(expression, 'x').toString();
      const dfdy = math.derivative(expression, 'y').toString();
      
      const fxVal = math.evaluate(dfdx, { x, y });
      const fyVal = math.evaluate(dfdy, { x, y });

      const mag = Math.sqrt(ux * ux + vy * vy) || 1;
      const unitU = ux / mag;
      const unitV = vy / mag;

      const directionalDeriv = (fxVal * unitU) + (fyVal * unitV);

      setResult({
        expression,
        derivativeX: dfdx,
        derivativeY: dfdy,
        valueX: fxVal,
        valueY: fyVal,
        atPoint: { x, y },
        directionX: ux,
        directionY: vy,
        unitVector: { u: unitU, v: unitV },
        directionalDerivative: directionalDeriv
      });
    } catch (err) {
      setError("Our compass is broken! Please check your function and vector inputs.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="font-display text-4xl text-strawberry mb-2">Directional <span className="text-matcha">Drizzle</span></h2>
            <p className="text-gray-600 italic">Calculating the slope in any custom direction.</p>
          </div>

          <div className="bg-strawberry-light/10 p-5 rounded-[2rem] border-2 border-strawberry-border/30 flex gap-4 items-start shadow-inner">
            <MapPin className="w-8 h-8 text-strawberry shrink-0" />
            <div>
              <p className="font-bold text-strawberry text-sm">Compass Calibration: Unit Vectors</p>
              <p className="text-xs text-gray-600 leading-relaxed">Basic Knowledge: A directional derivative measures the rate of change as you move 1 unit in a direction. If your input vector (u, v) is longer than 1, we must "shrink" it to length 1 (normalization) to ensure we're measuring the true steepness.</p>
            </div>
          </div>

          <FunctionInput onCalculate={handleCalculate} showDirection={true} />

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl border-2 border-red-100 font-bold">
              {error}
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left duration-500">
              {/* Partial Derivatives Box */}
              <div className="bg-white p-6 rounded-3xl shadow-xl border-l-8 border-matcha-border space-y-4">
                <h3 className="font-bold text-matcha border-b border-matcha-border/20 pb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4" /> Component Ingredients
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-matcha-light/10 rounded-xl border border-matcha-border/20">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">fx Expression</p>
                    <p className="font-mono text-matcha text-sm mb-1">{result.derivativeX}</p>
                    <p className="text-strawberry font-bold text-xs">Value at point: {result.valueX?.toFixed(4)}</p>
                  </div>
                  <div className="p-3 bg-matcha-light/10 rounded-xl border border-matcha-border/20">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">fy Expression</p>
                    <p className="font-mono text-matcha text-sm mb-1">{result.derivativeY}</p>
                    <p className="text-strawberry font-bold text-xs">Value at point: {result.valueY?.toFixed(4)}</p>
                  </div>
                </div>
              </div>

              {/* Directional Log Box */}
              <div className="bg-white p-6 rounded-3xl shadow-xl border-l-8 border-strawberry space-y-5">
                <h3 className="font-bold text-strawberry border-b border-strawberry/20 pb-2 flex items-center gap-2">
                  <Navigation className="w-4 h-4" /> Navigation Log
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end text-[11px]">
                    <div>
                      <p className="font-bold text-gray-400 uppercase tracking-widest">Selected Vector v</p>
                      <p className="font-mono text-matcha">({result.directionX}, {result.directionY})</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-400 uppercase tracking-widest">Unit Vector u</p>
                      <p className="font-mono text-matcha">({result.unitVector.u.toFixed(2)}, {result.unitVector.v.toFixed(2)})</p>
                    </div>
                  </div>

                  {/* Step by Step Calculation */}
                  <div className="bg-gray-50 p-4 rounded-2xl border border-dashed border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Calculator className="w-3 h-3 text-gray-400" />
                      <span className="text-[10px] font-bold text-gray-400 uppercase">Calculation Steps</span>
                    </div>
                    <div className="font-mono text-[11px] space-y-1">
                      <p className="text-gray-500">Formula: Du f = (fx)(u1) + (fy)(u2)</p>
                      <p className="text-matcha">
                        Du f = ({result.valueX?.toFixed(2)})({result.unitVector.u.toFixed(2)}) + ({result.valueY?.toFixed(2)})({result.unitVector.v.toFixed(2)})
                      </p>
                    </div>
                  </div>

                  <div className="bg-strawberry-light/10 p-5 rounded-2xl border-2 border-strawberry-light flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-strawberry uppercase mb-1">Final Resulting Slope</p>
                      <p className="text-4xl font-display text-strawberry leading-none">
                        {result.directionalDerivative.toFixed(4)}
                      </p>
                    </div>
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center bg-strawberry text-strawberry-light shadow-md"
                      style={{ transform: `rotate(${-Math.atan2(result.unitVector.v, result.unitVector.u)}rad)` }}
                    >
                       <MoveUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs leading-relaxed text-gray-600">
                    <strong className="text-strawberry">Evaluation:</strong> Starting from point ({result.atPoint?.x}, {result.atPoint?.y}) and moving towards ({result.unitVector.u.toFixed(2)}, {result.unitVector.v.toFixed(2)}), the cafe surface changes height by {result.directionalDerivative.toFixed(2)} units for every 1 unit of distance.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-8">
          <Visualizer3D 
            expression={result?.expression || 'x^2 + y^2'} 
            point={result?.atPoint} 
            vector={result?.unitVector}
            mode="directional"
          />

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-strawberry-light relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Compass className="w-20 h-20 text-strawberry" />
            </div>
            <h3 className="font-display text-2xl text-strawberry mb-6 flex items-center gap-2">
              <Target className="w-5 h-5" /> Visual Analysis of the Path
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-gray-700 mb-1">The X-Y Plane (The Grid)</p>
                  <p className="text-gray-500 italic">Red = X-Axis, Green = Y-Axis</p>
                  <p className="text-gray-500">Think of the grid as the floor of the cafe. Your chosen vector points in a specific direction on this floor.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-700 mb-1">The Unit Vector u</p>
                  <p className="text-gray-500">Notice the direction from the origin towards your point. The Directional Derivative is the slope of the surface only if you walk perfectly straight along that line.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-gray-700 mb-1">Surface Height (Blue Axis)</p>
                  <p className="text-gray-500 italic">Mapped vertically in the 3D space</p>
                  <p className="text-gray-500">The sweetness or heat value. If your derivative is positive, the surface is rising ahead of you in that specific direction.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-700 mb-1">Exploring the Slope</p>
                  <p className="text-gray-500">Rotate the view! Align the camera so you're looking down your chosen direction. The profile of the surface at that angle represents the slope you've calculated.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectionalDerivPage;
