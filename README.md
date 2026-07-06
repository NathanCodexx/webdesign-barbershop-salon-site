# NathanCodexx Barbers Shop

A sophisticated, responsive barbershop website built with **HTML5**, **CSS3**, **JavaScript**, and **Bootstrap 5**.

**Location:** Wembley, London  
**Business:** NathanCodexx Barbers Shop

---

## Screenshots

![Home page hero](screenshots/desktop-hero.png)

| Haircut gallery | Mobile hero |
|---|---|
| ![Gallery section](screenshots/desktop-gallery.png) | ![Mobile hero](screenshots/mobile-hero.png) |

---

## Features

- **Hero section** with call-to-action and business statistics
- **About section** with shop history and amenities
- **Price list** — haircuts, beard & shave services, and premium packages
- **Haircut gallery** with category filters (Fades, Classic, Beard, Design) and lightbox modal
- **Team section** — meet the barbers
- **Client testimonials** carousel
- **Online booking form** with validation (name, email, phone, service, barber, date & time)
- **Contact section** with address, opening hours, social links, and Google Maps embed
- **Responsive design** — mobile, tablet, and desktop
- **Scroll animations**, sticky navigation, back-to-top button, and preloader

---

## Project Structure

```
webdesign-barbershop-salon-site/
├── index.html              # Main HTML page (single-page layout)
├── README.md               # Project documentation
├── github-upload/          # Ready-to-upload folder (< 100 files)
├── screenshots/            # GitHub preview images
├── css/
│   └── style.css           # Custom styles & theme
├── js/
│   └── main.js             # Interactivity & form handling
├── scripts/
│   ├── prepare-github-upload.ps1
│   └── download-images.ps1
└── assets/
    └── images/             # Hero, gallery, team & about photos
```

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Custom styling, animations, responsive layout |
| JavaScript (ES6+) | Gallery filters, form validation, scroll effects |
| Bootstrap 5.3 | Grid system, navbar, carousel, modal, forms |
| Bootstrap Icons | UI icons throughout the site |
| Google Fonts | Cormorant Garamond & Outfit typography |

---

## Getting Started

### Option 1 — Open directly

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.

### Option 2 — Local development server (recommended)

Using **Live Server** (VS Code extension):

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.
2. Right-click `index.html` → **Open with Live Server**.

Using **Python**:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Using **Node.js** (npx):

```bash
npx serve .
```

---

## Upload to GitHub

GitHub's web upload limit is **100 files**. The `node_modules/` folder alone has 175+ files — **do not upload it**.

### Option A — Use the ready-made folder (recommended)

```powershell
powershell -ExecutionPolicy Bypass -File scripts/prepare-github-upload.ps1
```

Then upload everything inside the **`github-upload/`** folder (~35 files).

### Option B — Upload manually

Upload only these folders and files (skip `node_modules/`, `package.json`, and `package-lock.json`):

- `index.html`, `README.md`, `.gitignore`
- `css/`, `js/`, `assets/`, `screenshots/` (hero + gallery + mobile PNGs only)
- `scripts/download-images.ps1`

### Option C — Use Git (no file limit)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Git respects `.gitignore` and will automatically skip `node_modules/`.

---

## Customisation

### Business Details

Update contact information in `index.html`:

- Address: `42 Wembley High Road, Wembley, London, HA9 7AF`
- Phone: `+44 20 8012 3456`
- Email: `bookings@nathancodexx.co.uk`

### Pricing

Edit the price list in the **Services** section (`#services`) in `index.html`. Mirror any changes in the booking form `<select>` options.

### Images

Replace files in `assets/images/` with your own photos. Recommended sizes:

| File | Recommended size |
|---|---|
| `hero-bg.jpg` | 1920 × 1080 px |
| `about-barber.jpg` | 800 × 1000 px |
| `gallery-*.jpg` | 600 × 600 px (square) |
| `barber-*.jpg` | 600 × 800 px (portrait) |

### Colours & Theme

CSS custom properties are defined at the top of `css/style.css`:

```css
:root {
  --color-gold: #c9a84c;
  --color-bg: #0d0d0d;
  /* … */
}
```

---

## Booking Form

The booking form includes client-side validation for:

- Required fields (name, email, phone, service, date, time)
- UK phone number format
- Date range (today → 2 months ahead)
- Terms & cancellation policy checkbox

On submit, booking data is logged to the browser console. To connect a real backend, replace the submit handler in `js/main.js` with an API call (e.g. Formspree, EmailJS, or your own server).

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## License

This project is open source and available for personal and commercial use. Replace placeholder content and images with your own before going live.

---

**NathanCodexx Barbers Shop** — *Where Craft Meets Confidence*  
Wembley, London
