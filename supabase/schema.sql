-- Portfolio CMS schema (NEW dedicated Supabase project only)
-- Do NOT run this on your Gym Management project.
--
-- After running this SQL:
-- 1. Update admin_config.admin_email to your login email
-- 2. Create a user in Authentication → Users with that email

create extension if not exists "pgcrypto";

-- Admin allowlist (single row)
create table if not exists public.admin_config (
  id int primary key default 1 check (id = 1),
  admin_email text not null,
  updated_at timestamptz not null default now()
);

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() ->> 'email') = (select admin_email from public.admin_config where id = 1),
    false
  );
$$;

-- Singleton content tables
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  name text not null,
  short_name text not null,
  title text not null,
  email text not null,
  linkedin text not null,
  github text not null,
  availability text not null,
  portrait_src text,
  portrait_alt text not null,
  seo_title text not null,
  seo_description text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.hero (
  id int primary key default 1 check (id = 1),
  eyebrow text not null,
  headline_line1 text not null,
  headline_line2 text not null,
  description text not null,
  primary_cta_label text not null,
  primary_cta_href text not null,
  secondary_cta_label text not null,
  secondary_cta_href text not null,
  linkedin_label text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.about (
  id int primary key default 1 check (id = 1),
  label text not null,
  headline text not null,
  paragraphs text[] not null default '{}',
  education text[] not null default '{}',
  focus text[] not null default '{}',
  career text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.contact (
  id int primary key default 1 check (id = 1),
  label text not null,
  headline text not null,
  headline_accent text not null,
  description text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.security_lab_settings (
  id int primary key default 1 check (id = 1),
  intro text not null,
  updated_at timestamptz not null default now()
);

-- List tables
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  organization text not null,
  role text not null,
  date text not null,
  project text,
  description text not null,
  skills text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  title text not null,
  subtitle text not null,
  description text not null,
  highlights text[] not null default '{}',
  technologies text[] not null default '{}',
  cta_label text not null default 'View Case Study',
  project_url text,
  github_url text,
  visual text not null default 'none',
  featured boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.skill_groups (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  title text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.skill_groups(id) on delete cascade,
  sort_order int not null default 0,
  name text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  title text not null,
  provider text not null default '',
  program text,
  cert_date text,
  status text not null default 'completed' check (status in ('completed', 'in-progress')),
  credential_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.security_areas (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  title text not null,
  topics text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.focus_items (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  name text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.tech_stack_items (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  name text not null,
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.admin_config enable row level security;
alter table public.site_settings enable row level security;
alter table public.hero enable row level security;
alter table public.about enable row level security;
alter table public.contact enable row level security;
alter table public.security_lab_settings enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.skill_groups enable row level security;
alter table public.skills enable row level security;
alter table public.certifications enable row level security;
alter table public.security_areas enable row level security;
alter table public.focus_items enable row level security;
alter table public.tech_stack_items enable row level security;

-- Public read
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read hero" on public.hero for select using (true);
create policy "Public read about" on public.about for select using (true);
create policy "Public read contact" on public.contact for select using (true);
create policy "Public read security_lab_settings" on public.security_lab_settings for select using (true);
create policy "Public read experiences" on public.experiences for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read skill_groups" on public.skill_groups for select using (true);
create policy "Public read skills" on public.skills for select using (true);
create policy "Public read certifications" on public.certifications for select using (true);
create policy "Public read security_areas" on public.security_areas for select using (true);
create policy "Public read focus_items" on public.focus_items for select using (true);
create policy "Public read tech_stack_items" on public.tech_stack_items for select using (true);

-- Admin write
create policy "Admin write site_settings" on public.site_settings for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write hero" on public.hero for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write about" on public.about for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write contact" on public.contact for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write security_lab_settings" on public.security_lab_settings for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write experiences" on public.experiences for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write projects" on public.projects for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write skill_groups" on public.skill_groups for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write skills" on public.skills for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write certifications" on public.certifications for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write security_areas" on public.security_areas for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write focus_items" on public.focus_items for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Admin write tech_stack_items" on public.tech_stack_items for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

-- Seed (replace admin email before using admin panel)
insert into public.admin_config (id, admin_email)
values (1, 'srevarshan29@gmail.com')
on conflict (id) do update set admin_email = excluded.admin_email;

insert into public.site_settings (
  id, name, short_name, title, email, linkedin, github, availability,
  portrait_src, portrait_alt, seo_title, seo_description
) values (
  1,
  'Srevarshan P',
  'SREVARSHAN P',
  'B.Tech CSE · Cybersecurity',
  'srevarshan29@gmail.com',
  'https://www.linkedin.com/in/srevarshan29/',
  'https://github.com/srevarshan29',
  'Available for opportunities',
  '/images/srevarshan-portrait.png',
  'Portrait of Srevarshan P',
  'Srevarshan P | Cybersecurity Graduate',
  'Portfolio of Srevarshan P, a B.Tech CSE Cybersecurity graduate focused on cybersecurity, threat detection, anomaly analysis, and machine learning.'
) on conflict (id) do nothing;

insert into public.hero (
  id, eyebrow, headline_line1, headline_line2, description,
  primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, linkedin_label
) values (
  1,
  'B.TECH CSE • CYBERSECURITY',
  'Learning cybersecurity',
  'by breaking things first.',
  'Fresh graduate with hands-on experience across cybersecurity and machine learning. Currently seeking entry-level opportunities in cybersecurity.',
  'Explore My Work',
  '#projects',
  'View GitHub',
  'https://github.com/srevarshan29',
  'LinkedIn'
) on conflict (id) do nothing;

insert into public.about (
  id, label, headline, paragraphs, education, focus, career
) values (
  1,
  'ABOUT ME',
  'Cybersecurity with a builder''s mindset.',
  array[
    'Srevarshan P is a B.Tech CSE graduate specializing in Cybersecurity, with practical experience across machine learning and security-focused learning.',
    'He has worked on machine learning pipelines and AI-driven projects, while developing practical knowledge in ethical hacking and network security.',
    'His current career focus is on entry-level cybersecurity opportunities involving threat detection and anomaly analysis.'
  ],
  array['B.Tech CSE', 'Cybersecurity'],
  array['Cybersecurity', 'Threat Detection', 'Anomaly Analysis'],
  array['Entry-Level', 'Cybersecurity Roles']
) on conflict (id) do nothing;

insert into public.contact (
  id, label, headline, headline_accent, description
) values (
  1,
  'CONTACT',
  'Let''s build something',
  'secure.',
  'I''m open to entry-level cybersecurity opportunities and conversations around security and machine learning.'
) on conflict (id) do nothing;

insert into public.security_lab_settings (id, intro) values (
  1,
  'Security domains I am actively learning — not a list of completed labs or rankings.'
) on conflict (id) do nothing;

-- Experiences
insert into public.experiences (id, sort_order, organization, role, date, project, description, skills) values
  ('a0000000-0000-4000-8000-000000000001', 1, 'VCodez', 'ML Intern', 'Dec 2025 – Jan 2026', null,
   'Worked across a full machine learning pipeline, including data preprocessing, model building, training, and evaluation using Python and Google Colab.',
   array['Python','Machine Learning','Data Preprocessing','Model Training','Google Colab']),
  ('a0000000-0000-4000-8000-000000000002', 2, 'Anna University C-WiSD', 'ML Intern', 'Dec 2024', 'Machine Learning in System Design',
   'Completed a winter internship focused on machine learning in system design, with 80% attendance and recognition for punctuality and initiative.',
   array[]::text[])
on conflict (id) do nothing;

-- Projects
insert into public.projects (id, sort_order, title, subtitle, description, highlights, technologies, cta_label, visual, featured) values
  ('b0000000-0000-4000-8000-000000000001', 1, 'DeepShield', 'AI-Powered Deepfake Detection Platform',
   'An AI deepfake detection platform built for a hackathon, designed to detect manipulated media using machine learning.',
   array['Media analysis workflow for manipulated content','Machine learning models served through FastAPI','Web interface built with Next.js','Deployed on AWS'],
   array['FastAPI','TensorFlow','AWS','Next.js'],
   'View Case Study', 'deepshield', true),
  ('b0000000-0000-4000-8000-000000000002', 2, 'Gym Management Platform', 'Multi-Tenant SaaS Platform',
   'A multi-tenant SaaS platform for managing gym members, subscriptions, trainers, and workout/diet plans.',
   array['Multi-tenant architecture (each gym operates as an isolated workspace)','Member management and scheduling','Subscription and billing handling','Trainer and workout/diet plan tracking'],
   array['Next.js','Prisma','PostgreSQL'],
   'View Case Study', 'gym', true)
on conflict (id) do nothing;

-- Skill groups + skills
insert into public.skill_groups (id, sort_order, title) values
  ('c0000000-0000-4000-8000-000000000001', 1, 'Cybersecurity'),
  ('c0000000-0000-4000-8000-000000000002', 2, 'Programming & Development'),
  ('c0000000-0000-4000-8000-000000000003', 3, 'AI / Machine Learning'),
  ('c0000000-0000-4000-8000-000000000004', 4, 'Cloud / Infrastructure')
on conflict (id) do nothing;

insert into public.skills (group_id, sort_order, name) values
  ('c0000000-0000-4000-8000-000000000001', 1, 'Ethical Hacking'),
  ('c0000000-0000-4000-8000-000000000001', 2, 'Network Security'),
  ('c0000000-0000-4000-8000-000000000002', 1, 'Python'),
  ('c0000000-0000-4000-8000-000000000002', 2, 'JavaScript'),
  ('c0000000-0000-4000-8000-000000000002', 3, 'HTML'),
  ('c0000000-0000-4000-8000-000000000002', 4, 'CSS'),
  ('c0000000-0000-4000-8000-000000000002', 5, 'Next.js'),
  ('c0000000-0000-4000-8000-000000000002', 6, 'FastAPI'),
  ('c0000000-0000-4000-8000-000000000002', 7, 'Prisma'),
  ('c0000000-0000-4000-8000-000000000003', 1, 'Machine Learning'),
  ('c0000000-0000-4000-8000-000000000003', 2, 'TensorFlow'),
  ('c0000000-0000-4000-8000-000000000003', 3, 'Data Preprocessing'),
  ('c0000000-0000-4000-8000-000000000003', 4, 'Model Training'),
  ('c0000000-0000-4000-8000-000000000003', 5, 'Google Colab'),
  ('c0000000-0000-4000-8000-000000000004', 1, 'AWS'),
  ('c0000000-0000-4000-8000-000000000004', 2, 'PostgreSQL');

-- Certifications
insert into public.certifications (id, sort_order, title, provider, program, cert_date, status) values
  ('d0000000-0000-4000-8000-000000000001', 1, 'Cybersecurity Fundamentals', 'IBM SkillsBuild', null, 'Feb 2025', 'completed'),
  ('d0000000-0000-4000-8000-000000000002', 2, 'Next-Gen Cybersecurity Bootcamp', 'Shiv Nadar University × IIT Madras', 'MeitY ISEA', 'Mar 2026', 'completed'),
  ('d0000000-0000-4000-8000-000000000003', 3, 'Ethical Hacking Workshop', 'IIT Madras / Entrench Electronics', null, 'Feb 2025', 'completed'),
  ('d0000000-0000-4000-8000-000000000004', 4, 'CPT', '', 'Exam scheduled', null, 'in-progress')
on conflict (id) do nothing;

-- Security areas
insert into public.security_areas (id, sort_order, title, topics) values
  ('e0000000-0000-4000-8000-000000000001', 1, 'Web Security', array[]::text[]),
  ('e0000000-0000-4000-8000-000000000002', 2, 'Network Security', array[]::text[]),
  ('e0000000-0000-4000-8000-000000000003', 3, 'Ethical Hacking', array[]::text[])
on conflict (id) do nothing;

-- Focus + tech stack
insert into public.focus_items (sort_order, name) values
  (1, 'Cybersecurity'),
  (2, 'Threat Detection'),
  (3, 'Anomaly Analysis');

insert into public.tech_stack_items (sort_order, name) values
  (1, 'CYBERSECURITY'),
  (2, 'PYTHON'),
  (3, 'NETWORK SECURITY'),
  (4, 'MACHINE LEARNING'),
  (5, 'NEXT.JS'),
  (6, 'FASTAPI'),
  (7, 'TENSORFLOW'),
  (8, 'AWS'),
  (9, 'POSTGRESQL');
