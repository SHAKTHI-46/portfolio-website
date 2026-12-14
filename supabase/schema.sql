-- Run this SQL in your Supabase project's SQL Editor (Dashboard -> SQL Editor -> New query)

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  business_email text not null,
  phone text,
  business_name text,
  country text not null,
  service_required text not null,
  estimated_budget text not null,
  preferred_contact_method text not null check (preferred_contact_method in ('Email', 'LinkedIn')),
  project_description text not null,
  email_status text not null default 'pending' check (email_status in ('pending', 'sent', 'failed')),
  email_error text,
  source_ip text
);

-- Enable Row Level Security and revoke public/anon access.
-- Only the server-side SUPABASE_SECRET_KEY (service_role) can insert and read enquiries.
alter table public.enquiries enable row level security;

revoke all on table public.enquiries from anon, authenticated;
grant all on table public.enquiries to service_role;

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

-- Refresh PostgREST schema cache immediately
notify pgrst, 'reload schema';
