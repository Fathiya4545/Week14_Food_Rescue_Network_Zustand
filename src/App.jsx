import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import BoardPage from "./pages/BoardPage.jsx";
import ListingDetailPage from "./pages/ListingDetailPage.jsx";

// This app WORKS right now — but by prop-drilling: App fetches the listings and
// hands them to both pages as props. Your job is to move all of this into a
// Zustand store so nothing has to be passed down.
//
// Refactor checklist (see README):
//   1. Finish the store in src/store/useListingsStore.js (write loadListings).
//   2. Call loadListings() once here, then read the store in BoardPage and
//      ListingDetailPage with a selector.
//   3. Delete the fetch, the state, and the props BELOW — App should end up
//      holding nothing.
function App() {
  const [listings, setListings] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/groceries?limit=8&select=title,description,category,stock")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.products.map((product) => ({
          id: String(product.id),
          title: product.title,
          provider: "Community grocer",
          category: "Groceries",
          portions: product.stock,
          description: product.description,
          priority: product.stock < 20 ? "Urgent" : "Standard",
        }));
        setListings(mapped);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<BoardPage listings={listings} status={status} />} />
        <Route path="/listings/:listingId" element={<ListingDetailPage listings={listings} status={status} />} />
      </Routes>

      <footer className="board-footer">
        Food Rescue Network is a classroom prototype for learning React. It isn&apos;t a real
        food-sharing service — all listings are fictional.
      </footer>
    </div>
  );
}

export default App;
