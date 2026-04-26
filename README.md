# 🚀 CampusConnect: The Future of Student Marketing

**CampusConnect** is an extraordinary, high-fidelity platform designed to bridge the gap between global brands and student leaders. Built for a competitive hackathon environment, it features two distinct, immersive professional ecosystems: one for **Campus Ambassadors** and one for **Strategic Admins**.

![GitHub Header](https://raw.githubusercontent.com/your-username/your-repo-name/main/public/assets/ambassador_banner.png)

---

## ✨ Extraordinary Features

### 📡 Global Command Center (Admin Oversight)
*   **Spatial Resonance Map**: A live, animated SVG map tracking network hotspots across global campus clusters.
*   **Viral Velocity Analytics**: Real-time tracking of social traction, engagement spikes, and network ROI.
*   **Critical Intel**: Automated alerts for market gaps and brand deviations.

### 🏆 Interactive Achievement Vault (Ambassador Experience)
*   **3D Trophy Room**: A gamified showcase of badges and milestones using high-fidelity `framer-motion` 3D effects.
*   **Mission Registry**: A professional-grade verified ledger of completed marketing campaigns.
*   **NexusAI**: An intelligent mission strategy assistant that provides real-time viral potential scores.

### ⚡ Live Network Pulse
*   A global, real-time scrolling ticker showing live ambassador activity and campaign completions across the entire network.

---

## 🎬 Working Demo

> [!TIP]
> **View the prototype in action!** 

![CampusConnect Prototype](./public/demo.mp4)

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS + Tailwind (Configured for Glassmorphism)
- **Database/Auth**: [Supabase](https://supabase.com/) (RBAC Implementation)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+
- A Supabase Project

### 2. Installation
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd campus_connect
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup
Run the following SQL in your Supabase SQL Editor to initialize the schema:
*(See `supabase_setup.md` in the repo for the full script)*

```sql
-- Create user roles
CREATE TYPE user_role AS ENUM ('admin', 'ambassador');

-- Profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  role user_role DEFAULT 'ambassador',
  xp INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE
);
```

### 5. Run Locally
```bash
npm run dev
```

---

## 👔 Admin Access
To view the **Strategic Command Center**, you must manually promote your account in the Supabase SQL editor:
```sql
UPDATE profiles SET role = 'admin' WHERE id = 'YOUR_USER_ID';
```

---

## 📄 License
MIT License - Developed for Hackathon Excellence.
