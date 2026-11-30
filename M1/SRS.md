<!--
  Headings follow the Week 7 IEEE SRS template.
  Each part has one owner, listed in M1/OWNERS.md. Edit only the parts you own.
  Delete this comment before submission.
-->

# Software Requirements Specification: ClinicBook

**Version:** 0.8

**Date:** 2026-11-30

**Team:** Mohammed Walid, Yassin Diab, Mariam Ehab, Ahmed Khaled Meselhy, Yassin Shahin

## Revision History

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-26 | WillyJr-codes | Drafted F1 (4.1) and R01 to R12 |
| 0.2 | 2026-11-27 | Xart3mis | Drafted F2 (4.2), R13 to R23 and 1.1 to 1.5 |
| 0.3 | 2026-11-29 | Mariamehab-gif | Drafted F3 (4.3) and R24 to R25 |
| 0.4 | 2026-11-29 | AhmedMeselhy | Drafted F4 (4.4) and R26 to R28 |
| 0.5 | 2026-11-30 | AhmedMeselhy | Closed F4 TBD items 5 to 8, 10 and 11 with R29 to R33 |
| 0.6 | 2026-11-30 | yassinshahin | Drafted F5 (4.5) and R34 to R41 |
| 0.7 | 2026-11-30 | Xart3mis | Drafted title block, 2.1 to 2.7, 3.1 to 3.4, 5.1 to 5.5, 6, Appendix B and R42 to R67 |
| 0.8 | 2026-11-30 | Xart3mis | Moved the change cutoff into BR-1, reworded R14 and closed TBD 2 |

## 1. Introduction
### 1.1 Purpose
This SRS specifies the requirements for ClinicBook, an online appointment booking system for the University Health Center (UHC) of a Berlin university. It covers booking, changing and canceling appointments, viewing free slots, reminders, and the reception and clinician views of the schedule. It is the basis for design, prototyping and testing in the INCS508 project (Winter 2026).

### 1.2 Document Conventions
- Each requirement has an ID (R01, R02, …), reads "The system shall …", describes one testable behavior, and ends with its priority in brackets: High, Medium or Low.
- Features are numbered F1 to F5. Business goals BG1 to BG4 are those of the case (see 1.5).
- The Requirements Overview classifies each requirement as FR (functional), NFR (nonfunctional) or C (constraint).
- Each rule or number is stated once, in one requirement or in 5.5 Business Rules. Other requirements refer to it by ID.

### 1.3 Intended Audience
- The course instructor and teaching assistants, who assess the document.
- The project team: developers and testers.
- The client stakeholders named in the case: Dr. Miriam Kessler, Ms. Jana Novak, Mr. Tobias Brandt and Mr. Felix Wagner.

### 1.4 Product Scope
ClinicBook lets students and university employees find and book UHC appointments themselves. It aims to cut the reception team's phone time for booking (BG1), reduce unattended appointments (BG2), let patients book without calling (BG3) and protect patient confidentiality at least as well as today (BG4).
- In scope: booking, changing and canceling appointments; viewing available slots; sending appointment reminders; reception and clinician views of the schedule.
- Out of scope: medical records, prescriptions, billing, video consultations.

### 1.5 References
1. ClinicBook case, INCS508, Winter 2026 (`docs/case-clinicbook.md`).
2. IEEE SRS template (IEEE 830), Week 7 lecture.
3. Lecture 8: Principle-Driven Requirements Engineering (PDRE), Dr. John Zaki.

## 2. Overall Description
### 2.1 Product Perspective
ClinicBook is a new web application that adds online booking next to the phone and walk-in routes the UHC uses today. It works beside MediDesk, the UHC's practice management system, where clinicians keep their calendars and medical records. ClinicBook reads clinician working and blocked times from MediDesk and sends bookings back (3.3). It holds no medical records. Users sign in through the university login (3.3), and patients receive messages by email or SMS (3.4). Appendix B.1 shows these connections.

### 2.2 Product Functions
ClinicBook offers five features, described in chapter 4:
- F1: View Available Slots and Book an Appointment (4.1)
- F2: Change or Cancel an Appointment (4.2)
- F3: Appointment Reminders (4.3)
- F4: Reception and Clinician Schedule Management (4.4)
- F5: No-Show Handling (4.5)

Login, the MediDesk exchange and the reminder channels support these features (chapter 3).

