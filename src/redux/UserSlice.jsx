import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAllUsers, fetchUserById } from '../services/userAPI';

const loadSaved = () => {
  try {
    const saved = sessionStorage.getItem('crewgrid_saved');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const loadCustomUsers = () => {
  try {
    const saved = sessionStorage.getItem('crewgrid_custom_users');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const getUsers = createAsyncThunk('users/getAll', async () => {
  const res = await fetchAllUsers();
  return res.data.users;
});

export const getUserDetails = createAsyncThunk(
  'users/getDetails',
  async (id, { rejectWithValue }) => {
    if (!id || id === 'undefined' || Number.isNaN(Number(id))) {
      return rejectWithValue('Invalid user ID');
    }
    const res = await fetchUserById(id);
    return res.data;
  }
);

const UserSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    selectedUser: null,
    savedUsers: loadSaved(),
    searchQuery: '',
    selectedDepartment: 'All',
    status: 'idle',
    error: null,
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedDepartment: (state, action) => {
      state.selectedDepartment = action.payload;
    },
    addUser: (state, action) => {
      const newUser = {
        ...action.payload,
        id: Date.now(),
      };
      state.users.unshift(newUser);

      const customUsers = loadCustomUsers();
      customUsers.unshift(newUser);
      sessionStorage.setItem('crewgrid_custom_users', JSON.stringify(customUsers));
    },
    toggleSaveUser: (state, action) => {
      const exists = state.savedUsers.find((u) => u.id === action.payload.id);
      if (exists) {
        state.savedUsers = state.savedUsers.filter((u) => u.id !== action.payload.id);
      } else {
        state.savedUsers.push(action.payload);
      }
      sessionStorage.setItem('crewgrid_saved', JSON.stringify(state.savedUsers));
    },
    clearSavedUsers: (state) => {
      state.savedUsers = [];
      sessionStorage.setItem('crewgrid_saved', JSON.stringify([]));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const customUsers = loadCustomUsers();
        state.users = [...customUsers, ...action.payload];
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(getUserDetails.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedUser = action.payload;
      })
      .addCase(getUserDetails.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  setSearchQuery,
  setSelectedDepartment,
  addUser,
  toggleSaveUser,
  clearSavedUsers,
} = UserSlice.actions;

export default UserSlice.reducer;