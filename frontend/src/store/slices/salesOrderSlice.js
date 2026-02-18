import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchSalesOrders = createAsyncThunk("salesOrders/fetchAll", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await api.get("/sales-orders", { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch sales orders");
  }
});

export const createSalesOrder = createAsyncThunk("salesOrders/create", async (data, { rejectWithValue }) => {
  try {
    const response = await api.post("/sales-orders", data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create sales order");
  }
});

export const updateSalesOrder = createAsyncThunk("salesOrders/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/sales-orders/${id}`, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update sales order");
  }
});

export const deleteSalesOrder = createAsyncThunk("salesOrders/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/sales-orders/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete sales order");
  }
});

const initialState = {
  salesOrders: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  error: null,
};

const salesOrderSlice = createSlice({
  name: "salesOrders",
  initialState,
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalesOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchSalesOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.salesOrders = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchSalesOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createSalesOrder.fulfilled, (state, action) => { state.salesOrders.unshift(action.payload); })
      .addCase(updateSalesOrder.fulfilled, (state, action) => {
        const index = state.salesOrders.findIndex((o) => o._id === action.payload._id);
        if (index !== -1) state.salesOrders[index] = action.payload;
      })
      .addCase(deleteSalesOrder.fulfilled, (state, action) => {
        state.salesOrders = state.salesOrders.filter((o) => o._id !== action.payload);
      });
  },
});

export const { clearError } = salesOrderSlice.actions;
export default salesOrderSlice.reducer;
