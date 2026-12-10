# CareerPilot – Pathway to Career Readiness

CareerPilot is a web-based career guidance and placement-readiness platform that helps students understand the skills required for a chosen career, identify skill gaps, follow a personalized learning roadmap, access learning resources, practise for placements, and track progress.

**Live application:** https://pathway-to-career-readiness-one.vercel.app/  
**GitHub repository:** https://github.com/divyashreems0077-gif/CareerPilot

## Features

- **Student Profile:** Maintain academic details, career interests, and current skills.
- **Career Explorer:** Explore career paths and the skills associated with each role.
- **Skill Assessment:** Record proficiency levels for role-related skills.
- **Skill Gap Analyzer:** Compare current skills with target-role requirements and identify areas to improve.
- **AI Roadmap Generator:** Generate structured learning plans for 3, 6, or 12 months based on the student's skills, gaps, and available study time.
- **Learning Resources:** Browse curated learning material and track resource progress.
- **Placement Preparation:** Practise technical interview, aptitude, and communication questions.
- **Progress Tracking:** Monitor milestones, completed tasks, pending work, and learning progress.

## Technology stack

- React and TypeScript
- TanStack Start and Vite
- Tailwind CSS
- Recharts
- Supabase (backend services and database)
- Drizzle ORM and migrations
- Lovable AI Gateway integration for AI-assisted roadmap generation
- Git and GitHub
- Vercel deployment

## Project structure

```text
.
├── .lovable/                 # Project planning and configuration
├── drizzle/                  # Database schema and migrations
├── public/                   # Static assets
├── src/
│   ├── components/           # Application and UI components
│   ├── generated/             # Generated AI gateway types
│   ├── hooks/                 # Reusable React hooks
│   ├── integrations/          # Supabase integration
│   ├── lib/                   # Application logic and helpers
│   ├── routes/                # TanStack Start routes
│   ├── test/                  # Automated tests
│   └── ...
├── supabase/                  # Supabase configuration
├── .env.example               # Environment variable template
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## Run locally

### Prerequisites

- Node.js (LTS recommended)
- npm
- A Supabase project with the required configuration
- Any required AI Gateway credentials configured in the deployment environment

### 1. Clone the repository

```bash
git clone https://github.com/divyashreems0077-gif/CareerPilot.git
cd CareerPilot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and replace the placeholder values with the values for your own Supabase project.

The template includes:

```env
SUPABASE_PROJECT_ID=your_supabase_project_id
VITE_SUPABASE_PROJECT_ID=your_supabase_project_id
SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

If AI roadmap generation requires a server-side AI Gateway credential, configure it in the hosting environment as documented by the project. Never expose private API keys in client-side variables or commit them to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal.

### 5. Build the application

```bash
npm run build
```

### 6. Run tests

```bash
npm test
```

## How CareerPilot works

1. Create or update a student profile.
2. Explore career paths and select a target role.
3. Assess current proficiency in the skills required for that role.
4. Review the skill-gap analysis.
5. Generate a personalized roadmap based on skill gaps and the chosen time horizon.
6. Explore learning resources and update learning status.
7. Practise technical, aptitude, and communication questions.
8. Track milestones and progress towards career goals.

## Scope and limitations

Skill assessments are based on student-entered proficiency levels. The resulting skill-match information is intended as preparation guidance; it is not a guarantee of internship, placement, or employment outcomes.

## Future enhancements

Potential future improvements include AI-powered mock interviews, resume analysis, integration with internship and job platforms, adaptive question difficulty, and expanded career paths.

## Security

- Do not commit `.env` files or private credentials.
- Use `.env.example` as a placeholder template only.
- Keep server-side secrets out of client-side code and public repositories.

## Acknowledgement

CareerPilot was developed as a student project to make career preparation more structured, personalized, and measurable.
