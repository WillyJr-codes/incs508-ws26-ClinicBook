# ClinicBook prototype (M1)

A clickable prototype of ClinicBook, the booking system of the University Health Center. It shows the 15 requirements of the SRS (`../SRS.md`) with sample data. Nothing is stored and nothing is sent: the browser holds the whole state and a reload starts again from the seed data.

The SRS has 15 requirements, R01 to R15. Each one is listed in `app/src/trace/requirements.ts`, and the table at the end of this file is generated from that list. To cut the list down, edit `trace/requirements.ts` only: the Requirements screen, the guided tour entries that name IDs and the table follow from it.

## Open it

Double-click `index.html` in this folder. It is one file that runs offline in a current Chrome, Edge, Firefox or Safari, on a PC or a phone. No server and no install are needed.

The dark bar at the top holds the demo tools. It is not part of the product.

## Build and test

Everything runs from `app/`.

```
cd app
npm install        first time only
npm run dev        live preview while editing
npm test           rule tests (vitest), including the traceability test
npm run build      type check, then writes ../index.html
node scripts/walkthrough.mjs   walks the tour in Chromium at PC and phone size (path as argument)
```

`index.html` is the only build output that is committed. Rebuild it with every source change.

After you edit `trace/requirements.ts`, refresh the table below with `node scripts/trace-table.mjs` (run in `app/`). `--print` shows the table without writing it.

## Sample users

The login page lists these people and shows what the university login would hand over: user ID, name, email and status.

| User | Role | What is special |
|---|---|---|
| Lena Hoffmann (`p-lena`) | Student | Booking on Tue 1 Dec 09:00, inside the change cutoff. Booking on Fri 4 Dec 09:30, outside it. A counseling booking next week. |
| Jonas Weber (`p-jonas`) | Employee | No bookings. Use for booking from scratch. |
| Nils Otto (`p-nils`) | Student | 3 no-shows in the last 90 days, so online booking is blocked. |
| Jana Novak (`r-jana`) | Reception | Day schedule of all clinicians, booking for patients, no-shows. |
| Dr. Miriam Kessler (`u-kessler`) | Clinician | MediDesk block from 12:00 on Wed 2 Dec. |
| Dr. Samir Haddad, UHC nurse, Ms. Eva Lindgren | Clinicians | Other lanes of the schedule. |

The simulated clock starts on Monday 30 November 2026, 10:20.

## Demo tools

| Tool | What it does |
|---|---|
| Simulated time, +15 min, +1 hour, +1 day | Moves the clock. Lead time, cutoff, reminders, no-show wait, blocks and the idle logout all depend on time. Moving the clock sends due reminders. Every step is at least 15 minutes without activity, so it ends the session (R56): sign in again to go on. |
| Another user takes this time | When on, the next booking or change of a time is refused as if someone else booked it first (R04, R08). |
| Logs | Outbox with the full message text, MediDesk log and Audit log. |
| Requirements | All 15 requirements, filtered by level, with a Show me jump for each. Works without a login. |
| Tour | One guided path per feature. A small card walks through steps and names the requirements each step shows. |
| Switch user | Signs in as any sample person without the login page. |
| Reset | Back to the seed data. |

On a phone the bar collapses its actions into one menu.

## Demo script

Start from a fresh page or press Reset. Each walk can also be followed with the Tour.

### F1 View slots and book (R01 to R05)

1. Open the page logged out. Every page shows the login (R01).
2. Sign in as Jonas Weber. The booking screen shows the four visit types (R02). Choose a type and open a day: the free times for that type and day appear (R03).
3. Switch on Another user takes this time, then book a time. The booking is refused and the time disappears (R04).
4. Switch it off and book a time. The time is reserved for Jonas, leaves the list for every other user and appears under Appointments (R05).

### F2 Change or cancel (R06 to R08)

1. Sign in as Lena Hoffmann and open Appointments. Cancel the Friday booking. The Tuesday 09:00 booking is inside the cutoff and offers no cancel or change (R06).
2. Change a booking. The type is fixed and only valid times are offered (R07).
3. Switch on Another user takes this time and change a booking. It is refused and the original stays (R08).

### F3 Reminders (R09, R10)

