import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Register User
export const registerUser = createAsyncThunk(

    "auth/register",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await axios.post("http://localhost:3000/auth/register", userData);
            return response.data.user;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);


// Login user
export const loginUser = createAsyncThunk(
    "auth/login",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await axios.post("http://localhost:3000/auth/login", userData);
            return response.data.user;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);

        }

    }

)

// Check User Authentication
export const checkAuth = createAsyncThunk(
    "auth/check",
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await axios.get("http://localhost:3000/auth/check");
            return data.user;

        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);

        }

    })




const authSlice = createSlice({

    name: "auth",
    initialState: {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
    },

    extraReducers: (builder) => {
        builder

            // Register User
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Login cases

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // Check     
            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
                state.error = null;
            }
            )
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

    },

})

export default authSlice.reducer;
