# RideBack v12 — Carpooling for everyday India

Trilingual (English / हिन्दी / Hinglish) · Light + Dark theme · Verified IDs with blue tick · Two-way reviews · Mobile OTP · Live trip tracking + SOS · Push notifications · Report/Block · 30-minute cancellation policy.

## Run (inside this folder)
1. `npm install`  (package.json MUST be the v8 one — it adds the web-push dependency)
2. `npm start`
3. Open http://localhost:5000 — keep the window open.

## Registration OTP (email + mobile)
Creating an account is now two steps: fill the form → a 6-digit OTP is sent to BOTH the email and the mobile number → enter it → account is created (10-minute expiry, max 5 attempts). Channels switch on automatically when keys are set: FAST2SMS_API_KEY for SMS, SMTP_USER/SMTP_PASS (Gmail App Password) for email. With no keys the app runs in demo mode and shows the OTP on screen.

## Permanent database (MongoDB)
Set MONGODB_URI and all data is stored in MongoDB Atlas (database name: rideback) — nothing is lost on restart/redeploy. Without it, the local file database is used. Full deployment guide: HOSTING.md

## Separate driver & passenger accounts (strict roles)
An account is either a Driver or a Passenger — chosen at registration and enforced by the server:
- Driver accounts: see only the Driver Dashboard. Bookings received on their rides appear inside the Driver Dashboard under each ride (passenger name, mobile number, seats, amount). Drivers have NO "My Bookings" menu and cannot book rides.
- Passenger accounts: see only My Bookings (rides they booked). Passengers cannot publish rides or open the Driver Dashboard.

## Mobile OTP — login & forgot password
The sign-in page stays clean: it shows just two links — "Login with Mobile OTP" and "Forgot password?". Each opens its own separate page with the OTP flow (6-digit OTP, 5-minute expiry, 5 attempts, 60-second resend gap) (6-digit OTP, 5-minute expiry, 5 attempts, 60-second resend gap).
SMS provider: add `FAST2SMS_API_KEY=your_key` in a `.env` file for real SMS via Fast2SMS. Without a key the app runs in DEMO mode and shows the OTP on screen — fine for testing, never for a public launch.

## Payments — cash by design
RideBack only connects drivers and passengers. Payment is cash/UPI directly between them; the app never touches money.

## Live tracking + SOS
Driver presses "Start trip & share location" (browser asks for location permission — the driver's phone browser/app must allow it). Booked passengers open "Track live location" from My Bookings and see the driver moving on the map in real time. Only the driver and booked passengers can see the location. The SOS button (in the tracking window) alerts the trip participants + admin instantly, saves the rider's emergency contact (set it on the Verification page) and shows one-tap call links for the emergency contact and 112.

## Push notifications
Tap the 🔔 bell in the header and Allow. Users get a phone notification when: a new ride is published, a driver receives a booking, and a trip starts/ends. (On iPhone: install the site to the home screen first, then tap the bell.)

## Cancellation policy
Free cancellation up to 30 minutes before departure. Inside 30 minutes cancellation is closed (the passenger is asked to contact the driver) — so no driver travels with a last-minute empty car.

## Report / Block
Every ride card and booking has a Report button (reason + details). The admin (account with admin@rideback.in) sees Reports and SOS alerts in the Admin page and can Block / Unblock users. Blocked users cannot sign in, book or publish.

## Hosting note
Deploy on Render (Build: npm install, Start: npm start). Data lives in data/db.json — free hosting disks can reset on restart, so connect a permanent database + private storage before a public launch.
