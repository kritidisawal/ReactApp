// src/App.tsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store/store";

import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import Settings from "./components/Settings/Settings";
import "./components/Settings/Settings.css";
import { fetchUsers } from "./store/userSlices";
import Table from "./components/Table/Tabel";

const App: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  // read theme from Redux
  const theme = useSelector((state: RootState) => state.theme.current);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <Router>
      {/* apply theme class here */}
      <div className={`app-container ${theme}`} style={{ display: "flex", height: "100vh", width: "100vw", overflow: "hidden" }}>
        <div style={{ width: "250px", flexShrink: 0 }}>
          <Sidebar />
        </div>

        <div style={{ flexGrow: 1, overflow: "auto" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/users"
              element={<Table showModal={showModal} setShowModal={setShowModal} />}
            />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
