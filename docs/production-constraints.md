# ClinicBook production constraints and removed requirements

The SRS (`M2/SRS.md`) lists only the 15 requirements that the prototype demonstrates (R01 to R15). This file keeps everything else the team agreed or drafted before the cut in version 0.9, under their old IDs. Nothing here is tested in the prototype. Bring an item back into the SRS as a new requirement with a new ID.

## Production constraints

| Old ID | Requirement | Priority | Feature or section |
|---|---|---|---|
| R42 | The system shall offer patients in-app help on booking, changing and canceling an appointment and on choosing a reminder channel. | Low | 2.6 |
| R43 | The system shall come with a one-page quick guide for reception staff. | Low | 2.6 |
| R44 | The system shall receive the user ID, name, email address and student or employee status of each user from the university login. | High | 3.3 |
| R45 | The system shall send each new, changed and canceled booking to the MediDesk calendar of the clinician. | High | 3.3 |
| R46 | The system shall send the no-show status of an appointment to MediDesk. | Medium | 3.3 |
| R47 | The system shall offer slots only within a clinician's working time and not in time that MediDesk blocks. | High | 3.3 |
| R48 | The system shall not store medical records. | High | 3.3 |
| R49 | The system shall let each patient choose email or SMS as their reminder channel, with email as the default. | High | 3.4 |
| R50 | The system shall ask a patient who chooses SMS for a mobile number. | Medium | 3.4 |
| R51 | The system shall show the free-slot list within 2 seconds for 95% of requests at peak load. | Medium | 5.1 |
| R52 | The system shall show the result of a booking within 3 seconds for 95% of booking requests at peak load. | Medium | 5.1 |
| R53 | The system shall send each reminder no later than 5 minutes after it is due under R24. | Medium | 5.1 |
| R54 | The system shall show the notice "Not for emergencies, call 112" on the booking screen. | Low | 5.2 |
| R55 | The system shall log each view, creation, change, cancellation and no-show record of appointment data with the user and the time. | High | 5.3 |
| R56 | The system shall end a session after 15 minutes without activity. | High | 5.3 |
| R57 | The system shall encrypt all data sent between a user's browser and ClinicBook. | High | 5.3 |
| R58 | The system shall keep all stored patient and appointment data encrypted. | High | 5.3 |
| R59 | The system shall store all patient and appointment data in the EU. | High | 5.3 |
| R60 | The system shall show every screen in German or in English, as the user chooses. | Medium | 5.4 |
| R61 | The system shall meet WCAG 2.1 level AA on every screen. | Medium | 5.4 |
| R62 | The system shall work in the current versions of Chrome, Edge, Firefox and Safari on phones and PCs. | Medium | 5.4 |
| R63 | The system shall be available at least 99% of each calendar month. | Medium | 5.4 |
| R64 | The system shall back up its data once a day. | Medium | 5.4 |
| R65 | The system shall let a first-time patient complete a booking within 3 minutes without training. | Medium | 5.4 |
| R66 | The system shall process personal and health data in line with the GDPR. | Medium | 6 |
| R67 | The system shall not go live before the university data protection officer has reviewed how it processes personal and health data. | Medium | 6 |

## Removed feature requirements

