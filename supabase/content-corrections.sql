-- Run once on an already-seeded portfolio Supabase project (not Gym Management).
-- Updates live content to match honest copy in lib/content/defaults.ts.

-- Site settings
update public.site_settings set
  seo_description = 'Portfolio of Srevarshan P, a B.Tech CSE Cybersecurity graduate focused on cybersecurity, threat detection, anomaly analysis, and machine learning.'
where id = 1;

-- Hero
update public.hero set
  headline_line1 = 'Learning cybersecurity',
  headline_line2 = 'by breaking things first.',
  description = 'Fresh graduate with hands-on experience across cybersecurity and machine learning. Currently seeking entry-level opportunities in cybersecurity.'
where id = 1;

-- About
update public.about set
  paragraphs = array[
    'Srevarshan P is a B.Tech CSE graduate specializing in Cybersecurity, with practical experience across machine learning and security-focused learning.',
    'He has worked on machine learning pipelines and AI-driven projects, while developing practical knowledge in ethical hacking and network security.',
    'His current career focus is on entry-level cybersecurity opportunities involving threat detection and anomaly analysis.'
  ],
  focus = array['Cybersecurity', 'Threat Detection', 'Anomaly Analysis']
where id = 1;

-- Contact
update public.contact set
  description = 'I''m open to entry-level cybersecurity opportunities and conversations around security and machine learning.'
where id = 1;

-- Security lab intro
update public.security_lab_settings set
  intro = 'Security domains I am actively learning — not a list of completed labs or rankings.'
where id = 1;

-- Experience (C-WiSD)
update public.experiences set
  description = 'Completed a winter internship focused on machine learning in system design, with 80% attendance and recognition for punctuality and initiative.'
where id = 'a0000000-0000-4000-8000-000000000002';

-- Projects
update public.projects set
  description = 'An AI deepfake detection platform built for a hackathon, designed to detect manipulated media using machine learning.',
  highlights = array[
    'Media analysis workflow for manipulated content',
    'Machine learning models served through FastAPI',
    'Web interface built with Next.js',
    'Deployed on AWS'
  ],
  technologies = array['FastAPI', 'TensorFlow', 'AWS', 'Next.js']
where id = 'b0000000-0000-4000-8000-000000000001';

update public.projects set
  description = 'A multi-tenant SaaS platform for managing gym members, subscriptions, trainers, and workout/diet plans.',
  highlights = array[
    'Multi-tenant architecture (each gym operates as an isolated workspace)',
    'Member management and scheduling',
    'Subscription and billing handling',
    'Trainer and workout/diet plan tracking'
  ],
  technologies = array['Next.js', 'Prisma', 'PostgreSQL']
where id = 'b0000000-0000-4000-8000-000000000002';

-- Skills: remove old rows and re-insert honest list
delete from public.skills;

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

-- CPT certification
update public.certifications set
  program = 'Exam scheduled'
where id = 'd0000000-0000-4000-8000-000000000004';

-- Security areas: keep only three, clear invented topics
delete from public.security_areas
where id in (
  'e0000000-0000-4000-8000-000000000004',
  'e0000000-0000-4000-8000-000000000005',
  'e0000000-0000-4000-8000-000000000006',
  'e0000000-0000-4000-8000-000000000007'
);

update public.security_areas set topics = array[]::text[]
where id in (
  'e0000000-0000-4000-8000-000000000001',
  'e0000000-0000-4000-8000-000000000002',
  'e0000000-0000-4000-8000-000000000003'
);

-- Focus items
delete from public.focus_items;

insert into public.focus_items (sort_order, name) values
  (1, 'Cybersecurity'),
  (2, 'Threat Detection'),
  (3, 'Anomaly Analysis');

-- Tech stack strip
delete from public.tech_stack_items;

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
