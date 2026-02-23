# ReachForge Project Structure

## 📁 Overview
This is a production-ready Next.js 14+ (App Router) project structure for ReachForge - an AI-powered customer acquisition platform.

## 🏗️ Architecture

### Frontend (Next.js App Router)
- **Route Groups**: Organized by concern (auth, marketing, dashboard)
- **Colocation**: Components grouped by feature domain
- **Type Safety**: Full TypeScript with auto-generated database types

### Backend (Next.js API Routes)
- **RESTful Design**: Resource-based API structure
- **Serverless**: Deployed on Vercel Edge Functions
- **Job Queue**: Background processing with BullMQ + Redis

### Tech Stack
- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL + Auth + RLS)
- **AI**: OpenRouter API (multi-model support)
- **Automation**: Unipile API (LinkedIn + Email)
- **Payments**: Stripe
- **Queue**: Upstash Redis + BullMQ
- **Email**: Resend

## 📂 Directory Structure

```
reach-base-cloud/
├── .github/workflows/          # CI/CD pipelines
├── .vscode/                    # VS Code settings
├── docs/                       # Documentation
├── public/                     # Static assets
├── scripts/                    # Utility scripts
├── supabase/                   # Database migrations & functions
├── tests/                      # Test suites
└── src/
    ├── app/                    # Next.js App Router
    │   ├── (auth)/            # Authentication routes
    │   ├── (marketing)/       # Public marketing pages
    │   ├── (dashboard)/       # Protected dashboard routes
    │   └── api/               # API endpoints
    ├── components/            # React components
    │   ├── ui/               # Base UI components (shadcn)
    │   ├── layout/           # Layout components
    │   └── [features]/       # Feature-specific components
    ├── lib/                  # Business logic & integrations
    │   ├── ai/              # OpenRouter integration
    │   ├── unipile/         # LinkedIn/Email automation
    │   ├── supabase/        # Database client
    │   ├── stripe/          # Payment processing
    │   ├── queue/           # Background jobs
    │   └── db/              # Database queries
    ├── types/               # TypeScript definitions
    ├── hooks/               # Custom React hooks
    └── store/               # State management
```

## 🚀 Key Features of This Structure

### 1. Route Organization
- **Route Groups** `(name)`: Logical grouping without URL impact
- **Dynamic Routes** `[id]`: Parameter-based routing
- **Nested Layouts**: Shared layouts per route group

### 2. Component Architecture
- **Feature-Based**: Components organized by domain
- **Separation of Concerns**: UI vs Business vs Layout
- **Reusability**: Shared components in dedicated folders

### 3. API Design
- **Resource-Oriented**: Clear RESTful endpoints
- **Webhooks**: Dedicated webhook handlers
- **Cron Jobs**: Scheduled tasks via API routes

### 4. Integration Layer
- **Abstraction**: Each service in dedicated folder
- **Type Safety**: Full typing for all integrations
- **Error Handling**: Centralized error utilities

### 5. Database Strategy
- **Migrations**: Version-controlled schema changes
- **RLS Policies**: Row-level security for multi-tenancy
- **Type Generation**: Auto-generated types from schema

## 📋 File Counts
- **App Pages**: 28+ page components
- **API Routes**: 30+ endpoints
- **Components**: 60+ reusable components
- **Library Files**: 50+ service & utility files
- **Type Definitions**: 7 type modules
- **Database Migrations**: 9 migration files

## 🎯 Sprint Alignment
This structure supports all 4 sprints from the PRD:
- **Sprint 1**: Foundation + Landing + Auth + Playbook
- **Sprint 2**: LinkedIn/Email automation + Lead management
- **Sprint 3**: Inbox + Content engine + Analytics
- **Sprint 4**: Polish + Launch preparation

## 🔐 Security Features
- **RLS Policies**: Database-level security
- **Auth Middleware**: Protected route guards
- **API Validation**: Zod schema validation
- **Rate Limiting**: Request throttling

## 📊 Scalability
- **Serverless**: Auto-scaling with Vercel
- **Job Queue**: Async processing for heavy operations
- **Caching**: Redis for performance
- **Database**: Supabase with connection pooling

## 🧪 Testing Strategy
- **Unit Tests**: Core business logic
- **Integration Tests**: API endpoints & webhooks
- **E2E Tests**: Critical user flows

## 📚 Next Steps
1. Initialize package.json with dependencies
2. Configure environment variables (.env.local)
3. Set up Supabase project and run migrations
4. Configure OpenRouter, Unipile, Stripe API keys
5. Start development: `npm run dev`

---
Generated: February 17, 2026
Status: Ready for Sprint 1 Development 🚀
```
