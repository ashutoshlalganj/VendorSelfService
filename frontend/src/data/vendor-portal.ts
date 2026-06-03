export type VendorInvoice = {
  id: string;
  po: string;
  amount: string;
  status: "Submitted" | "Approved" | "Paid" | "Disputed";
  dueDate: string;
};

export type VendorPayment = {
  batch: string;
  amount: string;
  status: string;
  eta: string;
};

export type VendorPo = {
  id: string;
  buyer: string;
  total: string;
  status: string;
  expectedReceipt: string;
};

export type VendorShipment = {
  id: string;
  po: string;
  carrier: string;
  status: string;
  progress: number;
};

export type VendorRfxInvite = {
  id: string;
  title: string;
  due: string;
  status: "Open" | "Closed" | "Pending";
  nextAction: string;
};

export type VendorMessage = {
  id: string;
  with: string;
  preview: string;
  when: string;
  unread?: boolean;
};

export type VendorAnnouncement = {
  id: string;
  title: string;
  body: string;
  date: string;
  category: string;
};

export type VendorTraining = {
  id: string;
  title: string;
  status: "Not started" | "In progress" | "Completed";
  due: string;
};

export type VendorSupportTicket = {
  id: string;
  summary: string;
  status: string;
  owner: string;
  updated: string;
};

export const vendorPortalInvoices: VendorInvoice[] = [
  { id: "INV-77821", po: "PO-99102", amount: "$128,400", status: "Paid", dueDate: "May 30" },
  { id: "INV-77855", po: "PO-99144", amount: "$42,900", status: "Approved", dueDate: "Jun 5" },
  { id: "INV-77890", po: "PO-99188", amount: "$19,200", status: "Submitted", dueDate: "Jun 18" },
  { id: "INV-77901", po: "PO-99201", amount: "$240,000", status: "Submitted", dueDate: "Jun 26" },
  { id: "INV-77912", po: "PO-99212", amount: "$8,750", status: "Disputed", dueDate: "Jun 8" },
];

export const vendorPortalPayments: VendorPayment[] = [
  { batch: "PB-204", amount: "$128,400", status: "Scheduled", eta: "Jun 22" },
  { batch: "PB-198", amount: "$42,900", status: "In clearing", eta: "Jun 18" },
  { batch: "PB-190", amount: "$19,200", status: "Paid", eta: "Paid Jun 02" },
  { batch: "PB-210", amount: "$40,000", status: "Authorized", eta: "Jun 24" },
];

export const vendorPortalPOs: VendorPo[] = [
  { id: "PO-99102", buyer: "Acme — Indirect", total: "$128,400", status: "Open", expectedReceipt: "Jun 16" },
  { id: "PO-99144", buyer: "Acme — Packaging", total: "$42,900", status: "Partially received", expectedReceipt: "Jun 11" },
  { id: "PO-99188", buyer: "Acme — IT", total: "$19,200", status: "Closed", expectedReceipt: "Delivered" },
  { id: "PO-99210", buyer: "Acme — Facilities", total: "$27,800", status: "Open", expectedReceipt: "Jun 21" },
];

export const vendorPortalShipments: VendorShipment[] = [
  { id: "ASN-771", po: "PO-99102", carrier: "DHL", status: "In transit", progress: 65 },
  { id: "ASN-772", po: "PO-99144", carrier: "Kuehne+Nagel", status: "Arrived at hub", progress: 90 },
  { id: "ASN-773", po: "PO-99210", carrier: "DB Schenker", status: "Pending pickup", progress: 15 },
];

export const vendorPortalRfxInvites: VendorRfxInvite[] = [
  { id: "RFP-118", title: "Enterprise travel management", due: "Jun 12", status: "Open", nextAction: "Answer Q&A" },
  { id: "RFQ-044", title: "Packaging RFQ — Q3", due: "Jun 20", status: "Open", nextAction: "Upload pricing grid" },
  { id: "RFI-017", title: "AI governance tooling", due: "Jul 02", status: "Pending", nextAction: "Review evaluation scope" },
];

export const vendorPortalMessages: VendorMessage[] = [
  { id: "m-1", with: "Acme — Priya Desai", preview: "Please confirm readiness for onsite audit window…", when: "Today", unread: true },
  { id: "m-2", with: "Acme — Marcus Chen", preview: "COI update accepted — no further action.", when: "Yesterday", unread: false },
  { id: "m-3", with: "Acme — Legal Ops", preview: "Clarify indemnity language in RFQ-044 response.", when: "2 days ago", unread: false },
];

export const vendorPortalAnnouncements: VendorAnnouncement[] = [
  { id: "a-1", title: "Q3 sourcing calendar published", body: "Category reviews move one week earlier to accommodate fiscal close activities.", date: "3 days ago", category: "Program" },
  { id: "a-2", title: "Vendor performance forum invites", body: "Annual supplier forum invitations will be shared next Monday.", date: "1 week ago", category: "Events" },
];

export const vendorPortalTrainings: VendorTraining[] = [
  { id: "t-1", title: "Modern slavery refresher", status: "In progress", due: "Jun 15" },
  { id: "t-2", title: "Supplier risk compliance", status: "Not started", due: "Jun 30" },
  { id: "t-3", title: "Sustainability reporting basics", status: "Completed", due: "May 10" },
];

export const vendorPortalSupportTickets: VendorSupportTicket[] = [
  { id: "VL-90821", summary: "Invoice 77912 dispute follow-up", status: "Open", owner: "Procurement operations", updated: "Today" },
  { id: "VL-90807", summary: "Bank account verification delay", status: "In progress", owner: "Finance", updated: "Yesterday" },
  { id: "VL-90789", summary: "ASN detail clarification", status: "Resolved", owner: "Logistics", updated: "Jun 1" },
];
