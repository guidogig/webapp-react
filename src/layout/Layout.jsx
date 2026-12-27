import "./Layout.css";
import "../components/Loader.css";
import { useGlobal } from "../GlobalContext";
import { Link, NavLink, Outlet } from "react-router";
import { Loader } from "../components/Loader";

export const Layout = () => {
  const global = useGlobal();

  let content = null;

  return (
    <div className="layout">
      <header>
        <nav>
          <NavLink to="/tournaments">Home</NavLink>
          <NavLink to="/Nav2">Nav2</NavLink>
          <NavLink to="/Nav3">Nav3</NavLink>
        </nav>
        <Link to="/tournaments">
          <h2>MTG League</h2>
        </Link>
      </header>
      <main>
        <Outlet />
        {global.state.step === "loading" && (
          <div className="loader-container">
            <Loader />
          </div>
        )}
      </main>
    </div>
  );
};
