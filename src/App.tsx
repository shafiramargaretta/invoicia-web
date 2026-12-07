import { useState } from "react";
import "./App.css";
import StatCard from "./components/StatCard";

type Invoice = {
  id: string;
  customer: string;
  email: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
};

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

const formatIDR = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

function App() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");

  const paid = invoices
    .filter((invoice) => invoice.status === "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  const outstanding = invoices
    .filter((invoice) => invoice.status !== "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  const filteredInvoices = invoices.filter((invoice) =>
    `${invoice.id} ${invoice.customer} ${invoice.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  function createInvoice(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !customer.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return;
    }

    const invoice: Invoice = {
      id: `INV-2026-${String(invoices.length + 1).padStart(3, "0")}`,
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
    setCustomer("");
    setAmount("");
    setShowForm(false);
    setActivePage("Invoices");
  }

  const navItems = [
    { label: "Dashboard", icon: "▦" },
    { label: "Invoices", icon: "▤" },
    { label: "Customers", icon: "♙" },
    { label: "Payments", icon: "↔" },
    { label: "Settings", icon: "⚙" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">i.</div>
          <span>invoicia</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activePage === item.label ? "active" : ""
              }`}
              onClick={() => setActivePage(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.label === "Invoices" && (
                <span className="nav-count">{invoices.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-dot" />
            <strong>Portfolio edition</strong>
            <p>Your invoicing workspace</p>
          </div>
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Your Workspace</strong>
              <p>Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{activePage}</strong>
          </div>
          <div className="topbar-right">
            <span className="today">October 2026</span>
            <div className="avatar small">S</div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-title-row">
            <div>
              <p className="eyebrow">YOUR BUSINESS AT A GLANCE</p>
              <h1>
                {activePage === "Dashboard" ? "Good morning." : activePage}
              </h1>
              <p className="subtitle">
                {activePage === "Dashboard"
                  ? "Here's what's happening with your invoices."
                  : `Manage your ${activePage.toLowerCase()} in one place.`}
              </p>
            </div>
            <button
              className="primary-button"
              onClick={() => setShowForm(true)}
            >
              <span>＋</span> Create invoice
            </button>
          </div>

          {activePage === "Dashboard" || activePage === "Invoices" ? (
            <>
              <div className="stats-grid">
                <StatCard
                  title="Total invoices"
                  value={invoices.length}
                  description="Invoices need to collect"
                  icon="▤"
                  iconColor="purple"
                />

                <StatCard
                  title="Paid invoices"
                  value={formatIDR(paid)}
                  description="Value marked as paid"
                  icon="✓"
                  iconColor="green"
                />

                <StatCard
                  title="Outstanding"
                  value={formatIDR(outstanding)}
                  description="Unpaid invoice value"
                  icon="◷"
                  iconColor="orange"
                />

                <StatCard
                  title="Overdue invoices"
                  value={invoices.filter((i) => i.status === "Overdue").length}
                  description="Require follow-up"
                  icon="!"
                  iconColor="orange"
                />
              </div>

              <section className="invoice-panel">
                <div className="panel-header">
                  <div>
                    <h2>Recent invoices</h2>
                    <p>Keep track of your latest billing activity.</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActivePage("Invoices")}
                  >
                    View all →
                  </button>
                </div>

                <div className="table-toolbar">
                  <div className="search-box">
                    <span>⌕</span>
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search invoices..."
                      aria-label="Search invoices"
                    />
                  </div>
                  <span className="result-count">
                    {filteredInvoices.length} records
                  </span>
                </div>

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
                      {filteredInvoices.map((invoice) => (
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
                            <span
                              className={`status ${invoice.status.toLowerCase()}`}
                            >
                              <span className="status-dot" />
                              {invoice.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredInvoices.length === 0 && (
                        <tr>
                          <td colSpan={5} className="empty-state">
                            No matching invoices found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="panel-footer">
                  Sample data for development · Not connected to a database
                </div>
              </section>
            </>
          ) : (
            <section className="placeholder-panel">
              <div className="placeholder-icon">✳</div>
              <h2>{activePage} workspace</h2>
              <p>
                This section will become functional in a later development step.
                Your dashboard and invoice list are ready to explore.
              </p>
              <button
                className="secondary-button"
                onClick={() => setActivePage("Dashboard")}
              >
                Return to dashboard
              </button>
            </section>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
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
                <h2 id="modal-title">Create invoice</h2>
              </div>
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <p className="modal-description">
              Create a sample invoice to test the dashboard.
            </p>

            <form onSubmit={createInvoice}>
              <label htmlFor="customer">Customer name</label>
              <input
                id="customer"
                value={customer}
                onChange={(event) => setCustomer(event.target.value)}
                placeholder="e.g. Acme Studio"
                required
              />

              <label htmlFor="amount">Total amount (IDR)</label>
              <input
                id="amount"
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="e.g. 2500000"
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button className="primary-button" type="submit">
                  Create sample invoice
                </button>
              </div>
            </form>
            <p className="demo-note">
              Demo only: invoices are stored in browser memory and will reset
              when the page is refreshed.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