| Old ID | Requirement | Priority | Feature or section |
|---|---|---|---|
| R03 | The system shall let patients book counseling sessions online under the same rules as the other appointment types. | High | F1 |
| R05 | The system shall let patients filter the free slots by clinician. | Low | F1 |
| R06 | The system shall offer slots only from 08:00 to 16:00 Monday to Thursday and from 08:00 to 13:00 on Friday, and no slots on Saturday or Sunday. | High | F1 |
| R07 | The system shall not offer slots that start more than 14 days after the current date. | High | F1 |
| R08 | The system shall not offer slots that start less than 60 minutes after the current time. | High | F1 |
| R10 | The system shall show the date, time and clinician of a new booking on screen as soon as it is booked. | High | F1 |
| R11 | The system shall send the patient a booking confirmation on their chosen reminder channel that does not name the appointment type when the type is confidential. | Medium | F1 |
| R12 | The system shall let reception staff book an appointment for a patient who phones or walks in, under the same slot rules as online booking. | Medium | F1 |
| R13 | The system shall show a logged-in patient a list of their upcoming bookings. | High | F2 |
| R16 | The system shall let a patient change a booking only to a free slot of the same appointment type that meets the slot rules R06 to R08. | High | F2 |
| R18 | The system shall make a slot bookable again as soon as its booking is canceled or changed. | High | F2 |
| R19 | The system shall not let a patient cancel or change a booking online after the change cutoff and shall tell the patient to contact reception. | High | F2 |
| R20 | The system shall let a patient cancel or change only their own bookings. | High | F2 |
| R21 | The system shall let reception staff cancel any booking at any time, including after the change cutoff. | Medium | F2 |
| R22 | The system shall let reception staff change any booking at any time, including after the change cutoff. | Medium | F2 |
| R23 | The system shall send the patient a confirmation of each cancellation or change on their chosen reminder channel, without naming the appointment type when the type is confidential. | Medium | F2 |
| R26 | The system shall provide reception staff a schedule view. | High | F4 |
| R27 | The system shall let clinicians view their own schedules. | High | F4 |
| R28 | The system shall hide confidential appointment type details in schedule views from roles that do not have clinical access (BR-2). | High | F4 |
| R31 | The system shall show the start and end time, clinician, patient name, appointment type and status of each appointment in a schedule view, except where R28 or R33 hides them. | High | F4 |
| R32 | The system shall let reception staff and clinicians choose the day shown in a schedule view, from 7 days before the current date to the end of the booking horizon (R07). | Medium | F4 |
| R35 | The system shall let reception staff record a booked appointment as a no-show only once 15 minutes have passed since its start time. | High | F5 |
| R36 | The system shall let reception staff change a no-show record to attended until the end of the appointment's day. | Medium | F5 |
| R37 | The system shall send the patient a no-show notice on their chosen reminder channel that does not name the appointment type when the type is confidential. | Medium | F5 |
| R39 | The system shall not count no-shows of confidential appointment types toward the online booking block (R38). | High | F5 |
| R40 | The system shall tell a blocked patient who tries to book online the date the block ends and that they can book through reception. | Medium | F5 |
| R41 | The system shall show a patient the number of no-shows they had in the last 90 days with their list of upcoming bookings (R13). | Medium | F5 |

## Open items moved from Appendix C

| Old # | Open item | Section | Added by |
|---|---|---|---|
| 9 | How ClinicBook and MediDesk exchange and synchronize schedule information | 4.4 | AhmedMeselhy |
| 13 | Synchronization interval between ClinicBook and MediDesk | 3.3 | Xart3mis |
| 14 | Hosting provider in the EU | 2.4 | Xart3mis |
| 15 | Budget amount for this financial year | 2.5 | Xart3mis |
| 16 | Go-live deadline | 2.5 | Xart3mis |
| 17 | Protocol of the university login (with University IT) | 3.3 | Xart3mis |
| 18 | Source of staff roles (receptionist, clinician) at login | 3.3 | Xart3mis |
| 19 | Retention period of audit logs (with the DPO) | 5.3 | Xart3mis |
| 20 | Retention period of booking data (with the DPO) | 6 | Xart3mis |

## Old-to-new ID mapping for the 15 retained requirements

| Old ID | New ID |
|---|---|
| R01 | R01 |
| R02 | R02 |
| R04 | R03 |
| R09 | R04 |
| R14 | R06 |
| R15 | R07 |
| R17 | R08 |
| R24 | R09 |
| R25 | R10 |
| R29 | R11 |
| R30 | R12 |
| R33 | R13 |
| R34 | R14 |
| R38 | R15 |
| R47 (replaced) | R05 (new) |
