import { formatIDR } from "../utils/formatIDR";
import type { Invoice } from "../types/invoice";

type InvoiceTableProps = {
  invoices: Invoice[];
};

function InvoiceTable(props: InvoiceTableProps) {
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
    </div>
  );
}

export default InvoiceTable;
