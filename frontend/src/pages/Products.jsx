import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  CircularProgress, Chip,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";
import { toast } from "react-toastify";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../store/slices/productSlice";

const statusColors = { active: "success", inactive: "error" };

export default function Products() {
  const dispatch = useDispatch();
  const { products, loading, pagination } = useSelector((state) => state.products);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    sku: "", title: "", description: "", category: "",
    price: { costPrice: 0, sellingPrice: 0, mrp: 0 },
    stock: { quantity: 0, reorderLevel: 10 },
    isActive: true,
  });

  useEffect(() => {
    dispatch(fetchProducts({ search }));
  }, [dispatch, search]);

  const handleOpen = (product = null) => {
    if (product) {
      setEditMode(true);
      setFormData(product);
    } else {
      setEditMode(false);
      setFormData({
        sku: "", title: "", description: "", category: "",
        price: { costPrice: 0, sellingPrice: 0, mrp: 0 },
        stock: { quantity: 0, reorderLevel: 10 },
        isActive: true,
      });
    }
    setOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editMode) {
        await dispatch(updateProduct({ id: formData._id, data: formData })).unwrap();
        toast.success("Product updated successfully");
      } else {
        await dispatch(createProduct(formData)).unwrap();
        toast.success("Product created successfully");
      }
      setOpen(false);
    } catch (error) {
      toast.error(error || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await dispatch(deleteProduct(id)).unwrap();
        toast.success("Product deleted successfully");
      } catch (error) {
        toast.error(error || "Delete failed");
      }
    }
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Products</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Add Product
        </Button>
      </Box>

      <TextField
        fullWidth
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
        }}
      />

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>SKU</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Cost Price</TableCell>
                <TableCell>Selling Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product._id}>
                  <TableCell>{product.sku}</TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>{product.category || "-"}</TableCell>
                  <TableCell>₹{product.price?.costPrice?.toFixed(2)}</TableCell>
                  <TableCell>₹{product.price?.sellingPrice?.toFixed(2)}</TableCell>
                  <TableCell>{product.stock?.quantity || 0}</TableCell>
                  <TableCell>
                    <Chip label={product.isActive ? "Active" : "Inactive"} color={statusColors[product.isActive]} size="small" />
                  </TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleOpen(product)}><Edit /></IconButton>
                    <IconButton onClick={() => handleDelete(product._id)} color="error"><Delete /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="SKU" value={formData.sku} onChange={(e) => setFormData({ ...formData, sku: e.target.value })} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Cost Price" type="number" value={formData.price?.costPrice || 0} onChange={(e) => setFormData({ ...formData, price: { ...formData.price, costPrice: parseFloat(e.target.value) } })} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Selling Price" type="number" value={formData.price?.sellingPrice || 0} onChange={(e) => setFormData({ ...formData, price: { ...formData.price, sellingPrice: parseFloat(e.target.value) } })} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Stock Quantity" type="number" value={formData.stock?.quantity || 0} onChange={(e) => setFormData({ ...formData, stock: { ...formData.stock, quantity: parseInt(e.target.value) } })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>{editMode ? "Update" : "Add"}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
