import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  MenuItem, CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";
import { fetchSalesOrders, createSalesOrder, updateSalesOrder, deleteSalesOrder } from "../store/slices/salesOrderSlice";

const statusColors = {
  pending: "warning",
  confirmed: "info",
  processing: "info",
  shipped: "primary",
  delivered: "success",
  cancelled: "error",
};

export default function SalesOrders() {
  const dispatch = useDispatch();
  const { salesOrders, loading } = useSelector((state) => state.salesOrders);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ customer: "", items: [], status: "pending", grandTotal: 0 });

  useEffect(() => {
    dispatch(fetchSalesOrders({ search }));
  }, [dispatch, search]);

  const handleOpen = (order = null) => {
    if (order) { setEditMode(true); setFormData(order); }
    else { setEditMode(false); setFormData({ customer: "", items: [], status: "pending", grandTotal: 0 }); }
    setOpen(true);
  };

  const handleSubmit = () => {
    if (editMode) dispatch(updateSalesOrder({ id: formData._id, data: formData }));
    else dispatch(createSalesOrder(formData));
    setOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this order?")) dispatch(deleteSalesOrder(id));
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Sales Orders</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>New Order</Button>
      </Box>

      <TextField fullWidth placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order #</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Grand Total</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {salesOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{order.orderNumber || order._id}</TableCell>
                  <TableCell>{order.customerName || order.customer?.name}</TableCell>
                  <TableCell>₹{order.grandTotal?.toFixed(2)}</TableCell>
                  <TableCell><Chip label={order.status} color={statusColors[order.status]} size="small" /></TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleOpen(order)}><Edit /></IconButton>
                    <IconButton onClick={() => handleDelete(order._id)} color="error"><Delete /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editMode ? "Edit Order" : "New Sales Order"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Customer" value={formData.customer} onChange={(e) => setFormData({ ...formData, customer: e.target.value })}>
                <MenuItem value="customer1">Customer 1</MenuItem>
                <MenuItem value="customer2">Customer 2</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="confirmed">Confirmed</MenuItem>
                <MenuItem value="processing">Processing</MenuItem>
                <MenuItem value="shipped">Shipped</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSubmit}>{editMode ? "Update" : "Create"}</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
