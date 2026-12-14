import { Form, InputGroup } from "react-bootstrap";

function SearchBar({ search, onSearchChange }) {
  return (
    <InputGroup className="search-control mb-3">
      <InputGroup.Text>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true">
          <circle
            cx="10.8"
            cy="10.8"
            r="6.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="m16 16 4.2 4.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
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
