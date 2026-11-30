# Diwan for iPhone

The staff-facing Diwan app: sign in with your civil ID, Theqa, Apple, Google or phone, then book a meeting room in four guided steps. Arabic first, with English one tap away on every screen. Design: Omani green (#0a786b, #187373) and gold (#d0b26c) with geometric patterns, from the Diwan design canvas; Satoshi for English and Noto Sans Arabic for Arabic, both self-hosted. Sized for iPhone (393 x 852 pt, safe areas respected).

Demo build: no server, all data is sample data kept in the browser. Service numbers, names and rooms are fictional.

## Signing in

- **THEQA (national single sign-on)**: Oman's national digital identity, laid out like the gov.om sign-in card (fingerprint tile, NEW badge, "Secured by your national digital identity"). Approve on your phone in one of two ways:
  - **QR code**: scan the code shown in Diwan with the Theqa app, check the match number, enter the Theqa PIN
  - **Push request**: enter the civil ID number; a Theqa notification drops in, check the match number and approve
- **Sign in with PKI instead** (fallback, as on gov.om): PKI is Oman's earlier national e-authentication. Either the certificate on the civil ID card chip (tap the card, NFC) or Mobile PKI on the SIM (approve with the PKI PIN)
- **Tap your civil ID (NFC)**: an iOS-style "Ready to scan" sheet with the card, NFC waves, a reading ring and a tick
- **Service number and Face ID**
- Every method ends on **Access granted**: who you are, how you signed in, your role and permissions

All sign-in methods are simulated in this demo; real Theqa, PKI and NFC integrations need approvals and credentials from the national providers.

## Rooms, importance and private meetings

- **Room types in Omani terms**, each with a top-down layout drawing, seats, number of tables and size in m²: **Sablah** (سبلة, the traditional Omani gathering hall, seating along the walls), **Majlis** (مجلس, sofas around a low table), **Boardroom** (قاعة اجتماعات), **Briefing room** (قاعة إيجاز, rows facing a screen) and **Focus room** (حجرة صغيرة)
- **Importance**: one to three stars, Routine (teal), Important (gold) or Critical (maroon); the colour carries through bookings, the timeline and the ticket
- **Private meetings**: marked Restricted in deep maroon with a lock; title and attendees are hidden everywhere (door panel included) and revealed only with Face ID; rooms holding someone else's private meeting show "Private meeting · until …"

## The booking flow

1. **Sign in**: any method above
2. **Home**: one large "Book a meeting room" button, plus one-tap "Now · 30 min" and "Now · 1 hour"
3. **When**: day, how long, start time
4. **Who and what**: number of people, and what the room needs (screen, video call, whiteboard, secure room, step-free access, conference phone)
5. **Pick a room**: only rooms that are free and fit, best match first (rooms named after Omani places: Nizwa, Sohar, Sur, Salalah, Musandam, Al Jabal Al Akhdar, Bahla, Ibra)
6. **Confirm**: title, importance (stars), private or not, Omani coffee and dates, water, invites
7. **Walk in**: a ticket with a QR code to scan at the door and a 4-digit code for the door panel, plus directions from the lift to the room

## Everyday use (beyond the guided booking)

- **Home, "Right now"**: your current or next booking pinned at the top, quick actions (Find a room, Find a desk, Scan QR), today's timeline, rooms free now
- **Rooms**: date, start and duration, Filters (minimum seats, equipment), live list; tap a room for a quick booking sheet with title, attendees, Private and Repeat (once, weekdays, weekly)
- **Desks**: your desk today, Headquarters and Annex floors with free-desk counts, a desk map per floor; book morning, afternoon or all day (one desk per person at a time)
- **Booking details**: check in, extend by 15, 30 or 60 minutes (shows the original end), directions, edit, cancel
- **My bookings**: Upcoming, Pending (rooms of 20+ seats need approval) and Past
- **Alerts**: confirmations, approvals, check-ins, extensions and cancellations, with an unread count on the tab
- **Profile** (tap your avatar): English or Arabic, Western or Arabic-Indic numerals

## Demo videos

- `demo/diwan-signin-book-ar.mp4`: Arabic. Civil ID tap with the NFC animation, booking (room types, a private meeting in progress, Critical importance, private), the maroon ticket with its QR code, then switching to English (56 s)
- `demo/diwan-theqa-en.mp4`: English. THEQA by QR and by push with the drop-down notification, then revealing a private meeting with Face ID (46 s)

## Run it

Any static server:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

On an iPhone, open the link in Safari, then Share → Add to Home Screen: it opens full screen like an installed app. On an iPad or laptop it shows inside an iPhone frame, with a step-by-step guide beside it.

## Deploy

Netlify: import this repo. `netlify.toml` publishes the folder as is, no build step.

## Credits

Satoshi by Indian Type Foundry, from Fontshare, self-hosted under the ITF Free Font License. Noto Sans Arabic, SIL Open Font License 1.1 (`fonts/NotoSansArabic-OFL.txt`). Pattern tiles from the Diwan design canvas (`img/`).
