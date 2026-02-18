import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchSuppliers = createAsyncThunk("suppliers/fetchAll", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await api.get("/suppliers", { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch suppliers");
  }
});

export const createSupplier = createAsyncThunk("suppliers/create", async (data, { rejectWithValue }) => {
  try {
    const response = await api.post("/suppliers", data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create supplier");
  }
});

export const updateSupplier = createAsyncThunk("suppliers/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/suppliers/${id}`, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update supplier");
  }
});

export const deleteSupplier = createAsyncThunk("suppliers/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/suppliers/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete supplier");
  }
});

const initialState = {
  suppliers: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  error: null,
};

const supplierSlice = createSlice({
  name: "suppliers",
  initialState,
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => { state.loading = true; })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createSupplier.fulfilled, (state, action) => { state.suppliers.unshift(action.payload); })
      .addCase(updateSupplier.fulfilled, (state, action) => {
        const index = state.suppliers.findIndex((s) => s._id === action.payload._id);
        if (index !== -1) state.suppliers[index] = action.payload;
      })
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.suppliers = state.suppliers.filter((s) => s._id !== action.payload);
      });
  },
});

export const { clearError } = supplierSlice.actions;
export default supplierSlice.reducer;
