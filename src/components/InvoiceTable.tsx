import { useState } from "react";
import { formatIDR } from "../utils/formatIDR";
import type { Invoice } from "../types/invoice";

type InvoiceTableProps = {
  invoices: Invoice[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onMarkAsPaid: (id: string) => void;
};

function InvoiceTable(props: InvoiceTableProps) {
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(
    null,
  );

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function confirmDelete() {
    if (selectedInvoiceId === null) return;

    props.onDelete(selectedInvoiceId);

    setShowDeleteConfirm(false);
    setSelectedInvoiceId(null);
  }

  function cancelDelete() {
    setShowDeleteConfirm(false);
    setSelectedInvoiceId(null);
  }
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>INVOICE</th>
            <th>CUSTOMER</th>
            <th>ISSUE DATE</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {props.invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td>
                <strong className="invoice-id">{invoice.id}</strong>
              </td>

              <td>
                <div className="customer-cell">
                  <div className="customer-avatar">
                    {invoice.customer.charAt(0)}
                  </div>
                  <div>
                    <strong>{invoice.customer}</strong>
                    <p>{invoice.email}</p>
                  </div>
                </div>
              </td>

              <td>{invoice.date}</td>

              <td>
                <strong>{formatIDR(invoice.amount)}</strong>
              </td>

              <td>
                <span className={`status ${invoice.status.toLowerCase()}`}>
                  <span className="status-dot" />
                  {invoice.status}
                </span>
              </td>
              <td>
                {invoice.status !== "Paid" && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => props.onMarkAsPaid(invoice.id)}
                  >
                    Mark as Paid
                  </button>
                )}

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => props.onEdit(invoice.id)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setSelectedInvoiceId(invoice.id);
                    setShowDeleteConfirm(true);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {props.invoices.length === 0 && (
            <tr>
              <td colSpan={5} className="empty-state">
                No matching invoices found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {showDeleteConfirm && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Delete invoice?</h2>

            <p>
              Are you sure you want to delete invoice {selectedInvoiceId}? This
              action cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={cancelDelete}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={confirmDelete}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InvoiceTable;
