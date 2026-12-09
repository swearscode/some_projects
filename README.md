# Welldone Health — Clinic Operations & Patient Queue

A clean, lightweight web application for clinic front-desk staff to manage daily patient queues, track visit statuses, and settle payments in real time.

## Features

- **Google OAuth Authentication:** Secure staff sign-in powered by Clerk.
- **Live Queue Dashboard:** At-a-glance metrics for total appointments, checked-in patients, and settled payments.
- **Appointment Management:** Book visits, update status (`Scheduled`, `Checked In`, `Completed`), toggle payment status (`Paid` / `Pending`), and edit appointment times or clinical notes inline.
- **Instant Search & Filtering:** Filter the queue by visit status or search by patient and doctor name.
- **Row-Level Data Isolation:** Per-account data security backed by Supabase Postgres and Row Level Security (RLS).

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Authentication:** Clerk (`@clerk/react`)
- **Database & Security:** Supabase Postgres with Row Level Security

## Project Structure

```text
welldone-clinic/
├── src/
│   ├── components/
│   │   ├── AppointmentForm.jsx   # New patient booking form
│   │   ├── AppointmentItem.jsx   # Individual queue card with inline editing
│   │   ├── AppointmentList.jsx   # Filtered appointment list
│   │   └── AuthForm.jsx          # Clerk sign-in view
│   ├── hooks/
│   │   └── useAppointments.js    # Supabase CRUD operations with Clerk JWT auth
│   ├── lib/
│   │   └── supabase.js           # Supabase environment variables import
│   ├── App.jsx                   # Main dashboard, metrics, and filters
│   ├── index.css                 # Tailwind CSS entry
│   └── main.jsx                  # App root wrapped in ClerkProvider
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/swearscode/some_projects/tree/welldone_clinic
cd welldone-clinic
npm install
```

### 2. Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key
```

### 3. Set up Supabase

1. Enable **Clerk** as a Third-Party Auth provider in your Supabase project settings.
2. Run the following SQL in the **Supabase SQL Editor** to create the `appointments` table and RLS policies:

```sql
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  patient_name text not null,
  doctor_name text not null,
  appointment_time text not null,
  notes text default '',
  status text not null default 'Scheduled',
  payment_status text not null default 'Pending',
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

create policy "Users can view their own appointments"
  on public.appointments for select to authenticated
  using ((select auth.jwt()->>'sub') = user_id);

create policy "Users can insert their own appointments"
  on public.appointments for insert to authenticated
  with check ((select auth.jwt()->>'sub') = user_id);

create policy "Users can update their own appointments"
  on public.appointments for update to authenticated
  using ((select auth.jwt()->>'sub') = user_id);

create policy "Users can delete their own appointments"
  on public.appointments for delete to authenticated
  using ((select auth.jwt()->>'sub') = user_id);
```

### 4. Run locally

```bash
npm run dev
```

## Deployment (Render)

1. Create a new **Static Site** on Render connected to this repository.
2. Set **Build Command** to `npm install && npm run build` and **Publish Directory** to `dist`.
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_CLERK_PUBLISHABLE_KEY` under **Environment Variables**.
4. Add a rewrite rule (`/*` → `/index.html`, Action: `Rewrite`) and register your Render domain in both Clerk and Supabase URL settings.

## License

MIT

[*original project was published on 3 Dec 2026*]