# ClinicBook prototype (M1)

A clickable prototype of ClinicBook, the booking system of the University Health Center. It shows the behavior of the SRS (`../SRS.md`) with sample data. Nothing is stored and nothing is sent: the browser holds the whole state and a reload starts again from the seed data.

The SRS has 67 requirements, R01 to R67. Each one is listed in `app/src/trace/requirements.ts`, and the table at the end of this file is generated from that list. To cut the list down, edit `trace/requirements.ts` only: the Requirements screen, the guided tour entries that name IDs and the table follow from it.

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

The login page lists these people and shows what the university login would hand over: user ID, name, email and status (R44).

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
| Another user takes this time | When on, the next booking or change of a time is refused as if someone else booked it first (R09, R17). |
| Logs | Outbox with the full message text, MediDesk log and Audit log. |
| Requirements | All 67 requirements, filtered by level, with a Show me jump for each. Works without a login. |
| Tour | One guided path per feature. A small card walks through steps and names the requirements each step shows. |
| Switch user | Signs in as any sample person without the login page. |
| Reset | Back to the seed data. |

On a phone the bar collapses its actions into one menu.

## Demo script

Start from a fresh page or press Reset. Each walk can also be followed with the Tour.

### F1 View slots and book (R01 to R12)

1. Open the page logged out. Every page shows the login (R01). The login page lists the sample users (R44).
2. Sign in as Jonas Weber. The booking screen shows the four visit types (R02, R03), the emergency notice (R54) and the first open day with free times (R04).
3. Choose a type, open another day and use the clinician filter (R05). Look for Friday after 13:00 and the weekend: they are marked closed (R06). The timetable ends 14 days out (R07). Times less than an hour ahead are missing (R08). Wednesday 2 Dec afternoon has no time with Dr. Kessler (R47).
4. Switch on Another user takes this time, then book a time. The booking is refused and the time disappears (R09).
5. Switch it off and book a time. The card shows date, time and clinician (R10). Open Logs: the Outbox holds the confirmation (R11) and the MediDesk log holds the booking (R45). Book a counseling session too and check that its message names no visit type (R11).
6. Switch user to Jana Novak and open Book for patient. Find Jonas and book him a time under the same rules (R12).

### F2 Change or cancel (R13 to R23)

1. Sign in as Lena Hoffmann and open Appointments. Her three upcoming bookings are listed, and only hers (R13, R20).
2. The Tuesday 09:00 booking is inside the cutoff. It offers no cancel or change and shows the reception contact (R19).
3. Cancel the Friday booking (R14). Open Logs for the confirmation (R23). Sign in as Jonas: the freed time is bookable at once (R18).
4. As Lena, change the counseling or another booking (R15). The type is fixed and only valid times are offered (R16).
5. Switch on Another user takes this time and change a booking. It is refused and the original stays (R17).
6. Sign in as Jana Novak. In the schedule, open the Tuesday booking of Lena and cancel or change it, even though it is inside the cutoff (R21, R22).

### F3 Reminders (R24, R25, R49, R50)

1. Sign in as Lena Hoffmann and open Reminders. Email is the default (R49).
2. Choose SMS and save without a number. An inline error asks for one (R50). Enter a number and save.
3. Press +1 day three times, to Thursday 10:20. Open Logs: the reminder for Friday 09:30 is in the Outbox, on SMS (R24). The Tuesday reminder went out before the demo starts.
4. Read the text: it has date, time and clinician. A reminder for a counseling booking names no visit type (R25).

### F4 Schedules (R26 to R33, R55)

1. Sign in as Jana Novak. The Schedule shows today with one lane per clinician (R26, R29). Each row has start, end, patient, type and status (R31).
2. Use the day picker. It goes back 7 days and forward to the end of the booking horizon (R32).
3. Find the lane named Confidential. Counseling appointments show neither type nor clinician there (R28, R33).
4. Switch user to Dr. Miriam Kessler. My schedule shows only her appointments, with full type detail (R27, R30).
5. Open Logs and the Audit log. Every view and change so far is listed with user and time (R55).

### F5 No-shows (R34 to R41)