1. Sign in as Lena Hoffmann. Press +1 day three times, to Thursday 10:20. Open Logs: the reminder for Friday 09:30 is in the Outbox (R09).
2. Read the text: it has date, time and clinician. A reminder for a counseling booking names no visit type (R10).

### F4 Schedules (R11 to R13)

1. Sign in as Jana Novak. The Schedule shows today with one lane per clinician (R11).
2. Find the lane named Confidential. Counseling appointments show neither type nor clinician there (R13).
3. Switch user to Dr. Miriam Kessler. My schedule shows only her appointments (R12).

### F5 No-shows (R14, R15)

1. Sign in as Jana Novak. Open an appointment of today that is booked. Only reception can record attended or no-show. The no-show button is off until 15 minutes after the start: press +1 hour, sign in as Jana again, and the button for the 10:30 appointment is on (R14).
2. Switch user to Nils Otto. The booking screen shows the end date of the block and the way through reception (R15).

## Limits

- The prototype is a simulation. The university login, the messaging service and MediDesk are stand-ins that you can inspect in Logs.
- The reception phone number and opening hours are not set in the SRS (Appendix C, items 1 and 4). The prototype shows a placeholder and marks it as sample text.
- Appointment start times follow a grid (every 15 or 30 minutes, hourly for counseling). The SRS does not set the grid, so it is a prototype choice.
- Production constraints (performance, encryption, hosting, availability, backups, GDPR and others) and the requirements cut from the SRS are in `../../docs/production-constraints.md`. The prototype does not show them.
- The Tour card sits at the top on a phone and in a bottom corner on a PC, so that it does not cover the booking button. Use Move to switch sides, or Collapse to shrink it.

## Traceability table

Generated from `app/src/trace/requirements.ts` by `node scripts/trace-table.mjs`. Do not edit by hand.

<!-- trace:start -->
| ID | Feature | Level | Where | Show me | Requirement and how to see it |
|---|---|---|---|---|---|
| R01 | F1 | Implemented | App, Login | `#/book` as logged out | Only logged-in students and employees book. Every route shows the login page until a user signs in. |
| R02 | F1 | Implemented | config.types, Booking | `#/book` as p-jonas | Four appointment types. The four type cards show name and length. |
| R03 | F1 | Implemented | freeSlots, Booking | `#/book` as p-jonas | Free slots for a type and date. Pick a type and a day; the free times appear. |
| R04 | F1 | Implemented | book, runOnSlot | `#/book` as p-jonas | Reject a slot taken a moment ago. Arm "another user takes this time", then book. The booking is refused. |
| R05 | F1 | Implemented | book, Booking | `#/book` as p-jonas | Reserve the selected free slot. Book any free time; it leaves the list for every other user and appears under Appointments. |
| R06 | F2 | Implemented | cancel, Appointments | `#/appointments` as p-lena | Cancel online until the cutoff. Cancel the Friday booking. |
| R07 | F2 | Implemented | change, Appointments | `#/appointments` as p-lena | Change online until the cutoff. Change the Friday booking. |
| R08 | F2 | Implemented | change, runOnSlot | `#/appointments` as p-lena | Keep the original when the new slot fails. Arm "another user takes this time", then change. The original stays. |
| R09 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder 24 hours before. Press +1 day three times. The reminder for Friday 09:30 appears in the Outbox. |
| R10 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder content, no type if confidential. Open a reminder in the Outbox: date, time and clinician, and no type for counseling. |
| R11 | F4 | Implemented | scheduleFor, ReceptionSchedule | `#/schedule` as r-jana | All clinicians for a day. One lane per clinician on the chosen day. |
| R12 | F4 | Implemented | scheduleFor | `#/my-schedule` as u-kessler | Clinician sees only own appointments. Dr. Kessler sees none of Dr. Haddad's appointments. |
| R13 | F4 | Implemented | scheduleFor | `#/schedule` as r-jana | Confidential in place of type and clinician. A counseling row shows the word Confidential in both fields. |
| R14 | F5 | Implemented | recordAttended, recordNoShow | `#/schedule` as r-jana | Only reception records attendance. Record attended or no-show in the side card. |
| R15 | F5 | Implemented | blockedUntil, config.noShowLimit | `#/book` as p-nils | Block after 3 no-shows in 90 days. Nils has 3 no-shows and cannot book online for 30 days. |
<!-- trace:end -->