### 2.3 User Classes and Characteristics
| User class | Who | Main use |
|---|---|---|
| Patient (student) | Enrolled student | Finds free slots, books, changes and cancels appointments, and sees upcoming bookings and recent no-shows (F1, F2, F5) |
| Patient (employee) | University employee | Same rights and use as a student patient |
| Receptionist | UHC reception team member | Books for patients who phone or walk in, cancels or changes any booking, records attendance and no-shows, and views all schedules (F1, F2, F4, F5) |
| Clinician | General physician, nurse or psychologist | Views their own schedule (F4) |

The UHC head (Dr. Kessler), the data protection officer (Mr. Brandt) and University IT (Mr. Wagner) are stakeholders and do not use ClinicBook. The case asks for no administrator interface, so ClinicBook has none.

### 2.4 Operating Environment
ClinicBook is a web application that runs in a browser on phones and PCs (R62). Reception staff and clinicians use PCs at the UHC. There is no native app. All data is stored in the EU (R59). The hosting provider is open (Appendix C, item 14).

### 2.5 Design and Implementation Constraints
- Users sign in with their university account (R01, R44).
- ClinicBook processes health data about identifiable people, so the GDPR applies (R66).
- The budget is limited and fixed by the university for this financial year. The amount is open (Appendix C, item 15).
- The go-live deadline is open (Appendix C, item 16).
- ClinicBook holds no medical records (R48).

### 2.6 User Documentation
Patients get help inside ClinicBook, and reception staff get a one-page quick guide.
- **R42:** The system shall offer patients in-app help on booking, changing and canceling an appointment and on choosing a reminder channel. (Low)
- **R43:** The system shall come with a one-page quick guide for reception staff. (Low)

### 2.7 Assumptions and Dependencies
Assumptions
- The university login tells ClinicBook who the user is and whether they are a student or an employee (R44).
- MediDesk keeps clinician working and blocked times (R47).
- Phone reception stays open for bookings after the change cutoff and for patients blocked from online booking.
- Patients can receive email or SMS.

Dependencies
- University IT provides the university login.
- MediDesk provides a way to read and write its calendars. The interface is not yet defined (Appendix C, item 9).
- A messaging service sends the email and SMS messages.

## 3. External Interface Requirements
### 3.1 User Interfaces
ClinicBook has one web interface with a set of screens for each user class (2.3). Every screen is available in German and English (R60) and meets WCAG 2.1 level AA (R61).
- Patients: login, booking (appointment type, date, optional clinician and free slots), upcoming bookings with cancel and change, the number of recent no-shows, reminder channel choice, and help (R42).
- Reception staff: a day schedule of all clinicians, booking for a patient, cancel and change of any booking, and recording of attendance or no-show.
- Clinicians: a day schedule of their own appointments.

The booking screen carries the emergency notice (R54).

### 3.2 Hardware Interfaces
ClinicBook has no hardware interface. It runs in a browser on standard PCs and phones and needs no kiosk, card reader or printer.

### 3.3 Software Interfaces
Every user signs in through the university login, a single sign-on. ClinicBook receives the user ID, name, email address and student or employee status. The login protocol and the source of staff roles are open (Appendix C, items 17 and 18).

ClinicBook reads each clinician's working and blocked times from MediDesk. It sends new, changed and canceled bookings and no-show status to MediDesk calendars. Medical records stay in MediDesk. The synchronization interval is open (Appendix C, item 13), as is the wider exchange (item 9).

ClinicBook passes each message to a messaging service that sends it by email or SMS (3.4). It gives the service the recipient's address or number and the message text. The service is chosen at design time.
- **R44:** The system shall receive the user ID, name, email address and student or employee status of each user from the university login. (High)
- **R45:** The system shall send each new, changed and canceled booking to the MediDesk calendar of the clinician. (High)
- **R46:** The system shall send the no-show status of an appointment to MediDesk. (Medium)
- **R47:** The system shall offer slots only within a clinician's working time and not in time that MediDesk blocks. (High)
- **R48:** The system shall not store medical records. (High)

### 3.4 Communication Interfaces
ClinicBook sends confirmations, reminders and notices to patients by email or SMS. The patient chooses the channel. Reminder languages are open (Appendix C, item 3). Traffic between the browser and ClinicBook is encrypted (R57).
- **R49:** The system shall let each patient choose email or SMS as their reminder channel, with email as the default. (High)
- **R50:** The system shall ask a patient who chooses SMS for a mobile number. (Medium)

