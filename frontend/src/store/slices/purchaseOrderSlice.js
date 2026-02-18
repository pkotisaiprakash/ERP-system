import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchPurchaseOrders = createAsyncThunk("purchaseOrders/fetchAll", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await api.get("/purchase-orders", { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch purchase orders");
  }
});

export const createPurchaseOrder = createAsyncThunk("purchaseOrders/create", async (data, { rejectWithValue }) => {
  try {
    const response = await api.post("/purchase-orders", data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create purchase order");
  }
});

export const updatePurchaseOrder = createAsyncThunk("purchaseOrders/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/purchase-orders/${id}`, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update purchase order");
  }
});

export const deletePurchaseOrder = createAsyncThunk("purchaseOrders/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/purchase-orders/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete purchase order");
  }
});

const initialState = {
  purchaseOrders: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  error: null,
};

const purchaseOrderSlice = createSlice({
  name: "purchaseOrders",
  initialState,
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPurchaseOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.purchaseOrders = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchPurchaseOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPurchaseOrder.fulfilled, (state, action) => {
        state.purchaseOrders.unshift(action.payload);
      })
      .addCase(updatePurchaseOrder.fulfilled, (state, action) => {
        const index = state.purchaseOrders.findIndex((o) => o._id === action.payload._id);
        if (index !== -1) state.purchaseOrders[index] = action.payload;
      })
      .addCase(deletePurchaseOrder.fulfilled, (state, action) => {
        state.purchaseOrders = state.purchaseOrders.filter((o) => o._id !== action.payload);
      });
  },
});

export const { clearError } = purchaseOrderSlice.actions;
export default purchaseOrderSlice.reducer;
