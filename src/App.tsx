import { useState } from "react";
import "./App.css";
import StatCard from "./components/StatCard";
import InvoiceTable from "./components/InvoiceTable";
import Sidebar from "./components/SideBar";
import SearchBar from "./components/SearchBar";
import CreateInvoiceModal from "./components/CreateInvoiceModal";
import PageHeader from "./components/PageHeader";
import Topbar from "./components/TopHeader";
import { formatIDR } from "./utils/formatIDR";
import { useInvoices } from "./hooks/useInvoices";

function App() {
  const { invoices, addInvoice, deleteInvoice, updateInvoice, markAsPaid } =
    useInvoices();

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);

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

    const success = editingInvoiceId
      ? updateInvoice(editingInvoiceId, customer, amount)
      : addInvoice(customer, amount);

    if (!success) {
      return;
    }

    setCustomer("");
    setAmount("");
    setEditingInvoiceId(null);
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
            onCreateInvoice={() => {
              setEditingInvoiceId(null);
              setCustomer("");
              setAmount("");
              setShowForm(true);
            }}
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

                <InvoiceTable
                  invoices={filteredInvoices}
                  onDelete={deleteInvoice}
                  onMarkAsPaid={markAsPaid}
                  onEdit={(id) => {
                    const invoice = invoices.find((item) => item.id === id);

                    if (!invoice) return;

                    setCustomer(invoice.customer);
                    setAmount(String(invoice.amount));
                    setEditingInvoiceId(id);
                    setShowForm(true);
                  }}
                />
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
          mode={editingInvoiceId ? "edit" : "create"}
          onSubmitLabel={
            editingInvoiceId ? "Save changes" : "Create sample invoice"
          }
        />
      )}
    </div>
  );
}

export default App;
