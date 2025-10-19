import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Define interfaces matching your MongoDB schemas
interface Product {
    _id: string;
    name: string;
    price: number;
    image?: string;
}

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    total: number;
}

const initialState: CartState = {
    items: [],
    total: 0,
};

// Helper function to compute total
const calculateTotal = (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find((item) => item.product._id === action.payload._id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ product: action.payload, quantity: 1 });
            }

            state.total = calculateTotal(state.items);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((item) => item.product._id !== action.payload);
            state.total = calculateTotal(state.items);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
            const item = state.items.find((item) => item.product._id === action.payload.productId);

            if (item) {
                if (action.payload.quantity <= 0) {
                    state.items = state.items.filter((item) => item.product._id !== action.payload.productId);
                } else {
                    item.quantity = action.payload.quantity;
                }
            }

            state.total = calculateTotal(state.items);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        clearCart: (state) => {
            state.items = [];
            state.total = 0;
            localStorage.removeItem("cart");
        },

        // Optional: restore persisted cart when user revisits
        loadCart: (state) => {
            const storedItems = localStorage.getItem("cart");
            if (storedItems) {
                state.items = JSON.parse(storedItems);
                state.total = calculateTotal(state.items);
            }
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, loadCart } = cartSlice.actions;

export default cartSlice.reducer;
