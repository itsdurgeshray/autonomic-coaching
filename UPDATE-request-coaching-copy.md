# Update: Request Coaching copy from the First-Visit Curiosity Questionnaire

Source: *AC: First-Visit Curiosity Questionnaire* ("Request Coaching: Flow and Rules").
Only the copy changed. The flow, the steps, their order and every component are the same as before.

## What changed

| Screen | Before | Now |
| --- | --- | --- |
| Request Coaching · details step | "See if coaching is a fit" / "Log in with your details to save your answers and see your result." | **"Let’s start a conversation"** / "Share a few details so we can get to know you." |
| Qualified (`/welcome`) · heading | "Your journey has begun" | **"We’re excited to have you join us on this journey."** (badge stays "You’re in") |
| Qualified · body | "Justin reads your answers before…" | "Your next step is a free 30-minute discovery call with Justin. Calls run on Tuesdays, and you can start your health assessment while you wait." |
| Qualified · button | "Book my discovery call" | **"Book your discovery call"** |
| Qualified · line under button | "Then we’ll ask you to complete your health assessment…" | "We’ve also emailed you a link back to your client area." |
| Qualified · page title | "Your journey has begun" | "You’re in" |
| Not ready · button | "Read the first chapter free" (site page) | **"Order Responsive Living on Amazon"**, opens Amazon in a new tab, as the doc’s decision requires |
| Book (`/book`) · eyebrow | "Free 30-minute discovery call" | "Free 30-minute call" |
| Book · heading | "Book your discovery call" | **"Let’s find a time to talk."** |
| Book · intro | "A free 30-minute video call with Justin about…" | "You’ve taken the first step. Now book a free discovery call with Justin to explore how Autonomic Coaching could support your health and performance." |
| Book · calendar note | "Times are in your local time zone." | "Times shown in your local time zone." |
| Book · note by the confirm button | "You can reschedule or cancel later…" | "No obligation or commitment. Your details and answers are seen only by the coaching team." |
| Booked · heading | "Your call is booked" | **"You’re booked"** |
| Booked · intro | "We’ve sent the details and a calendar invite to your email." | "Here’s what happens next. We’ve sent the details and a calendar invite to your email and WhatsApp." |
| Booked · call card line | "The video link opens 10 minutes before…" | "Online video call. Find a quiet, private space, and keep any recent blood work or sleep data nearby." (from the 24-hour reminder) |
| Health assessment nudge · body | "Justin reads it before your call…" | "The more Justin knows before your call, the more useful it will be. Complete it any time before then. It saves as you go." |
| Health assessment nudge · button | "Continue my assessment" / "Start my assessment" | "Complete your health assessment" / "Start your health assessment" |

## Already matching the document (no change)

Step 1 intro and all 7 questions with their answers, the optimise follow-up and the skip rule, the urgent-care
note, the details fields and both consent boxes, Step "Is now the right time?", how coaching works, the three
options with their fees and the price note, "Which length feels right for you?", "Does this fit…?", and the
Not ready message.

## Kept as it is, on purpose

- **Step order and numbering.** The portal asks the readiness questions before the details step, so the details
  step still reads "Step 3 of 3". The doc’s heading and body were applied without moving it.
- **"Log in with Zoho"** on the details step stays, because that is where the portal logs people in.
- **"What we’ll discuss" list** from the booking page in the doc was not added as a new block, to keep the
  booking screen as it is. Its points are covered by the new intro.
- **Emails and WhatsApp messages** (welcome, booking confirmation, reminders, nudges, not ready email) are sent by
  the CRM, not shown in the portal, so they are not in this repo.

## Files

- `src/content/requestCoaching.ts`: details step, qualified and not-ready copy
- `src/content/account.ts`: booking page, booked state and health assessment nudge
- `src/app/(app)/welcome/page.tsx`: page title
- `src/components/account/IntakeResult.tsx`: the Amazon button opens in a new tab
