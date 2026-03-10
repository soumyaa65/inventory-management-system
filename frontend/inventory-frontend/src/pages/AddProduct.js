import { useState } from "react";
import API from "../services/api";
import { TextField, Button, Paper } from "@mui/material";

function AddProduct() {

  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    category: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/products", product)
      .then(() => {
        alert("Product Added Successfully");
        window.location.reload();
      })
      .catch(err => console.log(err));
  };

  return (
    <Paper style={{ padding: "20px", marginTop: "20px" }}>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <TextField
          label="Product Name"
          name="name"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Price"
          name="price"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Quantity"
          name="quantity"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Category"
          name="category"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <Button variant="contained" color="primary" type="submit">
          Add Product
        </Button>

      </form>
    </Paper>
  );
}

export default AddProduct;