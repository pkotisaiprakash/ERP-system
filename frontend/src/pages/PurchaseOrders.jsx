import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  MenuItem, CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";
import { fetchPurchaseOrders, createPurchaseOrder, updatePurchaseOrder, deletePurchaseOrder } from "../store/slices/purchaseOrderSlice";

const statusColors = {
  pending: "warning", approved: "info", ordered: "primary",
  partial: "secondary", received: "success", cancelled: "error",
};

export default function PurchaseOrders() {
  const dispatch = useDispatch();
  const { purchaseOrders, loading } = useSelector((state) => state.purchaseOrders);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ supplier: "", status: "pending", grandTotal: 0 });

  useEffect(() => {
    dispatch(fetchPurchaseOrders({ search }));
  }, [dispatch, search]);

  const handleOpen = (order = null) => {
    if (order) { setEditMode(true); setFormData(order); }
    else { setEditMode(false); setFormData({ supplier: "", status: "pending", grandTotal: 0 }); }
    setOpen(true);
  };

  const handleSubmit = () => {
    if (editMode) dispatch(updatePurchaseOrder({ id: formData._id, data: formData }));
    else dispatch(createPurchaseOrder(formData));
    setOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this order?")) dispatch(deletePurchaseOrder(id));
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Purchase Orders</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>New PO</Button>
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
                <TableCell>PO #</TableCell>
                <TableCell>Supplier</TableCell>
                <TableCell>Grand Total</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {purchaseOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{order.orderNumber || order._id}</TableCell>
                  <TableCell>{order.supplierName || order.supplier?.name}</TableCell>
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

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit PO" : "New Purchase Order"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField fullWidth select label="Supplier" value={formData.supplier} onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}>
                <MenuItem value="supplier1">Supplier 1</MenuItem>
                <MenuItem value="supplier2">Supplier 2</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="ordered">Ordered</MenuItem>
                <MenuItem value="received">Received</MenuItem>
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
