import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface OrderItem {
    product_id: string;
    quantity: number;
    price_at_purchase: number;
}

interface OrderWithItems {
    _id: string;
    user_id: string;
    total_amount: number;
    shipping_address: string;
    status: string;
    created_at: string;
    updated_at: string;
    order_items: OrderItem[];
    user: {
        _id: string;
        full_name: string;
        email: string;
        // add other user profile fields as needed
    };
}

interface OrdersState {
    orders: OrderWithItems[];
    loading: boolean;
    error: string | null;
}

const initialState: OrdersState = {
    orders: [],
    loading: false,
    error: null,
};

const API_URL = import.meta.env.VITE_API_BASE_URL;

// Fetch orders of a specific user
export const fetchUserOrders = createAsyncThunk("orders/fetchUserOrders", async (userId: string, { rejectWithValue }) => {
    try {
        const res = await fetch(`${API_URL}/user/${userId}`);
        if (!res.ok) throw new Error("Failed to fetch user orders");
        const data = await res.json();
        return data.orders as OrderWithItems[];
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

// Fetch all orders (admin feature)
export const fetchAllOrders = createAsyncThunk("orders/fetchAllOrders", async (_, { rejectWithValue }) => {
    try {
        const res = await fetch(`${API_URL}`);
        if (!res.ok) throw new Error("Failed to fetch all orders");
        const data = await res.json();
        return data.orders as OrderWithItems[];
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

// Create a new order with items
export const createOrder = createAsyncThunk(
    "orders/createOrder",
    async (
        {
            userId,
            items,
            totalAmount,
            shippingAddress,
        }: {
            userId: string;
            items: OrderItem[];
            totalAmount: number;
            shippingAddress: string;
        },
        { rejectWithValue }
    ) => {
        try {
            const res = await fetch(`${API_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, items, totalAmount, shippingAddress }),
            });
            if (!res.ok) throw new Error("Failed to create order");
            const data = await res.json();
            return data.order as OrderWithItems;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Update order status
export const updateOrderStatus = createAsyncThunk(
    "orders/updateOrderStatus",
    async ({ orderId, status }: { orderId: string; status: string }, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/${orderId}/status`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            if (!res.ok) throw new Error("Failed to update order status");
            const data = await res.json();
            return data.order as OrderWithItems;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const ordersSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(fetchUserOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchAllOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(fetchAllOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.orders.unshift(action.payload);
            })
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                const index = state.orders.findIndex((o) => o._id === action.payload._id);
                if (index !== -1) {
                    state.orders[index] = action.payload;
                }
            });
    },
});

export const { clearError } = ordersSlice.actions;
export default ordersSlice.reducer;
