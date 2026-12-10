export const ownerHandoffs: Record<string, [string, string]> = {
  "patient-scheduling": [
    "The visit booking record",
    "For a reschedule, leave the former visit reference, requested time window, accepted slot and confirmation status in the scheduling system. If the appointment type or urgency is unclear, preserve the request and route it to the practice owner using the documented escalation path."
  ],
  "referral-coordination": [
    "Referral status the receiving team can confirm",
    "For a referral awaiting an attachment, record the date received, responsible clinic, missing document and status of the receiving office’s acknowledgment. Send the unresolved referral to the practice’s referral owner with the outstanding item and follow-up date."
  ],
  "care-gap-outreach": [
    "Outreach disposition the care team can review",
    "Record the approved list version, outreach attempt and disposition. If a person raises a clinical question or asks whether the service applies, route the question to the assigned clinician with their preferred callback window."
  ],
  "records-coordination": [
    "A request and delivery history",
    "Record the requester, authorization reference, date range and delivery acknowledgment in the approved queue. When the request lists two date ranges and only one is available, mark the missing range and forward it to the records owner for review."
  ],
  "patient-communication": [
    "A message record with a named recipient",
    "Log the administrative request, callback preference and the assigned recipient. If a caregiver’s communication authorization is unclear, route the question to the privacy or practice owner before sharing any account or visit details."
  ],
  "care-team-administration": [
    "An exception register for the care operations lead",
    "Summarize each open item by queue, owner, last action and next deadline. Separate unresolved records issues from staffing or system interruptions so the operations lead can decide which queue needs additional coverage."
  ]
};
