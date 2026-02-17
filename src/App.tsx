import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import Tabel from "./components/Table/Tabel";
import type { User } from "./types/user";

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);

  return (
    <Router>
      <div className="d-flex" style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
        {/* Sidebar fixed width */}
        <div style={{ width: "250px", flexShrink: 0 }}>
          <Sidebar />
        </div>

        {/* Main content fills remaining space */}
        <div className="flex-grow-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/users"
              element={
                <Tabel
                  showModal={showModal}
                  setShowModal={setShowModal}
                  users={users}
                  setUsers={setUsers}
                />
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
