import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">
        Portfolio
      </Link>

      <div className="navbar-nav">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/redux">Redux</Link>
        <Link className="nav-link" to="/crud">CRUD</Link>
        <Link className="nav-link" to="/gallery">Gallery</Link>
      </div>
    </nav>
  );
}

export default Navbar;
