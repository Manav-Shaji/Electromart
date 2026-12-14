import { Form } from "react-bootstrap";

function SortDropdown({ sortOption, onSortChange }) {
  return (
    <div className="sort-field">
      <Form.Label htmlFor="sort-products">Sort by</Form.Label>
      <Form.Select
        id="sort-products"
        value={sortOption}
        onChange={(event) => onSortChange(event.target.value)}>
        <option value="default">Recommended</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Top rated</option>
        <option value="rating-asc">Lowest rated</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
      </Form.Select>
    </div>
  );
}

export default SortDropdown;
