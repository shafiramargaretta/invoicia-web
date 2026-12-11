type SearchBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

function SearchBar(props: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search invoices..."
      value={props.search}
      onChange={(event) => props.onSearchChange(event.target.value)}
    />
  );
}

export default SearchBar;
