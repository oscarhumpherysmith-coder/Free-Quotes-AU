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
    partnerName: "",
    shareNote: "If the partner is Sirelo, they may share your details with matched removalists (Sirelo says up to five). If the partner is Muval, your enquiry goes to Muval's booking platform.",
    mode: "embed",
    url: "",
    embedSrc: "",
    formAction: ""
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