## 4. System Features

### 4.1 F1: View Available Slots and Book an Appointment
#### 4.1.1 Description and Priority
Students and university employees log in with their university account, look up free appointment slots and book one without calling the UHC. Reception staff book for patients who phone or walk in, under the same slot rules. ClinicBook offers four appointment types: general consultation (15 minutes, physician), extended consultation (30 minutes, physician), nurse visit for vaccinations or blood pressure checks (15 minutes, nurse) and counseling session (50 minutes, psychologist). Counseling is a confidential appointment type. Slots are offered only during opening hours (Monday to Thursday 08:00 to 16:00, Friday 08:00 to 13:00, closed on weekends), from 60 minutes after the current time up to 14 days ahead. A patient may hold any number of active bookings.

Priority: High. Patients who book online no longer need the phone line, which serves BG3 directly and reduces the reception team's phone time (BG1).

#### 4.1.2 Stimulus/Response Sequences
1. The patient opens the booking screen. The system shows the free slots for the first appointment type on the first open day that has free slots.
2. The patient picks an appointment type, a date and, optionally, a clinician. The system shows the matching free slots, grouped by clinician.
3. The patient selects a slot. The system books it, shows the date, time and clinician on screen, and sends a confirmation message on the patient's chosen reminder channel.
4. The patient selects a slot that another user booked a moment earlier. The system rejects the booking and asks the patient to pick another slot.
5. A receptionist selects a patient who phoned or walked in, then picks a slot. The system books it for that patient under the same rules as an online booking.

#### 4.1.3 Requirements
- **R01:** The system shall let only students and university employees who are logged in with their university account book appointments online. (High)
- **R02:** The system shall offer the appointment types general consultation (15 minutes, physician), extended consultation (30 minutes, physician), nurse visit (15 minutes, nurse) and counseling session (50 minutes, psychologist). (High)
- **R03:** The system shall let patients book counseling sessions online under the same rules as the other appointment types. (High)
- **R04:** The system shall show patients the free slots for a selected appointment type and date. (High)
- **R05:** The system shall let patients filter the free slots by clinician. (Low)
- **R06:** The system shall offer slots only from 08:00 to 16:00 Monday to Thursday and from 08:00 to 13:00 on Friday, and no slots on Saturday or Sunday. (High)
- **R07:** The system shall not offer slots that start more than 14 days after the current date. (High)
- **R08:** The system shall not offer slots that start less than 60 minutes after the current time. (High)
- **R09:** The system shall reject a booking for a slot that is already booked and ask the patient to choose another slot. (High)
- **R10:** The system shall show the date, time and clinician of a new booking on screen as soon as it is booked. (High)
- **R11:** The system shall send the patient a booking confirmation on their chosen reminder channel that does not name the appointment type when the type is confidential. (Medium)
- **R12:** The system shall let reception staff book an appointment for a patient who phones or walks in, under the same slot rules as online booking. (Medium)

### 4.2 F2: Change or Cancel an Appointment
#### 4.2.1 Description and Priority
Patients can cancel a booking, or move it to another free slot, without calling the UHC. A freed slot is available to other patients at once. A change keeps the appointment type and follows the slot rules of F1 (R06 to R08). The number of changes per booking is not limited. Online changes and cancellations end at the change cutoff (BR-1). After that, the patient phones reception, and reception staff can still cancel or change any booking.

Priority: High. Canceling early frees slots for other patients, which serves BG2, and removes a reason to phone the UHC (BG1).

#### 4.2.2 Stimulus/Response Sequences
1. The patient opens their bookings. The system lists their upcoming bookings and offers cancel and change on each booking that is before the change cutoff.
2. The patient cancels a booking. The system cancels it, frees the slot and sends a confirmation on the patient's chosen reminder channel.
3. The patient changes a booking and picks a new free slot of the same appointment type. The system books the new slot, frees the old one and sends a confirmation.
4. The patient picks a new slot that another user booked a moment earlier. The system rejects it (R09) and keeps the original booking.
5. The patient opens a booking that is past the change cutoff. The system offers neither cancel nor change and tells the patient to contact reception.
6. A receptionist selects a patient's booking and cancels or changes it. The system applies the action at any time, including after the change cutoff, and sends the patient a confirmation.

