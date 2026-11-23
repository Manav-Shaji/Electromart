import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart, cart }) {
  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product.id} xs={12} sm={6} lg={4} xl={3}>
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            quantityInCart={
              cart.find((item) => item.id === product.id)?.quantity ?? 0
            }
          />
        </Col>
      ))}
    </Row>
  );
}

export default ProductList;
