import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "./app/store";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
const qc = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode><Provider store={store}><QueryClientProvider client={qc}><AuthProvider><BrowserRouter><App /></BrowserRouter></AuthProvider></QueryClientProvider></Provider></StrictMode>
);