1. Sign in as Jana Novak. Open an appointment of today that is booked. Only reception can record attended or no-show (R34).
2. The no-show button is off until 15 minutes after the start. Press +1 hour, sign in as Jana again, and the button for the 10:30 appointment is on. Record a no-show (R35).
3. Open Logs. The no-show notice is in the Outbox (R37) and the status is in the MediDesk log (R46).
4. Mark that no-show as attended. It is allowed until the end of the day (R36).
5. Switch user to Nils Otto. The booking screen shows the end date of the block and the way through reception (R38, R40).
6. Open Appointments. The count of no-shows in the last 90 days is at the top (R41). Counseling no-shows are part of this count but do not lead to a block (R39).

## Limits

- The prototype is a simulation. The university login, the messaging service and MediDesk are stand-ins that you can inspect in Logs.
- The reception phone number and opening hours are not set in the SRS (Appendix C, items 1 and 4). The prototype shows a placeholder and marks it as sample text.
- Appointment start times follow a grid (every 15 or 30 minutes, hourly for counseling). The SRS does not set the grid, so it is a prototype choice.
- Requirements marked Stated cannot be shown in a browser prototype: performance, encryption, hosting, availability, backups, usability and legal ones. The Requirements screen explains how the real system meets each.
- WCAG 2.1 AA (R61) is checked by hand in this prototype, not by a full audit.
- The Tour card sits at the top on a phone and in a bottom corner on a PC, so that it does not cover the booking button. Use Move to switch sides, or Collapse to shrink it.

## Traceability table

Generated from `app/src/trace/requirements.ts` by `node scripts/trace-table.mjs`. Do not edit by hand.

