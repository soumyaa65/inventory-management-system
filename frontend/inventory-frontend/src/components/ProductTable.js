import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination
} from "@mui/material";

function ProductTable() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [editProduct, setEditProduct] = useState({
    id: "",
    name: "",
    price: "",
    quantity: "",
    category: ""
  });

  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  };

  const deleteProduct = (id) => {
    if (window.confirm("Delete this product?")) {
      API.delete(`/products/${id}`)
        .then(() => {
          alert("Product deleted");
          fetchProducts();
        })
        .catch(err => console.log(err));
    }
  };

  const handleEditClick = (product) => {
    setEditProduct(product);
    setOpen(true);
  };

  const handleChange = (e) => {
    setEditProduct({
      ...editProduct,
      [e.target.name]: e.target.value
    });
  };

  const updateProduct = () => {
    API.put(`/products/${editProduct.id}`, editProduct)
      .then(() => {
        alert("Product updated");
        setOpen(false);
        fetchProducts();
      })
      .catch(err => console.log(err));
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayedProducts = filteredProducts.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Paper style={{ padding: "20px", marginTop: "20px" }}>

      <h2>Product List</h2>

      <TextField
        label="Search Product"
        variant="outlined"
        fullWidth
        style={{ marginBottom: "20px" }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Table>

        <TableHead>
          <TableRow>
            <TableCell><b>ID</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Price</b></TableCell>
            <TableCell><b>Quantity</b></TableCell>
            <TableCell><b>Category</b></TableCell>
            <TableCell><b>Action</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {displayedProducts.map(product => (
            <TableRow key={product.id}>

              <TableCell>{product.id}</TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>₹ {product.price}</TableCell>
              <TableCell>{product.quantity}</TableCell>
              <TableCell>{product.category}</TableCell>

              <TableCell>

                <Button
                  variant="contained"
                  color="primary"
                  style={{ marginRight: "10px" }}
                  onClick={() => handleEditClick(product)}
                >
                  Edit
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </Button>

              </TableCell>

            </TableRow>
          ))}
        </TableBody>

      </Table>

      <Pagination
        count={Math.ceil(filteredProducts.length / rowsPerPage)}
        page={page}
        onChange={(e, value) => setPage(value)}
        style={{ marginTop: "20px" }}
      />

      <Dialog open={open} onClose={() => setOpen(false)}>

        <DialogTitle>Edit Product</DialogTitle>

        <DialogContent>

          <TextField
            margin="dense"
            label="Name"
            name="name"
            fullWidth
            value={editProduct.name}
            onChange={handleChange}
          />

          <TextField
            margin="dense"
            label="Price"
            name="price"
            fullWidth
            value={editProduct.price}
            onChange={handleChange}
          />

          <TextField
            margin="dense"
            label="Quantity"
            name="quantity"
            fullWidth
            value={editProduct.quantity}
            onChange={handleChange}
          />

          <TextField
            margin="dense"
            label="Category"
            name="category"
            fullWidth
            value={editProduct.category}
            onChange={handleChange}
          />

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={updateProduct}>
            Update
          </Button>
        </DialogActions>

      </Dialog>

    </Paper>
  );
}

export default ProductTable;