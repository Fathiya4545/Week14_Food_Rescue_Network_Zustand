import { create } from "zustand";

// YOUR JOB: write the loadListings action, then read the store from the
// components (no props). The state is given.
export const useListingsStore = create((set) => ({
  // ---- state (given) ----
  listings: [],
  status: "loading", // "loading" | "success" | "error"

  // ---- action: YOUR JOB ----
  // Add loadListings here: move the fetch out of App.jsx's useEffect into this
  // function, and use set({ ... }) in place of setListings / setStatus.
  // loadListings: async () => { ... },
}));
