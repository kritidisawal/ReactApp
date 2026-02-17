// src/store/usersSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/user";

// Async thunk to fetch users from API
export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed to fetch users");
    return (await res.json()) as User[];
  }
);

// Async thunk to add user (mock POST)
export const addUserAsync = createAsyncThunk<User, Omit<User, "id">>(
  "users/addUserAsync",
  async (newUser) => {
    // Simulate API POST request
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (!res.ok) {
      throw new Error("Failed to add user");
    }

    // jsonplaceholder just echoes back, so we add an id manually
    const data = await res.json();
    return { id: Date.now().toString(), ...data } as User;
  }
);

interface UsersState {
  list: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  list: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // synchronous add (local only)
    addUser: (state, action: PayloadAction<User>) => {
      state.list.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch users";
      })
      // addUserAsync
      .addCase(addUserAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUserAsync.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.loading = false;
      })
      .addCase(addUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to add user";
      });
  },
});

export const { addUser } = usersSlice.actions;
export default usersSlice.reducer;
