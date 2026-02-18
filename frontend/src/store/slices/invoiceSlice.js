import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchInvoices = createAsyncThunk("invoices/fetchAll", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await api.get("/invoices", { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch invoices");
  }
});

export const createInvoice = createAsyncThunk("invoices/create", async (data, { rejectWithValue }) => {
  try {
    const response = await api.post("/invoices", data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create invoice");
  }
});

export const updateInvoice = createAsyncThunk("invoices/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/invoices/${id}`, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update invoice");
  }
});

export const deleteInvoice = createAsyncThunk("invoices/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/invoices/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete invoice");
  }
});

const initialState = {
  invoices: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  error: null,
};

const invoiceSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => { state.loading = true; })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createInvoice.fulfilled, (state, action) => {
        state.invoices.unshift(action.payload);
      })
      .addCase(updateInvoice.fulfilled, (state, action) => {
        const index = state.invoices.findIndex((i) => i._id === action.payload._id);
        if (index !== -1) state.invoices[index] = action.payload;
      })
      .addCase(deleteInvoice.fulfilled, (state, action) => {
        state.invoices = state.invoices.filter((i) => i._id !== action.payload);
      });
  },
});

export const { clearError } = invoiceSlice.actions;
export default invoiceSlice.reducer;
