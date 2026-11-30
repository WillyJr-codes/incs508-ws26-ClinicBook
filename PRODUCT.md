# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React, TypeScript and Vite with Tailwind CSS and Base UI, confirmed by Xart3mis on 2026-11-30. The prototype's built output is one HTML file that opens offline with a double-click. The real app is expected to reuse the interface and the booking rules. No hosting target is chosen.

## Users

- Patients: enrolled students and university employees with the same rights. They find and book a University Health Center (UHC) appointment themselves, on a phone or a PC, then change or cancel it.
- Receptionists: they book for patients who phone or walk in, cancel or change any booking, and record attendance and no-shows. They work on PCs at the UHC.
- Clinicians: physicians, the nurse and the psychologist. They view their own day.
- Course staff: they open the prototype to check that it demonstrates the SRS.

## Product Purpose

ClinicBook adds online booking next to the UHC's phone and walk-in routes. Success is less reception phone time for booking (BG1), fewer unattended appointments (BG2), patients booking without calling (BG3) and confidentiality at least as good as today (BG4).

## Positioning

Free time in the UHC's calendars becomes visible and bookable to the whole university, while a confidential appointment takes up its time in the schedule without showing reception its type or clinician.

## Operating Context

ClinicBook works beside MediDesk, which keeps clinician calendars and medical records. It reads working and blocked times from MediDesk and sends bookings and no-show status back. Users sign in with the university login. Patients get messages by email or SMS.

## Capabilities and Constraints

- `M1/SRS.md` is the source for features F1 to F5, every rule and every number. The prototype traces all 67 requirements. The team may cut them to 15 later, so requirement IDs live in one traceability file.
- The prototype runs in the browser with sample data. It simulates the university login, MediDesk and messaging, and it has a simulated clock because many rules depend on time.
- A demo bar and a guided tour help the viewer reach each requirement. They are prototype tools and not part of the product.
- Phone and PC layouts get equal design attention. Screens are responsive and adapt to the device.
- Reception picks counseling only while booking it. After that, the appointment shows as "Confidential", and moving it lists times without type or clinician. This is a team member's reading of R12 and R33, to be confirmed by the F4 owner.
- Recording an appointment as attended counts as check-in. This is a team member's reading of 4.5, to be confirmed by the F5 owner.
- Out of scope: medical records, prescriptions, billing, video consultations and an administrator interface.
- Undecided: everything open in Appendix C of the SRS. The reception phone number and hours appear as marked placeholders.

## Brand Commitments

- Name: ClinicBook. No logo, colors or typefaces are given.
- Professional and creative at once. The member ruled out four results: a generic hospital blue or teal look, a SaaS dashboard template, a playful or childish tone, and a dense, bureaucratic portal.

## Evidence on Hand

- The case (`docs/case-clinicbook.md`) names the clinicians Dr. Miriam Kessler, Dr. Samir Haddad and Ms. Eva Lindgren and the receptionist Ms. Jana Novak. The nurse has no name in the case.
- There are no photos, logos, testimonials or usage figures. Do not invent any. Sample patients and messages are synthetic and labelled so.

## Product Principles

- A first-time patient finishes a booking within 3 minutes without help.
- Show the rule at the moment it applies, with the date, time or next step the person needs.
- Privacy is visible in the interface: each role sees only what the SRS lets it see.
- Product and demo tools stay clearly apart, so the product screens can become the real app.

## Accessibility & Inclusion

WCAG 2.1 level AA on every screen (R61). Every screen in German and in English (R60).
