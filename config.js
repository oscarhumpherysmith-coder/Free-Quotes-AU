/**
 * Partner settings for the quote pages.
 * Leave names and URLs empty until a program has approved Oscar and sent
 * a real referral link or embed code. Empty values keep the pages honest:
 * they stay "not taking enquiries" and do not collect personal details.
 *
 * mode:
 *   "link"  — after consent, send the person to the partner's own form (Why Solar, Muval, find.deals, Solar Choice)
 *   "embed" — after consent, show the partner's iframe (Sirelo)
 *   "form"  — local form posted to a free form backend (only if a partner will receive the enquiry)
 */
window.LEAD_CONFIG = {
  solar: {
    partnerName: "",
    shareNote: "The named partner may connect you with one or more of their installer partners so you can get a quote.",
    mode: "link",
    url: "",
    embedSrc: "",
    formAction: ""
  },
  removalists: {
    partnerName: "E Team Removals",
    shareNote: "Your enquiry is emailed to Oscar, who passes it to E Team Removals only. It is not sent to any other removalist. E Team Removals covers Sydney, Newcastle, Central Coast, Brisbane and Melbourne, and does full home or office moves only (no single items, small jobs or rubbish removal).",
    mode: "form",
    url: "",
    embedSrc: "",
    formAction: "https://formsubmit.co/oscar.humpherysmith@gmail.com",
    formProvider: "FormSubmit (formsubmit.co)"
  },
  heatPumps: {
    partnerName: "",
    shareNote: "The named partner may connect you with one or more of their installer or supplier partners so you can get a quote.",
    mode: "link",
    url: "",
    embedSrc: "",
    formAction: ""
  }
};
