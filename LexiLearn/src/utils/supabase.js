import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dspgulnzcfeyqrlprmac.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzcGd1bG56Y2ZleXFybHBybWFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNDE0NTMsImV4cCI6MjA5NDcxNzQ1M30.cmE7uw6EaPiFD7q11dsfws_1TgCTU_wkCDoL1ho9fz8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
