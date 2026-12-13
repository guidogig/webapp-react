import "./Layout.css";
import { NavLink, Outlet } from "react-router";

export const Layout = () => (
  <div className="layout">
    <header>
      <h2>MTG League</h2>
      <nav>
        <NavLink to="/">Index</NavLink>
        <NavLink to="/detail">Detail</NavLink>
      </nav>
    </header>
    <main>
      <Outlet />
    </main>
  </div>
);
