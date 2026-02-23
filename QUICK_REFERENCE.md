# ReachForge - Quick Reference Guide

## 📊 Project Statistics
- **Total Directories**: 151
- **Total Files**: 294
- **App Pages**: 33 pages
- **API Routes**: 44 endpoints
- **React Components**: 72 components
- **Library Modules**: 68 files
- **Database Migrations**: 9 SQL files

## 🗂️ Main Directory Overview

### `/src/app` - Next.js App Router (Pages & API)
```
app/
├── (auth)/              → Login, Signup, Verify pages
├── (marketing)/         → Landing, Pricing, Features, Blog
├── (dashboard)/         → Protected user dashboard
│   ├── dashboard/       → Main dashboard
│   ├── onboarding/      → Product setup flow
│   ├── playbook/        → AI-generated playbooks
│   ├── leads/           → Lead discovery & management
│   ├── messages/        → Message generation & sending
│   ├── sequences/       → Outreach sequence builder
│   ├── inbox/           → Unified inbox (LinkedIn + Email)
│   ├── content/         → LinkedIn content generator
│   ├── analytics/       → Performance metrics
│   └── settings/        → User settings & billing
└── api/                 → Backend API routes
    ├── auth/            → Authentication endpoints
    ├── playbook/        → Playbook generation
    ├── leads/           → Lead search & scoring
    ├── messages/        → Message AI & sending
    ├── sequences/       → Sequence management
    ├── inbox/           → Conversation handling
    ├── content/         → Post generation
    ├── analytics/       → Metrics & insights
    ├── connections/     → LinkedIn/Email OAuth
    ├── webhooks/        → Stripe & Unipile webhooks
    ├── stripe/          → Payment processing
    └── cron/            → Scheduled jobs
```

### `/src/components` - React Components
```
components/
├── ui/                  → shadcn/ui base components (Button, Card, etc.)
├── layout/              → Header, Footer, Sidebar, Navigation
├── marketing/           → Hero, Features, Pricing, Testimonials
├── onboarding/          → Onboarding forms & progress
├── playbook/            → Playbook viewer & generator
├── leads/               → Lead cards, lists, filters
├── messages/            → Message composer & preview
├── sequences/           → Sequence builder & steps
├── inbox/               → Conversation threads & replies
├── content/             → Post generator & scheduler
├── analytics/           → Charts & metrics cards
├── settings/            → Settings forms & billing
└── shared/              → Loading, Empty states, Modals
```

### `/src/lib` - Business Logic & Integrations
```
lib/
├── ai/                  → OpenRouter integration
│   ├── prompts/         → AI prompt templates
│   └── generators/      → AI generation functions
├── unipile/            → LinkedIn/Email automation
├── supabase/           → Database client & auth
├── stripe/             → Payment processing
├── redis/              → Caching layer
├── queue/              → Background job processing
│   ├── jobs/           → Job definitions
│   └── workers/        → Job processors
├── email/              → Transactional emails (Resend)
│   └── templates/      → Email templates
├── db/                 → Database operations
│   ├── queries/        → Read operations
│   └── mutations/      → Write operations
├── validations/        → Zod schemas
├── utils/              → Helper functions
└── constants/          → App constants (plans, limits, etc.)
```

### `/supabase` - Database
```
supabase/
├── migrations/         → SQL migration files (9 files)
│   ├── 01_initial_schema.sql
│   ├── 02_profiles.sql
│   ├── 03_products.sql
│   ├── 04_playbooks.sql
│   ├── 05_leads.sql
│   ├── 06_messages.sql
│   ├── 07_sequences.sql
│   ├── 08_connections.sql
│   └── 09_rls_policies.sql
├── functions/          → Supabase Edge Functions
└── seed.sql           → Test data seeding
```

### `/tests` - Test Suites
```
tests/
├── unit/              → Unit tests for business logic
│   ├── ai/           → AI generators
│   ├── unipile/      → Unipile client
│   └── utils/        → Utilities
├── integration/       → API & webhook tests
│   ├── api/          → API endpoint tests
│   └── webhooks/     → Webhook handler tests
└── e2e/              → End-to-end user flows
```

## 🎯 Key Files by Sprint

