import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.jsx";
/* Fontawsome */
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { GlobalProvider } from "./GlobalContext.jsx";
library.add(fas, far, fab);

/* qui trasformiamo in logica l'atto di annidare i componenti StrictMode, BrowserRouter e GlobalProvider. 
Possiamo anche mettere Nest() in un file jsx separato e importarlo qui */
const Nest = props => props.providers.reduceRight((acc, Next) => <Next>{acc}</Next>, props.children);

createRoot(document.getElementById("root")).render(
  <Nest providers={[StrictMode, BrowserRouter, GlobalProvider]}>
    <App />
  </Nest>,
);
