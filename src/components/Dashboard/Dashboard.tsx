import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import Card from "../Card/Card";
import Header from "../Header/Header";

const Dashboard: React.FC = () => {
  const { list: users, loading, error } = useSelector((state: RootState) => state.users);

  const uniqueCompanies = new Set(users.map((u) => u.company?.name)).size;
  const emailsCollected = users.filter((u) => u.email).length;

  const cardData = [
    { title: "Total Users", value: users.length, status: users.length > 5 ? "up" : "down" },
    { title: "Unique Companies", value: uniqueCompanies, status: uniqueCompanies > 3 ? "up" : "down" },
    { title: "Emails Collected", value: emailsCollected, status: emailsCollected > 8 ? "up" : "down" },
  ];

  return (
    <main className="dashboard container-fluid px-3 py-2">
      <Header />
      <h2 className="fw-bold text-center mt-3 mb-3">My Dashboard</h2>

      {loading && <p className="text-info">Loading users...</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row g-4 justify-content-center">
        {cardData.map((card, idx) => (
          <div key={idx} className="col-12 col-md-4 d-flex">
            <Card
              title={card.title}
              value={card.value}
              status={card.status as "up" | "down"}
            />
          </div>
        ))}
      </div>
    </main>
  );
};

export default Dashboard;
