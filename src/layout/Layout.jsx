import "./Layout.css";
import { NavLink, Outlet } from "react-router";

export const Layout = () => (
  <div className="layout">
    <header>
      <h2>MTG League</h2>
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