#### 4.2.3 Requirements
- **R13:** The system shall show a logged-in patient a list of their upcoming bookings. (High)
- **R14:** The system shall let a patient cancel their own booking online until the change cutoff (BR-1). (High)
- **R15:** The system shall let a patient change their own booking online until the change cutoff. (High)
- **R16:** The system shall let a patient change a booking only to a free slot of the same appointment type that meets the slot rules R06 to R08. (High)
- **R17:** The system shall keep the original booking when the new slot of a change cannot be booked. (High)
- **R18:** The system shall make a slot bookable again as soon as its booking is canceled or changed. (High)
- **R19:** The system shall not let a patient cancel or change a booking online after the change cutoff and shall tell the patient to contact reception. (High)
- **R20:** The system shall let a patient cancel or change only their own bookings. (High)
- **R21:** The system shall let reception staff cancel any booking at any time, including after the change cutoff. (Medium)
- **R22:** The system shall let reception staff change any booking at any time, including after the change cutoff. (Medium)
- **R23:** The system shall send the patient a confirmation of each cancellation or change on their chosen reminder channel, without naming the appointment type when the type is confidential. (Medium)

### 4.3 F3: Appointment Reminders
#### 4.3.1 Description and Priority
ClinicBook sends patients an appointment reminder 24 hours before a booked appointment on the patient's chosen reminder channel. The reminder includes the date, time and clinician. It includes reception contact details and omits the appointment type for confidential appointments.

Priority: High. Reminders help reduce missed appointments, which serves BG2.
#### 4.3.2 Stimulus/Response Sequences
1. A booked appointment reaches 24 hours before its start time. The system sends the patient a reminder on their chosen channel.
2. The system includes the date, time and clinician in the reminder.
3. The system includes reception contact details and omits the appointment type name for a confidential appointment.
#### 4.3.3 Requirements
- **R24:** The system shall send the patient a reminder 24 hours before a booked appointment on the patient's chosen reminder channel. (High)
- **R25:** The system shall include the appointment date, time and clinician in each reminder and omit the appointment type name when the appointment type is confidential. (High)

### 4.4 F4: Reception and Clinician Schedule Management
#### 4.4.1 Description and Priority
Reception staff and clinicians use role-specific schedule views. Reception staff may view and search schedules. Clinicians may view their own schedules. The exact schedules, fields, permissions, and display or filtering options remain TBD in Appendix C. ClinicBook is expected to work with MediDesk, but the data exchange and synchronization process remains TBD.

Priority: High for schedule access and confidentiality.
#### 4.4.2 Stimulus/Response Sequences
1. A reception team member opens the schedule view. The system provides a schedule view for reception staff.
2. A clinician opens the schedule view. The system provides the clinician's own schedule.
3. A reception team member requests schedule information. The system applies the approved access and visibility rules when those rules are decided.
4. A clinician requests schedule information. The system applies the approved access and visibility rules when those rules are decided.
5. ClinicBook requests or receives schedule information from MediDesk. The exchange and synchronization behavior follows the TBD integration decision.
#### 4.4.3 Requirements
- **R26:** The system shall provide reception staff a schedule view. (High)
- **R27:** The system shall let clinicians view their own schedules. (High)
- **R28:** The system shall hide confidential appointment type details in schedule views from roles that do not have clinical access. (High)
- **R29:** The system shall show reception staff the appointments of all clinicians for a selected day. (High)
- **R30:** The system shall show each clinician only the appointments booked with that clinician. (High)
- **R31:** The system shall show the start and end time, clinician, patient name, appointment type and status of each appointment in a schedule view, except where R28 or R33 hides them. (High)
- **R32:** The system shall let reception staff and clinicians choose the day shown in a schedule view, from 7 days before the current date to the end of the booking horizon (R07). (Medium)
- **R33:** The system shall show "Confidential" in place of the appointment type and the clinician of a confidential appointment in the reception schedule view. (High)

### 4.5 F5: No-Show Handling
#### 4.5.1 Description and Priority
Reception staff record whether the patient attended each booked appointment or did not show up. A no-show is a booked appointment that the patient neither canceled nor checked in for within 15 minutes of its start time (R35). The patient gets a notice after each no-show. A patient who reaches the no-show limit (R38) cannot book online for a while and books through reception instead (R12). No-shows of confidential appointment types do not count toward that limit. Patients can see how many no-shows they have had recently.

