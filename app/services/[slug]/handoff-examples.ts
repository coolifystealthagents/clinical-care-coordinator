type HandoffExample = {
  title: string;
  request: string;
  action: string;
  handoff: string;
  routine: string;
  review: string;
};

export const handoffExamples: Readonly<Partial<Record<string, HandoffExample>>> = {
  "patient-scheduling": {
    "title": "A reschedule request includes a care question",
    "request": "A patient asks to move an appointment and includes a new concern in the same message. The scheduling queue can address availability, while the concern needs your care team.",
    "action": "Follow the approved routing protocol for the concern and keep the scheduling request linked to the same record. Confirm available slots using the authorized procedure without interpreting the symptoms.",
    "handoff": "The scheduling owner receives the appointment status, while the designated clinical contact receives the original question through the approved channel. Each handoff has a recorded owner.",
    "routine": "Reconcile reschedules and cancellations before reminders go out, checking that questions already routed still have an assigned recipient.",
    "review": "Review incomplete scheduling handoffs with the practice lead to clarify which queue owns each follow-up."
  },
  "referral-coordination": {
    "title": "A destination office requests a missing attachment",
    "request": "A receiving office acknowledges a referral but asks for a document that was absent from the packet. The referring team’s queue still shows the referral as sent.",
    "action": "Record the acknowledgment, identify the requested attachment, and route the request to the authorized records owner. Use the approved transfer process once the document is cleared for release.",
    "handoff": "The referral owner sees the destination response, the outstanding item, and the date of any authorized resend. Completion depends on the practice’s confirmation rule.",
    "routine": "Reconcile sent referrals against acknowledgments and flag those with an unanswered request or no assigned follow-up.",
    "review": "Review repeat missing attachments with the referral lead and refine the approved packet checklist."
  },
  "care-gap-outreach": {
    "title": "A patient reports care completed elsewhere",
    "request": "A patient on an approved outreach list says the requested service was completed at another office. The practice record still shows an open outreach item.",
    "action": "Document the patient’s wording, follow the practice’s approved records-request process, and send the response to the authorized reviewer. Keep clinical interpretation and gap closure with the care team.",
    "handoff": "The reviewer gets the patient response, the record-request status, and the original outreach item together. Future outreach follows the reviewer’s recorded disposition.",
    "routine": "Check recent responses before the next outreach batch so patients with pending review follow the correct contact pathway.",
    "review": "Review unresolved outside-record requests with the practice owner to clarify the next administrative follow-up."
  },
  "records-coordination": {
    "title": "A records request identifies two similar patients",
    "request": "An incoming request contains incomplete identifying information and could match more than one record. The requester is waiting for a response.",
    "action": "Pause the release, record the ambiguity in the approved system, and follow the practice’s identity and authorization procedure. Send unresolved identity or disclosure questions to the designated owner.",
    "handoff": "The records owner receives the original request, the missing verification elements, and a documented next action. Release proceeds only after the authorized decision.",
    "routine": "Reconcile pending requests against identity, authorization, and delivery status before closing the queue.",
    "review": "Review recurring incomplete requests with the records lead to improve the approved intake instructions."
  },
  "patient-communication": {
    "title": "A portal message mixes billing and care questions",
    "request": "A patient sends one message asking about an invoice and a change in their care. The administrative inbox receives both requests together.",
    "action": "Preserve the original message, route the care question through the approved clinical pathway, and assign the billing portion to the appropriate administrative owner. Use approved acknowledgment wording.",
    "handoff": "Both recipients receive the relevant context through authorized channels. The communication log records who owns each response so one part is not accidentally closed with the other.",
    "routine": "Check unresolved messages for a named recipient and verify that acknowledgments have not been mistaken for completed responses.",
    "review": "Review mixed-topic messages with the practice lead to clarify routing rules and reduce unnecessary transfers."
  },
  "care-team-administration": {
    "title": "A meeting action has no assigned owner",
    "request": "A care-team meeting ends with an administrative action in the notes, but no recipient or due date is recorded. The next shift needs to know who is following up.",
    "action": "Record the factual action from the approved notes, flag the missing ownership, and request clarification from the meeting lead. Keep any clinical decision in the authorized clinical record.",
    "handoff": "The lead receives the open ownership question. Once confirmed, the action register shows the assigned person, due date, source meeting, and follow-up status.",
    "routine": "At shift handoff, reconcile open administrative actions against the latest approved owner and due date.",
    "review": "Review overdue actions with the team lead to identify recurring gaps in assignment or documentation."
  }
};
