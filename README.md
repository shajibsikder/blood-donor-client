
# RoktoSetu — Blood Donation Platform

RoktoSetu is a blood donation platform built to connect voluntary blood donors with people in need of blood across Bangladesh. Users can search for donors by blood group and location, manage donation requests, and coordinate donations through role-based dashboards.

**Live Demo:** https://blood-donor-client-six.vercel.app

## Features

### Public Features
- Responsive homepage with donation information and guidance.
- Browse pending blood donation requests with pagination.
- Search donors by blood group, district, and upazila.
- Location support for all 64 districts of Bangladesh.
- View detailed donation request information after login.
- Blood group compatibility reference.
- About, Contact, Terms, and Privacy pages.
- Built-in chatbot for common blood donation questions in English and Bangla.

### Authentication
- Email and password authentication.
- Google sign-in.
- User registration and login with Better Auth.
- Profile image upload using ImageBB.
- Protected routes and authenticated sessions.

### Donation Management
- Create and submit blood donation requests.
- View and manage personal donation requests.
- Edit and delete donation requests.
- Track request status.
- Mark donations as completed or cancelled.
- Confirm donation participation through a confirmation modal.

### Role-Based Dashboards

| Role | Capabilities |
|---|---|
| Donor | Manage profile and personal donation requests. |
| Volunteer | View donation requests and update their statuses. |
| Admin | Manage users, roles, donation requests, and platform statistics. |

### Admin Dashboard
- Platform statistics overview.
- Daily, weekly, and monthly request analytics.
- Block and unblock users.
- Assign volunteer and admin roles.
- Manage donation requests.

### Funding
- Funding contribution page.
- Payment gateway redirection.
- Payment success, failure, and cancellation pages.

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 15 |
| Frontend | React 19 |
| Styling | Tailwind CSS, DaisyUI |
| Authentication | Better Auth |
| Database | MongoDB |
| Authorization | JSON Web Token (JWT) |
| Charts | Recharts |
| Notifications | React Hot Toast |
| Icons | React Icons |
| Image Upload | ImageBB |

## Project Structure

```text
blood-donor-client/
├── app/
│   ├── about/
│   ├── api/
│   │   ├── auth/
│   │   └── token/
│   ├── contact/
│   ├── dashboard/
│   │   ├── all-blood-donation-request/
│   │   ├── all-users/
│   │   ├── create-donation-request/
│   │   ├── edit-donation-request/
│   │   ├── my-donation-requests/
│   │   ├── profile/
│   │   ├── layout.js
│   │   └── page.js
│   ├── donation-requests/
│   │   ├── [id]/
│   │   └── page.js
│   ├── funding/
│   │   ├── cancel/
│   │   ├── fail/
│   │   ├── success/
│   │   └── page.js
│   ├── login/
│   ├── privacy/
│   ├── register/
│   ├── search/
│   ├── terms/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── AuthGuard.jsx
│   ├── Chatbot.jsx
│   ├── EmptyState.jsx
│   ├── Footer.jsx
│   ├── GeoSelects.jsx
│   ├── GoogleButton.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   ├── Pagination.jsx
│   ├── RequestCard.jsx
│   ├── RequestForm.jsx
│   ├── RequestsTable.jsx
│   ├── SiteChrome.jsx
│   └── StatusBadge.jsx
├── data/
│   └── bd-geo.json
├── lib/
│   ├── api.js
│   ├── auth-client.js
│   ├── auth.js
│   └── constants.js
├── .env.example
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.js
└── tailwind.config.js
```

## Packages Used

**Dependencies**
- `next`
- `react`
- `react-dom`
- `better-auth`
- `mongodb`
- `jsonwebtoken`
- `recharts`
- `react-hot-toast`
- `react-icons`

**Development Dependencies**
- `tailwindcss`
- `daisyui`
- `postcss`
- `autoprefixer`

## Getting Started

### Prerequisites
- Node.js
- npm
- MongoDB database

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shajibsikder/blood-donor-client.git
   ```

2. Navigate to the project directory:

   ```bash
   cd blood-donor-client
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create the environment configuration file:

   ```bash
   cp .env.example .env.local
   ```

5. Add the required values to `.env.local`.

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000 in your browser.

## Environment Variables

Configure the following variables in `.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/roktosetu
MONGODB_DB_NAME=roktosetu
BETTER_AUTH_SECRET=change-this-to-a-long-random-secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
JWT_SECRET=change-this-to-another-long-random-secret
NEXT_PUBLIC_IMAGEBB_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

Use your own credentials and secrets for production.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |

## Backend Repository

https://github.com/shajibsikder/blood-donor-server

## Live Application

https://blood-donor-client-six.vercel.app
