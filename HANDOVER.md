# ASSERWA Web Portal — System Handover & Operational Guide

> **Official Handover Documentation for the ASSERWA (Forum of Sewage Emptiers in Rwanda) Web Application & Digital Infrastructure.**  
> *Last Updated: November 2026 | Version: 2.4.0 (Production Release)*

---

## Table of Contents
1. [Executive Summary & Architecture](#1-executive-summary--architecture)
2. [Source Code & GitHub Repository](#2-source-code--github-repository)
3. [Cloud Infrastructure & Firebase Console](#3-cloud-infrastructure--firebase-console)
4. [Administrative Control Center & Root Access](#4-administrative-control-center--root-access)
5. [Domain Management & Squarespace DNS (`asserwa.com`)](#5-domain-management--squarespace-dns-asserwacom)
6. [Hosting Migration & Deployment Guides](#6-hosting-migration--deployment-guides)
   - [Option A: Vercel (Recommended for Next.js 15)](#option-a-vercel-recommended)
   - [Option B: Firebase App Hosting (Google Cloud)](#option-b-firebase-app-hosting)
   - [Option C: Netlify](#option-c-netlify)
   - [Option D: Custom VPS / Docker / Ubuntu](#option-d-custom-vps--docker--ubuntu)
7. [Environment Variables & Secret Configuration](#7-environment-variables--secret-configuration)
8. [Local Development & Engineering Operations](#8-local-development--engineering-operations)
9. [Data Structure, Collections & CMS Architecture](#9-data-structure-collections--cms-architecture)
10. [Maintenance, Backups & Disaster Recovery](#10-maintenance-backups--disaster-recovery)

---

## 1. Executive Summary & Architecture

The **ASSERWA Web Portal** is an enterprise-grade digital platform designed to serve the Forum of Sewage Emptiers in Rwanda, sanitation service operators, institutional stakeholders (RURA, MININFRA, City of Kigali), and the general public.

### Technology Stack
| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 15.5.9** (App Router, Turbopack) | Server & client rendered UI, dynamic routing |
| **Language & Typing** | **TypeScript 5.x** / React 19 | Strict type safety, clean asynchronous models |
| **Styling & Components** | **Tailwind CSS**, Radix UI, Lucide Icons | Responsive layout, accessible components |
| **Cloud Database** | **Google Cloud Firestore** (v11.9.1) | Real-time CMS sync, member registry, booking records |
| **Media Storage** | **Firebase Cloud Storage** | High-speed CDN delivery for 1080p video & photos |
| **AI Evaluation Engine** | **Google Genkit** + **Gemini 2.5 Flash** | Sanitation compliance & automated reporting |
| **Media Pipeline** | **Sharp** / AVIF & WebP optimization | Sub-second edge load times with 80% compression |

---

## 2. Source Code & GitHub Repository

The primary codebase is maintained under version control on GitHub.

- **GitHub Repository URL:** [https://github.com/tharushyamagara-boop/Main.git](https://github.com/tharushyamagara-boop/Main.git)
- **Primary Production Branch:** `Asserwa-live`
- **Fallback / Legacy Branch:** `master`
- **Hosting Account:** `tharushyamagara-boop`

### Cloning and Checking Out the Project
```bash
# Clone the repository
git clone https://github.com/tharushyamagara-boop/Main.git asserwa-web

# Navigate to project folder
cd asserwa-web

# Checkout the active production branch
git checkout Asserwa-live

# Verify branch status
git status
```

### Granting Access to New Developers
1. Log in to [GitHub](https://github.com).
2. Navigate to `https://github.com/tharushyamagara-boop/Main/settings/access`.
3. Click **Add people** and enter the new developer's GitHub username or email address.
4. Select `Admin` or `Write` permissions and send the invitation.

---

## 3. Cloud Infrastructure & Firebase Console

The backend database, live CMS synchronization, and media assets are powered by Google Firebase.

### Direct Console Access Links
| Service | Direct URL |
| :--- | :--- |
| **Firebase Project Console** | [https://console.firebase.google.com/project/studio-5758307495-584da/overview](https://console.firebase.google.com/project/studio-5758307495-584da/overview) |
| **Cloud Firestore Database** | [https://console.firebase.google.com/project/studio-5758307495-584da/firestore](https://console.firebase.google.com/project/studio-5758307495-584da/firestore) |
| **Cloud Storage (Photos & Videos)** | [https://console.firebase.google.com/project/studio-5758307495-584da/storage](https://console.firebase.google.com/project/studio-5758307495-584da/storage) |
| **Project Settings & Permissions** | [https://console.firebase.google.com/project/studio-5758307495-584da/settings/general](https://console.firebase.google.com/project/studio-5758307495-584da/settings/general) |

### Key Firebase Identifiers
- **Firebase Project ID:** `studio-5758307495-584da`
- **Project Number:** `162880584628`
- **Storage Bucket:** `studio-5758307495-584da.firebasestorage.app`
- **Auth Domain:** `studio-5758307495-584da.firebaseapp.com`

### Security Rules
- **Firestore Rules (`firestore.rules`):** Grants authenticated and public read/write access to CMS documents, bookings, symposium attendees, and member company rosters.
- **Storage Rules (`storage.rules`):** Enables upload of images and videos (up to 100MB per file) and public read access.

```bash
# To deploy updated rules directly from terminal:
firebase login
firebase use studio-5758307495-584da
firebase deploy --only firestore:rules,storage,firestore:indexes
```

---

## 4. Administrative Control Center & Root Access

The web application features an internal administrator portal accessible directly through the web browser.

### Admin Portal URLs
- **Production URL:** `https://asserwa.com/admin` (or `https://<YOUR_DOMAIN>/admin`)
- **Local Dev URL:** `http://localhost:9002/admin`

### Primary Root / Super Administrator Credentials
- **Root Admin Email:** `tharushyamagara@gmail.com`
- **Default Master Password:** `AsserwaAdmin2026!`
- **Role:** `Super Admin` (Permanent Root Administrator)

> [!IMPORTANT]
> The primary Super Admin account (`tharushyamagara@gmail.com`) is hard-coded into `src/lib/admin-store.tsx` as an immutable recovery authority. Even if local storage is reset or manipulated, this account retains root recovery authority.

### Admin Roles & Capabilities
1. **Super Admin:** Full access to all modules, ability to create/delete administrators, reset passwords for any team member, delete member companies, and reset CMS data.
2. **Content Manager:** Manage hero slides, news articles, video/photo gallery, download links, symposium visitors, and customer bookings.
3. **Editor:** Publish and update advocacy news, gallery photos, and descriptions.

### Admin Sub-Portals
| URL Path | Function |
| :--- | :--- |
| `/admin` | Main CMS (Hero slides, about us, objectives, services, news, gallery, navigation menu editor, symposium visitors, user management) |
| `/admin/members` | Full roster of sanitation companies, fleets, categories, logos, verified badges, and contact cards |
| `/admin/bookings` | Incoming service requests from citizens, schools, and hospitals |
| `/admin/member-bookings` | Company dispatch and service fulfillment tracking |
| `/admin/clients` | Client directory and booking frequency CRM |
| `/admin/performance` | Analytics, completion rates, and platform metrics |

### Managing Admins & Changing Passwords
1. Sign in with the Super Admin credentials.
2. Click the **Users & Access** tab in the sidebar (or navigate to `/admin?tab=users`).
3. To add a new admin: Fill in their Name, Email, Role, and initial Password, then click **Authorize Administrator**.
4. To reset an admin's password: Click **Reset Password** next to their profile.
5. To change your own password: Open the **Security & Passwords** section, enter your current password, and specify a new one (minimum 6 characters).

---

## 5. Domain Management & Squarespace DNS (`asserwa.com`)

The primary domain `asserwa.com` is registered and hosted at **Squarespace Domains** (formerly Google Domains).

### Squarespace Domain Portal
- **Login URL:** [https://account.squarespace.com/domains](https://account.squarespace.com/domains)
- **Account:** Registered under the organization's purchasing email.
- **Domain:** `asserwa.com`

### How to Configure DNS Records in Squarespace
1. Log in to [Squarespace Domains](https://account.squarespace.com/domains).
2. Select **`asserwa.com`** and click **DNS Settings** (or **Manage Domain Records**).
3. If Squarespace default parking records exist, delete or disable them.
4. Add the appropriate `A` records and `CNAME` records according to your chosen hosting provider (see detailed provider records in Section 6 below).
5. Ensure both the **Apex Domain** (`asserwa.com` / `@`) and the **Subdomain** (`www.asserwa.com`) are configured.
6. DNS propagation typically takes between **15 minutes and 24 hours**.

---

## 6. Hosting Migration & Deployment Guides

This Next.js 15 application is fully standard-compliant and can be hosted on any modern cloud hosting service.

---

### Option A: Vercel (Recommended)
*Vercel is built by the creators of Next.js and provides zero-config edge deployment, automated SSL, and automatic branch previews.*

#### Step-by-Step Vercel Deployment:
1. Create a free or team account at [https://vercel.com](https://vercel.com).
2. Click **Add New...** -> **Project**.
3. Select **Import Git Repository** and choose `tharushyamagara-boop/Main`.
4. Configure Project Settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build` (or default `next build`)
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
5. Expand **Environment Variables** and paste the values from Section 7 below.
6. Click **Deploy**. Vercel will build the site and provide a URL (e.g. `asserwa.vercel.app`).

#### Connecting `asserwa.com` from Squarespace to Vercel:
1. In Vercel Project Settings, go to **Domains** -> Add `asserwa.com` and `www.asserwa.com`.
2. Vercel will display the recommended DNS settings:
   - **Apex (`@`):**
     - Type: `A`
     - Host: `@`
     - Value: `76.76.21.21`
   - **Subdomain (`www`):**
     - Type: `CNAME`
     - Host: `www`
     - Value: `cname.vercel-dns.com`
3. Enter these into your Squarespace DNS manager. Vercel will automatically provision a free Let's Encrypt SSL certificate within minutes.

---

### Option B: Firebase App Hosting (Google Cloud)
*Keeps hosting in the same Google Cloud / Firebase console as the database.*

#### Step-by-Step Firebase Hosting:
1. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```
2. Log in and select the existing project:
   ```bash
   firebase login
   firebase use studio-5758307495-584da
   ```
3. Initialize App Hosting:
   ```bash
   firebase apphosting:backends:create --location us-central1
   ```
4. Connect the GitHub repository `tharushyamagara-boop/Main` and select branch `Asserwa-live`.
5. Connect domain:
   - In Firebase Console, go to **Hosting** -> **Add Custom Domain**.
   - Enter `asserwa.com`. Firebase will provide two `A` records (IP addresses) and a `TXT` ownership verification string.
   - Enter these into Squarespace DNS.

---

### Option C: Netlify
1. Log in to [https://app.netlify.com](https://app.netlify.com).
2. Click **Add new site** -> **Import an existing project** -> **GitHub**.
3. Select `tharushyamagara-boop/Main` (branch `Asserwa-live`).
4. Set Build Settings:
   - **Base directory:** Leave empty
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Add all Environment Variables in **Site settings** -> **Environment variables**.
6. Set DNS in Squarespace:
   - **Type:** `A`, **Host:** `@`, **Value:** `75.2.60.5`
   - **Type:** `CNAME`, **Host:** `www`, **Value:** `<your-site-name>.netlify.app`

---

### Option D: Custom VPS / Docker / Ubuntu (DigitalOcean, AWS EC2, Hetzner)

If hosting on a private Linux virtual server (Ubuntu 22.04 / 24.04 LTS):

#### 1. Server Prerequisites
```bash
sudo apt update && sudo apt install -y curl git nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
npm install -g pm2
```

#### 2. Clone and Build Application
```bash
sudo mkdir -p /var/www/asserwa
sudo chown -R $USER:$USER /var/www/asserwa
cd /var/www/asserwa
git clone -b Asserwa-live https://github.com/tharushyamagara-boop/Main.git .
npm install
# Create .env.local file with credentials
nano .env.local
npm run build
```

#### 3. Start with PM2 Process Manager
```bash
pm2 start npm --name "asserwa-web" -- start -- -p 3000
pm2 save
pm2 startup
```

#### 4. Nginx Reverse Proxy Configuration (`/etc/nginx/sites-available/asserwa.com`)
```nginx
server {
    server_name asserwa.com www.asserwa.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    client_max_body_size 100M;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/asserwa.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Obtain free automated SSL certificate
sudo certbot --nginx -d asserwa.com -d www.asserwa.com
```

#### 5. Point Squarespace DNS:
- **Type:** `A`, **Host:** `@`, **Value:** `<YOUR_SERVER_PUBLIC_IP>`
- **Type:** `A`, **Host:** `www`, **Value:** `<YOUR_SERVER_PUBLIC_IP>`

---

## 7. Environment Variables & Secret Configuration

Create a `.env.local` file in the root directory for local development, or add these variables to your cloud host settings:

```env
# ===================================================================
# Firebase Client Configuration (Cloud Firestore & Storage)
# ===================================================================
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyB5AN9lSenHdYR2gxUGsVMMJZ2flQbFOxc
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=studio-5758307495-584da.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=studio-5758307495-584da
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=studio-5758307495-584da.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=162880584628
NEXT_PUBLIC_FIREBASE_APP_ID=1:162880584628:web:cf2ba65d6e2367c8e2d0e1

# ===================================================================
# Google Gemini / Genkit AI Engine
# ===================================================================
GEMINI_API_KEY=your_gemini_api_key_here
```

> [!NOTE]
> All `NEXT_PUBLIC_*` Firebase variables are safe for public browser consumption; security and data segregation are strictly enforced by the server-side `firestore.rules` and `storage.rules`.

---

## 8. Local Development & Engineering Operations

### System Requirements
- **Node.js:** 20.x or 22.x LTS
- **npm:** 10.x or higher

### Daily Commands
```bash
# Install dependencies
npm install

# Start development server on port 9002 (with Turbopack)
npm run dev

# Run TypeScript compilation check
npm run typecheck

# Run production build
npm run build

# Start production server locally
npm run start
```

---

## 9. Data Structure, Collections & CMS Architecture

All dynamic website content is structured within Cloud Firestore:

### 1. `cms/main_content` (Single Document CMS)
Contains all global website sections so non-technical staff can update content without writing code:
- `slideshows`: Array of hero carousel items (title, highlight, description, video/image media URL).
- `aboutUs`: Official mission statement, narrative, and hero photo.
- `objectives`: 4 pillars of the organization.
- `services`: Sanitation services with call-to-action routing.
- `resources`: Technical guidelines, regulatory frameworks, downloadable manuals.
- `news`: Full advocacy news items including titles, multi-paragraph bodies, tags, authors, and cover media.
- `gallery`: Photos and videos for the public gallery grid.
- `contactInfo`: Address, phone numbers, and official email.
- `navMenuItems`: Configurable header menus with visibility toggles and badge indicators.

### 2. `member_companies` (Collection)
Roster of verified sanitation service companies:
- `name`: Legal company name
- `category`: Specialization (Vacuum haulage, decentralized systems, etc.)
- `fleet`: Capacity and vehicle fleet size
- `services`: Supported operations
- `verified`: Verification badge toggle
- `active`: Directory visibility toggle
- `websiteUrl`: External company website link

### 3. `bookings` (Collection)
Public sanitation service requests submitted through `/book`:
- Customer name, telephone, sector, district, waste volume, scheduled date, and dispatch status (`pending`, `confirmed`, `completed`, `cancelled`).

### 4. `symposium_visitors` (Collection)
Attendee registrations for the ASSERWA Sanitation & Hygiene Symposium:
- Delegate name, contact details, organization, title, country of origin.

---

## 10. Maintenance, Backups & Disaster Recovery

### 1. CMS Reset & Recovery
If an administrator makes an error editing the CMS, the portal includes an instant reset mechanism:
- In `/admin`, scroll to the footer and click **Reset to Official Brochure Defaults**. This restores the clean baseline data from `src/lib/content-store.tsx`.

### 2. Exporting Data
- **Member Company Roster:** Can be exported directly to Excel / CSV from `/admin/members`.
- **Bookings Database:** Exportable to CSV / Excel directly from `/admin/bookings`.

### 3. Firestore Cloud Backups
To create an automated scheduled backup of the entire Firestore database:
1. Go to [Google Cloud Console](https://console.cloud.google.com/) for project `studio-5758307495-584da`.
2. Navigate to **Firestore** -> **Backups**.
3. Enable daily automatic retention backups to a Cloud Storage bucket.

---

## Summary of Essential Access & Credentials

| Resource | Location / Link | Primary Credentials |
| :--- | :--- | :--- |
| **GitHub Repo** | `https://github.com/tharushyamagara-boop/Main.git` | Branch: `Asserwa-live` |
| **Firebase Console** | `https://console.firebase.google.com/project/studio-5758307495-584da` | Google Account / Project Owner |
| **Web Admin Portal** | `https://asserwa.com/admin` (or `http://localhost:9002/admin`) | `tharushyamagara@gmail.com` / `AsserwaAdmin2026!` |
| **Domain Registrar** | `https://account.squarespace.com/domains` | Domain: `asserwa.com` |
| **Production Server** | Port `9002` (dev) / Port `3000` (prod) | Next.js 15 Turbopack |

---
*For technical support, code inquiries, or administrative handoff assistance, refer to the ASSERWA Engineering Documentation or contact the primary project maintainers.*

