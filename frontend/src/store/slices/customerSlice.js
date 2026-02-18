import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchCustomers = createAsyncThunk("customers/fetchAll", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await api.get("/customers", { params });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch customers");
  }
});

export const createCustomer = createAsyncThunk("customers/create", async (data, { rejectWithValue }) => {
  try {
    const response = await api.post("/customers", data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create customer");
  }
});

export const updateCustomer = createAsyncThunk("customers/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/customers/${id}`, data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update customer");
  }
});

export const deleteCustomer = createAsyncThunk("customers/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/customers/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete customer");
  }
});

const initialState = {
  customers: [],
  pagination: { total: 0, page: 1, pages: 1 },
  loading: false,
  error: null,
};

const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => { state.loading = true; })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCustomer.fulfilled, (state, action) => {
        state.customers.unshift(action.payload);
      })
      .addCase(updateCustomer.fulfilled, (state, action) => {
        const index = state.customers.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) state.customers[index] = action.payload;
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.customers = state.customers.filter((c) => c._id !== action.payload);
      });
  },
});

export const { clearError } = customerSlice.actions;
export default customerSlice.reducer;
