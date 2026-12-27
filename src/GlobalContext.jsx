import { createContext, useContext, useEffect, useState } from "react";

const GlobalContext = createContext();
const idleState = { step: "idle" };

export const GlobalProvider = props => {
  const [state, setState] = useState(idleState);

  const loading = () => setState({ step: "loading" });
  const success = () => setState(idleState);
  const error = message => setState({ step: "error", message });

  useEffect(() => console.log("global state update", state), [state]);

  return <GlobalContext value={{ state, loading, error, success }}>{props.children}</GlobalContext>;
};

export const useGlobal = () => useContext(GlobalContext);
