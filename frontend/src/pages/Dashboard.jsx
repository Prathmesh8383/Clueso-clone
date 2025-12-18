import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FeedbackContext } from "../context/FeedbackContext";

function Dashboard() {
  const navigate = useNavigate();
  const { feedbacks } = useContext(FeedbackContext);

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto" }}>
      <h2>Dashboard</h2>

      <button
        onClick={() => navigate("/create-feedback")}
        style={{ padding: "10px 15px", marginBottom: "20px" }}
      >
        + Create Feedback
      </button>

      {feedbacks.length === 0 ? (
        <p>No feedback yet</p>
      ) : (
        feedbacks.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{item.date}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
