import { createContext, useContext, useEffect, useState } from "react";

const GlobalContext = createContext();
const idleLoaderState = { step: "idle" };

export const GlobalProvider = props => {
  const [loaderState, setLoaderState] = useState(idleLoaderState);
  const [breadcrumbState, setBreadcrumbState] = useState(null);
  const [toastState, setToastState] = useState(null);

  const loader = {
    state: loaderState,
    loading: () => setLoaderState({ step: "loading" }),
    success: () => setLoaderState(idleLoaderState),
    error: message => setLoaderState({ step: "error", message }),
  };

  const breadcrumb = {
    tournamentName: breadcrumbState,
    tournament: name => setBreadcrumbState(name),
    clear: () => setBreadcrumbState(null),
  };

  const toast = {
    message: toastState,
    raise: message => {
      setToastState(message);
      setTimeout(() => setToastState(null), 5000);
    },
    clear: () => setToastState(null),
  };

  return <GlobalContext value={{ loader, breadcrumb, toast }}>{props.children}</GlobalContext>;
};

export const useGlobal = () => useContext(GlobalContext);
