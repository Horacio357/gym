-- Crea la tabla de perfiles (Profiles) enlazada a auth.users
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  role text check (role in ('athlete', 'trainer', 'nutritionist', 'gym')),
  level integer default 1,
  xp integer default 0,
  avatar_url text,
  gains text, -- Para compartir marcas o stats físicos y hacer mejor match
  photos text[] check (array_length(photos, 1) <= 3), -- Max 3 fotos
  video_url text, -- 1 solo video (hasta 10s controlado desde frontend/storage)
  referral_code text unique, -- Código único de referido
  challenges_visible boolean default true, -- Toggle para aceptar retos P2P
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Permisos básicos de lectura para perfiles
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Crea la tabla de Tickets / Promociones
create table public.tickets (
  id serial primary key,
  title text not null,
  discount text not null,
  code text not null,
  author text not null,
  color text default '#C85A17',
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.tickets enable row level security;
create policy "Tickets are viewable by everyone." on tickets for select using ( true );

-- Crea la tabla de Leads
create table public.leads (
  id serial primary key,
  professional_id uuid references public.profiles(id) not null,
  name text not null,
  contact text not null,
  contact_type text check (contact_type in ('phone', 'email')),
  objective text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.leads enable row level security;
create policy "Professionals can view their own leads." on leads for select using ( auth.uid() = professional_id );
create policy "Anyone can insert a lead." on leads for insert with check ( true );

-- Tabla para Estadísticas y Marcas de Atletas (Leaderboard y Retos)
create table public.athlete_stats (
  id uuid references public.profiles(id) not null primary key,
  posing_score integer default 0,
  squats_pr numeric default 0, -- kg
  bench_press_pr numeric default 0, -- kg
  dips_pr integer default 0, -- reps o kg
  pull_ups_pr integer default 0, -- reps o kg
  deadlift_pr numeric default 0, -- kg
  sparring_rating integer default 1000, -- rating tipo elo o wins
  wrestling_rating integer default 1000,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.athlete_stats enable row level security;
create policy "Athlete stats are viewable by everyone." on athlete_stats for select using (true);
create policy "Users can insert own stats." on athlete_stats for insert with check (auth.uid() = id);
create policy "Users can update own stats." on athlete_stats for update using (auth.uid() = id);

-- Tabla de Referidos (Tracking de invitaciones)
create table public.referrals (
  id serial primary key,
  referrer_id uuid references public.profiles(id) not null,
  referred_id uuid references public.profiles(id) not null,
  status text check (status in ('pending', 'completed')) default 'completed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.referrals enable row level security;
create policy "Referrals viewable by involved users" on referrals for select using (auth.uid() = referrer_id or auth.uid() = referred_id);
create policy "Authenticated users can insert referrals" on referrals for insert with check (auth.role() = 'authenticated');

-- Tabla de Desafíos P2P
create table public.challenges (
  id serial primary key,
  challenger_id uuid references public.profiles(id) not null,
  challenged_id uuid references public.profiles(id) not null,
  exercise text check (exercise in ('posing', 'squats', 'bench_press', 'dips', 'pull_ups', 'deadlift', 'sparring', 'wrestling')),
  status text check (status in ('pending', 'accepted', 'completed', 'declined')) default 'pending',
  scheduled_time timestamp with time zone,
  location text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.challenges enable row level security;
create policy "Challenges viewable by involved users" on challenges for select using (auth.uid() = challenger_id or auth.uid() = challenged_id);
create policy "Users can insert challenges" on challenges for insert with check (auth.uid() = challenger_id);
create policy "Involved users can update challenge" on challenges for update using (auth.uid() = challenger_id or auth.uid() = challenged_id);

-- Insertar datos de prueba en tickets para que no se vea vacío
insert into public.tickets (title, discount, code, author, color)
values 
('PASE MENSUAL', '20% OFF', 'PROMO20', 'Overall Center Gym', '#C85A17'),
('WHEY PROTEIN', '10% OFF', 'WHEY10', 'Suples Tucumán', '#8b0000');
