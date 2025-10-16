import { useState, useEffect, useRef } from 'react';
import { Shield, Lock, Star } from 'lucide-react';

interface Slide7Props {
  onSubmit: (data: {
    street: string;
    city: string;
    state: string;
    zip: string;
    dateOfBirth: string;
  }) => void;
}

declare global {
  interface Window {
    google: any;
    initAutocomplete: () => void;
  }
}

export default function Slide7({ onSubmit }: Slide7Props) {
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [autocompleteLoaded, setAutocompleteLoaded] = useState(false);

  const streetInputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyARF57Dk7smcagxLr4jS_hHoWR86vZWI8c&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setAutocompleteLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (autocompleteLoaded && streetInputRef.current && !autocompleteRef.current) {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(
        streetInputRef.current,
        {
          types: ['address'],
          componentRestrictions: { country: 'us' }
        }
      );

      autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current.getPlace();
        
        if (place.address_components) {
          let streetNumber = '';
          let route = '';
          let cityName = '';
          let stateName = '';
          let zipCode = '';

          place.address_components.forEach((component: any) => {
            const types = component.types;
            
            if (types.includes('street_number')) {
              streetNumber = component.long_name;
            }
            if (types.includes('route')) {
              route = component.long_name;
            }
            if (types.includes('locality')) {
              cityName = component.long_name;
            }
            if (types.includes('administrative_area_level_1')) {
              stateName = component.short_name;
            }
            if (types.includes('postal_code')) {
              zipCode = component.long_name;
            }
          });

          setStreet(`${streetNumber} ${route}`.trim());
          setCity(cityName);
          setState(stateName);
          setZip(zipCode);
        }
      });
    }
  }, [autocompleteLoaded]);

  const formatDateOfBirth = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 4) return `${numbers.slice(0, 2)}-${numbers.slice(2)}`;
    return `${numbers.slice(0, 2)}-${numbers.slice(2, 4)}-${numbers.slice(4, 8)}`;
  };

  const handleDateOfBirthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatDateOfBirth(e.target.value);
    setDateOfBirth(formatted);
  };

  const validateAge = (dob: string) => {
    const dobRegex = /^(\d{2})-(\d{2})-(\d{4})$/;
    const match = dob.match(dobRegex);
    
    if (!match) return false;
    
    const [, month, day, year] = match;
    const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age >= 18;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!street.trim()) {
      newErrors.street = 'Street address is required';
    }
    if (!city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!zip.trim()) {
      newErrors.zip = 'ZIP code is required';
    } else if (!/^\d{5}$/.test(zip)) {
      newErrors.zip = 'ZIP code must be 5 digits';
    }
    if (!validateAge(dateOfBirth)) {
      newErrors.dateOfBirth = 'You must be at least 18 years old';
    }
    if (!smsConsent) {
      newErrors.smsConsent = 'You must consent to receive SMS notifications';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit({ street, city, state, zip, dateOfBirth });
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fadeIn">
      <div className="text-center mb-3 md:mb-6">
        <h1 className="text-[1.2rem] leading-tight md:text-4xl font-bold text-gray-900 mb-2 md:mb-3">
          Verify Your Information for Accuracy
        </h1>
        <p className="text-[0.8rem] md:text-lg text-gray-600">
          To confirm your balances with the credit bureaus, we need a few final details. This allows us to legally generate your official Debt Relief Report.
        </p>
        <p className="text-[0.8rem] md:text-sm text-green-600 font-semibold mt-1 md:mt-2">
          100% secure & encrypted
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-4 md:p-12">
        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-6">
          <div>
            <label htmlFor="street" className="block text-[0.8rem] md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">
              Street Address *
            </label>
            <input
              ref={streetInputRef}
              type="text"
              id="street"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className={`w-full px-3 md:px-4 py-2 md:py-3 text-[0.9rem] md:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.street ? 'border-red-500' : 'border-gray-300'
              }`}
              required
            />
            {errors.street && (
              <p className="mt-1 text-sm text-red-600">{errors.street}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <div className="md:col-span-1">
              <label htmlFor="city" className="block text-[0.8rem] md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">
                City *
              </label>
              <input
                type="text"
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={`w-full px-3 md:px-4 py-2 md:py-3 text-[0.9rem] md:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {errors.city && (
                <p className="mt-1 text-sm text-red-600">{errors.city}</p>
              )}
            </div>

            <div>
              <label htmlFor="state" className="block text-[0.8rem] md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">
                State *
              </label>
              <input
                type="text"
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className={`w-full px-3 md:px-4 py-2 md:py-3 text-[0.9rem] md:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.state ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {errors.state && (
                <p className="mt-1 text-sm text-red-600">{errors.state}</p>
              )}
            </div>

            <div>
              <label htmlFor="zip" className="block text-[0.8rem] md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">
                ZIP Code *
              </label>
              <input
                type="text"
                id="zip"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                maxLength={5}
                inputMode="numeric"
                className={`w-full px-3 md:px-4 py-2 md:py-3 text-[0.9rem] md:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.zip ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {errors.zip && (
                <p className="mt-1 text-sm text-red-600">{errors.zip}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-[0.8rem] md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">
              Date of Birth (MM-DD-YYYY) *
            </label>
            <input
              type="text"
              id="dateOfBirth"
              value={dateOfBirth}
              onChange={handleDateOfBirthChange}
              placeholder="MM-DD-YYYY"
              inputMode="numeric"
              className={`w-full px-3 md:px-4 py-2 md:py-3 text-[0.9rem] md:text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
              }`}
              required
            />
            {errors.dateOfBirth && (
              <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth}</p>
            )}
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg p-3 md:p-6">
            <div className="flex items-center justify-center space-x-3 md:space-x-6 mb-2 md:mb-3">
              <div className="flex items-center space-x-1 md:space-x-2">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <span className="text-[0.8rem] md:text-sm font-semibold text-gray-800">Secure</span>
              </div>
              <div className="flex items-center space-x-1 md:space-x-2">
                <Lock className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <span className="text-[0.8rem] md:text-sm font-semibold text-gray-800">Private</span>
              </div>
              <div className="flex items-center space-x-1 md:space-x-2">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <span className="text-[0.8rem] md:text-sm font-semibold text-gray-800">Encrypted</span>
              </div>
            </div>
            <p className="text-center text-[0.8rem] md:text-sm text-gray-700 font-medium">
              Does not affect your credit score.
            </p>
          </div>

          <div className={`border-2 rounded-lg p-3 md:p-4 ${errors.smsConsent ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                checked={smsConsent}
                onChange={(e) => setSmsConsent(e.target.checked)}
                className="mt-1 w-4 h-4 md:w-5 md:h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 flex-shrink-0"
                required
              />
              <span className="ml-2 md:ml-3 text-[0.7rem] md:text-xs text-gray-700 leading-relaxed">
                I consent to receive SMS Notifications, Alerts from JourneyPDF. Message frequency varies. Message & data rates may apply. Text HELP to 866-837-8035 for assistance. You can reply STOP to unsubscribe at any time.
              </span>
            </label>
            {errors.smsConsent && (
              <p className="mt-2 text-[0.7rem] md:text-sm text-red-600">{errors.smsConsent}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 md:py-4 px-8 text-[0.95rem] md:text-lg font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
          >
            Generate My Report
          </button>
        </form>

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
                "Getting my customized report was the first step to freedom. Within 18 months, I was completely debt-free!"
              </p>
              <p className="text-[0.7rem] md:text-xs text-gray-600 mt-1">- Patricia B., Orlando FL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
