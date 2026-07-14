# Somnium Labs — MERN Stack Website

A full **MERN** (MongoDB, Express, React, Node.js) technical training company
website. React (Vite) frontend with a 3D, mouse-parallax hero, Express +
MongoDB (Mongoose) backend, and EmailJS for contact form email notifications
(no SMTP credentials or Gmail App Password required).

> **Brand note:** *Somnium* is Latin for "dream" — the brand direction leans
> into "turn your dream into a dev career," reflected in the dark
> starfield/nebula hero and the orbit motif in the logo.

## Project structure

```
mern-training-company/
├── server/                    # Express + MongoDB API
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── config/db.js           # Mongoose connection
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contact.js
│   ├── controllers/
│   │   └── contactController.js
│   ├── middleware/
│   │   └── validators.js
│   └── utils/
│       └── emailjs.js
│
└── client/                    # React (Vite) frontend
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   ├── logo.svg
    │   ├── hero-illustration.svg
    │   └── about-illustration.svg
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── hooks/
        │   ├── useScrollReveal.js
        │   └── useToast.jsx
        └── components/
            ├── Navbar.jsx
            ├── Hero.jsx             # 3D mouse-parallax hero
            ├── Terminal.jsx         # animated hero "code terminal"
            ├── About.jsx
            ├── CareerRoadmap.jsx    # "How It Works" 4-step section
            ├── Courses.jsx
            ├── CourseDetailModal.jsx # curriculum shown on "Learn More"
            ├── Testimonials.jsx
            ├── FAQ.jsx
            ├── Contact.jsx
            ├── Footer.jsx
            └── ChatBubble.jsx       # floating WhatsApp-style bubble
```

## What's in this version

**Stack**
- **React frontend** — every section is a component, forms use React state,
  and the hero terminal / scroll reveal animations run through `useEffect` + refs.
- **MongoDB** — every contact inquiry is saved to MongoDB (`Contact`
  collection) **before** attempting to send email, so no lead is ever lost
  even if EmailJS is down or misconfigured.
- **CORS** added to the Express app so the Vite dev server (port 5173) can
  call the API (port 5000) during development.
- API contract: `POST /api/contact`, `GET /api/health`. Submitting the
  contact form saves it to MongoDB and sends a **single** email via EmailJS
  to the inbox configured in your EmailJS template (name, email, phone,
  college, message all passed through as template variables). The template's
  "Reply To" field is set to `{{from_email}}` so you can hit Reply and it
  goes straight to the student. There is no separate confirmation email sent
  to the student, and no brochure-request flow.

**Design & UX**
- Rebranded to **Somnium Labs** with a dark starfield/nebula hero and an
  orbit-motif logo.
- **3D hero** — the terminal panel and floating skill badges sit at different
  depths (`translateZ`) inside a `perspective` wrapper, and tilt in response
  to mouse movement (`Hero.jsx`, `handleMouseMove`).
- "Download Brochure" button and the entire "Request Brochure" flow have
  been removed (hero button, About section button, `BrochureModal`, and the
  backend model/route/controller). The About section now links to Courses instead.
- **Course detail modal** — clicking "Learn More" on a course card now opens
  a modal with duration, mode, level, prerequisites, certificate info, and a
  full curriculum breakdown, instead of jumping straight to the contact form.
  An "Enroll / Ask a Question" button inside the modal still routes to the
  Contact form with a prefilled message.
- **How It Works** roadmap — a 4-step visual path (Pick a Track → Learn by
  Building → Get Reviewed → Go Job-Ready) so students know what to expect.
- **Student testimonials** section (placeholder profiles — swap in real
  alumni stories before launch).
- **FAQ accordion** answering the questions students actually ask (prior
  experience needed, live vs recorded, certificates, placement help, missed
  classes, switching tracks).
- **Floating WhatsApp-style chat bubble** for low-friction student outreach
  (placeholder number — see Customizing below).

## Prerequisites

