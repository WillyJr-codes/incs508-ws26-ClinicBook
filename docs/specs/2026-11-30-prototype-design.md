# ClinicBook M1 prototype: design

Date: 2026-11-30. Author: Xart3mis, drafted with Claude Code. Status: waiting for the member's review.

This document says what the Milestone 1 prototype is, how it is built and how it shows each SRS requirement. `M1/SRS.md` stays the source for every rule and number. Where this document repeats a number, the SRS wins.

## 1. Goal and scope

The prototype is a clickable web app that demonstrates features F1 to F5 and lets a reviewer find, for each requirement, the place in the prototype that shows it.

- It traces all 67 requirements (R01 to R67). The assignment brief speaks of 15 requirements (R01 to R15). If the team cuts the SRS to 15, only the traceability file changes (section 7).
- It runs in the browser with sample data. The university login, MediDesk, the messaging service and the clock are simulated.
- It is one HTML file that opens offline with a double-click.
- The product screens are meant to be reused by the real app, so demo tools are kept apart from them.

Out of scope, as in the SRS: medical records, prescriptions, billing, video consultations and an administrator interface. No server, no real login and no real messages.

## 2. Stack and file layout

Agreed with the member on 2026-11-30: React 19, TypeScript, Vite, Tailwind CSS v4, Base UI, `vite-plugin-singlefile`, and for development only vitest and Playwright. No router library; a small hash router is enough and works from `file://`.

```
README.md
AI-USE.md
M1/
  SRS.md
  prototype/
    index.html        built single file, committed, opens with a double-click
    README.md         how to run it, the demo script, the requirement table
    app/              source
      package.json, vite.config.ts, tsconfig.json
      src/
        config.ts     every rule value and the reception contact placeholder
        domain/       pure TypeScript: slots, booking, change, no-show, messages
        sim/          clock, login, MediDesk log, outbox, audit log, seed data
        i18n/         en.ts and de.ts with the same typed keys
        trace/        requirements.ts, the one traceability file
        ui/           shell, components, screens per role, demo tools
        assets/       Onest font files (OFL), inlined into the build
      tests/          vitest rule tests and one Playwright walk-through
```

`AGENTS.md` currently requires plain HTML, CSS and JavaScript with no build step, and names `config.js`, `i18n.js` and `traceability.js`. The member confirmed the team agrees to the new stack. The "Prototype code" section of `AGENTS.md` is updated in its own commit before any code: stack, the three file names above, and the rule that `index.html` is the one committed build output.

## 3. Architecture

The code has three layers, and each one only calls the layer below it.

1. `domain/` holds the rules as pure functions over plain data: which slots are free, whether a booking, change, cancellation or no-show record is allowed, what a message says. They take the current time as an argument and read their numbers from `config.ts`. They do not import React. The real app can take this folder as it is.
2. `sim/` stands in for the outside world. One store keeps patients, clinicians, working and blocked times, appointments and settings in memory. The clock is a value in that store. Every booking, change, cancellation and no-show record appends to the MediDesk log (R45, R46), every message to the outbox, and every view or change of appointment data to the audit log (R55). A page reload or the reset button returns to the seed data.
3. `ui/` renders screens from the store through one React context and reducer. Screens call domain functions and never restate a rule.

Rule values live once in `config.ts`: opening hours, 14-day horizon, 60-minute lead time, 24-hour change cutoff, 24-hour reminder, 15-minute no-show wait, 3 no-shows in 90 days, 30-day block, 15-minute session, and the appointment types with their length, role and confidential flag.

## 4. Screens

Each user class has its own set of screens (SRS 3.1). The look is the one approved in the preview on 2026-11-30 (section 6).

### Login

A simulated university login page. The reviewer picks a sample user: a student, an employee, a patient who is blocked from online booking, the receptionist, and each clinician. The page shows the data the login hands over: user ID, name, email and status (R44). No booking screen is reachable without logging in (R01). After 15 minutes of simulated inactivity the session ends and the login page returns (R56).

### Patient

- Book. Visit type cards, a week timetable with free-time tiles per hour, and the open day with one column per clinician and a button per free time. A clinician filter narrows the open day (R05). The appointment card shows the chosen time, the change cutoff for it and the booking button. After booking, the card shows date, time and clinician (R10). The emergency notice sits under the title (R54). A blocked patient sees the end date of the block and the advice to book through reception in place of the timetable (R40).
- Appointments. Upcoming bookings (R13), each with cancel and change until the change cutoff (R14, R15). Past the cutoff the booking shows the reception contact in place of the two actions (R19). The 90-day no-show count is at the top (R41). A patient may hold several bookings (SRS 4.1.1).
- Change. The Book screen in change mode: the type is fixed (R16), and the patient either picks a new time or drags the visit tile onto one. Every drag action also works with buttons and the keyboard.
- Reminders. Email or SMS, email by default (R49). Choosing SMS asks for a mobile number (R50).
- Help. Short help on booking, changing, canceling and the reminder channel (R42).

### Reception

- Schedule. One day, one lane per clinician (R29), with start and end time, patient, type and status (R31). The day picker runs from 7 days back to the end of the booking horizon (R32). Counseling appointments sit in a lane named "Confidential" that shows neither type nor clinician (R28, R33). The side card records attended or no-show (R34), allows no-show only from 15 minutes after the start (R35), corrects a no-show to attended until the end of that day (R36), and cancels or changes any booking at any time (R21, R22).
- Book for patient. Find the patient who phoned or walked in, then the same booking timetable under the same slot rules (R12).
- Quick guide. One page for reception staff, printable (R43).

### Clinician

