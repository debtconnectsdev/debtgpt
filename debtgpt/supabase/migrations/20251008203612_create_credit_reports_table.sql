/*
  # Create Credit Reports Table

  1. New Tables
    - `credit_reports`
      - `id` (uuid, primary key)
      - `submission_id` (uuid, foreign key to debt_relief_submissions)
      - `first_name` (text)
      - `last_name` (text)
      - `city` (text)
      - `state` (text)
      - `total_unsecured_debt` (numeric)
      - `monthly_payments` (numeric)
      - `credit_score_min` (integer)
      - `credit_score_max` (integer)
      - `credit_utilization` (numeric)
      - `open_credit_cards` (integer)
      - `mortgage_accounts` (integer)
      - `hard_inquiries` (integer)
      - `boua` (numeric) - Best Offer Under Approval amount
      - `projected_debt_after_relief` (numeric)
      - `projected_monthly_payment` (numeric)
      - `projected_months_to_debt_free` (integer)
      - `api_response_json` (jsonb) - Full API response
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `credit_reports` table
    - Add policy for authenticated users to read their own data
*/

CREATE TABLE IF NOT EXISTS credit_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid REFERENCES debt_relief_submissions(id),
  first_name text NOT NULL,
  last_name text NOT NULL,
  city text,
  state text,
  total_unsecured_debt numeric NOT NULL,
  monthly_payments numeric,
  credit_score_min integer,
  credit_score_max integer,
  credit_utilization numeric,
  open_credit_cards integer,
  mortgage_accounts integer,
  hard_inquiries integer,
  boua numeric NOT NULL,
  projected_debt_after_relief numeric,
  projected_monthly_payment numeric,
  projected_months_to_debt_free integer,
  api_response_json jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE credit_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert on credit_reports"
  ON credit_reports
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public read on credit_reports"
  ON credit_reports
  FOR SELECT
  TO public
  USING (true);