import { useEffect, useState } from 'react';
import { Loader2, Phone, CheckCircle } from 'lucide-react';

interface ConfirmationScreenProps {
  phone: string;
}

export default function ConfirmationScreen({ phone }: ConfirmationScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showTextSent, setShowTextSent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    const textTimer = setTimeout(() => {
      setShowTextSent(true);
    }, 30000);

    return () => {
      clearInterval(interval);
      clearTimeout(textTimer);
    };
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <Phone className="w-10 h-10 text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your JourneyPDF Is Ready!
          </h1>

          <p className="text-lg text-gray-600 mb-6">
            For accuracy, one of our specialists will review your report with you by phone. Expect a call within the next few minutes from JourneyPDF.
          </p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-gray-700 font-semibold mb-2">
            We'll call you at:
          </p>
          <p className="text-2xl font-bold text-blue-600 mb-4">
            {phone}
          </p>
          <p className="text-sm text-gray-600">
            If you miss it, we'll try again later today.
          </p>
        </div>

{!showTextSent && (
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
              <p className="text-lg font-semibold text-gray-700">
                {progress < 50 ? 'Analyzing your debt profile...' : 'Preparing your report...'}
              </p>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-sm text-gray-500">
              {progress}% Complete
            </p>
          </div>
        )}

        {showTextSent && (
          <div className="mt-6 bg-green-50 border-2 border-green-400 rounded-lg p-4 animate-fadeIn">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="text-lg font-bold text-green-800">
                Text Message Sent!
              </p>
            </div>
            <p className="text-sm text-green-700">
              We've sent a link to your report at {phone}. Check your messages!
            </p>
          </div>
        )}

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Please keep this page open and stay near your phone. Our specialist will call you shortly.
          </p>
        </div>
      </div>
    </div>
  );
}