Priority: High. Missed appointments waste slots other patients could have used, so recording and limiting no-shows serves BG2 directly.
#### 4.5.2 Stimulus/Response Sequences
1. A reception team member opens a booked appointment at least 15 minutes after its start, and the patient has not checked in. The system lets them record it as a no-show.
2. A reception team member records a no-show. The system saves it and sends the patient a no-show notice on their chosen reminder channel.
3. A reception team member records an appointment as attended. The system saves that status.
4. A reception team member changes a no-show to attended on the day of the appointment. The system updates the status and stops counting it as a no-show.
5. A patient reaches the no-show limit. The system blocks online booking for that patient.
6. A blocked patient tries to book online. The system refuses, shows the date the block ends and tells the patient to contact reception.
7. A patient opens their bookings. The system shows how many no-shows they have had in the last 90 days.
#### 4.5.3 Requirements
- **R34:** The system shall let only reception staff record a booked appointment as attended or as a no-show. (High)
- **R35:** The system shall let reception staff record a booked appointment as a no-show only once 15 minutes have passed since its start time. (High)
- **R36:** The system shall let reception staff change a no-show record to attended until the end of the appointment's day. (Medium)
- **R37:** The system shall send the patient a no-show notice on their chosen reminder channel that does not name the appointment type when the type is confidential. (Medium)
- **R38:** The system shall block a patient from booking online for 30 days once the patient has 3 no-shows within 90 days. (High)
- **R39:** The system shall not count no-shows of confidential appointment types toward the online booking block (R38). (High)
- **R40:** The system shall tell a blocked patient who tries to book online the date the block ends and that they can book through reception. (Medium)
- **R41:** The system shall show a patient the number of no-shows they had in the last 90 days with their list of upcoming bookings (R13). (Medium)

## 5. Other Nonfunctional Requirements
### 5.1 Performance Requirements
Expected load is about 20,000 potential patients (students and university employees), 30 users at the same time in normal use and 200 at peak load. Peaks come on Monday mornings and in the first two weeks of a semester. These are team estimates, because the case gives no volumes.
- **R51:** The system shall show the free-slot list within 2 seconds for 95% of requests at peak load. (Medium)
- **R52:** The system shall show the result of a booking within 3 seconds for 95% of booking requests at peak load. (Medium)
- **R53:** The system shall send each reminder no later than 5 minutes after it is due under R24. (Medium)

### 5.2 Safety Requirements
ClinicBook only schedules visits and is not safety-critical.
- **R54:** The system shall show the notice "Not for emergencies, call 112" on the booking screen. (Low)

### 5.3 Security Requirements
Which user may see which data is set in R20, R28, R30 and R33 and in BR-2.
- **R55:** The system shall log each view, creation, change, cancellation and no-show record of appointment data with the user and the time. (High)
- **R56:** The system shall end a session after 15 minutes without activity. (High)
- **R57:** The system shall encrypt all data sent between a user's browser and ClinicBook. (High)
- **R58:** The system shall keep all stored patient and appointment data encrypted. (High)
- **R59:** The system shall store all patient and appointment data in the EU. (High)

### 5.4 Software Quality Attributes
- **R60:** The system shall show every screen in German or in English, as the user chooses. (Medium)
- **R61:** The system shall meet WCAG 2.1 level AA on every screen. (Medium)
- **R62:** The system shall work in the current versions of Chrome, Edge, Firefox and Safari on phones and PCs. (Medium)
- **R63:** The system shall be available at least 99% of each calendar month. (Medium)
- **R64:** The system shall back up its data once a day. (Medium)
- **R65:** The system shall let a first-time patient complete a booking within 3 minutes without training. (Medium)

### 5.5 Business Rules
| ID | Rule | Stated in |
|---|---|---|
| BR-1 | A patient may cancel or change a booking online until 24 hours before the slot starts. | 5.5 |
| BR-2 | Only a clinician has clinical access, and only to appointments booked with that clinician. Reception staff have none. | 5.5 |
| BR-3 | Slots are offered only within the opening hours. | R06 |
| BR-4 | Slots are offered only within the booking horizon. | R07 |
| BR-5 | Slots are offered only after the lead time. | R08 |
| BR-6 | A patient who reaches the no-show limit is blocked from online booking for a set period. | R38 |

