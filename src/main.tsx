import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import keycloak from "./keycloak";
import "./index.css";

const root = ReactDOM.createRoot(
    document.getElementById("root")!
);

async function startApp() {
    try {
        await keycloak.init({
            onLoad: "check-sso",
            pkceMethod: "S256",
        });

        root.render(
            <React.StrictMode>
                <App />
            </React.StrictMode>
        );
    } catch (error) {
        console.error("Keycloak initialization failed:", error);

        root.render(
            <main style={{ padding: "30px" }}>
                <h1>SkillConnect</h1>
                <p>Unable to initialize authentication.</p>
                <p>Check your Keycloak configuration and browser console.</p>
            </main>
        );
    }
}

startApp();