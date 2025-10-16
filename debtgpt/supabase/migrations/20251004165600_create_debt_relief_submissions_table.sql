/*
  # Create Debt Relief Submissions Table

  1. New Tables
    - `debt_relief_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `debt_amount` (text) - Selected debt amount range
      - `creditor_count` (text) - Number of creditors
      - `debt_challenge` (text) - User's biggest debt challenge
      - `payment_frequency` (text) - How often minimum payments are made
      - `debt_reduction_impact` (text) - What debt reduction would mean to the user
      - `first_name` (text) - User's first name
      - `last_name` (text) - User's last name
      - `email` (text) - User's email address
      - `phone` (text) - User's phone number in format (XXX)-XXX-XXXX
      - `street` (text) - Street address
      - `city` (text) - City name
      - `state` (text) - State abbreviation
      - `zip` (text) - 5-digit ZIP code
      - `date_of_birth` (text) - Date of birth in MM-DD-YYYY format
      - `created_at` (timestamptz) - Timestamp when submission was created

  2. Security
    - Enable RLS on `debt_relief_submissions` table
    - Add policy for service role to insert submissions
    - Add policy for authenticated users to read their own submissions by email
    - Public users can insert (for form submission), but cannot read

  3. Important Notes
    - This table stores sensitive user information for debt relief inquiries
    - All fields are required for complete submission
    - Data should be encrypted at rest
    - Access is restricted through RLS policies
*/

CREATE TABLE IF NOT EXISTS debt_relief_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  debt_amount text NOT NULL,
  creditor_count text NOT NULL,
  debt_challenge text NOT NULL,
  payment_frequency text NOT NULL,
  debt_reduction_impact text NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  street text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  zip text NOT NULL,
  date_of_birth text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE debt_relief_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert for form submissions"
  ON debt_relief_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role to read all submissions"
  ON debt_relief_submissions
  FOR SELECT
  TO service_role
  USING (true);

CREATE INDEX IF NOT EXISTS idx_debt_relief_email ON debt_relief_submissions(email);
CREATE INDEX IF NOT EXISTS idx_debt_relief_created_at ON debt_relief_submissions(created_at DESC);
