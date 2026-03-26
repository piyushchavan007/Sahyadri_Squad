# Sahyadri Squad – Trekking & Adventure Website

A premium, mobile-first multi-page website for **Sahyadri Squad**, a trekking company focused on Western Ghats / Sahyadri adventures. Built with vanilla HTML, CSS, and JavaScript. Trek data is powered by a RESTful Table API for real-time management.

---

## ✅ Completed Features

### Pages
| URL | File | Status |
|-----|------|--------|
| `/` | `index.html` | ✅ Home page – hero, search, trust strip, tour cards, testimonials, FAQ |
| `/tours/` | `tours/index.html` | ✅ **Dynamic** – loads all treks from API with live filter & sort |
| `/tours/rajgad-fort-trek.html` | Tour detail template | ✅ Full itinerary, booking form, sticky sidebar |
| `/gallery/` | `gallery/index.html` | ✅ Filter tabs, masonry grid, keyboard lightbox |
| `/about/` | `about/index.html` | ✅ Brand story, stats counters, team cards, safety & eco sections |
| `/contact/` | `contact/index.html` | ✅ Contact form, WhatsApp, FAQ, Google Maps placeholder |
| `/admin.html` | Admin panel | ✅ **Full CRUD** – add, edit, hide/show, delete treks in real time |

### Shared Components (injected by `js/components.js`)
- **Sticky header** with top bar, logo, desktop nav with dropdowns
- **Mobile full-screen navigation** with hamburger toggle
- **Footer** (brand, quick links, popular treks, newsletter)
- **Floating WhatsApp button** (bottom-right)
- **Back-to-top button**

### JavaScript Features (`js/main.js`)
- Sticky header scroll effect
- Mobile nav open/close/Escape
- Active nav link highlighting
- Scroll-reveal animations (IntersectionObserver)
- Stats counter animation
- Accordion / FAQ
- Gallery filter tabs + lightbox (keyboard navigable)
- Tour filters & sort (live, no page reload)
- Testimonials auto-carousel
- Booking & contact form handlers
- Wishlist heart toggle
- Toast notifications
- Lazy image loading
- Price calculator on tour detail

### Architecture Fix (Critical)
- `components.js` dispatches `window.dispatchEvent(new CustomEvent('sahyadri:ready'))` after DOM injection
- `main.js` listens for `sahyadri:ready` instead of `DOMContentLoaded` — **this prevents the race condition** that caused all interactive features to fail

---

## 🏕️ Real-Time Trek Management

### Admin Panel: `/admin.html`

**No coding required** to manage treks. The admin panel supports:

| Action | How |
|--------|-----|
| **Add trek** | Click "Add Trek" → fill form → Save |
| **Edit trek** | Click ✏️ pencil icon on any row |
| **Hide/Show** | Click 👁️ eye icon to toggle visibility |
| **Delete** | Click 🗑️ trash icon → confirm |

Changes appear **instantly** on the `/tours/` page — no redeploy needed.

### Trek Fields Available
- Title, Location, Region
- Activity type (Trekking, Fort Trek, Night Trek, Camping)
- Difficulty (Easy / Moderate / Hard)
- Duration (1 Day / 2 Days / 3+ Days)
- Price, Max group size, Next date
- Image URL, Badge label, Featured flag
- Highlights, Inclusions, Exclusions
- Pickup points, Description

---

## 🗂️ File Structure

```
index.html              Home page
admin.html              Trek management admin panel
tours/
  index.html            Tours listing (dynamic, API-driven)
  rajgad-fort-trek.html Tour detail template
gallery/
  index.html            Photo gallery with lightbox
about/
  index.html            About page
contact/
  index.html            Contact page
css/
  global.css            Variables, buttons, badges, layout, animations
  header.css            Top bar, sticky header, mobile nav
  footer.css            Footer styles
  home.css              Home-page-specific styles
  tours.css             Tours listing & card styles
  gallery.css           Gallery grid, filter tabs, lightbox
  about.css             About page styles
  contact.css           Contact page styles
js/
  components.js         Injects header, footer, floating buttons; fires sahyadri:ready
  main.js               All interactive JS, binds after sahyadri:ready event
README.md               This file
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Navy | `#0F2437` |
| Action Orange | `#F57C00` |
| Background | `#F7F4EF` |
| Heading font | Poppins (600/700/800) |
| Body font | Inter (400/500/600) |
| Border radius sm/md/lg | 8px / 16px / 24px |

---

## 📡 Data / API

- **Table name:** `treks`
- **Endpoint:** `tables/treks` (relative URL)
- **Schema:** 24 fields covering all trek metadata
- **Seeded data:** 8 treks pre-loaded
- **Filter on tours page:** difficulty, duration, activity, region (all client-side from full dataset)

---

## 🔧 What to Customise

| Item | Where |
|------|-------|
| Phone number | `js/components.js` – search `+919876543210` |
| Email address | `js/components.js` – search `info@sahyadrisquad.com` |
| Social media links | `js/components.js` – `top-bar__socials` and `footer-brand__socials` |
| Address | `js/components.js` – `footer-contact-items` |
| Logo colours / SVG | `js/components.js` – `site-logo__mountain` SVG |
| WhatsApp number | All `wa.me/919876543210` links |
| Home page content | `index.html` |
| Tour detail content | `tours/rajgad-fort-trek.html` |
| Gallery photos | `gallery/index.html` – replace `data-src` and `src` attributes |

---

## 🚀 Deployment

Click the **Publish tab** to go live. No server configuration needed.

---

## 📋 Recommended Next Steps

1. **Add real trek photos** – replace Unsplash placeholder images with actual trek photos
2. **Update contact details** – phone, email, WhatsApp, address
3. **Add more tour detail pages** – copy `tours/rajgad-fort-trek.html` for each trek
4. **Google Maps embed** – add real coordinates in `contact/index.html`
5. **Instagram handle** – replace `@sahyadrisquad` in gallery page
6. **Connect WhatsApp Business** – verify the phone number for WhatsApp Business API
7. **Add booking integration** – connect the booking form to a backend (e.g. Formspree, EmailJS)
8. **SEO** – add Google Search Console sitemap, meta images for each page
