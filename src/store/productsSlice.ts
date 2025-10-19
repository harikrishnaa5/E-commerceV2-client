import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface Product {
    _id: string;
    name: string;
    description?: string;
    price: number;
    image?: string;
    created_at?: string;
    updated_at?: string;
}

interface ProductsState {
    products: Product[];
    loading: boolean;
    error: string | null;
    selectedProduct: Product | null;
}

const initialState: ProductsState = {
    products: [],
    loading: false,
    error: null,
    selectedProduct: null,
};

const API_URL = import.meta.env.VITE_API_BASE_URL

// Fetch all products
export const fetchProducts = createAsyncThunk("products/fetchProducts", async (_, { rejectWithValue }) => {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        return data.products as Product[];
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

// Fetch a product by ID
export const fetchProductById = createAsyncThunk("products/fetchProductById", async (id: string, { rejectWithValue }) => {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        return data.product as Product;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

// Create a product
export const createProduct = createAsyncThunk(
    "products/createProduct",
    async (product: Omit<Product, "_id" | "created_at" | "updated_at">, { rejectWithValue }) => {
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(product),
            });
            if (!res.ok) throw new Error("Failed to create product");
            const data = await res.json();
            return data.product as Product;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Update a product
export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async ({ id, updates }: { id: string; updates: Partial<Product> }, { rejectWithValue }) => {
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updates),
            });
            if (!res.ok) throw new Error("Failed to update product");
            const data = await res.json();
            return data.product as Product;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Delete a product
export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id: string, { rejectWithValue }) => {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete product");
        return id;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        clearSelectedProduct: (state) => {
            state.selectedProduct = null;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.products.unshift(action.payload);
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.products.findIndex((p) => p._id === action.payload._id);
                if (index !== -1) {
                    state.products[index] = action.payload;
                }
                if (state.selectedProduct?._id === action.payload._id) {
                    state.selectedProduct = action.payload;
                }
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter((p) => p._id !== action.payload);
            });
    },
});

export const { clearSelectedProduct, clearError } = productsSlice.actions;
export default productsSlice.reducer;
