# Week 14 — Food Rescue Network: State with Zustand (starter)

Your Week 14 assignment. It's the **same Food Rescue board** you already know — it works right now, but by
*prop-drilling*: `App` fetches the listings and passes them down to both pages as props. Your job is to
move that shared state into a **Zustand store** — same app, no props.

## Run it

```bash
npm install
npm run dev
```

It runs from the first minute. You'll refactor it into a store step by step, checking as you go.

## Your job: prop-drilling → Zustand store

**1. Finish the store** — in `src/store/useListingsStore.js`, write the `loadListings` action. Move the
fetch out of `App.jsx`'s `useEffect` into this action, and have it update the state with `set` instead of
`setListings` / `setStatus`. The state is already there for you.

**2. Load the data once** — in `App.jsx`, call `loadListings` one time when the app starts, then delete the
old `useState`, the fetch, and the props you were passing down.

**3. Read the store in the pages** — in `BoardPage.jsx` and `ListingDetailPage.jsx`, remove the props and
read the listings and status from the store with a selector instead.

## Done when

- The listings and status live in the Zustand store, not in `App`.
- The fetch happens inside the store (there is no `api/` file).
- The board and the detail page read the store with selectors — no props.
- `App` passes no listing props and holds no listing state.
- The board and detail page look and work exactly as before, with no console warnings.

## The files you'll touch

- `src/store/useListingsStore.js` — build the `loadListings` action (the state is given).
- `src/App.jsx` — call `loadListings` once, then delete the fetch, the state, and the props.
- `src/pages/BoardPage.jsx` — read the listings and status from the store.
- `src/pages/ListingDetailPage.jsx` — read the store, and find the listing by its id.
- `src/components/Navbar.jsx`, `FoodListingCard.jsx`, `FoodListingList.jsx` — unchanged.