- Node.js 18+
- A MongoDB instance — either:
  - **Local MongoDB** (`mongodb://127.0.0.1:27017/training_company`), or
  - **MongoDB Atlas** free tier (recommended if you don't want to install MongoDB locally)
- A free **EmailJS** account (https://www.emailjs.com) — used to send the
  contact form email without needing SMTP credentials or a Gmail App Password.

## Getting started

### 1. Set up EmailJS (one-time)

1. Sign up at https://www.emailjs.com.
2. **Email Services** → Add New Service → connect your Gmail (or another
   provider) — this is a normal login popup, not an App Password.
3. **Email Templates** → Create New Template. Use these variable names in
   your template body so they match what the server sends:
   `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{college}}`, `{{message}}`.
   Set the template's **To email** to the inbox you want submissions
   delivered to, and **Reply To** to `{{from_email}}` so you can hit Reply
   and it goes straight to the student.
4. **Account** → General → copy your **Public Key**.
5. **Account** → Security → copy your **Private Key** (required so EmailJS
   accepts requests coming from a server instead of a browser).

### 2. Backend (`/server`)

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/training_company
COMPANY_NAME=Somnium Labs
EMAILJS_SERVICE_ID=service_xxxxxxx
EMAILJS_TEMPLATE_ID=template_xxxxxxx
EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
EMAILJS_PRIVATE_KEY=xxxxxxxxxxxxxxxx
```

Run it:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```

You should see:

```
✅ MongoDB connected: 127.0.0.1/training_company
🚀 Server running at http://localhost:5000
✅ EmailJS environment variables are set. (They will be validated on first real submission.)
```

Note: unlike the old SMTP setup, EmailJS credentials aren't verified with a
live connection at startup (their API has no "check credentials" endpoint) —
you'll find out if something's wrong the first time you actually submit the
form, via the server log (`Error sending contact email via EmailJS: ...`).

### 3. Frontend (`/client`)

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Visit **http://localhost:5173**. The Vite dev server proxies any `/api/*`
request to `http://localhost:5000` (see `vite.config.js`), so the React app
can call `fetch('/api/contact')` without hardcoding a host.

### 4. Production build

```bash
cd client
npm run build        # outputs client/dist
cd ../server
NODE_ENV=production npm start
```

With `NODE_ENV=production`, the Express server serves the built React app
directly from `client/dist` on the same port as the API — no separate
frontend server needed.

## API Endpoints

| Method | Route          | Body                                    | Behavior                                                              |
|--------|----------------|-------------------------------------------|--------------------------------------------------------------------------|
| POST   | `/api/contact`  | `name, email, phone, college, message`   | Validates → saves to MongoDB → sends one email via EmailJS |
| GET    | `/api/health`   | —                                          | Health check                                                             |

The contact endpoint is rate-limited (20 requests / 15 min per IP). Validation
runs on both the client (instant feedback) and the server (`express-validator`,
authoritative). If MongoDB is unreachable, it returns a clear `500` before
ever attempting to send email. If MongoDB succeeds but the email fails, the
submission is still saved — the response tells the user their message was
saved and the team will follow up manually.

## Customizing

- **Branding/colors:** `client/src/index.css`, `:root` block (`--color-indigo`,
  `--color-violet`, `--color-sky`, `--space-bg-1`, `--space-bg-2`, etc.)
- **Copy:** each section's text lives directly in its component under
  `client/src/components/`.
- **Course curriculum:** edit the `COURSES` array in `Courses.jsx` — the
  duration, level, prerequisites, and curriculum list all feed the Learn More modal.
- **WhatsApp chat bubble:** update `WHATSAPP_NUMBER` in `ChatBubble.jsx` —
  it currently points to a placeholder number.
- **Testimonials:** replace the placeholder entries in `Testimonials.jsx`
  with real alumni stories before launch (there's a disclaimer note under the
  cards flagging them as illustrative).
- **Real photography:** swap the placeholder SVGs in `client/public/` for
  real photos of students/trainers when available.

## Production notes

- Review the relaxed `helmet()` Content-Security-Policy in `server.js` before
  deploying publicly.
- Add HTTPS termination (e.g. Nginx reverse proxy) and a process manager
  (PM2) in front of the Node process.
- Consider adding an admin view (or a simple authenticated route) to read
  back the `Contact` collection instead of relying on email alone.
# somnium-labs
