import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RSVPEntry, RSVPFormData, RSVPStatus } from '../types';

interface RSVPState {
  entries: RSVPEntry[];
  status: RSVPStatus;
  error: string | null;
}

const initialState: RSVPState = {
  entries: [],
  status: 'idle',
  error: null,
};

// Simulated async submission (replace with Firebase call)
export const submitRSVP = createAsyncThunk(
  'rsvp/submit',
  async (data: RSVPFormData) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const entry: RSVPEntry = {
      ...data,
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
    };
    return entry;
  }
);

const rsvpSlice = createSlice({
  name: 'rsvp',
  initialState,
  reducers: {
    resetStatus(state) {
      state.status = 'idle';
      state.error = null;
    },
    addEntry(state, action: PayloadAction<RSVPEntry>) {
      state.entries.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRSVP.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitRSVP.fulfilled, (state, action) => {
        state.status = 'success';
        state.entries.push(action.payload);
      })
      .addCase(submitRSVP.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export const { resetStatus, addEntry } = rsvpSlice.actions;
export default rsvpSlice.reducer;