### Sprint 1 - Foundation (Week 1-2)
**Focus**: Landing page + Auth + Playbook generator
```
Priority Files:
- src/app/page.tsx                           → Landing page
- src/app/(auth)/*                           → Auth pages
- src/app/(dashboard)/onboarding/*           → Onboarding flow
- src/app/(dashboard)/playbook/*             → Playbook pages
- src/app/api/playbook/generate/route.ts     → AI generation API
- src/lib/ai/generators/playbook-generator.ts → AI logic
- src/lib/ai/prompts/playbook.ts             → Prompts
- src/lib/supabase/client.ts                 → DB client
- src/lib/stripe/client.ts                   → Payments
- components.json + package.json             → Config
```

### Sprint 2 - Automation (Week 3-4)
**Focus**: LinkedIn + Email automation + Lead management
```
Priority Files:
- src/app/(dashboard)/leads/*                → Lead pages
- src/app/(dashboard)/messages/*             → Message pages
- src/app/api/leads/*                        → Lead APIs
- src/app/api/messages/*                     → Message APIs
- src/app/api/connections/*                  → OAuth flows
- src/lib/unipile/client.ts                  → Unipile SDK
- src/lib/unipile/linkedin.ts                → LinkedIn ops
- src/lib/unipile/email.ts                   → Email ops
- src/lib/queue/jobs/send-message.ts         → Sending logic
- src/lib/ai/generators/message-generator.ts → Message AI
```

### Sprint 3 - Engagement (Week 5-6)
**Focus**: Inbox + Content + Analytics
```
Priority Files:
- src/app/(dashboard)/inbox/*                → Inbox pages
- src/app/(dashboard)/content/*              → Content pages
- src/app/(dashboard)/analytics/*            → Analytics pages
- src/app/api/inbox/*                        → Conversation APIs
- src/app/api/content/*                      → Post APIs
- src/app/api/analytics/*                    → Metrics APIs
- src/lib/ai/generators/content-generator.ts → Content AI
- src/lib/ai/generators/insights-generator.ts → Insights AI
- src/lib/queue/jobs/generate-insights.ts    → Analytics job
```

### Sprint 4 - Launch (Week 7-8)
**Focus**: Polish + Beta + Launch
```
Priority Files:
- docs/*                                     → Documentation
- tests/*                                    → Test coverage
- .github/workflows/*                        → CI/CD
- src/components/marketing/*                 → Landing polish
- src/app/api/webhooks/*                     → Webhook handling
```

## 🔧 Configuration Files

### Root Config Files
```
├── package.json              → Dependencies & scripts
├── tsconfig.json            → TypeScript config
├── next.config.js           → Next.js config
├── tailwind.config.ts       → Tailwind CSS config
├── postcss.config.js        → PostCSS config
├── components.json          → shadcn/ui config
├── .env.local.example       → Environment variables template
├── .gitignore              → Git ignore rules
└── README.md               → Project documentation
```

### Environment Variables Needed
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# OpenRouter (AI)
OPENROUTER_API_KEY=

# Unipile (LinkedIn/Email)
UNIPILE_API_KEY=
UNIPILE_WEBHOOK_SECRET=

# Stripe (Payments)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Resend (Email)
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Set Up Environment
```bash
cp .env.local.example .env.local
# Fill in your API keys
```

### 3. Initialize Database
```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

### 4. Start Development
```bash
npm run dev
```

### 5. Run Tests
```bash
npm test              # Unit tests
npm run test:e2e      # E2E tests
npm run test:coverage # Coverage report
```

## 📝 Common Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run start                  # Start production server
npm run lint                   # Lint code
npm run type-check            # TypeScript check

# Database
npm run db:generate-types     # Generate Supabase types
npm run db:migrate            # Run migrations
npm run db:seed              # Seed database

# Testing
npm test                     # Run all tests
npm run test:watch          # Watch mode
npm run test:unit           # Unit tests only
npm run test:integration    # Integration tests
npm run test:e2e           # E2E tests
```

## 📚 Documentation Files

```
docs/
├── API.md              → API endpoint documentation
├── ARCHITECTURE.md     → System architecture overview
├── DEPLOYMENT.md       → Deployment guide (Vercel)
├── INTEGRATIONS.md     → Third-party integration guides
└── DEVELOPMENT.md      → Development guidelines
```

## 💡 Tips

1. **Start with Sprint 1 files** - Focus on foundation first
2. **Use TypeScript strictly** - No `any` types
3. **Follow the PRD** - Each sprint has clear deliverables
4. **Test as you go** - Write tests alongside features
5. **Document APIs** - Update docs/API.md as you build

---
**Status**: ✅ Structure Complete - Ready to Code!
**Next**: Initialize package.json and start Sprint 1
