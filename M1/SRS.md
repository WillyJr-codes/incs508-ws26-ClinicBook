<!--
  Headings follow the Week 7 IEEE SRS template.
  Each part has one owner, listed in M1/OWNERS.md. Edit only the parts you own.
  Members may draft their parts with an AI agent using the fill-srs skill; every such use is logged in AI-USE.md.
  Delete this comment before submission.
-->

# Software Requirements Specification: ClinicBook

**Version:** 
**Date:** 
**Team:** 

## Revision History

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-26 | WillyJr-codes | Drafted F1 (4.1) and R01 to R12 |
| 0.2 | 2026-11-27 | Xart3mis | Drafted F2 (4.2), R13 to R23 and 1.1 to 1.5 |
| 0.3 | 2026-11-29 | Mariam | Drafted F3 (4.3) and R24 to R25 |
| 0.4 | 2026-11-29 | AhmedMeselhy | Drafted F4 (4.4) and R26 to R28 |
| 0.5 | 2026-11-30 | AhmedMeselhy | Closed F4 TBD items 5 to 8, 10 and 11 with R29 to R33 |
| 0.6 | 2026-11-30 | yassinshahin | Drafted F5 (4.5) and R34 to R41 |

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
### 2.2 Product Functions
### 2.3 User Classes and Characteristics
### 2.4 Operating Environment
### 2.5 Design and Implementation Constraints
### 2.6 User Documentation
### 2.7 Assumptions and Dependencies

## 3. External Interface Requirements
### 3.1 User Interfaces
### 3.2 Hardware Interfaces
### 3.3 Software Interfaces
### 3.4 Communication Interfaces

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
Patients can cancel a booking, or move it to another free slot, without calling the UHC. A freed slot is available to other patients at once. A change keeps the appointment type and follows the slot rules of F1 (R06 to R08). The number of changes per booking is not limited. Online changes and cancellations end at the change cutoff (R14). After that, the patient phones reception, and reception staff can still cancel or change any booking.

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
- **R14:** The system shall let a patient cancel their own booking online until 24 hours before the slot starts (the change cutoff). (High)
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
### 5.2 Safety Requirements
### 5.3 Security Requirements
### 5.4 Software Quality Attributes
### 5.5 Business Rules

## 6. Other Requirements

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
| R14 | Patient cancels until 24 h before slot | FR | F2 | BG2 | — |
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

## Appendix A: Glossary

| Term | Definition | Added by |
|---|---|---|
| Slot | A free time window with one clinician, as long as the chosen appointment type, that a patient can book. | WillyJr-codes |
| Appointment type | A kind of visit with a fixed length and clinician role, such as general consultation or counseling session. | WillyJr-codes |
| Confidential appointment type | An appointment type whose name ClinicBook keeps out of messages and hides from roles without clinical access. Counseling session is the only one. | WillyJr-codes |
| Booking horizon | How far ahead a patient can book: 14 days. | WillyJr-codes |
| Lead time | The minimum time between now and the start of a bookable slot: 60 minutes. | WillyJr-codes |
| Change cutoff | The latest time a patient can cancel or change a booking online, set in R14. | Xart3mis |
| Change (of a booking) | Moving a booking to another free slot of the same appointment type. The old slot becomes free. | Xart3mis |
| Reminder channel | The patient's selected method for receiving ClinicBook reminders and confirmations. | Mariam |
| Schedule view | A role-specific display of appointment schedules. | AhmedMeselhy |
| MediDesk | The existing practice management system in which clinicians maintain calendars and medical records. | AhmedMeselhy |
| No-show | A booked appointment that the patient neither canceled nor checked in for within 15 minutes of its start time. | yassinshahin |
| Online booking block | A period in which a patient cannot book online and books through reception, set in R38. | yassinshahin |

## Appendix B: Analysis Models

## Appendix C: To Be Determined List

| # | Open item | Section | Added by | Status |
|---|---|---|---|---|
| 1 | Reception contact details shown to patients after the change cutoff (phone number, phone hours) | 4.2 | Xart3mis | Open |
| 2 | Move the 24-hour change cutoff into a business rule once 5.5 has an owner | 4.2 | Xart3mis | Open |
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
