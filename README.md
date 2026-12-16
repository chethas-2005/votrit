# VOTRIT — Smart Vending & Retail Technology

Editorial, Swiss-minimalist company website for **VOTRIT**, built with **Next.js 16.5.1 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion**, **GSAP**, **Lenis**, **Lucide React**, and **Zod**.

## Design Direction

- **Theme**: Premium editorial / Swiss minimalism
- **Palette**: Warm off-white (`#F5F4F0`), deep charcoal (`#141413`), electric lime (`#C8FF00`)
- **Features**: Thin hairline rules, numbered sections, asymmetrical layouts, interactive product previews, smooth scrolling, and dark/light mode toggle

## Pages & Routes

| Page | Route | Purpose |
| :--- | :--- | :--- |
| Home | `/` | 7-section editorial brand introduction |
| About | `/about` | Company story and vision |
| Machines | `/machines` | Refrigerated smart vending hardware lineup |
| Solutions | `/solutions` | Business applications & operating sectors |
| Contact | `/contact` | Customer enquiries and partnerships |

## Homepage Sections

- `01 — Hero`: `SMART RETAIL. WITHOUT LIMITS.` with live telemetry preview
- `02 — Introduction`: Modern retail infrastructure overview
- `03 — Our Machines`: Interactive capability tabs (Touchscreen, UPI, RFID, Multi-selection, Intelligent dispensing)
- `04 — Where We Operate`: Educational institutions, Hospitals, Corporate offices, Shopping centres, Public spaces
- `05 — How It Works`: 4-step purchase flow
- `06 — Partnership`: `HAVE A SPACE? LET'S MAKE IT SMARTER.`
- `07 — Footer`: Navigation, Instagram, WhatsApp, Copyright

## API

- `POST /api/enquiries`: Zod-validated enquiry submission endpoint (`src/app/api/enquiries/route.ts`), ready for Supabase PostgreSQL and Resend integration.

## Local Development

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser.
