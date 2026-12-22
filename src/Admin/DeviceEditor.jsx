import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { productAdded, productUpdated } from "../redux/productsSlice.js";

const initialValues = {
  name: "",
  brand: "",
  category: "",
  price: "",
  rating: "",
  stock: "",
  image: "",
  description: "",
};

const productSchema = Yup.object({
  name: Yup.string().trim().required("Product name is required."),
  brand: Yup.string().trim().required("Brand is required."),
  category: Yup.string().trim().required("Category is required."),
  price: Yup.number()
    .typeError("Enter a valid price.")
    .moreThan(0, "Price must be greater than zero.")
    .required("Price is required."),
  rating: Yup.number()
    .typeError("Enter a valid rating.")
    .min(0, "Rating must be at least zero.")
    .max(5, "Rating cannot be above five.")
    .required("Rating is required."),
  stock: Yup.number()
    .typeError("Enter a valid stock count.")
    .integer("Stock must be a whole number.")
    .min(0, "Stock cannot be negative.")
    .required("Stock is required."),
  image: Yup.string()
    .trim()
    .url("Enter a valid image URL.")
    .matches(/^https?:\/\//i, "Use an HTTP or HTTPS image URL.")
    .required("Image URL is required."),
  description: Yup.string().trim().required("Description is required."),
});

function DeviceEditor() {
  const { id } = useParams();
  const currentUser = useSelector((state) => state.user.currentUser);
  const product = useSelector((state) =>
    state.products.find((item) => item.id === Number(id)),
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (
    id &&
    (!product ||
      (currentUser?.role === "seller" &&
        product.sellerEmail !== currentUser.email))
  ) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (values) => {
    const name = values.name.trim();
    const updatedProduct = {
      ...values,
      ...(product ? { id: product.id } : {}),
      sellerEmail: product?.sellerEmail || currentUser?.email,
      name,
      brand: values.brand.trim(),
      category: values.category.trim(),
      price: Number(values.price),
      rating: Number(values.rating),
      stock: Number(values.stock),
      image: values.image.trim(),
      imageAlt: name,
      description: values.description.trim(),
    };
    dispatch(product ? productUpdated(updatedProduct) : productAdded(updatedProduct));
    if (product) {
      toast.success("Product updated.");
    } else {
      toast.success("Product added to the catalog.");
    }
    navigate("/devices");
  };

  return (
    <>
      <main className="admin-page">
        <Container>
          <header className="account-page-heading">
            <p className="section-eyebrow">Administration</p>
            <h1>{product ? "Edit product" : "Add product"}</h1>
          </header>
          <section className="admin-table-panel p-4 p-md-5">
            <Formik
              enableReinitialize
              initialValues={product ? {
                name: product.name,
                brand: product.brand,
                category: product.category,
                price: product.price,
                rating: product.rating,
                stock: product.stock,
                image: product.image,
                description: product.description,
              } : initialValues}
              validationSchema={productSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit: submitForm,
              }) => (
                <Form noValidate onSubmit={submitForm}>
                  <Row className="g-3">
                    {[
                      { name: "name", label: "Product name" },
                      { name: "brand", label: "Brand" },
                      { name: "category", label: "Category" },
                      { name: "price", label: "Price", type: "number" },
                      { name: "rating", label: "Rating (0-5)", type: "number" },
                      { name: "stock", label: "Stock", type: "number" },
                      { name: "image", label: "Image URL", type: "url" },
                      {
                        name: "description",
                        label: "Description",
                        type: "textarea",
                      },
                    ].map((field) => (
                      <Col
                        key={field.name}
                        md={field.name === "image" || field.type === "textarea" ? 12 : 6}
                      >
                        <Form.Group controlId={`product-${field.name}`}>
                          <Form.Label>{field.label}</Form.Label>
                          <Form.Control
                            as={field.type === "textarea" ? "textarea" : undefined}
                            rows={field.type === "textarea" ? 4 : undefined}
                            type={field.type === "textarea" ? undefined : field.type ?? "text"}
                            name={field.name}
                            value={values[field.name]}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched[field.name] && Boolean(errors[field.name])
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors[field.name]}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    ))}
                  </Row>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <Button as={Link} to="/devices" variant="outline-secondary">
                      Cancel
                    </Button>
                    <Button type="submit">{product ? "Save changes" : "Save product"}</Button>
                  </div>
                </Form>
              )}
            </Formik>
          </section>
        </Container>
      </main>
      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default DeviceEditor;
