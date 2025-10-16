export interface FormData {
  debtAmount: string;
  creditorCount: string;
  debtChallenge: string;
  paymentFrequency: string;
  debtReductionImpact: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  dateOfBirth: string;
}

export const DEBT_RANGES = [
  '$0-10,000',
  '$10,000-20,000',
  '$20,000-$30,000',
  '$30,000-$40,000',
  '$40,000-$50,000',
  '$50,000+'
];

export const CREDITOR_RANGES = [
  '1-3',
  '4-6',
  '7-10',
  '10+'
];

export const DEBT_CHALLENGES = [
  "I'm just making minimum payments and feel like I'm getting nowhere",
  "I've tried to pay it off before but something always comes up",
  "I feel overwhelmed and don't even know where to start",
  "I'm tired of paying high interest every month",
  "I want to be debt-free but can't see how that's possible right now",
  "I'm worried about what will happen if I can't keep up",
  "I'm focused on covering essentials first — rent, food, utilities — so my credit cards just keep piling up"
];

export const PAYMENT_FREQUENCIES = [
  'I am not making payments',
  'I am making the minimums every month',
  'I am paying more than the minimums'
];

export const DEBT_REDUCTION_IMPACTS = [
  'I could finally breathe again and stop stressing every month',
  'I could start saving or getting ahead instead of falling behind',
  'I could take better care of my family and focus on what matters',
  'I could sleep at night knowing I am back in control',
  'I could finally see a light at the end of the tunnel'
];
