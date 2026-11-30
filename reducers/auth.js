import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  loading: false,
  initialized: false,
  error: null,
};

const auth = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest(state) {
      state.loading = true;
      state.error = null;
    },

    loginSuccess(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.initialized = true;
      state.error = null;
    },

    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    sessionRequest(state) {
      state.loading = true;
    },

    sessionSuccess(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.initialized = true;
    },

    logoutRequest(state) {
      state.loading = true;
      state.error = null;
    },

    logoutSuccess(state) {
      state.user = null;
      state.loading = false;
      state.initialized = true;
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  sessionRequest,
  sessionSuccess,
  logoutRequest,
  logoutSuccess,
} = auth.actions;

export default auth.reducer;