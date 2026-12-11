type TopbarProps = {
  activePage: string;
};

function Topbar(props: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>{props.activePage}</strong>
      </div>

      <div className="topbar-right">
        <span className="today">October 2026</span>
        <div className="avatar small">S</div>
      </div>
    </header>
  );
}

export default Topbar;
