import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap";
import "./scss/index.scss";
import Fork from "./Fork";
import Info from "./Info";
import SearchBar from "./SearchBar";
import Awesome from "./Awesome";
import Footer from "./Footer";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="app-shell">
      <Fork />
      <main className="container page-wrap">
        <Info />
        <SearchBar />
        <Awesome />
        <Footer />
      </main>
    </div>
  </React.StrictMode>
);
