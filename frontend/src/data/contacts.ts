import type { VendorContact } from "@/types";

export const seedContacts: VendorContact[] = [
  {
    id: "c-1",
    vendorId: "v-001",
    name: "Ingrid Vogel",
    role: "Account Director",
    email: "i.vogel@northwind.example",
    phone: "+49 30 555 01422",
    primary: true,
  },
  {
    id: "c-2",
    vendorId: "v-001",
    name: "Jonas Weber",
    role: "Billing",
    email: "billing@northwind.example",
    phone: "+49 30 555 01423",
    primary: false,
  },
  {
    id: "c-3",
    vendorId: "v-002",
    name: "Carlos Mendes",
    role: "Compliance Lead",
    email: "c.mendes@helios.example",
    phone: "+34 915 555 221",
    primary: true,
  },
  {
    id: "c-4",
    vendorId: "v-003",
    name: "Amelia Wright",
    role: "Customer Success",
    email: "amelia.w@apexcloud.example",
    phone: "+1 415 555 0192",
    primary: true,
  },
];