<!-- trace:start -->
| ID | Feature | Level | Where | Show me | Requirement and how to see it |
|---|---|---|---|---|---|
| R01 | F1 | Implemented | App, Login | `#/book` as logged out | Only logged-in students and employees book. Every route shows the login page until a user signs in. |
| R02 | F1 | Implemented | config.types, Booking | `#/book` as p-jonas | Four appointment types. The four type cards show name and length. |
| R03 | F1 | Implemented | config.types, Booking | `#/book` as p-jonas | Counseling bookable online. Pick the counseling card and book it like any other type. |
| R04 | F1 | Implemented | freeSlots, Booking | `#/book` as p-jonas | Free slots for a type and date. Pick a type and a day; the free times appear. |
| R05 | F1 | Implemented | freeSlots, Booking | `#/book` as p-jonas | Filter slots by clinician. Use the clinician filter above the open day. |
| R06 | F1 | Implemented | config.openingHours, bookableDays | `#/book` as p-jonas | Opening hours only. Friday after 13:00 and weekends are marked closed. |
| R07 | F1 | Implemented | config.horizonDays, bookableDays | `#/book` as p-jonas | Booking horizon of 14 days. The timetable ends 14 days from today. |
| R08 | F1 | Implemented | config.leadMinutes, freeSlots | `#/book` as p-jonas | Lead time of 60 minutes. Times less than 60 minutes ahead are not offered. Move the clock to see it. |
| R09 | F1 | Implemented | book, runOnSlot | `#/book` as p-jonas | Reject a slot taken a moment ago. Arm "another user takes this time", then book. The booking is refused. |
| R10 | F1 | Implemented | book, Booking | `#/book` as p-jonas | Show date, time and clinician after booking. Book any free time; the card shows all three. |
| R11 | F1 | Simulated | book, outbox | `#/book` as p-lena | Booking confirmation without the type for counseling. Book counseling, then open the Outbox in the log drawer. The message names no type. |
| R12 | F1 | Implemented | BookForPatient | `#/book-for` as r-jana | Reception books for a patient. Find the patient, then use the same timetable. |
| R13 | F2 | Implemented | upcoming, Appointments | `#/appointments` as p-lena | List of upcoming bookings. The Appointments screen lists them in date order. |
| R14 | F2 | Implemented | cancel, Appointments | `#/appointments` as p-lena | Cancel online until the cutoff. Cancel the Friday booking. |
| R15 | F2 | Implemented | change, Appointments | `#/appointments` as p-lena | Change online until the cutoff. Change the Friday booking. |
| R16 | F2 | Implemented | change, Booking | `#/appointments` as p-lena | Change keeps the type and the slot rules. In change mode the type is fixed and only valid times are offered. |
| R17 | F2 | Implemented | change, runOnSlot | `#/appointments` as p-lena | Keep the original when the new slot fails. Arm "another user takes this time", then change. The original stays. |
| R18 | F2 | Implemented | cancel, change, freeSlots | `#/book` as p-jonas | Freed slot is bookable at once. Cancel as Lena, then book the same time as Jonas. |
| R19 | F2 | Implemented | canModifyOnline, Appointments | `#/appointments` as p-lena | No online change after the cutoff. The Tuesday 09:00 booking shows the reception contact instead of the buttons. |
| R20 | F2 | Implemented | cancel, change | `#/appointments` as p-jonas | Patients touch only their own bookings. Jonas sees only his own list; the domain refuses any other ID. |
| R21 | F2 | Implemented | cancel, ReceptionSchedule | `#/schedule` as r-jana | Reception cancels any booking. Open a booking in the schedule and cancel it, also inside the cutoff. |
| R22 | F2 | Implemented | change, ReceptionChange | `#/schedule` as r-jana | Reception changes any booking. Open a booking in the schedule and choose Change. |
| R23 | F2 | Simulated | cancel, change, outbox | `#/appointments` as p-lena | Confirmation of cancel or change. Cancel a booking, then read the message in the Outbox. |
| R24 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder 24 hours before. Press +1 day three times. The reminder for Friday 09:30 appears in the Outbox. |
| R25 | F3 | Simulated | advance, outbox | `#/reminders` as p-lena | Reminder content, no type if confidential. Open a reminder in the Outbox: date, time and clinician, and no type for counseling. |
| R26 | F4 | Implemented | ReceptionSchedule | `#/schedule` as r-jana | Reception schedule view. The Schedule screen is the reception home. |
| R27 | F4 | Implemented | ClinicianSchedule | `#/my-schedule` as u-kessler | Clinicians view their own schedule. My schedule is the clinician home. |
| R28 | F4 | Implemented | scheduleFor | `#/schedule` as r-jana | Hide confidential details from reception. Counseling appointments sit in the lane named Confidential. |
| R29 | F4 | Implemented | scheduleFor, ReceptionSchedule | `#/schedule` as r-jana | All clinicians for a day. One lane per clinician on the chosen day. |
| R30 | F4 | Implemented | scheduleFor | `#/my-schedule` as u-kessler | Clinician sees only own appointments. Dr. Kessler sees none of Dr. Haddad's appointments. |
| R31 | F4 | Implemented | scheduleFor, ReceptionSchedule | `#/schedule` as r-jana | Fields of a schedule row. Each row shows start, end, patient, type and status. |
| R32 | F4 | Implemented | scheduleFor, ReceptionSchedule | `#/schedule` as r-jana | Choose the day. The day picker runs from 7 days back to the end of the horizon. |
| R33 | F4 | Implemented | scheduleFor | `#/schedule` as r-jana | Confidential in place of type and clinician. A counseling row shows the word Confidential in both fields. |
| R34 | F5 | Implemented | recordAttended, recordNoShow | `#/schedule` as r-jana | Only reception records attendance. Record attended or no-show in the side card. |
| R35 | F5 | Implemented | canRecordNoShow | `#/schedule` as r-jana | No-show only after 15 minutes. The no-show button stays off until 15 minutes after the start. Move the clock to enable it. |
| R36 | F5 | Implemented | canCorrectNoShow | `#/schedule` as r-jana | Correct a no-show until end of day. Open a no-show of today and mark it attended. |
| R37 | F5 | Simulated | recordNoShow, outbox | `#/schedule` as r-jana | No-show notice, no type if confidential. Record a no-show, then read the notice in the Outbox. |
| R38 | F5 | Implemented | blockedUntil, config.noShowLimit | `#/book` as p-nils | Block after 3 no-shows in 90 days. Nils has 3 no-shows and cannot book online for 30 days. |
| R39 | F5 | Implemented | noShowCount | `#/appointments` as p-nils | Counseling no-shows do not count. The count at the top of Appointments leaves out confidential no-shows. |
| R40 | F5 | Implemented | blockedUntil, Booking | `#/book` as p-nils | Blocked patient sees the end date. The booking screen shows the end of the block and the reception route. |
| R41 | F5 | Implemented | noShowCount, Appointments | `#/appointments` as p-nils | No-show count of the last 90 days. The count sits at the top of the bookings list. |
| R42 | IF | Implemented | Help | `#/help` as p-lena | Patient help. The Help screen covers booking, changing, canceling and reminders. |
| R43 | IF | Implemented | QuickGuide | `#/guide` as r-jana | Reception quick guide. One printable page for reception staff. |
| R44 | IF | Simulated | Login, World.users | `#/login` as logged out | Data from the university login. The login page lists sample users with ID, name, email and status. |
| R45 | IF | Simulated | book, medidesk | `#/book` as p-lena | Bookings sent to MediDesk. Book, change or cancel, then open the MediDesk log. |
| R46 | IF | Simulated | recordNoShow, medidesk | `#/schedule` as r-jana | No-show status sent to MediDesk. Record a no-show, then open the MediDesk log. |
| R47 | IF | Simulated | freeSlots, World.working, World.blocks | `#/book` as p-jonas | Only working time, not MediDesk blocks. Dr. Kessler is blocked from 12:00 on Wednesday 2 Dec; no time is offered with her then. |
| R48 | IF | Stated | none | Not in the prototype | No medical records stored. The prototype holds only appointment data. The real system keeps medical records in MediDesk. |
| R49 | IF | Implemented | setChannel, Reminders | `#/reminders` as p-lena | Email or SMS, email by default. The Reminders screen starts on email. |
| R50 | IF | Implemented | setChannel, Reminders | `#/reminders` as p-lena | Mobile number for SMS. Choose SMS without a number to see the inline error. |
| R51 | NF | Stated | none | Not in the prototype | Free-slot list within 2 seconds. Load tested on the real system at 200 users. A browser prototype has no server to measure. |
| R52 | NF | Stated | none | Not in the prototype | Booking result within 3 seconds. Load tested on the real system at peak. The prototype answers locally. |
| R53 | NF | Stated | none | Not in the prototype | Reminder sent within 5 minutes of due time. A scheduled job on the real system sends it. The prototype sends when the clock passes the time (R24). |
| R54 | NF | Implemented | Booking | `#/book` as p-jonas | Emergency notice on the booking screen. The notice sits under the title. |
| R55 | NF | Simulated | logView, World.audit | `#/schedule` as r-jana | Audit log of views and changes. Open the schedule, then read the Audit log in the log drawer. |
| R56 | NF | Implemented | AppProvider.tick, config.sessionMinutes | `#/book` as p-lena | Session ends after 15 idle minutes. Move the clock by 15 minutes without clicking in the product. The login page returns. |
| R57 | NF | Stated | none | Not in the prototype | Encrypted browser traffic. The real system serves only HTTPS. The prototype makes no network calls. |
| R58 | NF | Stated | none | Not in the prototype | Encrypted stored data. Encryption at rest is a property of the real database. The prototype stores nothing. |
| R59 | NF | Stated | none | Not in the prototype | Data stored in the EU. A hosting choice for the real system. The prototype has no hosting. |
| R60 | NF | Implemented | texts, formats | `#/book` as p-lena | German or English on every screen. Use the language switch in the rail or on the login page. |
| R61 | NF | Stated | none | Not in the prototype | WCAG 2.1 level AA. Checked by hand in this prototype (contrast, keyboard, focus, labels). A full audit belongs to the real system. |
| R62 | NF | Stated | none | Not in the prototype | Current Chrome, Edge, Firefox, Safari. Tested on the real system. The prototype uses plain web features that these browsers support. |
| R63 | NF | Stated | none | Not in the prototype | 99% monthly availability. An operations target of the real system. |
| R64 | NF | Stated | none | Not in the prototype | Daily backup. An operations task of the real system. |
| R65 | NF | Stated | none | Not in the prototype | First booking within 3 minutes. Measured in a usability test with first-time patients, not in the prototype. |
| R66 | NF | Stated | none | Not in the prototype | GDPR compliance. A legal duty of the real system. The prototype uses sample people only. |
| R67 | NF | Stated | none | Not in the prototype | Data protection review before go-live. A project gate before launch. |
<!-- trace:end -->
