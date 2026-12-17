# Invoicia development plan

**Portfolio goal** — Show potential clients how you solve a small business problem with React and TypeScript. Start with a freelance designer who wants to track client invoices and see who still owes money.

**First milestone** — Use sample data to create an invoice, find it, correct it, mark it paid, and see accurate totals after refreshing the browser.

## Current task · INV-03 · Customer email and form validation

- [ ] Add an email field to the modal and connect it to state in App.
- [ ] Save the email on create and edit. Prefill it on edit and clear it for a new invoice.
- [ ] Show helpful feedback for invalid email, blank customer names and invalid amounts.

## Completed · INV-02 · Mark an invoice as paid

Start in `useInvoices.ts`. Use `updateInvoice` as a guide to write `markAsPaid(id: string)`. Return a copy of the matching invoice with its status set to `"Paid"`. Keep every other invoice unchanged.

- [x] Return the function from the hook and pass it through App to InvoiceTable as a typed callback.
- [x] Show Mark as paid only on Pending and Overdue rows.
- [x] Mark Northstar paid. Confirm paid increases by Rp2,750,000 and outstanding decreases by the same amount.
- [x] Mark Studio Forma paid. Confirm the overdue count drops by one. Run lint and build.

## Completed · INV-01 · Keep invoice IDs unique

Start with a fresh demo in `npm run dev`. Refreshing currently discards changes, so use sample data only.

The hook extracts numeric suffixes with `map` and uses `Math.max(0, ...invoiceNumbers) + 1` to choose the next number.

**Check your work**

- [x] Deleting 002 and creating a new invoice gives 005. The original 004 is unchanged.
- [x] Editing and deleting 005 affects only that row.
- [x] Creating an invoice from an empty list works.
- [x] Run `npm run lint` and `npm run build`. Both pass.

This exercise keeps current rows unique. It can reuse a deleted highest number. Before issuing real invoices, decide how to reserve numbers permanently and handle year changes.

## Next tasks

| Order | Deliverable | What to practice | How to verify |
| --- | --- | --- | --- |
| INV-04 | Save demo invoices in browser storage | Lazy state initialization, effects and checking loaded data | Refresh after edits and payments. Delete all and refresh again. The list stays empty. Update the demo notice. |
| INV-05 | Separate Dashboard and Invoices | Filtering and deriving views from one list | Dashboard shows recent activity. View all opens the complete searchable list. Searching leaves overall totals unchanged. |

## Portfolio release

- [ ] Give visitors a two-minute demo with sample data. Create an invoice, find it, mark it paid, and show the change in outstanding balance. Include a way to reset the demo.
- [ ] Test the workflow on a phone and a desktop, including keyboard navigation and an empty search result.
- [ ] Add automated checks for invoice IDs and payment totals. Document setup and test commands in the README.
- [ ] Publish a live demo with fictional data. Link to it from a short case study covering the problem, screenshots, your role, one bug you fixed, and the limits of browser storage.

## Later decisions

After the first milestone, ask a freelancer how they bill clients and track unpaid work. Use their example to prioritize line items, due dates, PDF export, customer records, and payment history. Keep real customer data out of the demo while planning accounts, storage, access controls, and backups.

## Working routine

Pick one task. Predict what will happen, make a small change, and check it in the browser. Run lint and build. During review, explain which component owns the data and how a click changes it. Record any remaining issue before moving on.
