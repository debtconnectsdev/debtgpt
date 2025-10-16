import { CREDITOR_RANGES } from '../types/form';
import { Star } from 'lucide-react';

interface Slide2Props {
  onSelect: (value: string) => void;
}

export default function Slide2({ onSelect }: Slide2Props) {
  return (
    <div className="w-full max-w-3xl mx-auto animate-fadeIn">
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
          Your Savings Estimate is Being Calculated...
        </h1>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-12">
        <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
          How many creditors do you currently owe?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CREDITOR_RANGES.map((range) => (
            <button
              key={range}
              onClick={() => onSelect(range)}
              className="p-4 md:p-6 text-base md:text-lg font-semibold text-gray-700 bg-gray-50 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              {range}
            </button>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-700 italic">
                "Dealing with 6 different creditors was overwhelming. This program helped me negotiate them all down to manageable payments."
              </p>
              <p className="text-xs text-gray-600 mt-1">- Michael T., Austin TX</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
