type PageHeaderProps = {
  activePage: string;
  onCreateInvoice: () => void;
};

function PageHeader(props: PageHeaderProps) {
  return (
    <div className="page-title-row">
      <div>
        <p className="eyebrow">YOUR BUSINESS AT A GLANCE</p>

        <h1>
          {props.activePage === "Dashboard"
            ? "Good morning."
            : props.activePage}
        </h1>

        <p className="subtitle">
          {props.activePage === "Dashboard"
            ? "Here's what's happening with your invoices."
            : `Manage your ${props.activePage.toLowerCase()} in one place.`}
        </p>
      </div>

      <button className="primary-button" onClick={props.onCreateInvoice}>
        <span>＋</span> Create invoice
      </button>
    </div>
  );
}

export default PageHeader;