## 6. Other Requirements
ClinicBook processes personal and health data of identifiable people at a university in Berlin, so the GDPR applies. How long booking data and logs are kept is open (Appendix C, items 19 and 20).
- **R66:** The system shall process personal and health data in line with the GDPR. (Medium)
- **R67:** The system shall not go live before the university data protection officer has reviewed how it processes personal and health data. (Medium)

## Requirements Overview

| ID | Requirement | Class (FR/NFR/C) | Feature | Case trace | Prototype trace |
|---|---|---|---|---|---|
| R01 | Only logged-in students and employees book online | C | F1 | Constraint: Patients must log in using their existing university account | Login page |
| R02 | Four appointment types with fixed durations | FR | F1 | BG3 | Patient > Book |
| R03 | Counseling bookable online like other types | FR | F1 | BG3 | Patient > Book |
| R04 | Show free slots by type and date | FR | F1 | Scope: Viewing available appointment slots | Patient > Book |
| R05 | Filter free slots by clinician | FR | F1 | BG3 | Patient > Book |
| R06 | Slots only within opening hours | FR | F1 | BG3 | Patient > Book |
| R07 | Booking horizon of 14 days | FR | F1 | BG3 | Patient > Book |
| R08 | Minimum lead time of 60 minutes | FR | F1 | BG3 | Patient > Book |
| R09 | Prevent double booking of a slot | FR | F1 | BG3 | Patient > Book > Book this slot |
| R10 | On-screen booking confirmation | FR | F1 | BG3 | Patient > Book |
| R11 | Confirmation message hides confidential type | FR | F1 | BG4 | Reminder outbox |
| R12 | Reception books for phone and walk-in patients | FR | F1 | BG1 | Reception > Book for patient |
| R13 | List of upcoming bookings | FR | F2 | Scope: Booking, changing, and canceling appointments | — |
| R14 | Patient cancels until the change cutoff | FR | F2 | BG2 | — |
| R15 | Patient changes until the change cutoff | FR | F2 | BG2 | — |
| R16 | Change only to same type under slot rules | FR | F2 | Scope: Booking, changing, and canceling appointments | — |
| R17 | Keep original booking if change fails | FR | F2 | BG3 | — |
| R18 | Freed slot bookable again at once | FR | F2 | BG2 | — |
| R19 | No online change or cancel after cutoff | FR | F2 | BG2 | — |
| R20 | Patients touch only their own bookings | FR | F2 | BG4 | — |
| R21 | Reception cancels any booking | FR | F2 | BG1 | — |
| R22 | Reception changes any booking | FR | F2 | BG1 | — |
| R23 | Cancel/change confirmation hides confidential type | FR | F2 | BG4 | — |
| R24 | Reminder 24 hours before a booked appointment | FR | F3 | BG2 | — |
| R25 | Reminder content hides confidential appointment type | FR | F3 | BG4 | — |
| R26 | Reception schedule view | FR | F4 | Scope: Reception and clinician views of the schedule | - |
| R27 | Clinician own schedule view | FR | F4 | Scope: Reception and clinician views of the schedule | - |
| R28 | Confidential details hidden in schedule views | FR | F4 | BG4 | - |
| R29 | Reception sees all clinicians' appointments for a day | FR | F4 | Scope: Reception and clinician views of the schedule | Reception > Schedule |
| R30 | Clinicians see only their own appointments | FR | F4 | BG4 | Clinician > My schedule |
| R31 | Appointment fields shown in schedule views | FR | F4 | Scope: Reception and clinician views of the schedule | Reception > Schedule |
| R32 | Day picker from 7 days back to the booking horizon | FR | F4 | BG1 | — |
| R33 | Reception view hides type and clinician of confidential appointments | FR | F4 | BG4 | — |
| R34 | Only reception records attended or no-show | FR | F5 | BG2 | — |
| R35 | No-show recordable 15 min after start | FR | F5 | BG2 | — |
| R36 | Reception corrects a no-show the same day | FR | F5 | BG2 | — |
| R37 | No-show notice hides confidential type | FR | F5 | BG4 | — |
| R38 | 30-day online block after 3 no-shows in 90 days | FR | F5 | BG2 | — |
| R39 | Confidential no-shows don't count toward the block | FR | F5 | BG3 | — |
| R40 | Blocked patient told the end date and to book via reception | FR | F5 | BG1 | — |
| R41 | Patient sees their 90-day no-show count | FR | F5 | BG2 | — |
| R42 | In-app help for patients | FR | 2.6 | BG3 | — |
| R43 | One-page quick guide for reception | C | 2.6 | BG1 | — |
| R44 | User identity data from the university login | C | 3.3 | Constraint: Patients must log in using their existing university account | — |
| R45 | Bookings sent to the MediDesk calendar | FR | 3.3 | Scope: ClinicBook is expected to work with MediDesk | — |
| R46 | No-show status sent to MediDesk | FR | 3.3 | Scope: ClinicBook is expected to work with MediDesk | — |
| R47 | Slots only in working time not blocked in MediDesk | FR | 3.3 | Scope: ClinicBook is expected to work with MediDesk | — |
| R48 | No medical records stored | C | 3.3 | Scope: Probably out of scope: medical records | — |
| R49 | Patient chooses email or SMS | FR | 3.4 | BG2 | — |
| R50 | Mobile number asked for SMS | FR | 3.4 | BG2 | — |
| R51 | Slot list within 2 s at peak load | NFR | 5.1 | BG3 | — |
| R52 | Booking result within 3 s at peak load | NFR | 5.1 | BG3 | — |
| R53 | Reminder sent within 5 min of due time | NFR | 5.1 | BG2 | — |
| R54 | Emergency notice on the booking screen | FR | 5.2 | — | — |
| R55 | Audit log of appointment data | NFR | 5.3 | BG4 | — |
| R56 | Session ends after 15 min idle | NFR | 5.3 | BG4 | — |
| R57 | Encrypted traffic | NFR | 5.3 | BG4 | — |
| R58 | Encrypted stored data | NFR | 5.3 | BG4 | — |
| R59 | Data stored in the EU | C | 5.3 | Constraint: The system will process health-related data about identifiable people | — |
| R60 | German and English screens | NFR | 5.4 | BG3 | — |
| R61 | WCAG 2.1 level AA | NFR | 5.4 | BG3 | — |
| R62 | Supported browsers | NFR | 5.4 | BG3 | — |
| R63 | 99% monthly availability | NFR | 5.4 | BG3 | — |
| R64 | Daily backup | NFR | 5.4 | BG3 | — |
| R65 | First-time booking within 3 min | NFR | 5.4 | BG3 | — |
| R66 | GDPR | C | 6 | Constraint: The system will process health-related data about identifiable people | — |
| R67 | DPO review before go-live | C | 6 | BG4 | — |

