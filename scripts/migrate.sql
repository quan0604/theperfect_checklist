-- Create trades table
create table trades (
  id uuid default gen_random_uuid() primary key,
  pair text not null,
  time timestamp with time zone default now(),
  type text check (type in ('Buy', 'Sell')),
  entry numeric,
  exit numeric,
  rr numeric,
  result text check (result in ('Win', 'Loss', 'BE')),
  pnl numeric,
  created_at timestamp with time zone default now()
);

-- Create checklist_items table (if you want to persist checklist state)
create table checklist_items (
  id text primary key,
  label text not null,
  category text not null,
  is_default boolean default true,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS)
alter table trades enable row level security;
alter table checklist_items enable row level security;

-- Create policies (modify as needed for auth)
-- For now, allow public read/write if you aren't using Auth heavily yet,
-- or strictly limit to authenticated users.

-- Example: Allow public select
create policy "Public trades are viewable"
  on trades for select
  using ( true );

-- Example: Allow authenticated insert
create policy "Authenticated users can insert trades"
  on trades for insert
  with check ( auth.role() = 'authenticated' );

-- NOTE: For development without auth, you might need:
-- create policy "Public insert" on trades for insert with check (true);
