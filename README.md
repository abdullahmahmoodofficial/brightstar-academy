# BrightStar Academy & Coaching Center

Website **#17 of the 100 Websites Challenge** — a complete, professional
website for an academy and coaching center in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page academy website for **BrightStar Academy & Coaching Center**:

- **Home** (`index.html`) — hero with small classes, weekly tests and
  three daily batches, why the academy, popular courses, testimonials
- **Courses** (`courses.html`) — 7 courses with monthly fees in Rs.:
  Matric Science Rs. 4,500, FSc Pre-Medical Rs. 6,000, FSc
  Pre-Engineering Rs. 6,000, ICS Computer Science Rs. 5,500, MDCAT &
  ECAT Entry Test Prep Rs. 8,000, English Language & IELTS Rs. 5,000,
  Computer & IT Skills Rs. 3,500 — with a filter by category
  (All / School / College / Entry Test / Language & Skills)
- **Timetable** (`timetable.html`) — full class timetable for three
  batches (Morning 8–11 AM, Afternoon 3–6 PM, Evening 6–8 PM),
  Monday to Saturday, with weekly tests every Saturday
- **Admissions** (`admissions.html`) — three clear steps: pick level &
  course, choose batch & start date, then confirm. The fee estimate
  updates live (monthly fee, sibling 10% off, 3-month term 5% off,
  Rs. 1,000 admission fee); a confirmed application gets a reference
  like `BS-XXXXXX` and a one-tap WhatsApp confirmation to the academy
- **About** (`about.html`) — Sir Usman Tariq (Mathematics, Head
  Teacher), Miss Ayesha Khan (English & IELTS), Sir Hamza Ali
  (Physics & Chemistry), Miss Hira Shah (Biology & MDCAT Prep); fee
  plans — Monthly, Term Saver 5% off, Annual 10% off; testimonials
  (4.9★ from 700+ parents) and FAQs
- **Contact** (`contact.html`) — 2nd Floor, Plaza 14, Main Boulevard,
  Johar Town, Lahore. Mon–Thu & Sat 8:00 AM – 8:00 PM, Fri 8:00 AM –
  1:00 PM and 3:00 PM – 8:00 PM, Sun closed. Phone 0300 765 4321,
  admissions@brightstaracademy.pk, Google Maps directions, and a
  message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── courses.html          # Courses & fees, with category filter
├── timetable.html        # Batch timetables (morning/afternoon/evening)
├── admissions.html       # Admission steps, live fee, reference + WhatsApp
├── about.html            # Teachers, fee plans, testimonials, FAQs
├── contact.html          # Hours, location, phone, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, tabs, filter, admission
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — teacher at whiteboard, student hand up
│       ├── img-02.jpg    # About — students studying together
│       ├── img-03.jpg    # About — teacher explaining a lesson
│       ├── img-04.jpg    # About / visit — students in modern classroom
│       ├── img-05.jpg    # Timetable banner — teacher at whiteboard
│       ├── img-06.jpg    # Testimonial — student at a computer
│       ├── img-07.jpg    # Teacher card — lesson at whiteboard
│       └── img-08.jpg    # Teacher card — students in computer lab
├── README.md
└── .gitignore
```

## Notes

- Admissions are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Academy name, teachers, fees, hours and contact details are
  placeholders invented for this challenge episode — please update them
  here if the academy changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #17 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
