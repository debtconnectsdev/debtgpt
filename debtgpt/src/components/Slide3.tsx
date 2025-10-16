import { DEBT_CHALLENGES } from '../types/form';
import { useState } from 'react';
import { Star } from 'lucide-react';

interface Slide3Props {
  onContinue: (value: string) => void;
}

export default function Slide3({ onContinue }: Slide3Props) {
  const [selected, setSelected] = useState<string>('');

  const handleSelect = (challenge: string) => {
    setSelected(challenge);
  };

  const handleContinue = () => {
    if (selected) {
      onContinue(selected);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl p-4 md:p-12">
        <h2 className="text-[1.1rem] md:text-3xl font-bold text-gray-900 mb-3 md:mb-6 text-center">
          What is your biggest challenge with debt right now?
        </h2>

        <div className="space-y-1.5 md:space-y-2 mb-3 md:mb-6">
          {DEBT_CHALLENGES.map((challenge) => (
            <button
              key={challenge}
              onClick={() => handleSelect(challenge)}
              className={`w-full p-2.5 md:p-4 text-left text-[0.8rem] md:text-base font-medium rounded-xl border-2 transition-all duration-200 ${
                selected === challenge
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300 hover:bg-blue-25'
              }`}
            >
              {challenge}
            </button>
          ))}
        </div>

        <button
          onClick={handleContinue}
          disabled={!selected}
          className={`w-full py-3 md:py-4 px-8 text-[0.95rem] md:text-lg font-bold rounded-xl transition-all duration-200 ${
            selected
              ? 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue
        </button>

        <div className="mt-3 md:mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3 md:p-4">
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
                "The constant stress and phone calls were ruining my life. Now I have peace of mind and a clear path forward."
              </p>
              <p className="text-[0.7rem] md:text-xs text-gray-600 mt-1">- Jennifer L., Phoenix AZ</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
