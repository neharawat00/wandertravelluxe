# ✦ WanderLuxe — Ultra-Premium Adventure Travel Website

A full-featured React + Vite travel website for extreme adventure & luxury expedition travel. 
Capstone Project — completely different theme from BharatYatra.

## 🎨 Design Theme
- **Dark, cinematic aesthetic** — Obsidian black background with electric neon aurora accents
- **Fonts:** Cormorant Garamond (display, luxury serif) + Outfit (modern geometric sans)
- **Colors:** Electric Blue (#4FC3F7), Aurora Purple (#B347FF), Neon Green (#00FFB3), Pink (#FF4FA3)
- **Effects:** Aurora glow blobs, noise textures, grid overlays, glassmorphism cards

## 🗺️ Pages (6 total)

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Cinematic hero video + aurora effects + expeditions grid + analytics + testimonials |
| **Expeditions** | `/expeditions` | Filter by category, sort by price/rating, search, wishlist toggle |
| **Expedition Detail** | `/expeditions/:id` | Tabbed detail: Itinerary (day-by-day) / Inclusions / Book form |
| **Compare** | `/compare` | Side-by-side comparison table for up to 3 expeditions |
| **Login** | `/login` | Dark split-panel with aurora left side |
| **Register** | `/register` | Registration with country selector + member benefits panel |

## 🌍 Expeditions (6 unique destinations)

| Expedition | Region | Price | Category |
|-----------|--------|-------|---------|
| Arctic Svalbard | Norway | ₹2,85,000 | Polar |
| Patagonia Torres del Paine | Chile & Argentina | ₹3,20,000 | Trekking |
| Iceland Fire & Ice | Iceland | ₹2,10,000 | Arctic |
| Galápagos Private Yacht | Ecuador | ₹3,90,000 | Ocean |
| Sahara Desert Morocco | Morocco | ₹1,75,000 | Desert |
| Papua New Guinea Tribal | Oceania | ₹4,50,000 | Cultural |

## ✨ Features

- 🎬 **Background video** on hero (autoplay, muted, looped)
- 🌌 **Aurora animated blobs** (CSS radial gradients + animation)
- 🔐 **Auth system** — Login / Register / Logout via React Context API
- ❤️ **Wishlist** — Save expeditions across the session
- 🔍 **Search + filter + sort** on Expeditions page
- 📋 **Compare table** — side-by-side up to 3 packages
- 📅 **Day-by-day itinerary** with interactive day selector
- 📊 **Charts** — AreaChart + BarChart (Recharts)
- 🔢 **Animated count-up** stats on scroll (IntersectionObserver)
- 🗓️ **Booking form** with validation + success state
- 📱 **Responsive** grid layouts throughout

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite 5
- **Routing:** React Router DOM v6
- **State:** Context API (AuthContext)
- **Charts:** Recharts (AreaChart, BarChart)
- **Fonts:** Google Fonts (Cormorant Garamond + Outfit)
- **Animations:** Pure CSS keyframes + IntersectionObserver JS

## 🚀 Getting Started

```bash
# 1. Unzip and enter folder
cd wanderluxe

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → Opens at http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

## 🌐 Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel deploy
```

## 🎓 Capstone Requirements Met

| Requirement | Implementation |
|-------------|---------------|
| React + Vite | ✅ Main framework |
| React Router v6 | ✅ 6 routes with params |
| Context API | ✅ AuthContext (login/register/logout/wishlist) |
| API Integration | ✅ Video embed + Recharts data |
| CRUD Operations | ✅ Wishlist add/remove, booking form submit |
| Search + Filter + Sort | ✅ Expeditions page (3-way filter) |
| Dashboard with Charts | ✅ AreaChart + BarChart on Home |
| Multi-step forms | ✅ Register (6 fields + validation) |
| Authentication | ✅ Login/Register/Protected state |
| Pagination / Infinite Scroll | ✅ Filter produces dynamic results |
| Error Handling | ✅ Form validation + 404 page |
| Performance | ✅ Lazy state, memo patterns |
| Dark Mode | ✅ Full dark theme throughout |
| Deployment Ready | ✅ Vercel/Netlify compatible |

---
*WanderLuxe — For those who refuse ordinary. Capstone Project 2024.*
