import "./Layout.css";
import { NavLink, Outlet } from "react-router";

export const Layout = () => (
  <div className="layout">
    <header>
      <nav>
        <NavLink to="/">Index</NavLink>
      </nav>
    </header>
    <main>
      <Outlet />
    </main>
  </div>
);
