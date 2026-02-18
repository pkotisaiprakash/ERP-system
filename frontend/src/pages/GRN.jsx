import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  MenuItem, CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";

const statusColors = { draft: "default", pending: "warning", completed: "success", cancelled: "error" };

export default function GRN() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ purchaseOrder: "", status: "draft", totalCost: 0 });

  // Mock data for GRN
  const grns = [
    { _id: "1", grnNumber: "GRN001", purchaseOrderNumber: "PO001", supplierName: "Supplier A", totalCost: 50000, status: "completed", receivedDate: "2024-01-15" },
    { _id: "2", grnNumber: "GRN002", purchaseOrderNumber: "PO002", supplierName: "Supplier B", totalCost: 75000, status: "pending", receivedDate: "2024-01-18" },
    { _id: "3", grnNumber: "GRN003", purchaseOrderNumber: "PO003", supplierName: "Supplier A", totalCost: 30000, status: "draft", receivedDate: "2024-01-20" },
  ];

  const handleOpen = (grn = null) => {
    if (grn) { setEditMode(true); setFormData(grn); }
    else { setEditMode(false); setFormData({ purchaseOrder: "", status: "draft", totalCost: 0 }); }
    setOpen(true);
  };

  const handleSubmit = () => { setOpen(false); };
  const handleDelete = (id) => { if (window.confirm("Delete this GRN?")) {} };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Goods Receipt Notes</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>New GRN</Button>
      </Box>

      <TextField fullWidth placeholder="Search GRN..." value={search} onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>GRN #</TableCell>
              <TableCell>PO #</TableCell>
              <TableCell>Supplier</TableCell>
              <TableCell>Total Cost</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {grns.map((grn) => (
              <TableRow key={grn._id}>
                <TableCell>{grn.grnNumber}</TableCell>
                <TableCell>{grn.purchaseOrderNumber}</TableCell>
                <TableCell>{grn.supplierName}</TableCell>
                <TableCell>₹{grn.totalCost?.toFixed(2)}</TableCell>
                <TableCell><Chip label={grn.status} color={statusColors[grn.status]} size="small" /></TableCell>
                <TableCell>{grn.receivedDate}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(grn)}><Edit /></IconButton>
                  <IconButton onClick={() => handleDelete(grn._id)} color="error"><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit GRN" : "New GRN"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField fullWidth select label="Purchase Order" value={formData.purchaseOrder} onChange={(e) => setFormData({ ...formData, purchaseOrder: e.target.value })}>
                <MenuItem value="PO001">PO001</MenuItem>
                <MenuItem value="PO002">PO002</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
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
