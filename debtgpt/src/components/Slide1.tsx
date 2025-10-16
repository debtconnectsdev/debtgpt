import { DEBT_RANGES } from '../types/form';
import { Star } from 'lucide-react';

interface Slide1Props {
  onSelect: (value: string) => void;
}

export default function Slide1({ onSelect }: Slide1Props) {
  return (
    <div className="w-full max-w-3xl mx-auto animate-fadeIn">
      <div className="text-center mb-3 md:mb-6">
        <h1 className="text-[1.35rem] leading-tight md:text-5xl font-bold text-gray-900 mb-2 md:mb-3">
          See How Much of Your Unsecured Debt You Don't Legally Have to Repay
        </h1>
        <p className="text-[0.9rem] md:text-xl text-gray-600">
          Answer a quick 7 question quiz to generate your customized JourneyPDF Report.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-4 md:p-12">
        <h2 className="text-[1.1rem] md:text-3xl font-bold text-gray-900 mb-3 md:mb-6 text-center">
          Roughly how much total unsecured debt do you have?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
          {DEBT_RANGES.map((range) => (
            <button
              key={range}
              onClick={() => onSelect(range)}
              className="p-3 md:p-6 text-[0.95rem] md:text-lg font-semibold text-gray-700 bg-gray-50 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              {range}
            </button>
          ))}
        </div>

        <div className="mt-4 md:mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3 md:p-4">
          <div className="flex items-start gap-2 md:gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[0.75rem] md:text-sm text-gray-700 italic">
                "I was drowning in $42,000 of debt. After following their program, I reduced it to just $15,000. Life-changing!"
              </p>
              <p className="text-[0.7rem] md:text-xs text-gray-600 mt-1">- Sarah M., Miami FL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
