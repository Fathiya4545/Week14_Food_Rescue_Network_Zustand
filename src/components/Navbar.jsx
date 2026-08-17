import { Link } from "react-router-dom";

// Link changes the page without a full reload. The brand and the Home link both
// go back to the board.
function Navbar() {
  return (
    <header className="site-nav">
      <Link to="/" className="site-nav-brand">🥕 Food Rescue Network</Link>

      <nav className="site-nav-links" aria-label="Primary">
        <Link to="/" className="nav-link">Home</Link>
      </nav>
    </header>
  );
}

export default Navbar;
