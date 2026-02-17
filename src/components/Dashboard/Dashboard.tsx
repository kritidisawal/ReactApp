import React, { useEffect, useState } from "react";
import Card from "../Card/Card";
import Header from "../Header/Header";
import "./Dashboard.css";
import type { User } from "../../types/user";

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [uniqueCompanies, setUniqueCompanies] = useState<number>(0);
  const [emailCount, setEmailCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch user data");
        const usersData: User[] = await res.json();

        setUsers(usersData);
        const companies = new Set(usersData.map((u) => u.company?.name)).size;
        const emails = usersData.filter((u) => u.email).length;

        setUniqueCompanies(companies);
        setEmailCount(emails);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // ✅ Prepare card data
  const cardData = [
    { title: "Total Users", value: users.length, status: users.length > 5 ? "up" : "down" },
    { title: "Unique Companies", value: uniqueCompanies, status: uniqueCompanies > 3 ? "up" : "down" },
    { title: "Emails Collected", value: emailCount, status: emailCount > 8 ? "up" : "down" },
  ];

  return (
    <main className="dashboard container-fluid px-3 py-2">
      <Header />

      <div className="row mb-4">
        <div className="col-12">
          <h2 className="fw-bold text-center mt-3 mb-3">My Dashboard</h2>
          {loading && <p className="text-info">Loading dashboard...</p>}
          {error && <p className="text-danger">{error}</p>}
        </div>
      </div>

      {/* Render cards dynamically */}
      <div className="row g-4 justify-content-center">
        {cardData.map((card, idx) => (
          <div key={idx} className="col-12 col-md-4 d-flex">
            <Card title={card.title} value={card.value} status={card.status as "up" | "down"} />
          </div>
        ))}
      </div>
    </main>
  );
};

export default Dashboard;
