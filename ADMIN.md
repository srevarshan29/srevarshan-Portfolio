# Portfolio Admin Setup

This portfolio uses a **separate, dedicated Supabase project**.  
**Do not** use your Gym Management Supabase project URL or keys here.

## 1. Create a new Supabase project

1. Open https://supabase.com/dashboard
2. Click **New project** (not your Gym Management project)
3. Name it something like `srevarshan-portfolio`
4. Choose a region and set a new database password
5. Wait until the project is ready

## 2. Run the database setup

1. In the **new** project, open **SQL Editor**
2. Paste the full contents of `supabase/schema.sql`
3. Click **Run**
4. Confirm the seed data was created

## 3. Create your admin login

1. In the **new** project, go to **Authentication → Users**
2. Click **Add user**
3. Use the same email you will set as `ADMIN_EMAIL`
4. Set a password you will use to log in at `/admin/login`

## 4. Add environment variables

1. Copy `.env.example` to `.env.local`
2. In **Project Settings → API** of the **new** project, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Set `ADMIN_EMAIL` to your login email
4. **Never** paste the `service_role` key into this app

## 5. Start the site

```bash
npm install
npm run dev
```

- Public site: http://localhost:3000
- Admin editor: http://localhost:3000/admin

## Editing content

Examples:

- Change hero text: **Admin → Hero → Save changes**
- Mark CPT completed: **Admin → Certifications → CPT → Status: Completed → Save**
- Add a project: **Admin → Projects → Add project → Save**

Changes appear on the public homepage after saving.

## Troubleshooting

- **Login fails:** confirm `ADMIN_EMAIL` matches your Supabase Auth user email
- **Save fails:** confirm you ran `supabase/schema.sql` in the **new** project
- **Site still shows old text:** refresh the page; admin saves revalidate the homepage automatically
