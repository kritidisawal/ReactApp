import React from "react";
import "./Card.css";

interface CardProps {
  title: string;
  value: string | number;
  status: "up" | "down";
}

const Card: React.FC<CardProps> = ({ title, value, status }) => {
  return (
    <div className="card">
      <h4 className="card-title">{title}</h4>
      <p className="card-value">{value}</p>
      <span className={`status ${status}`}>
        {status === "up" ? "▲" : "▼"}
      </span>
    </div>
  );
};

export default Card;
