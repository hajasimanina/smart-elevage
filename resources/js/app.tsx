import React from "react";
import ReactDOM from "react-dom/client";
import SimulationForm from "./components/SimulationForm";

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
    <React.StrictMode>
        <SimulationForm />
    </React.StrictMode>
);