- My schedule. Only the appointments booked with that clinician, with full type detail (R27, R30, BR-2), and the same day picker (R32).

### Phone and PC

Both get the same care. On a phone the left rail becomes a bottom bar, the week timetable becomes a day strip with a list of times per clinician and a pinned booking button, and the reception schedule shows one lane at a time with a lane switcher. Drag is a PC shortcut only; the phone uses the change button.

## 5. States that must be designed

| Situation | What the user sees |
|---|---|
| No free time on a day or for a type | A plain "No free times" block and the next day that has some |
| Slot taken a moment ago (R09) | The booking is refused, the time disappears, the user is asked to pick another |
| Change fails (R17) | The same refusal, and the original booking is unchanged |
| Past the change cutoff (R19) | No cancel or change, reception contact shown |
| Blocked from online booking (R40) | End date of the block and the reception route |
| SMS chosen without a number (R50) | The number field with an inline error |
| Session ended (R56) | Login page with a short notice |
| Friday after 13:00 and weekends (R06) | Marked as closed |

Reception phone number and hours are open in the SRS (Appendix C, items 1 and 4). The prototype shows a placeholder from `config.ts` that is marked as sample text.

## 6. Visual design

Direction: Soft Timetable, a university timetable with chalk pastels and a quiet grid. Palette: the Eucalyptus and Overcast mix, a gray-green ground, a eucalyptus action color, and sage, slate-blue and gray-lilac tiles. Typeface: Onest. Three shadow levels give depth: resting, raised and dragged. The lowest text contrast measured in the preview is 4.90:1, above the 4.5:1 that WCAG AA asks for (R61).

Rules carried over from the preview review:

- Free times are at least 44 px high and lift on hover. The chosen time is filled, carries a check mark and a ring.
- The visit tile has a grip handle. While it is dragged, every free time is outlined, a day opens when the pointer rests on it, the label at the pointer names the target, and the move can be undone.
- The left rail is its own tinted surface with icons, a raised current item and the user at the bottom.
- Visit types are four equal cards with an icon and a bar that shows the visit length against one hour.
- No emoji, no nested cards, no decorative labels above headings. Motion respects the reduced-motion setting.

`DESIGN.md` is written from the finished screens by the impeccable documenter, and the member sees it before it is committed.

## 7. Traceability

`src/trace/requirements.ts` is the only place that lists requirement IDs. Each entry has the ID, the feature, how the prototype covers it, where, and the demo step that reaches it. The Requirements screen, the guided tour and the table in `M1/prototype/README.md` are all generated from this file, so they cannot drift apart. A test fails if an ID from R01 to R67 is missing or appears twice.

Coverage has three levels, and the screen says which one applies:

| Level | Meaning | Requirements |
|---|---|---|
| Implemented | The behavior runs in the prototype | R01 to R10, R12 to R22, R26 to R36, R38 to R43, R49, R50, R54, R56, R60 |
| Simulated | The behavior runs against a stand-in the reviewer can inspect | R11, R23, R24, R25, R37 (outbox), R44 (login), R45, R46, R47 (MediDesk log and blocked times), R55 (audit log) |
| Stated | A browser prototype cannot show it; the screen explains how the real system meets it | R48, R51 to R53, R57 to R59, R62 to R67, and R61 as far as the manual checks in section 9 go |

Messages in the outbox show their channel and full text, so a reviewer can see that a counseling message names no appointment type.

## 8. Demo tools

Demo tools sit in a dark bar above the product and are never styled like it.

- User switch through the simulated login.
- Simulated clock with steps of 15 minutes, 1 hour and 1 day, because the lead time, cutoff, reminder, no-show wait, block and session rules all depend on time. Moving the clock sends due reminders.
- "Another user takes this time", to trigger R09 and R17.
- Outbox, MediDesk log and audit log.
- Requirements screen with a "show me" jump for each entry.
- Guided tour: one path per feature, each step naming the requirements it shows.
- Reset to the seed data.

The seed data includes a patient with a booking inside the cutoff and one outside it, a patient with 3 no-shows, a counseling booking, and a clinician with a blocked afternoon.

## 9. Testing

- vitest covers every rule in `domain/`, with test names that carry the requirement ID.
- One Playwright run walks the guided tour at 1440 px and 390 px and fails on any console error or horizontal page overflow.
- Before the work is reported as done: impeccable `audit` and `critique` on every screen, keyboard-only walk-through, a German pass, and the demo script from the README followed by hand. P0 and P1 findings are fixed, the rest are listed.

## 10. Readings of the SRS that need the owners' confirmation

These belong to other members' parts, so the prototype follows a reading and the owners get a message. Nothing in their SRS text is edited.

1. F4 owner: R12 lets reception book counseling, while R33 hides type and clinician from reception. Reading: reception sees the type only while booking it; afterwards the booking shows as "Confidential", and changing it (R22) lists times without type or clinician.
2. F5 owner: section 4.5 speaks of a patient who "checked in", but no requirement defines check-in. Reading: recording an appointment as attended counts as check-in.
3. Requirements Overview: the "Prototype trace" column is filled for R01 to R12 and a few others. The prototype's traceability file supplies labels for the rest; each owner copies the label for their rows.

## 11. Order of work

1. Update `AGENTS.md` for the stack.
2. Scaffold the app and the single-file build.
3. `config.ts`, `domain/` and its tests.
4. `sim/` and the seed data.
5. Shell, login and design tokens.
6. Patient screens, then reception, then clinician.
7. Demo tools, traceability and the tour.
8. German text, phone layouts, accessibility pass.
9. READMEs, `AI-USE.md`, `DESIGN.md`, reviews and the messages for the F4 and F5 owners.
