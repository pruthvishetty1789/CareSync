import React from "react";

const messages = [
  { id: 1, from: "Dr. Smith", content: "Your blood test looks normal.", date: "2025-08-05" },
  { id: 2, from: "Lab Technician", content: "Your X-Ray report is ready.", date: "2025-08-02" },
];

const Messages = () => {
  return (
    <div>
      <h2>Messages</h2>
      <ul className="list-group">
        {messages.map(({ id, from, content, date }) => (
          <li key={id} className="list-group-item">
            <strong>{from}</strong> <small className="text-muted">({date})</small>
            <p>{content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Messages;
