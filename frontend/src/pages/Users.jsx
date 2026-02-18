import { useState } from "react";
import {
  Box, Typography, Button, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions, Grid,
  MenuItem, CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, Search } from "@mui/icons-material";

const roleColors = { admin: "error", sales: "primary", purchase: "success", inventory: "info", account: "warning" };

export default function Users() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", role: "sales", isActive: true });

  // Mock data for users
  const users = [
    { _id: "1", name: "Admin User", email: "admin@erp.com", role: "admin", isActive: true, lastLogin: "2024-01-20" },
    { _id: "2", name: "Sales Manager", email: "sales@erp.com", role: "sales", isActive: true, lastLogin: "2024-01-19" },
    { _id: "3", name: "Purchase Manager", email: "purchase@erp.com", role: "purchase", isActive: true, lastLogin: "2024-01-18" },
    { _id: "4", name: "Inventory Manager", email: "inventory@erp.com", role: "inventory", isActive: false, lastLogin: "2024-01-15" },
  ];

  const handleOpen = (user = null) => {
    if (user) { setEditMode(true); setFormData(user); }
    else { setEditMode(false); setFormData({ name: "", email: "", role: "sales", isActive: true }); }
    setOpen(true);
  };

  const handleSubmit = () => { setOpen(false); };
  const handleDelete = (id) => { if (window.confirm("Delete this user?")) {} };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">User Management</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>Add User</Button>
      </Box>

      <TextField fullWidth placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Last Login</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell><Chip label={user.role} color={roleColors[user.role]} size="small" /></TableCell>
                <TableCell><Chip label={user.isActive ? "Active" : "Inactive"} color={user.isActive ? "success" : "error"} size="small" /></TableCell>
                <TableCell>{user.lastLogin}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(user)}><Edit /></IconButton>
                  <IconButton onClick={() => handleDelete(user._id)} color="error"><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? "Edit User" : "Add User"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField fullWidth label="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
            </Grid>
            {!editMode && (
              <Grid item xs={12}>
                <TextField fullWidth label="Password" type="password" value={formData.password || ""} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
              </Grid>
            )}
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="sales">Sales</MenuItem>
                <MenuItem value="purchase">Purchase</MenuItem>
                <MenuItem value="inventory">Inventory</MenuItem>
                <MenuItem value="account">Account</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Status" value={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.value })}>
                <MenuItem value={true}>Active</MenuItem>
                <MenuItem value={false}>Inactive</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSubmit}>{editMode ? "Update" : "Add"}</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
