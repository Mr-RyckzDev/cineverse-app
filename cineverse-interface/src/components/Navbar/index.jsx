import { Link, useLocation } from "react-router-dom";
import { House, Bookmark, User } from "lucide-react";

import "./style.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link
        className={
          location.pathname === "/home"
            ? "active"
            : ""
        }
        to="/home"
      >
        <House size={22} />
      </Link>

      <Link
        className={
          location.pathname === "/watchlist"
            ? "active"
            : ""
        }
        to="/watchlist"
      >
        <Bookmark size={22} />
      </Link>

      <Link
        className={
          location.pathname === "/profile"
            ? "active"
            : ""
        }
        to="/profile"
      >
        <User size={22} />
      </Link>
    </nav>
  );
}