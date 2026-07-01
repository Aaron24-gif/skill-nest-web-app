# Skill Nest

A freelance services marketplace that connects skilled tradespeople with clients who need their services. Built with React and Firebase.

## Features

- **User Authentication** — Registration and login with role-based access (client, worker, admin)
- **Job Marketplace** — Clients post jobs; workers browse, search, and apply
- **Dashboards** — Separate dashboards for clients, workers, and admins
- **KYC Verification** — Identity verification workflow with admin review
- **Messaging** — In-app communication between clients and workers
- **Ratings & Reviews** — Clients rate completed work
- **Profile Management** — Users manage their skills, portfolio, and contact info
- **Contact Form** — EmailJS-powered contact form for general inquiries

## Tech Stack

- **Frontend:** React 18, React Router, Tailwind CSS
- **Backend:** Firebase (Authentication, Realtime Database, Storage)
- **Email:** EmailJS
- **Animations:** AOS (Animate on Scroll)

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Authentication, Realtime Database, and Storage enabled
- An EmailJS account with a configured service and template

### Installation

```bash
git clone https://github.com/yourusername/skill-nest-web-app.git
cd skill-nest-web-app
npm install
```

### Environment Variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env
```

See [`.env.example`](.env.example) for required variables.

### Running Locally

```bash
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # Static assets (logo, images)
├── components/      # Reusable UI components
├── firebase/        # Firebase configuration
├── pages/           # Page components and sections
│   ├── Home.js          # Landing page
│   ├── Login.js         # Authentication
│   ├── Register.js      # User registration
│   ├── Dashboard.js     # Role-based dashboard router
│   ├── ClientDashboard.js
│   ├── WorkerDashboard.js
│   ├── AdminDashboard.js
│   ├── JobListing.js    # Browse available jobs
│   ├── JobDetails.js    # Individual job view
│   ├── PostJob.js       # Client job creation
│   ├── Marketplace.js   # Service marketplace
│   ├── Messages.js      # In-app messaging
│   ├── Profile.js       # User profiles
│   ├── KYCSubmission.js # Identity verification
│   └── ...              # Section components (Hero, FAQ, etc.)
├── styles/          # Global styles
├── data.js          # Static data (services, sample professionals)
├── App.js           # Root component
└── index.js         # Entry point
```

## Status

This project is under active development and not yet production-ready.

## License

This project is licensed under the [MIT License](LICENSE).
