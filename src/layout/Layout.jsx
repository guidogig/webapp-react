import "./Layout.css";
import { Header } from "./Header";
import { Outlet } from "react-router";

export const Layout = () => (
  <div className="layout">
    <Header />
    <main>
      <Outlet />
    </main>
  </div>
);
