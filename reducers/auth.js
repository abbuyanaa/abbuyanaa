import { createAction, createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  loading: false,
  initialized: false,
  error: null,
};

export const loginRequest = createAction('auth/loginRequest');
export const sessionRequest = createAction('auth/sessionRequest');
export const logoutRequest = createAction('auth/logoutRequest');

const authSlice = createSlice({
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
      state.error = null;
    },

    sessionSuccess(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.initialized = true;
      state.error = null;
    },

    sessionFailure(state, action) {
      state.loading = false;
      state.initialized = true;
      state.error = action.payload;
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
  loginSuccess,
  loginFailure,
  sessionSuccess,
  sessionFailure,
  logoutSuccess,
} = authSlice.actions;

export default authSlice.reducer;