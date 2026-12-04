import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { submitBooking } from "../../api/bookingApi";
import { sessionEnded } from "../../app/sessionActions";

export const bookingSubmitted = createAsyncThunk("booking/submitted", async (_, { getState, rejectWithValue }) => {
  try {
    const { itinerary, booking } = getState();
    if (!itinerary?.activities?.length) return rejectWithValue("Cannot submit an empty itinerary.");
    if (!booking?.traveller?.email) return rejectWithValue("Traveller details are incomplete.");
    return await submitBooking({ traveller: booking.traveller, activities: itinerary.activities });
  } catch (err) {
    return rejectWithValue(err instanceof Error ? err.message : "An unexpected error occurred.");
  }
});

export const initialState = { step: "details", traveller: { name: "", email: "" }, status: "idle", reference: null, error: null };
const slice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    travellerDetailsEntered(s, { payload }) { s.traveller = payload; s.step = "review"; },
    reviewEdited(s) { s.step = "details"; },
    checkoutReset() { return initialState; },
  },
  extraReducers: (b) => {
    b.addCase(bookingSubmitted.pending, (s) => { s.status = "submitting"; s.error = null; })
     .addCase(bookingSubmitted.fulfilled, (s, { payload }) => { s.status = "succeeded"; s.reference = payload.reference; s.step = "confirm"; })
     .addCase(bookingSubmitted.rejected, (s, { payload, error }) => { s.status = "failed"; s.error = payload ?? error.message; })
     .addCase(sessionEnded, () => initialState);
  },
});
export const { travellerDetailsEntered, reviewEdited, checkoutReset } = slice.actions;
export default slice.reducer;
export const selectBooking = (s) => s.booking;
