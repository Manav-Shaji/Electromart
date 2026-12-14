import { Form } from "react-bootstrap";

function FilterPanel({ filters, onFilterChange, products }) {
  const brands = [...new Set(products.map((product) => product.brand))];
  const categories = [...new Set(products.map((product) => product.category))];
  const hasOutOfStockProducts = products.some((product) => product.stock === 0);

  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <div className="filter-grid">
      <div className="filter-field">
        <Form.Label htmlFor="category-filter">Category</Form.Label>
        <Form.Select
          id="category-filter"
          name="category"
          value={filters.category}
          onChange={handleChange}>
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Form.Select>
      </div>

      <div className="filter-field">
        <Form.Label htmlFor="brand-filter">Brand</Form.Label>
        <Form.Select
          id="brand-filter"
          name="brand"
          value={filters.brand}
          onChange={handleChange}>
          <option value="All">All brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </Form.Select>
      </div>

      <div className="filter-field">
        <Form.Label htmlFor="stock-filter">Availability</Form.Label>
        <Form.Select
          id="stock-filter"
          name="stock"
          value={filters.stock}
          onChange={handleChange}>
          <option value="All">All products</option>
          <option value="In Stock">In stock</option>
          {hasOutOfStockProducts && (
            <option value="Out of Stock">Out of stock</option>
          )}
        </Form.Select>
      </div>
    </div>
  );
}

export default FilterPanel;
