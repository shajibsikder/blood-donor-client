# RoktoSetu - Blood Donation App (Client)

RoktoSetu connects voluntary blood donors with people who urgently need blood
across Bangladesh. Donors register with their blood group, district and
upazila; patients (or their families) post donation requests, search donors
nearby, and donors confirm a request to donate. The app also supports funding
contributions and role-based dashboards for donors, volunteers and admins.

**Live URL:** https://your-live-site-url.example (replace after deployment)

## Features

- Home page with banner, urgent pending requests, how it works, donor
  eligibility, blood group compatibility table and a contact form
- Public pending donation requests with pagination
- Private request details with a Donate confirmation modal
- Donor search by blood group, district and upazila (64 districts), with
  Download / Print PDF of the results
- Email/password registration and login with BetterAuth (avatar upload via ImageBB)
- Funding page with payment redirect and success/fail/cancel pages
- Role-based dashboard (donor / volunteer / admin) with sidebar layout
- Donor: recent requests, my requests with status filter, create/edit/delete,
  mark done/cancel, profile editing
- Admin: stats cards, daily/weekly/monthly requests chart, all users
  (block/unblock, make volunteer/admin), all requests management
- Volunteer: all requests with status update only
- Built-in chatbot answering common blood donation questions (English + Bangla keywords)

## Packages Used

- next, react, react-dom
- tailwindcss, daisyui, postcss, autoprefixer
- better-auth, mongodb, jsonwebtoken
- recharts (dashboard chart)
- react-hot-toast, react-icons

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

The backend (Express) server must be running separately, by default at
`http://localhost:5000` (`NEXT_PUBLIC_API_URL`).

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (BetterAuth user store) |
| `MONGODB_DB_NAME` | Database name (default `roktosetu`) |
| `BETTER_AUTH_SECRET` | Secret for BetterAuth sessions |
| `BETTER_AUTH_URL` | App URL, e.g. `http://localhost:3000` |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | Same URL, exposed to the browser |
| `NEXT_PUBLIC_API_URL` | Backend API URL, e.g. `http://localhost:5000` |
| `JWT_SECRET` | Signs the JWT sent to the backend (must match the server) |
| `NEXT_PUBLIC_IMAGEBB_API_KEY` | ImageBB key for avatar upload (optional; registration works without it) |

## Creating an Admin

Register normally through the site, then change that user's `role` field to
`admin` directly in the MongoDB `user` collection (for example with MongoDB
Compass). After that, the admin can promote other users from
Dashboard -> All Users.

## Notes

- Replace the sample helpline number (+880 9612-345678) in the footer and home
  contact section with a real number before going live.
- District/upazila data lives in `data/bd-geo.json`.

## Run Commands

```bash
npm run dev     # development server on port 3000
npm run build   # production build
npm run start   # production server on port 3000
```
