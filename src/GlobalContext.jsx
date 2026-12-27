import { createContext, useContext, useEffect, useState } from "react";

const GlobalContext = createContext();

export const GlobalProvider = props => {
  const [state, setState] = useState({ step: "init" });

  const loading = () => setState({ step: "loading" });
  const error = message => setState({ step: "error", message });
  const success = data => setState({ step: "success", data });

  useEffect(() => console.log(state), [state]);

  return <GlobalContext value={{ state, loading, error, success }}>{props.children}</GlobalContext>;
};

export const useGlobal = () => useContext(GlobalContext);
