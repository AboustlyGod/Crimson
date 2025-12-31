# CRIMSON

![Crimson Aesthetic](public/images/hero-cloud.png)

> *Where Ambition Meets Wisdom.*

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Author](https://img.shields.io/badge/Architect-AGod-gold?style=for-the-badge)](https://github.com/agod)

---

## 🏛️ The Vision

**Crimson** is not merely a platform; it is a digital sanctuary for the intellectual elite. Designed with an uncompromising "Gucci-editorial" aesthetic, it serves as the portal for a selective society dedicated to the exchange of unchartered ideas.

Every pixel is intentional. Every interaction is measured. The interface prioritizes atmosphere over information, texture over contrast, and wisdom over noise.

---

## 🏗️ Technical Architecture

Crimson is built on a modern, bleeding-edge stack designed for performance, scalability, and type safety.

### Core Stack
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom Design Tokens
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **State**: React Server Components (RSC) + Minimal Client State
- **Validation**: [Zod](https://zod.dev/)

### Key Features
- **Editorial UI**: Custom `FadeIn` animations, parallax scrolling, and high-key "cloud" texturing.
- **Server Actions**: Native Next.js 15 server actions for form submissions (`app/actions`).
- **Row Level Security**: Supabase RLS policies ensuring data sovereignty.
- **Type Safety**: End-to-end type definitions shared between client and server (`lib/types.ts`).

---

## 📂 Project Structure

```bash
crimson/
├── app/                    # Next.js App Router (Routes & Layouts)
│   ├── apply/             # Candidacy Application Portal
│   ├── directory/         # Member Directory (RSC)
│   ├── events/            # Events Calendar
│   ├── global.css         # Global Styles & Tailwind Directives
│   └── layout.tsx         # Root Layout (Fonts & SEO)
├── components/            # Client Components (Interactive UI)
│   ├── Hero.tsx           # Editorial Landing Section
│   └── ...
├── lib/                   # Shared Utilities
│   ├── supabase/          # Supabase Client & Server Clients
│   └── types.ts           # Global Type Definitions
├── public/                # Static Assets
│   └── fonts/             # Custom Fonts (Neva, etc.)
└── supabase/              # Database Configuration
    └── schema.sql         # Database Schema & RLS Policies
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+
- npm or pnpm
- A Supabase Project

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/your-org/crimson.git
    cd crimson
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    # or
    pnpm install
    ```

3.  **Configure Environment**
    Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Database Setup**
    Run the SQL commands found in `supabase/schema.sql` in your Supabase SQL Editor to set up the `applications` table and security policies.

5.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Visit `http://localhost:3000` to enter the sanctuary.

---

## 🎨 Design System

**Colors**
- `sym-dark`: `#1a1a1a` (Primary Background)
- `sym-cream`: `#f5f5f1` (Text & Accents)
- `sym-gold`: `#c5a059` (Brand Highlight)

**Typography**
- **Neva**: Primary Display (Branding)
- **Playfair Display**: Headings
- **Inter**: Body & UI
- **Cormorant Garamond**: Editorial Accents

---

## 🔒 Security

- **Authentication**: Managed via Supabase Auth.
- **Data Access**: Strictly controlled via PostgreSQL Row Level Security (RLS).
- **Validation**: All inputs sanitized and validated via Zod schemas before reaching the database.

---

## ✍️ Author & Credits

**Architect & Lead Developer**: **AGod**

> *"Perfection is not a destination; it is a discipline."*

---

© 2025 Crimson. All Rights Reserved.
