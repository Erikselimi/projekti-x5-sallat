# Supabase setup for shared live bookings

The frontend is static. GitHub Pages (already used by this project) or Netlify serves HTML/CSS/JS; Supabase hosts Postgres, email sign-in, and realtime notifications. The app uses Supabase's public publishable key in the browser with Row Level Security enabled. Never put a `service_role` or secret key in frontend code or GitHub.

## Create the database
1. Create a Supabase project and keep the database password private.
2. Open **SQL Editor** and run [`schema.sql`](schema.sql). If you ran an earlier version already, run this updated file again; it skips the existing overlap constraint and refreshes the access policies.
3. Under **Authentication → Providers / Sign In**, enable email OTP/magic-link sign-in. Disable public signups and invite only the school users who may manage bookings.
4. Under **Authentication → URL Configuration**, add the deployed site URL (GitHub Pages or Netlify), any custom domain, and the local development URL to the allowed redirect URLs.
5. Under **Database → Replication**, enable realtime for `public.reservations`.

The policies let anyone read reservations, while only signed-in users can insert or update them. The guest button is read-only in the interface, and the database independently rejects guest writes. Public visitors can see reservation details, including the reserver's name, so use only information intended to be visible to guests. Signed-in users can manage all reservations; this setup does not assign separate admin and staff roles. The database also rejects overlapping active reservations, including simultaneous submissions. Cancellation updates the status to `Anuluar`, preserving history.

**Email delivery requirement:** Supabase's built-in SMTP only sends to members of the Supabase project organization and has a very low send limit. To send magic links to school addresses, configure a custom SMTP provider in Supabase Auth. Do not add all students or staff as project organization admins just to bypass this restriction. Until SMTP is set up, test only with an address belonging to the project organization.

## Connect the site
From **Project Settings → API**, copy the Project URL and the `publishable` key (older projects may label it `anon`). Copy `js/supabase-config.example.js` to `js/supabase-config.js`, then replace both placeholders. These two values are designed for browser use when RLS is configured. Do not copy the `secret` or `service_role` key. The publishable key is public and can be committed; the database password and secret/service-role key must stay private. Keep using the existing GitHub Pages deployment unless you specifically want to move the frontend to Netlify. Supabase is the separate hosted database and auth service.

## Custom domain
Attach an owned domain to GitHub Pages in the repository's **Settings → Pages**, then apply the DNS records GitHub shows at the domain provider. GitHub Pages supports custom domains. The domain points visitors to the frontend; Supabase's own project URL remains the database API endpoint. Netlify can also use the domain if you later move the frontend.

The app integration still needs the project URL and publishable key before it can connect to a real project. Do not paste database passwords or secret/service-role keys into chat or the repository.
