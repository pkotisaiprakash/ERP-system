import { useState } from "react";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  MenuItem, CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";

const statusColors = { draft: "default", sent: "info", paid: "success", partial: "warning", overdue: "error", cancelled: "error" };
const paymentStatusColors = { unpaid: "error", partial: "warning", paid: "success" };

export default function Invoices() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ customer: "", grandTotal: 0, status: "draft", paymentStatus: "unpaid" });

  // Mock data for invoices
  const invoices = [
    { _id: "1", invoiceNumber: "INV001", customerName: "Customer A", grandTotal: 25000, status: "paid", paymentStatus: "paid", invoiceDate: "2024-01-10", dueDate: "2024-02-10" },
    { _id: "2", invoiceNumber: "INV002", customerName: "Customer B", grandTotal: 18000, status: "sent", paymentStatus: "unpaid", invoiceDate: "2024-01-15", dueDate: "2024-02-15" },
    { _id: "3", invoiceNumber: "INV003", customerName: "Customer C", grandTotal: 32000, status: "partial", paymentStatus: "partial", invoiceDate: "2024-01-20", dueDate: "2024-02-20" },
  ];

  const handleOpen = (invoice = null) => {
    if (invoice) { setEditMode(true); setFormData(invoice); }
    else { setEditMode(false); setFormData({ customer: "", grandTotal: 0, status: "draft", paymentStatus: "unpaid" }); }
    setOpen(true);
  };

  const handleSubmit = () => { setOpen(false); };
  const handleDelete = (id) => { if (window.confirm("Delete this invoice?")) {} };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Invoices</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>New Invoice</Button>
      </Box>

      <TextField fullWidth placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Invoice #</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Payment</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice._id}>
                <TableCell>{invoice.invoiceNumber}</TableCell>
                <TableCell>{invoice.customerName}</TableCell>
                <TableCell>₹{invoice.grandTotal?.toFixed(2)}</TableCell>
                <TableCell><Chip label={invoice.status} color={statusColors[invoice.status]} size="small" /></TableCell>
                <TableCell><Chip label={invoice.paymentStatus} color={paymentStatusColors[invoice.paymentStatus]} size="small" /></TableCell>
                <TableCell>{invoice.invoiceDate}</TableCell>
                <TableCell>{invoice.dueDate}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(invoice)}><Edit /></IconButton>
                  <IconButton onClick={() => handleDelete(invoice._id)} color="error"><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit Invoice" : "New Invoice"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField fullWidth select label="Customer" value={formData.customer} onChange={(e) => setFormData({ ...formData, customer: e.target.value })}>
                <MenuItem value="Customer A">Customer A</MenuItem>
                <MenuItem value="Customer B">Customer B</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="sent">Sent</MenuItem>
                <MenuItem value="paid">Paid</MenuItem>
                <MenuItem value="partial">Partial</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Payment Status" value={formData.paymentStatus} onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}>
                <MenuItem value="unpaid">Unpaid</MenuItem>
                <MenuItem value="partial">Partial</MenuItem>
                <MenuItem value="paid">Paid</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSubmit}>{editMode ? "Update" : "Create"}</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
