import { FormData } from '../types/form';
import { getFacebookCookies } from '../utils/cookies';
import { getUrlParams } from '../utils/urlParams';

interface ApiPayload {
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
  mobileNumber: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  source: string;
  debtAmount: number;
  attributes: never[];
  page_id: string;
  event_id: string;
  timestamp: number;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  fbc: string;
  fbp: string;
  gclid: string;
  referrer: string;
  ef_transaction_id: string;
}

interface ApiResponse {
  success: boolean;
  data: {
    ghlInfo: {
      boua: number;
      [key: string]: any;
    };
    [key: string]: any;
  };
}

export interface SubmissionResult {
  shouldQualify: boolean;
  responseData?: ApiResponse;
}

const API_ENDPOINT = 'https://crmbe.debtconnects.com/api/array/ghl';
const SOURCE_URL = 'https://services.leadconnectorhq.com/hooks/aAHxVJzO8KjhjnsQyJGk/webhook-trigger/0c2a6dca-a5b3-440a-a2b2-3f1bd3386ed8';
const PAGE_ID = '1352';
const BOUA_THRESHOLD = 10000;

const logs: Array<{ type: string; message: string; timestamp: string }> = [];

const addLog = (type: string, message: string) => {
  const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
  logs.push({ type, message, timestamp });
  console[type === 'error' ? 'error' : type === 'warn' ? 'warn' : 'log'](message);
};

const transformDebtAmount = (debtRange: string): number => {
  const match = debtRange.match(/[\d,]+$/);
  if (match) {
    return parseInt(match[0].replace(/,/g, ''), 10);
  }
  return 0;
};

const transformDateOfBirth = (dob: string): string => {
  const parts = dob.split('-');
  if (parts.length === 3) {
    const [month, day, year] = parts;
    return `${year}-${month}-${day}`;
  }
  return dob;
};

const transformPhoneNumber = (phone: string): string => {
  return phone.replace(/\D/g, '');
};

export const submitFormToApi = async (formData: FormData): Promise<SubmissionResult> => {
  logs.length = 0;

  addLog('log', '=== API Submission Started ===');
  addLog('log', `Form Data: ${JSON.stringify(formData, null, 2)}`);

  const urlParams = getUrlParams();
  addLog('log', `URL Parameters: ${JSON.stringify(urlParams, null, 2)}`);

  const fbCookies = getFacebookCookies();
  addLog('log', `Facebook Cookies: ${JSON.stringify(fbCookies, null, 2)}`);

  const transformedDob = transformDateOfBirth(formData.dateOfBirth);
  const transformedPhone = transformPhoneNumber(formData.phone);
  const transformedDebt = transformDebtAmount(formData.debtAmount);

  addLog('log', `Original DOB: ${formData.dateOfBirth} -> Transformed: ${transformedDob}`);
  addLog('log', `Original Phone: ${formData.phone} -> Transformed: ${transformedPhone}`);
  addLog('log', `Original Debt: ${formData.debtAmount} -> Transformed: ${transformedDebt}`);

  const payload: ApiPayload = {
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    dob: transformedDob,
    mobileNumber: transformedPhone,
    address: {
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zip: formData.zip
    },
    source: SOURCE_URL,
    debtAmount: transformedDebt,
    attributes: [],
    page_id: PAGE_ID,
    event_id: '',
    timestamp: Math.floor(Date.now() / 1000),
    utm_source: urlParams.utm_source,
    utm_medium: urlParams.utm_medium,
    utm_campaign: urlParams.utm_campaign,
    utm_content: urlParams.utm_content,
    utm_term: urlParams.utm_term,
    fbclid: urlParams.fbclid,
    fbc: fbCookies.fbc,
    fbp: fbCookies.fbp,
    gclid: urlParams.gclid,
    referrer: window.location.href,
    ef_transaction_id: ''
  };

  addLog('log', `API Endpoint: ${API_ENDPOINT}`);
  addLog('log', `Payload being sent: ${JSON.stringify(payload, null, 2)}`);

  try {
    addLog('log', 'Making fetch request...');
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    addLog('log', `Response status: ${response.status}`);
    addLog('log', `Response headers: ${JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2)}`);

    if (!response.ok) {
      const errorText = await response.text();
      addLog('error', `API Error Response: ${errorText}`);
      addLog('error', `Response not OK. Status: ${response.status}`);
      localStorage.setItem('submissionLogs', JSON.stringify(logs));
      return { shouldQualify: false };
    }

    const data: ApiResponse = await response.json();
    addLog('log', `API Response Data: ${JSON.stringify(data, null, 2)}`);

    localStorage.setItem('apiResponse', JSON.stringify(data));
    addLog('log', 'Response saved to localStorage');

    const boua = data?.data?.ghlInfo?.boua || 0;
    addLog('log', `BOUA value: ${boua}`);
    addLog('log', `BOUA threshold: ${BOUA_THRESHOLD}`);

    const shouldQualify = boua > BOUA_THRESHOLD;
    addLog('log', `Should qualify: ${shouldQualify}`);
    addLog('log', '=== API Submission Complete ===');

    localStorage.setItem('submissionLogs', JSON.stringify(logs));

    return { shouldQualify, responseData: data };
  } catch (error) {
    addLog('error', '=== API call failed with exception ===');
    addLog('error', `Error: ${error}`);
    addLog('error', `Error details: ${JSON.stringify(error, Object.getOwnPropertyNames(error))}`);
    localStorage.setItem('submissionLogs', JSON.stringify(logs));
    return { shouldQualify: false };
  }
};
