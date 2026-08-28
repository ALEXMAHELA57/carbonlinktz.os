# Carbon Link Tanzania — React + Supabase

A React (Vite) rebuild of the CLT website. The public site reads activity
posts from Supabase; the `/admin` area is a real login (Supabase Auth) that
can create, edit, feature and delete activities — no passwords in the source
code, no fake client-side "storage".

## 1. Create a Supabase project

1. Go to https://supabase.com, sign in, click **New project**.
2. Pick a name/region and a database password (save it somewhere safe — you
   won't need it day-to-day, but keep it).
3. Once the project finishes provisioning, go to **Project Settings → API**.
   You'll need two values for step 3 below:
   - **Project URL**
   - **anon public** key (NOT the `service_role` key — never put that in
     frontend code)

## 2. Set up the database

Open **SQL Editor** in the Supabase dashboard, paste this in, and run it:

```sql
-- Activities table
create table activities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'environment',
  region text not null default 'Iringa Region',
  date date not null default current_date,
  image_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security: anyone can read, only signed-in users can write
alter table activities enable row level security;

create policy "Public can read activities"
  on activities for select
  using (true);

create policy "Authenticated users can insert"
  on activities for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update"
  on activities for update
  to authenticated
  using (true);

create policy "Authenticated users can delete"
  on activities for delete
  to authenticated
  using (true);
```

Then run this for team members (shown in the "Our Team" section, managed
from the **Team** tab in `/admin`):

```sql
create table team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  photo_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table team_members enable row level security;

create policy "Public can read team"
  on team_members for select
  using (true);

create policy "Authenticated users can insert team"
  on team_members for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update team"
  on team_members for update
  to authenticated
  using (true);

create policy "Authenticated users can delete team"
  on team_members for delete
  to authenticated
  using (true);
```

Then set up storage for photos: go to **Storage → New bucket** and create
two buckets, both **Public**:
- `activity-images` (for activity posts)
- `team-photos` (for team member photos)

## 3. Create your admin account

You (not your website visitors) log in at `/admin`. Create that account
yourself:

1. In the dashboard, go to **Authentication → Users → Add user**.
2. Enter an email and password, and set "Auto Confirm User" to on so you
   don't need to click an email link.
3. That's your login for `/admin`. Add more staff accounts the same way
   later if needed.

(Since every insert/update/delete policy above just checks "is this user
authenticated", any account you create in Authentication can manage
content. If you later want finer-grained roles, add an `admins` table and
change the policies to check membership in it — ask if you want that.)

## 4. Configure the app

```bash
cp .env.example .env
```

Edit `.env` and fill in the Project URL and anon key from step 1:

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 5. Run it

```bash
npm install
npm run dev
```

Visit the printed local URL. The public site is at `/`, admin login at
`/admin/login`, dashboard at `/admin` (redirects to login if you're not
signed in).

## 6. Build for production

```bash
npm run build
```

This outputs a small, pre-bundled `dist/` folder (this is what actually
keeps the site fast to load — React itself doesn't shrink files, but Vite's
production build minifies and code-splits everything). Deploy `dist/` to
any static host — Vercel, Netlify, Cloudflare Pages, or Supabase's own
GitHub-based hosting all work with zero extra config. Set the two
`VITE_SUPABASE_*` env vars in whichever host you pick (same values as your
`.env`).

## Admin dashboard

`/admin` has two tabs:
- **Activities** — the "Our Recent Activities" / News feed on the public site
- **Team** — the "Our Team" cards under Get Involved. Leave the photo blank
  and a colored initials avatar is generated automatically; the "Display
  order" field controls left-to-right order (lower numbers first).

## Notes / things you may want next

- The hero background image is currently a plain gradient
  (`src/sections/HeroSection.jsx` → `HERO_IMAGE_URL`). Upload a photo to
  Supabase Storage (or drop one in `/public`) and point that constant at it.
- The contact form currently opens the visitor's email client (`mailto:`).
  If you'd rather have it submit silently, that needs a small backend
  function (Supabase Edge Function is a good fit) — say the word and I'll
  add it.
- "News" and "Events" tabs are still empty-state placeholders like in the
  original site. If you want those to be editable too, they can become a
  second Supabase table the same way `activities` works.
