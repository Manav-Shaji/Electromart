import { Form, InputGroup } from "react-bootstrap";
import { Search } from "lucide-react";

function SearchBar({ search, onSearchChange }) {
  return (
    <InputGroup className="search-control mb-3">
      <InputGroup.Text>
        <Search width="18" height="18" aria-hidden="true" />
      </InputGroup.Text>

      <Form.Control
        id="product-search"
        type="search"
        aria-label="Search products by name or brand"
        placeholder="Search products or brands..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </InputGroup>
  );
}

export default SearchBar;
