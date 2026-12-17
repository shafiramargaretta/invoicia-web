type CreateInvoiceModalProps = {
  onClose: () => void;
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  customer: string;
  onCustomerChange: (value: string) => void;
  amount: string;
  onAmountChange: (value: string) => void;
  mode: "create" | "edit";
  onSubmitLabel: string;
};

function CreateInvoiceModal(props: CreateInvoiceModalProps) {
  return (
    <div className="modal-backdrop" onClick={props.onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">NEW DOCUMENT</p>
            <h2 id="modal-title">
              {props.mode === "create" ? "Create invoice" : "Edit invoice"}
            </h2>
          </div>

          <button
            className="close-button"
            onClick={props.onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <p className="modal-description">
          {props.mode === "create"
            ? "Create a sample invoice to test the dashboard."
            : "Update the details of this invoice."}
        </p>

        <form onSubmit={props.onSubmit}>
          <label htmlFor="customer">Customer name</label>
          <input
            id="customer"
            value={props.customer}
            onChange={(event) => props.onCustomerChange(event.target.value)}
            placeholder="e.g. Acme Studio"
            required
          />

          <label htmlFor="amount">Total amount (IDR)</label>
          <input
            id="amount"
            type="number"
            min="1"
            step="1"
            value={props.amount}
            onChange={(event) => props.onAmountChange(event.target.value)}
            placeholder="e.g. 2500000"
            required
          />

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={props.onClose}
            >
              Cancel
            </button>

            <button className="primary-button" type="submit">
              {props.onSubmitLabel}
            </button>
          </div>
        </form>

        <p className="demo-note">
          Demo only: invoices are stored in browser memory and will reset when
          the page is refreshed.
        </p>
      </section>
    </div>
  );
}

export default CreateInvoiceModal;
