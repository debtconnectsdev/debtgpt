import { useEffect, useState } from 'react';
import { CheckCircle, TrendingUp } from 'lucide-react';
import ThankYouChat from '../components/ThankYouChat';

export default function QualifiedThankYou() {
  const [apiData, setApiData] = useState<any>(null);

  useEffect(() => {
    console.log('=== Qualified Thank You Page Loaded ===');
    console.log('Current URL:', window.location.href);

    const storedData = localStorage.getItem('apiResponse');
    console.log('Raw localStorage data:', storedData);

    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        console.log('Parsed API Response:', parsed);
        console.log('BOUA Value:', parsed?.data?.ghlInfo?.boua);
        setApiData(parsed);
      } catch (error) {
        console.error('Failed to parse stored API response:', error);
      }
    } else {
      console.warn('No API response found in localStorage');
    }

    console.log('All localStorage keys:', Object.keys(localStorage));
    console.log('=== Qualified Thank You Page Initialization Complete ===');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <CheckCircle className="w-20 h-20 text-green-500" />
            <TrendingUp className="w-8 h-8 text-blue-600 absolute -bottom-1 -right-1" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Congratulations! You Qualify!
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          Based on your information, you're eligible for our debt relief program.
        </p>

        <p className="text-md text-gray-600 mb-8">
          A specialist will contact you shortly to discuss your personalized debt relief options.
        </p>

        {apiData && (
          <div className="mt-8 text-left bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Your Qualification Details
            </h2>
            <div className="space-y-3 text-sm text-gray-700">
              <p>
                <span className="font-medium">Name:</span>{' '}
                {apiData?.data?.ghlInfo?.firstName} {apiData?.data?.ghlInfo?.lastName}
              </p>
              <p>
                <span className="font-medium">Email:</span>{' '}
                {apiData?.data?.ghlInfo?.email}
              </p>
              {apiData?.data?.ghlInfo?.mobileNumber && (
                <p>
                  <span className="font-medium">Phone:</span>{' '}
                  {apiData.data.ghlInfo.mobileNumber}
                </p>
              )}
              {apiData?.data?.ghlInfo?.boua && (
                <p>
                  <span className="font-medium">Eligible Amount:</span>{' '}
                  ${apiData.data.ghlInfo.boua.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200 mb-6">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Next Steps:</span> Chat with our AI assistant below to learn more about your debt relief options and get your personalized estimate.
          </p>
        </div>

        <div className="mt-8 w-full">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 text-left">
            Chat with Our Debt Relief Concierge
          </h2>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
            <ThankYouChat />
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-gray-300">
          <div className="flex justify-center gap-6 text-sm text-gray-600">
            <a href="/terms" className="hover:text-blue-600 transition-colors">
              Terms and Conditions
            </a>
            <span className="text-gray-400">|</span>
            <a href="/privacy" className="hover:text-blue-600 transition-colors">
              Privacy Policy
            </a>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            © 2025 Debt Connects dba journeypdf.com. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
