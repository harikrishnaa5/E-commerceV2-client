import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface Profile {
    _id: string;
    email: string;
    full_name: string;
    role: "admin" | "customer";
}

interface AuthState {
    user: Profile | null;
    loading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
};

const API_URL = import.meta.env.VITE_API_BASE_URL

// Signup
export const signUp = createAsyncThunk(
    "auth/signUp",
    async (
        {
            email,
            password,
            full_name,
            role,
        }: { email: string; password: string; full_name: string; role?: "admin" | "customer" },
        { rejectWithValue }
    ) => {
        try {
            const res = await axios.post(`${API_URL}/signup`, { email, password, full_name, role });
            return res.data.user as Profile;
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

// Signin
export const signIn = createAsyncThunk(
    "auth/signIn",
    async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
        try {
            const res = await axios.post(`${API_URL}/signin`, { email, password }, { withCredentials: true });
            return res.data.user as Profile;
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

// Signout
export const signOut = createAsyncThunk("auth/signOut", async (_, { rejectWithValue }) => {
    try {
        await axios.post(`${API_URL}/signout`, {}, { withCredentials: true });
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

// Get Current User
export const getCurrentUser = createAsyncThunk("auth/getCurrentUser", async (_, { rejectWithValue }) => {
    try {
        const res = await axios.get(`${API_URL}/me`, { withCredentials: true });
        return res.data.user as Profile;
    } catch (err: any) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

// Update Profile
export const updateProfile = createAsyncThunk(
    "auth/updateProfile",
    async (updates: Partial<Profile>, { rejectWithValue }) => {
        try {
            const res = await axios.put(`${API_URL}/profile`, updates, { withCredentials: true });
            return res.data.user as Profile;
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setUser: (state, action: PayloadAction<Profile | null>) => {
            state.user = action.payload;
            state.isAuthenticated = !!action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(signUp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signUp.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = !!action.payload;
            })
            .addCase(signUp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(signIn.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signIn.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = !!action.payload;
            })
            .addCase(signIn.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(signOut.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.loading = false;
            })
            .addCase(getCurrentUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(getCurrentUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = !!action.payload;
            })
            .addCase(getCurrentUser.rejected, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.user = action.payload;
            });
    },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
