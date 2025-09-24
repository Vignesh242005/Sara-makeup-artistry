// src/components/FeedbackList.js
import React from "react";
import "./FeedbackList.css"; // Optional: for component-specific styles

const FeedbackList = ({ feedbacks }) => {
  if (!feedbacks || feedbacks.length === 0) {
    return <p>No feedback has been submitted yet.</p>;
  }

  return (
    <ul className="feedback-list">
      {feedbacks.map((fb) => (
        <li key={fb._id} className="feedback-item">
          <p>
            <strong>{fb.user?.name || "Unknown User"}</strong> on{" "}
            <em>{new Date(fb.booking?.eventDate).toLocaleDateString() || "Unknown Date"}</em>
          </p>
          <p>{fb.feedbackText}</p>
        </li>
      ))}
    </ul>
  );
};

export default FeedbackList;
