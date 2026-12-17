import "./Layout.css";
import { Link, NavLink, Outlet } from "react-router";

export const Layout = () => (
  <div className="layout">
    <header>
      <Link to="/tournaments">
        <h2>MTG League</h2>
      </Link>
      <nav>
        <NavLink to="/tournaments">Home</NavLink>
        <NavLink to="/Nav2">Nav2</NavLink>
        <NavLink to="/Nav3">Nav3</NavLink>
      </nav>
    </header>
    <main>
      <Outlet />
    </main>
  </div>
);
