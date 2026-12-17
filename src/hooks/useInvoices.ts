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

  function addInvoice(customer: string, amount: string) {
    const numericAmount = Number(amount);

    if (
      !customer.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return false;
    }
    const invoiceNumbers = invoices.map((invoice) => {
      return Number(invoice.id.split("-")[2]);
    });
    const highestNumber = Math.max(0, ...invoiceNumbers);

    const invoice: Invoice = {
      id: `INV-2026-${String(highestNumber + 1).padStart(3, "0")}`,
      customer: customer.trim(),
      email: "Not provided",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      amount: numericAmount,
      status: "Pending",
    };

    setInvoices((current) => [invoice, ...current]);

    return true;
  }

  function deleteInvoice(id: string) {
    setInvoices((current) => current.filter((invoice) => invoice.id !== id));
  }

  function updateInvoice(id: string, customer: string, amount: string) {
    const numericAmount = Number(amount);

    if (
      !customer.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return false;
    }

    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === id
          ? {
              ...invoice,
              customer: customer.trim(),
              amount: numericAmount,
            }
          : invoice,
      ),
    );

    return true;
  }

  function markAsPaid(id: string) {
    setInvoices((current) => {
      return current.map((invoice) => {
        if (invoice.id === id) {
          return {
            ...invoice,
            status: "Paid",
          };
        }
        return invoice;
      });
    });
  }

  return {
    invoices,
    addInvoice,
    deleteInvoice,
    updateInvoice,
    markAsPaid,
  };
}
