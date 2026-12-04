import { describe, it, expect } from "vitest";
import reducer, { initialState, bookingSubmitted } from "./bookingSlice";
describe("booking status machine", () => {
  it("idle -> submitting -> succeeded", () => {
    let s = reducer(initialState, { type: bookingSubmitted.pending.type });
    expect(s.status).toBe("submitting");
    s = reducer(s, { type: bookingSubmitted.fulfilled.type, payload: { reference: "RWX-1" } });
    expect(s.status).toBe("succeeded");
    expect(s.reference).toBe("RWX-1");
  });
  it("submitting -> failed keeps error", () => {
    const s = reducer(initialState, { type: bookingSubmitted.rejected.type, payload: "busy" });
    expect(s.status).toBe("failed");
    expect(s.error).toBe("busy");
  });
});
