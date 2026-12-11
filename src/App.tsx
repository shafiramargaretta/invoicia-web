import { useState } from "react";
import "./App.css";
import StatCard from "./components/StatCard";
import InvoiceTable from "./components/InvoiceTable";
import Sidebar from "./components/SideBar";
import SearchBar from "./components/SearchBar";
import CreateInvoiceModal from "./components/CreateInvoiceModal";
import PageHeader from "./components/PageHeader";
import Topbar from "./components/TopHeader";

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

  function createInvoice(event: React.SubmitEvent<HTMLFormElement>) {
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
      <Sidebar
        navItems={navItems}
        activePage={activePage}
        onPageChange={setActivePage}
        invoiceCount={invoices.length}
      />

      <main className="main-content">
        <Topbar activePage={activePage} />

        <section className="page-content">
          <PageHeader
            activePage={activePage}
            onCreateInvoice={() => setShowForm(true)}
          />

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
                    <SearchBar search={search} onSearchChange={setSearch} />
                  </div>
                  <span className="result-count">
                    {filteredInvoices.length} records
                  </span>
                </div>

                <InvoiceTable invoices={filteredInvoices} />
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
        <CreateInvoiceModal
          onClose={() => setShowForm(false)}
          onSubmit={createInvoice}
          customer={customer}
          onCustomerChange={setCustomer}
          amount={amount}
          onAmountChange={setAmount}
        />
      )}
    </div>
  );
}

export default App;