## Appendix A: Glossary

| Term | Definition | Added by |
|---|---|---|
| Slot | A free time window with one clinician, as long as the chosen appointment type, that a patient can book. | WillyJr-codes |
| Appointment type | A kind of visit with a fixed length and clinician role, such as general consultation or counseling session. | WillyJr-codes |
| Confidential appointment type | An appointment type whose name ClinicBook keeps out of messages and hides from roles without clinical access. Counseling session is the only one. | WillyJr-codes |
| Booking horizon | How far ahead a patient can book: 14 days. | WillyJr-codes |
| Lead time | The minimum time between now and the start of a bookable slot: 60 minutes. | WillyJr-codes |
| Change cutoff | The latest time a patient can cancel or change a booking online, set in BR-1. | Xart3mis |
| Change (of a booking) | Moving a booking to another free slot of the same appointment type. The old slot becomes free. | Xart3mis |
| Reminder channel | The patient's selected method for receiving ClinicBook reminders and confirmations. | Mariam |
| Schedule view | A role-specific display of appointment schedules. | AhmedMeselhy |
| MediDesk | The existing practice management system in which clinicians maintain calendars and medical records. | AhmedMeselhy |
| No-show | A booked appointment that the patient neither canceled nor checked in for within 15 minutes of its start time. | yassinshahin |
| Online booking block | A period in which a patient cannot book online and books through reception, set in R38. | yassinshahin |
| Clinical access | A clinician's right to see full details of appointments booked with that clinician, set in BR-2. | Xart3mis |
| Peak load | 200 users on ClinicBook at the same time. | Xart3mis |
| University login | The university's single sign-on, through which every user signs in to ClinicBook. | Xart3mis |
| GDPR | The EU General Data Protection Regulation, which governs how ClinicBook handles personal and health data. | Xart3mis |

