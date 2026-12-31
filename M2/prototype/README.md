# ClinicBook prototype (M2)

A clickable prototype of ClinicBook, the booking system of the University Health Center. It shows the 20 active requirements of the SRS (`../SRS.md`) with sample data. Nothing is stored and nothing is sent: the browser holds the whole state and a reload starts again from the seed data.

The SRS has 20 active requirements: R01 to R13 and R16 to R22. R14 and R15 belonged to F5, which the team deleted in Milestone 2, so the prototype no longer records no-shows or blocks online booking. Each active requirement is listed in `app/src/trace/requirements.ts`, and the table at the end of this file is generated from that list. The Requirements screen and the guided tour read the same list. The traceability test fails when the list and the SRS disagree.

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
| Jana Novak (`r-jana`) | Reception | Day schedule of all clinicians, booking for patients, cancel and change of any booking. |
| Dr. Miriam Kessler (`u-kessler`) | Clinician | MediDesk block from 12:00 on Wed 2 Dec. |
| Dr. Samir Haddad, Anna Berger (nurse), Eva Lindgren (psychologist) | Clinicians | Other lanes of the schedule. |

The simulated clock starts on Monday 30 November 2026, 10:20.

## Demo tools

| Tool | What it does |
|---|---|
| Simulated time, +15 min, +1 hour, +1 day | Moves the clock. Lead time, cutoff, reminders and the idle logout all depend on time. Moving the clock sends due reminders. Every step is at least 15 minutes without activity, so it ends the session: sign in again to go on. |
| Another user takes this time | When on, the next booking or change of a time is refused as if someone else booked it first (R04, R08). |
| Logs | Outbox with the full message text, MediDesk log and Audit log. |
| Requirements | All 20 active requirements, filtered by level, with a Show me jump for each. Works without a login. |
| Tour | One guided path per feature. A small card walks through steps and names the requirements each step shows. |
| Switch user | Signs in as any sample person without the login page. |
| Reset | Back to the seed data. |

On a phone the bar collapses its actions into one menu.

## Demo script

Start from a fresh page or press Reset. Each walk can also be followed with the Tour.

### F1 View slots and book (R01 to R05, R21)

1. Open the page logged out. Every page shows the login (R01).
2. Sign in as Jonas Weber. The booking screen shows the four visit types (R02). Choose a type and open a day: the free times for that type and day appear (R03).
3. Switch on Another user takes this time, then book a time. The booking is refused and the time disappears (R04).
4. Switch it off and book a time. The time is reserved for Jonas, leaves the list for every other user and appears under Appointments (R05).
5. Book a counseling time and open Logs. The confirmation in the Outbox names no visit type (R21).

### F2 Change or cancel (R06 to R08, R22)

1. Sign in as Lena Hoffmann and open Appointments. Cancel the Friday booking. The Tuesday 09:00 booking is inside the cutoff and offers no cancel or change (R06).
2. Change a booking. The type is fixed and only valid times are offered (R07).
3. Switch on Another user takes this time and change a booking. It is refused and the original stays (R08).
4. Cancel the counseling booking on Tuesday 8 December and open Logs. The confirmation in the Outbox names no visit type (R22).

### F3 Reminders (R09, R10)

1. Sign in as Lena Hoffmann. Press +1 day three times, to Thursday 10:20. Open Logs: the reminder for Friday 09:30 is in the Outbox (R09).
2. Read the text: it has date, time and clinician. A reminder for a counseling booking names no visit type (R10).

### F4 Schedules (R11 to R13)

1. Sign in as Jana Novak. The Schedule shows today with one lane per clinician (R11).
2. Find the lane named Confidential. Counseling appointments show neither type nor clinician there (R13).
3. Switch user to Dr. Miriam Kessler. My schedule shows only her appointments (R12).

### F6 Reception booking (R16 to R20)

1. Sign in as Jana Novak and open Book for patient. Type a name or an ID such as `p-lena`: the matching patients appear (R16).
2. Pick Lena and book a free time. Every visit type is offered, counseling included (R17).
3. Open the Schedule. Open the 11:30 booking with Dr. Kessler today and cancel it, although it is inside the 24-hour cutoff (R18).
4. Open the 10:30 booking with Dr. Haddad today, choose Change time and pick a free time of the same type (R19).
5. Cancel the 11:00 counseling booking today and open Logs. The confirmation in the Outbox names no visit type (R20).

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
| R21 | F1 | Simulated | book, makeMessage, outbox | `#/book` as p-jonas | Confirm an online booking, no type if confidential. Book a counseling time, then open Logs. The confirmation in the Outbox names no type. |
| R06 | F2 | Implemented | cancel, Appointments | `#/appointments` as p-lena | Cancel online until the cutoff. Cancel the Friday booking. |
| R07 | F2 | Implemented | change, Appointments | `#/appointments` as p-lena | Change online until the cutoff. Change the Friday booking. |
| R08 | F2 | Implemented | change, runOnSlot | `#/appointments` as p-lena | Keep the original when the new slot fails. Arm "another user takes this time", then change. The original stays. |
| R22 | F2 | Simulated | makeMessage, outbox | `#/appointments` as p-lena | Confirm own cancel or change, no type if confidential. Cancel the counseling booking on Tuesday 8 December, then open Logs. The confirmation in the Outbox names no type. |
| R09 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder 24 hours before. Press +1 day three times. The reminder for Friday 09:30 appears in the Outbox. |
| R10 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder content, no type if confidential. Open a reminder in the Outbox: date, time and clinician, and no type for counseling. |
| R11 | F4 | Implemented | scheduleFor, ReceptionSchedule | `#/schedule` as r-jana | All clinicians for a day. One lane per clinician on the chosen day. |
| R12 | F4 | Implemented | scheduleFor | `#/my-schedule` as u-kessler | Clinician sees only own appointments. Dr. Kessler sees none of Dr. Haddad's appointments. |
| R13 | F4 | Implemented | scheduleFor | `#/schedule` as r-jana | Confidential in place of type and clinician. A counseling row shows the word Confidential in both fields. |
| R16 | F6 | Implemented | BookForPatient | `#/book-for` as r-jana | Reception finds a patient by name or ID. Type a name or an ID such as p-lena; the matching patients appear. |
| R17 | F6 | Implemented | book, BookForPatient | `#/book-for` as r-jana | Reception books any type for a patient. Pick Lena and book a free time. Counseling is offered too. |
| R18 | F6 | Implemented | cancel, AppointmentCard | `#/schedule` as r-jana | Reception cancels at any time. Open the 11:30 booking with Dr. Kessler today and cancel it, inside the 24 hours. |
| R19 | F6 | Implemented | change, ReceptionChange | `#/schedule` as r-jana | Reception changes at any time. Open the 10:30 booking with Dr. Haddad today, choose Change time and pick a free time of the same type. |
| R20 | F6 | Simulated | record, makeMessage, outbox | `#/schedule` as r-jana | Confirm reception actions, no type if confidential. Cancel the 11:00 counseling booking today, then open Logs. The Outbox has a confirmation with no type. |
<!-- trace:end -->
