import React, { useState } from "react";
import Insert from "./components/Insert";
import Fetch from "./components/Fetch";
import Search from "./components/Search";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("insert");

  return (
    <div className="app">
      <h1>Players Management</h1>

      <div className="nav">
        <button
          className={activeTab === "insert" ? "active" : ""}
          onClick={() => setActiveTab("insert")}
        >
          Insert Player
        </button>
        <button
          className={activeTab === "fetch" ? "active" : ""}
          onClick={() => setActiveTab("fetch")}
        >
          All Players
        </button>
        <button
          className={activeTab === "search" ? "active" : ""}
          onClick={() => setActiveTab("search")}
        >
          Search Players
        </button>
      </div>

      {activeTab === "insert" && <Insert />}
      {activeTab === "fetch" && <Fetch />}
      {activeTab === "search" && <Search />}
    </div>
  );
}

export default App;