## Appendix B: Analysis Models
### B.1 Context diagram
```mermaid
flowchart LR
    patient([Patient]) --> cb[ClinicBook]
    reception([Receptionist]) --> cb
    clinician([Clinician]) --> cb
    login[University login] -->|"user ID, name, email, status"| cb
    cb -->|"bookings and no-show status"| md[MediDesk]
    md -->|"working and blocked times"| cb
    cb -->|"confirmations, reminders, notices"| msg[Messaging service]
    msg -.->|"email or SMS"| patient
```

### B.2 Use cases
```mermaid
flowchart LR
    patient([Patient])
    reception([Receptionist])
    clinician([Clinician])
    subgraph clinicbook [ClinicBook]
        ucSlots("View free slots (R04)")
        ucBook("Book an appointment (R01)")
        ucCancel("Cancel own booking (R14)")
        ucChange("Change own booking (R15)")
        ucList("See upcoming bookings and no-show count (R13, R41)")
        ucChannel("Choose reminder channel (R49)")
        ucBookFor("Book for a patient (R12)")
        ucAny("Cancel or change any booking (R21, R22)")
        ucSched("View all schedules (R26, R29)")
        ucRecord("Record attended or no-show (R34)")
        ucOwn("View own schedule (R27)")
    end
    patient --- ucSlots
    patient --- ucBook
    patient --- ucCancel
    patient --- ucChange
    patient --- ucList
    patient --- ucChannel
    reception --- ucBookFor
    reception --- ucAny
    reception --- ucSched
    reception --- ucRecord
    clinician --- ucOwn
```

### B.3 Appointment status
```mermaid
stateDiagram-v2
    [*] --> Booked: booked online (R01) or by reception (R12)
    Booked --> Canceled: patient (R14) or reception (R21)
    Booked --> Booked: changed to another slot (R15, R22)
    Booked --> Attended: reception records attendance (R34)
    Booked --> NoShow: reception records no-show (R35)
    NoShow --> Attended: corrected by reception (R36)
    Canceled --> [*]
    Attended --> [*]
    NoShow --> [*]
```

## Appendix C: To Be Determined List

| # | Open item | Section | Added by | Status |
|---|---|---|---|---|
| 1 | Reception contact details shown to patients after the change cutoff (phone number, phone hours) | 4.2 | Xart3mis | Open |
| 2 | Move the 24-hour change cutoff into a business rule once 5.5 has an owner | 4.2 | Xart3mis | Closed (BR-1) |
| 3 | Supported languages for appointment reminders | 4.3 | Mariam | Open |
| 4 | Exact reception contact details included in reminders | 4.3 | Mariam | Open |
| 5 | Which clinicians' schedules reception staff can see | 4.4 | AhmedMeselhy | Closed (R29) |
| 6 | Which schedules clinicians can see | 4.4 | AhmedMeselhy | Closed (R30) |
| 7 | Which patient and appointment information appears in each schedule view | 4.4 | AhmedMeselhy | Closed (R31) |
| 8 | Schedule access permissions for reception staff and clinicians | 4.4 | AhmedMeselhy | Closed (R29, R30) |
| 9 | How ClinicBook and MediDesk exchange and synchronize schedule information | 4.4 | AhmedMeselhy | Open |
| 10 | Schedule display and filtering options | 4.4 | AhmedMeselhy | Closed (R32) |
| 11 | Which schedule roles may see whether an appointment is counseling or confidential | 4.4 | AhmedMeselhy | Closed (R33) |
| 12 | No-show statistics for the UHC head (not requested in the case) | 4.5 | yassinshahin | Open |
| 13 | Synchronization interval between ClinicBook and MediDesk | 3.3 | Xart3mis | Open |
| 14 | Hosting provider in the EU | 2.4 | Xart3mis | Open |
| 15 | Budget amount for this financial year | 2.5 | Xart3mis | Open |
| 16 | Go-live deadline | 2.5 | Xart3mis | Open |
| 17 | Protocol of the university login (with University IT) | 3.3 | Xart3mis | Open |
| 18 | Source of staff roles (receptionist, clinician) at login | 3.3 | Xart3mis | Open |
| 19 | Retention period of audit logs (with the DPO) | 5.3 | Xart3mis | Open |
| 20 | Retention period of booking data (with the DPO) | 6 | Xart3mis | Open |
