import "./Layout.css";
import "../components/Loader.css";
import { useGlobal } from "../GlobalContext";
import { Link, NavLink, Outlet } from "react-router";
import { Loader } from "../components/Loader";

export const Layout = () => {
  const { loader, breadcrumb, toast } = useGlobal();

  let content = null;

  return (
    <div className="layout">
      <header>
        <nav>
          <NavLink to="/tournaments">Home</NavLink>
          {breadcrumb.tournamentName && (
            <span className="breadcrumb">
              {" > "}
              {breadcrumb.tournamentName}
            </span>
          )}
        </nav>
        <Link to="/tournaments">
          <h2>MTG League</h2>
        </Link>
      </header>
      <main>
        <Outlet />
        {loader.state.step === "loading" && (
          <div className="loader-container">
            <Loader />
          </div>
        )}
        {loader.state.step === "error" && <div className="error">{loader.state.message}</div>}
      </main>
      {toast.message && (
        <div className="toast-overlay">
          <div className="toast">
            {toast.message}
            <button onClick={() => toast.clear()}>❌</button>
          </div>
        </div>
      )}
    </div>
  );
};
