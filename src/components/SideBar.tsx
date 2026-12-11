import type { ReactNode } from "react";

type NavItem = {
  label: string;
  icon: ReactNode;
};

type SidebarProps = {
  navItems: NavItem[];
  activePage: string;
  onPageChange: (page: string) => void;
  invoiceCount: number;
};

function Sidebar(props: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">i.</div>
        <span>invoicia</span>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav>
        {props.navItems.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${
              props.activePage === item.label ? "active" : ""
            }`}
            onClick={() => props.onPageChange(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}

            {item.label === "Invoices" && (
              <span className="nav-count">{props.invoiceCount}</span>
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
  );
}

export default Sidebar;
