import { useState } from 'react';
import { FormData } from './types/form';
import ProgressBar from './components/ProgressBar';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import Slide4 from './components/Slide4';
import Slide5 from './components/Slide5';
import Slide6 from './components/Slide6';
import Slide7 from './components/Slide7';
import ConfirmationScreen from './components/ConfirmationScreen';
import { createClient } from '@supabase/supabase-js';
import { submitFormToApi } from './services/api';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    debtAmount: '',
    creditorCount: '',
    debtChallenge: '',
    paymentFrequency: '',
    debtReductionImpact: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    dateOfBirth: ''
  });

  const handleSlide1Select = (value: string) => {
    setFormData({ ...formData, debtAmount: value });
    setCurrentSlide(2);
  };

  const handleSlide2Select = (value: string) => {
    setFormData({ ...formData, creditorCount: value });
    setCurrentSlide(3);
  };

  const handleSlide3Continue = (value: string) => {
    setFormData({ ...formData, debtChallenge: value });
    setCurrentSlide(4);
  };

  const handleSlide4Select = (value: string) => {
    setFormData({ ...formData, paymentFrequency: value });
    setCurrentSlide(5);
  };

  const handleSlide5Continue = (value: string) => {
    setFormData({ ...formData, debtReductionImpact: value });
    setCurrentSlide(6);
  };

  const handleSlide6Continue = (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }) => {
    setFormData({ ...formData, ...data });
    setCurrentSlide(7);
  };

  const handleSlide7Submit = async (data: {
    street: string;
    city: string;
    state: string;
    zip: string;
    dateOfBirth: string;
  }) => {
    console.log('=== Form Submission Handler Started ===');
    console.log('Slide 7 data:', data);

    const finalData = { ...formData, ...data };
    console.log('Final form data:', finalData);
    setFormData(finalData);

    localStorage.setItem('formData', JSON.stringify(finalData));
    console.log('Form data saved to localStorage');

    try {
      console.log('Calling API...');
      const result = await submitFormToApi(finalData);
      console.log('API result:', result);

      console.log('Saving to Supabase...');
      const { error } = await supabase
        .from('debt_relief_submissions')
        .insert([
          {
            debt_amount: finalData.debtAmount,
            creditor_count: finalData.creditorCount,
            debt_challenge: finalData.debtChallenge,
            payment_frequency: finalData.paymentFrequency,
            debt_reduction_impact: finalData.debtReductionImpact,
            first_name: finalData.firstName,
            last_name: finalData.lastName,
            email: finalData.email,
            phone: finalData.phone,
            street: finalData.street,
            city: finalData.city,
            state: finalData.state,
            zip: finalData.zip,
            date_of_birth: finalData.dateOfBirth
          }
        ]);

      if (error) {
        console.error('Error saving submission to Supabase:', error);
      } else {
        console.log('Successfully saved to Supabase');
      }

      console.log('Redirecting user...');
      if (result.shouldQualify) {
        console.log('Redirecting to /QualifiedThankYou');
        window.location.href = '/QualifiedThankYou';
      } else {
        console.log('Redirecting to /ThankYou');
        window.location.href = '/ThankYou';
      }
    } catch (error) {
      console.error('=== Form submission error ===');
      console.error('Error:', error);
      console.log('Redirecting to /ThankYou due to error');
      window.location.href = '/ThankYou';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-4 md:py-16">
        {!isComplete && currentSlide <= 7 && (
          <ProgressBar current={currentSlide} total={7} />
        )}

        {isComplete ? (
          <ConfirmationScreen phone={formData.phone} />
        ) : (
          <>
            {currentSlide === 1 && <Slide1 onSelect={handleSlide1Select} />}
            {currentSlide === 2 && <Slide2 onSelect={handleSlide2Select} />}
            {currentSlide === 3 && <Slide3 onContinue={handleSlide3Continue} />}
            {currentSlide === 4 && <Slide4 onSelect={handleSlide4Select} />}
            {currentSlide === 5 && <Slide5 onContinue={handleSlide5Continue} />}
            {currentSlide === 6 && <Slide6 onContinue={handleSlide6Continue} />}
            {currentSlide === 7 && <Slide7 onSubmit={handleSlide7Submit} />}
          </>
        )}

        <footer className="mt-12 pt-6 border-t border-gray-300 text-center">
          <div className="flex justify-center gap-6 text-sm text-gray-600">
            <a
              href="/terms"
              className="hover:text-blue-600 transition-colors"
            >
              Terms and Conditions
            </a>
            <span className="text-gray-400">|</span>
            <a
              href="/privacy"
              className="hover:text-blue-600 transition-colors"
            >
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

export default App;
