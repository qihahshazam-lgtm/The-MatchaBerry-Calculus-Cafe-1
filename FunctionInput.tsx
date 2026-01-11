
import React, { useState } from 'react';
import { Camera, Send } from 'lucide-react';
import { extractFunctionFromImage } from '../services/geminiService';

interface FunctionInputProps {
  onCalculate: (data: { expression: string; x: number; y: number; u?: number; v?: number }) => void;
  showDirection?: boolean;
}

const FunctionInput: React.FC<FunctionInputProps> = ({ onCalculate, showDirection = false }) => {
  const [expression, setExpression] = useState('x^2 + y^2');
  const [pointX, setPointX] = useState(1);
  const [pointY, setPointY] = useState(1);
  const [dirU, setDirU] = useState(1);
  const [dirV, setDirV] = useState(1);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result as string;
        const extracted = await extractFunctionFromImage(base64);
        setExpression(extracted);
      } catch (err) {
        alert("Could not extract function from image. Please try typing it!");
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({ 
      expression, 
      x: Number(pointX), 
      y: Number(pointY),
      u: Number(dirU),
      v: Number(dirV)
    });
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border-t-8 border-strawberry-light">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-matcha mb-2 flex justify-between items-center">
            Order your Function f(x,y)
            <div className="flex items-center space-x-2">
              <label className="cursor-pointer bg-matcha-light/40 p-2 rounded-full hover:bg-matcha-light/60 transition-colors">
                <Camera className="w-4 h-4 text-matcha" />
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              {isUploading && <span className="text-[10px] animate-pulse text-strawberry">Brewing math...</span>}
            </div>
          </label>
          <input
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            className="w-full px-4 py-3 bg-matcha-light/10 border-2 border-matcha-border/30 rounded-2xl focus:outline-none focus:border-strawberry font-mono text-lg text-matcha"
            placeholder="e.g. x^2 + 3*x*y"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Point x0</label>
            <input
              type="number"
              step="0.1"
              value={pointX}
              onChange={(e) => setPointX(Number(e.target.value))}
              className="w-full px-4 py-2 bg-matcha-light/10 border-2 border-matcha-border/30 rounded-xl focus:outline-none focus:border-strawberry text-matcha"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Point y0</label>
            <input
              type="number"
              step="0.1"
              value={pointY}
              onChange={(e) => setPointY(Number(e.target.value))}
              className="w-full px-4 py-2 bg-matcha-light/10 border-2 border-matcha-border/30 rounded-xl focus:outline-none focus:border-strawberry text-matcha"
            />
          </div>
        </div>

        {showDirection && (
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-dashed border-matcha-border">
            <div>
              <label className="block text-xs font-bold text-strawberry mb-1 uppercase tracking-wider">Direction u</label>
              <input
                type="number"
                step="0.1"
                value={dirU}
                onChange={(e) => setDirU(Number(e.target.value))}
                className="w-full px-4 py-2 bg-strawberry-light/10 border-2 border-strawberry-border/30 rounded-xl focus:outline-none focus:border-matcha text-strawberry"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-strawberry mb-1 uppercase tracking-wider">Direction v</label>
              <input
                type="number"
                step="0.1"
                value={dirV}
                onChange={(e) => setDirV(Number(e.target.value))}
                className="w-full px-4 py-2 bg-strawberry-light/10 border-2 border-strawberry-border/30 rounded-xl focus:outline-none focus:border-matcha text-strawberry"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-4 bg-matcha-light text-matcha border-2 border-matcha font-display text-xl rounded-2xl shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center space-x-2"
        >
          <Send className="w-5 h-5" />
          <span>Serve Calculation</span>
        </button>
      </form>
    </div>
  );
};

export default FunctionInput;
