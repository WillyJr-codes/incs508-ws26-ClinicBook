# Software Requirements Specification: ClinicBook

**Version:** 0.9

**Date:** 2026-12-01

**Team:** Mohammed Walid, Yassin Diab, Mariam Ehab, Ahmed Khaled Meselhy, Yassin Shahin

## Revision History

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-26 | WillyJr-codes | Drafted F1 (4.1) and R01 to R12 |
| 0.2 | 2026-11-27 | Xart3mis | Drafted F2 (4.2), R13 to R23 and 1.1 to 1.5 |
| 0.3 | 2026-11-29 | Mariamehab-gif | Drafted F3 (4.3) and R24 to R25 |
| 0.4 | 2026-11-29 | AhmedMeselhy | Drafted F4 (4.4) and R26 to R28 |
| 0.5 | 2026-11-30 | AhmedMeselhy | Closed F4 items 5 to 8, 10 and 11 with R29 to R33 |
| 0.6 | 2026-11-30 | yassinshahin | Drafted F5 (4.5) and R34 to R41 |
| 0.7 | 2026-11-30 | Xart3mis | Drafted title block, 2.1 to 2.7, 3.1 to 3.4, 5.1 to 5.5, 6, Appendix B and R42 to R67 |
| 0.8 | 2026-11-30 | Xart3mis | Moved the change cutoff into BR-1, reworded R14 |
| 0.9 | 2026-12-01 | Xart3mis | Cut the SRS to 15 prototype requirements, renumbered R01 to R15 (old to new: R01, R02, R04>R03, R09>R04, new R05, R14>R06, R15>R07, R17>R08, R24>R09, R25>R10, R29>R11, R30>R12, R33>R13, R34>R14, R38>R15). Rules stay in BR-1 to BR-7. Other requirements and open items moved to docs/production-constraints.md. Edits to other members' parts were agreed with their owners (F1, F3, F4, F5) |
| 0.10 | 2026-12-09 | WillyJr-codes | Added F6 (4.6) and R16 to R20. Moved reception booking out of F1 (4.1.1, 4.1.2 step 5) and the reception cancel and change sentence out of F2 (4.2.1, Xart3mis's text) into F6 |

## 1. Introduction
### 1.1 Purpose
This SRS specifies the requirements for ClinicBook, an online appointment booking system for the University Health Center (UHC) of a Berlin university. It covers booking, changing and canceling appointments, viewing free slots, reminders, and the reception and clinician views of the schedule. It is the basis for design, prototyping and testing in the INCS508 project (Winter 2026).

### 1.2 Document Conventions
- Each requirement has an ID (R01, R02, …), reads "The system shall …", describes one testable behavior, and ends with its priority in brackets: High, Medium or Low.
- Features are numbered F1 to F6. F5 was deleted in Milestone 2. Business goals BG1 to BG4 are those of the case (see 1.5).
- In chapter 4, each requirement reads `R07 (FR, F3): The system shall …`: ID, class and feature, then the text. A requirement that is new, changed or removed since Milestone 1 starts with `[new]`, `[modified]` or `[deleted]`. A deleted requirement keeps its original text.
- The Requirements Overview classifies each requirement as FR (functional), NFR (nonfunctional) or C (constraint).
- Each rule or number is stated once, in one requirement or in chapter 5 (Business Rules). Other requirements refer to it by ID.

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
ClinicBook offers five active features (F1 to F4 and F6), described in chapter 4:
- F1: View Available Slots and Book an Appointment (4.1)
- F2: Change or Cancel an Appointment (4.2)
- F3: Appointment Reminders (4.3)
- F4: Reception and Clinician Schedule Management (4.4)
- F5: No-Show Handling (4.5), deleted in Milestone 2
- F6: Reception Booking for Phone and Walk-in Patients (4.6)

Login, the MediDesk exchange and the reminder channels support these features (chapter 3).

### 2.3 User Classes and Characteristics
| User class | Who | Main use |
|---|---|---|
| Patient (student) | Enrolled student | Finds free slots, books, changes and cancels appointments, and sees upcoming bookings (F1, F2) |
| Patient (employee) | University employee | Same rights and use as a student patient |
| Receptionist | UHC reception team member | Books for patients who phone or walk in, cancels or changes any booking (F6), and views all schedules (F4) |
| Clinician | General physician, nurse or psychologist | Views their own schedule (F4) |

The UHC head (Dr. Kessler), the data protection officer (Mr. Brandt) and University IT (Mr. Wagner) are stakeholders and do not use ClinicBook. The case asks for no administrator interface, so ClinicBook has none.

### 2.4 Operating Environment
ClinicBook is a web application that runs in a browser on phones and PCs. Reception staff and clinicians use PCs at the UHC. There is no native app.

### 2.5 Design and Implementation Constraints
- Users sign in with their university account (R01).
- ClinicBook processes health data about identifiable people. The case sets this as a constraint; the resulting production constraints are in `docs/production-constraints.md`.
- The budget is limited and fixed by the university for this financial year.
- ClinicBook holds no medical records.

### 2.6 Assumptions and Dependencies
Assumptions
- The university login tells ClinicBook who the user is and whether they are a student or an employee.
- MediDesk keeps clinician working and blocked times.
- Phone reception stays open for bookings, changes and cancellations after the change cutoff.
- Patients can receive email or SMS.

Dependencies
- University IT provides the university login.
- MediDesk provides a way to read and write its calendars.
- A messaging service sends the email and SMS messages.

## 3. External Interface Requirements
### 3.1 User Interfaces
ClinicBook has one web interface with a set of screens for each user class (2.3).
- Patients: login, booking (appointment type, date and free slots), upcoming bookings with cancel and change, and reminder channel choice.
- Reception staff: a day schedule of all clinicians, booking for a patient, and cancel and change of any booking.
- Clinicians: a day schedule of their own appointments.

### 3.2 Hardware Interfaces
ClinicBook has no hardware interface. It runs in a browser on standard PCs and phones and needs no kiosk, card reader or printer.

### 3.3 Software Interfaces
Every user signs in through the university login, a single sign-on. ClinicBook receives the user ID, name, email address and student or employee status.

ClinicBook reads each clinician's working and blocked times from MediDesk. It sends new, changed and canceled bookings to MediDesk calendars. Medical records stay in MediDesk.

ClinicBook passes each message to a messaging service that sends it by email or SMS (3.4). It gives the service the recipient's address or number and the message text.

### 3.4 Communication Interfaces
ClinicBook sends confirmations, reminders and notices to patients by email or SMS. The patient chooses the channel, with email as the default.

## 4. System Features

### 4.1 F1: View Available Slots and Book an Appointment
#### 4.1.1 Description and Priority
Students and university employees log in with their university account, look up free appointment slots and book one without calling the UHC. Reception staff book for patients who phone or walk in (F6). ClinicBook offers four appointment types: general consultation (15 minutes, physician), extended consultation (30 minutes, physician), nurse visit for vaccinations or blood pressure checks (15 minutes, nurse) and counseling session (50 minutes, psychologist). Counseling is the confidential appointment type (BR-2). Slots follow the opening hours, booking horizon and lead time in BR-3 to BR-5. A patient may hold any number of active bookings.

Priority: High. Patients who book online no longer need the phone line, which serves BG3 directly and reduces the reception team's phone time (BG1).

#### 4.1.2 Stimulus/Response Sequences
1. The patient opens the booking screen. The system shows the free slots for the first appointment type on the first open day that has free slots.
2. The patient picks an appointment type and a date. The system shows the matching free slots, grouped by clinician.
3. The patient selects a slot. The system reserves it, shows the date, time and clinician on screen, and sends a confirmation message on the patient's chosen reminder channel (R21).
4. The patient selects a slot that another user booked a moment earlier. The system rejects the booking and asks the patient to pick another slot.

#### 4.1.3 Requirements
R01 (C, F1): The system shall let only students and university employees who are logged in with their university account book appointments online. (High)

R02 (FR, F1): The system shall offer the appointment types general consultation (15 minutes, physician), extended consultation (30 minutes, physician), nurse visit (15 minutes, nurse) and counseling session (50 minutes, psychologist). (High)

R03 (FR, F1): The system shall show patients the free slots for a selected appointment type and date, applying the slot rules BR-3 to BR-5. (High)

[modified] R04 (FR, F1): The system shall reject a booking for a slot that is already booked and ask the user to choose another slot. (High)

R05 (FR, F1): The system shall reserve a free slot for the patient who selects it, so that no other user can book that slot. (High)

[new] R21 (FR, F1): The system shall send the patient a confirmation on their chosen channel (3.4) when they book a slot online, without naming a confidential appointment type (BR-2). (Medium)

### 4.2 F2: Change or Cancel an Appointment
#### 4.2.1 Description and Priority
Patients can cancel a booking, or move it to another free slot, without calling the UHC. A freed slot is available to other patients at once. A change keeps the appointment type and follows the slot rules BR-3 to BR-5. The number of changes per booking is not limited. Online changes and cancellations end at the change cutoff (BR-1). After that, the patient phones reception, which can still cancel or change the booking (F6).

Priority: High. Canceling early frees slots for other patients, which serves BG2, and removes a reason to phone the UHC (BG1).

#### 4.2.2 Stimulus/Response Sequences
1. The patient opens their bookings. The system lists their upcoming bookings and offers cancel and change on each booking that is before the change cutoff.
2. The patient cancels a booking. The system cancels it, frees the slot and sends a confirmation on the patient's chosen reminder channel (R22).
3. The patient changes a booking and picks a new free slot of the same appointment type. The system books the new slot, frees the old one and sends a confirmation (R22).
4. The patient picks a new slot that another user booked a moment earlier. The system rejects it (R04) and keeps the original booking (R08).
5. The patient opens a booking that is past the change cutoff. The system offers neither cancel nor change and tells the patient to contact reception.

#### 4.2.3 Requirements
R06 (FR, F2): The system shall let a patient cancel their own booking online until the change cutoff (BR-1). (High)

R07 (FR, F2): The system shall let a patient change their own booking online to another free slot until the change cutoff (BR-1). (High)

R08 (FR, F2): The system shall keep the original booking when the new slot of a change cannot be booked. (High)

[new] R22 (FR, F2): The system shall send the patient a confirmation on their chosen channel (3.4) when they cancel or change their own booking online, without naming a confidential appointment type (BR-2). (Medium)

### 4.3 F3: Appointment Reminders
#### 4.3.1 Description and Priority
ClinicBook sends patients an appointment reminder 24 hours before a booked appointment on the patient's chosen reminder channel. The reminder includes the date, time and clinician, and omits the appointment type for confidential appointments (BR-2).

Priority: High. Reminders help reduce missed appointments, which serves BG2.

#### 4.3.2 Stimulus/Response Sequences
1. A booked appointment reaches 24 hours before its start time. The system sends the patient a reminder on their chosen channel.
2. The system includes the date, time and clinician in the reminder.
3. The system omits the appointment type name for a confidential appointment.

#### 4.3.3 Requirements
R09 (FR, F3): The system shall send the patient a reminder 24 hours before a booked appointment on the patient's chosen reminder channel. (High)

R10 (FR, F3): The system shall include the appointment date, time and clinician in each reminder and omit the appointment type name when the appointment type is confidential (BR-2). (High)

### 4.4 F4: Reception and Clinician Schedule Management
#### 4.4.1 Description and Priority
Reception staff and clinicians use role-specific schedule views. Reception staff see the appointments of all clinicians for a selected day (R11). Clinicians see only their own appointments (R12). Confidential details are hidden from reception staff as set in R13 and BR-2.

Priority: High for schedule access and confidentiality.

#### 4.4.2 Stimulus/Response Sequences
1. A reception team member opens the schedule view for a day. The system shows the appointments of all clinicians for that day (R11) and applies R13.
2. A clinician opens the schedule view. The system shows only that clinician's own appointments (R12).

#### 4.4.3 Requirements
R11 (FR, F4): The system shall show reception staff the appointments of all clinicians for a selected day. (High)

R12 (FR, F4): The system shall show each clinician only the appointments booked with that clinician. (High)

R13 (FR, F4): The system shall show "Confidential" in place of the appointment type and the clinician of a confidential appointment in the reception schedule view (BR-2). (High)

### 4.5 F5: No-Show Handling
#### 4.5.1 Description and Priority
Reception staff record whether the patient attended each booked appointment or did not show up. A booked appointment counts as a no-show under BR-7. A patient who reaches the no-show limit (BR-6) cannot book online for a while and books through reception instead.

Priority: High. Missed appointments waste slots other patients could have used, so recording and limiting no-shows serves BG2 directly.

#### 4.5.2 Stimulus/Response Sequences
1. A reception team member opens a booked appointment at least 15 minutes after its start, and the patient has not checked in. The system lets them record it as a no-show.
2. A reception team member records an appointment as attended. The system saves that status.
3. A patient reaches the no-show limit. The system blocks online booking for that patient and shows the date the block ends.

#### 4.5.3 Requirements
R14 (FR, F5): The system shall let only reception staff record a booked appointment as attended or as a no-show, and as a no-show only after the grace period in BR-7. (High)

R15 (FR, F5): The system shall block a patient from booking online once the patient reaches the no-show limit (BR-6). (High)

### 4.6 F6: Reception Booking for Phone and Walk-in Patients
#### 4.6.1 Description and Priority
Patients who phone the UHC or come to the front desk book through reception. A receptionist finds the patient by name or university user ID and books, changes or cancels appointments for them. Reception bookings follow the same slot rules as online bookings (BR-3 to BR-5), and reception staff can book every appointment type, counseling included. The change cutoff (BR-1) applies only to patients, so reception staff can cancel or change any booking at any time. A change keeps the appointment type. After each action the patient gets a confirmation on their chosen channel (3.4), and the confirmation leaves out the type of a confidential appointment (BR-2).

Priority: High. Phone and walk-in booking stay open next to online booking, and reception books those patients into the same slots that patients book online. A booking made in ClinicBook takes less of the receptionist's call time, which serves BG1.

#### 4.6.2 Stimulus/Response Sequences
1. A receptionist searches for a patient by name or university user ID. The system lists the matching students and employees.
2. The receptionist selects a patient, an appointment type, a date and a free slot. The system books the slot for that patient under BR-3 to BR-5 and sends the patient a confirmation.
3. The receptionist cancels a booking, before or after the change cutoff. The system cancels it, frees the slot and sends the patient a confirmation.
4. The receptionist changes a booking to a free slot of the same appointment type. The system books the new slot, frees the old one and sends the patient a confirmation.
5. The receptionist picks a slot that another user booked a moment earlier. The system rejects it (R04) and asks for another slot.

#### 4.6.3 Requirements
[new] R16 (FR, F6): The system shall let reception staff find a patient by name or university user ID. (Medium)

[new] R17 (FR, F6): The system shall let reception staff book a free slot of any appointment type for a selected patient, applying the slot rules BR-3 to BR-5. (High)

[new] R18 (FR, F6): The system shall let reception staff cancel any booking at any time, including after the change cutoff (BR-1). (Medium)

[new] R19 (FR, F6): The system shall let reception staff change any booking at any time, including after the change cutoff (BR-1), to a free slot of the same appointment type. (Medium)

[new] R20 (FR, F6): The system shall send the patient a confirmation on their chosen channel (3.4) for each booking, change or cancellation that reception staff make, without naming a confidential appointment type (BR-2). (Medium)

## 5. Business Rules
Each rule is stated here once. Requirements refer to it by ID.

| ID | Rule | Used by |
|---|---|---|
| BR-1 | A patient may cancel or change a booking online until 24 hours before the slot starts. | R06, R07, R18, R19 |
| BR-2 | Counseling session is the only confidential appointment type. Only a clinician has clinical access, and only to appointments booked with that clinician. Reception staff have none. | R10, R13, R20, R21, R22 |
| BR-3 | Slots are offered only from 08:00 to 16:00 Monday to Thursday and from 08:00 to 13:00 on Friday. No slots on Saturday or Sunday. | R03, R17 |
| BR-4 | Slots are offered only up to 14 days after the current date. | R03, R17 |
| BR-5 | Slots are offered only from 60 minutes after the current time. | R03, R17 |
| BR-6 | A patient with 3 no-shows within 90 days is blocked from booking online for 30 days. No-shows of confidential appointment types do not count. | R15 |
| BR-7 | A no-show is a booked appointment that the patient neither canceled nor checked in for within 15 minutes of its start time. Reception staff can record it only after those 15 minutes. | R14 |

Production constraints and the requirements removed in version 0.9 are in `docs/production-constraints.md`.

## Requirements Overview

| ID | Requirement | Class (FR/NFR/C) | Feature | Case trace | Prototype trace |
|---|---|---|---|---|---|
| R01 | Only logged-in students and employees book online | C | F1 | Constraint: Patients must log in using their existing university account | Login page |
| R02 | Four appointment types with fixed durations | FR | F1 | BG3 | Patient > Book |
| R03 | Show free slots by type and date | FR | F1 | Scope: Viewing available appointment slots | Patient > Book |
| R04 | Prevent double booking of a slot | FR | F1 | BG3 | Patient > Book > Book this slot |
| R05 | Reserve the selected free slot for the patient | FR | F1 | BG3 | Patient > Book > Book this slot |
| R06 | Patient cancels until the change cutoff | FR | F2 | BG2 | Patient > Appointments > Cancel |
| R07 | Patient changes until the change cutoff | FR | F2 | BG2 | Patient > Appointments > Change |
| R08 | Keep original booking if change fails | FR | F2 | BG3 | Patient > Appointments > Change |
| R09 | Reminder 24 hours before a booked appointment | FR | F3 | BG2 | Reminders > Outbox |
| R10 | Reminder content hides confidential appointment type | FR | F3 | BG4 | Reminders > Outbox |
| R11 | Reception sees all clinicians' appointments for a day | FR | F4 | Scope: Reception and clinician views of the schedule | Reception > Schedule |
| R12 | Clinicians see only their own appointments | FR | F4 | BG4 | Clinician > My schedule |
| R13 | Reception view hides type and clinician of confidential appointments | FR | F4 | BG4 | Reception > Schedule |
| R14 | Only reception records attended or no-show, after 15 min | FR | F5 | BG2 | Reception > Schedule |
| R15 | 30-day online block after 3 no-shows in 90 days | FR | F5 | BG2 | Patient > Book (Nils) |
| R16 | Reception finds a patient by name or user ID | FR | F6 | BG1 | Reception > Book for patient |
| R17 | Reception books a slot of any type for a patient | FR | F6 | BG1 | Reception > Book for patient |
| R18 | Reception cancels any booking at any time | FR | F6 | Scope: Booking, changing, and canceling appointments | Reception > Schedule > Cancel appointment |
| R19 | Reception changes any booking at any time | FR | F6 | Scope: Booking, changing, and canceling appointments | Reception > Schedule > Change time |
| R20 | Confirmation of reception actions hides confidential type | FR | F6 | BG4 | Reminders > Outbox |

## Appendix A: Glossary

| Term | Definition | Added by |
|---|---|---|
| Slot | A free time window with one clinician, as long as the chosen appointment type, that a patient can book. | WillyJr-codes |
| Appointment type | A kind of visit with a fixed length and clinician role, such as general consultation or counseling session. | WillyJr-codes |
| Confidential appointment type | An appointment type whose name ClinicBook keeps out of messages and hides from roles without clinical access, set in BR-2. | WillyJr-codes |
| Booking horizon | How far ahead a patient can book, set in BR-4. | WillyJr-codes |
| Lead time | The minimum time between now and the start of a bookable slot, set in BR-5. | WillyJr-codes |
| Change cutoff | The latest time a patient can cancel or change a booking online, set in BR-1. | Xart3mis |
| Change (of a booking) | Moving a booking to another free slot of the same appointment type. The old slot becomes free. | Xart3mis |
| Reminder channel | The patient's selected method for receiving ClinicBook reminders and confirmations. | Mariam |
| Schedule view | A role-specific display of appointment schedules. | AhmedMeselhy |
| MediDesk | The existing practice management system in which clinicians maintain calendars and medical records. | AhmedMeselhy |
| No-show | A booked appointment that the patient neither canceled nor checked in for within the grace period, set in BR-7. | yassinshahin |
| Online booking block | A period in which a patient cannot book online and books through reception, set in BR-6. | yassinshahin |
| Clinical access | A clinician's right to see full details of appointments booked with that clinician, set in BR-2. | Xart3mis |
| University login | The university's single sign-on, through which every user signs in to ClinicBook. | Xart3mis |
| Walk-in patient | A patient who comes to the UHC front desk to book an appointment. | WillyJr-codes |

## Appendix B: Analysis Models
### B.1 Context diagram
```mermaid
flowchart LR
    patient([Patient]) --> cb[ClinicBook]
    reception([Receptionist]) --> cb
    clinician([Clinician]) --> cb
    login[University login] -->|"user ID, name, email, status"| cb
    cb -->|"bookings"| md[MediDesk]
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
        ucSlots("View free slots (R03)")
        ucBook("Book an appointment (R01, R05)")
        ucCancel("Cancel own booking (R06)")
        ucChange("Change own booking (R07)")
        ucSched("View all schedules (R11)")
        ucFind("Find a patient (R16)")
        ucBookFor("Book for a patient (R17)")
        ucCancelAny("Cancel any booking (R18)")
        ucChangeAny("Change any booking (R19)")
        ucOwn("View own schedule (R12)")
    end
    patient --- ucSlots
    patient --- ucBook
    patient --- ucCancel
    patient --- ucChange
    reception --- ucSched
    reception --- ucFind
    reception --- ucBookFor
    reception --- ucCancelAny
    reception --- ucChangeAny
    clinician --- ucOwn
```

### B.3 Appointment status
```mermaid
stateDiagram-v2
    [*] --> Booked: booked online (R05)
    [*] --> Booked: booked by reception (R17)
    Booked --> Canceled: patient (R06)
    Booked --> Canceled: reception (R18)
    Booked --> Booked: changed to another slot (R07)
    Booked --> Booked: changed by reception (R19)
    Canceled --> [*]
```

## Appendix C: To Be Determined List

| # | Open item | Section | Added by | Status |
|---|---|---|---|---|
| 1 | Reception contact details shown to patients after the change cutoff (phone number, phone hours) | 4.2 | Xart3mis | Open |
| 2 | Move the 24-hour change cutoff into a business rule | 4.2 | Xart3mis | Closed (BR-1) |
| 3 | Supported languages for appointment reminders | 4.3 | Mariam | Open |
| 4 | Exact reception contact details included in reminders | 4.3 | Mariam | Open |
| 5 | Which clinicians' schedules reception staff can see | 4.4 | AhmedMeselhy | Closed (R11) |
| 6 | Which schedules clinicians can see | 4.4 | AhmedMeselhy | Closed (R12) |
| 7 | Which patient and appointment information appears in each schedule view | 4.4 | AhmedMeselhy | Closed (R13) |
| 8 | Schedule access permissions for reception staff and clinicians | 4.4 | AhmedMeselhy | Closed (R11, R12) |
| 10 | Schedule display and filtering options | 4.4 | AhmedMeselhy | Closed (removed in 0.9) |
| 11 | Which schedule roles may see whether an appointment is counseling or confidential | 4.4 | AhmedMeselhy | Closed (R13) |
| 12 | No-show statistics for the UHC head (not requested in the case) | 4.5 | yassinshahin | Open |

Items 9 and 13 to 20 moved to `docs/production-constraints.md` in version 0.9.
