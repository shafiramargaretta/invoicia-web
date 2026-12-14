import { useState } from "react";
import type { Invoice } from "../types/invoice";

const initialInvoices: Invoice[] = [
  {
    id: "INV-2026-001",
    customer: "Acme Studio",
    email: "hello@acme.example",
    date: "Oct 12, 2026",
    amount: 4500000,
    status: "Paid",
  },
  {
    id: "INV-2026-002",
    customer: "Northstar Co.",
    email: "finance@northstar.example",
    date: "Oct 10, 2026",
    amount: 2750000,
    status: "Pending",
  },
  {
    id: "INV-2026-003",
    customer: "Studio Forma",
    email: "admin@forma.example",
    date: "Oct 05, 2026",
    amount: 1800000,
    status: "Overdue",
  },
  {
    id: "INV-2026-004",
    customer: "Mono Creative",
    email: "accounts@mono.example",
    date: "Oct 02, 2026",
    amount: 3200000,
    status: "Paid",
  },
];

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);

  return {
    invoices,
    setInvoices,
  };
}
