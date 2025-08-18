import React, { useState, useEffect } from "react";
import axios from "axios";

const Messages = ({ userId }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(`/api/messages/user/${userId}`);
        const messagesArray = Array.isArray(res.data) ? res.data : [];
        setMessages(messagesArray);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [userId]);

  if (loading) return <p>Loading messages...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h2>Messages</h2>
      <ul className="list-group">
        {messages.length === 0 ? (
          <li className="list-group-item">No messages yet.</li>
        ) : (
          messages.map(({ _id, from, content, date }) => (
            <li key={_id} className="list-group-item">
              <strong>{from}</strong>{" "}
              <small className="text-muted">
                ({new Date(date).toLocaleDateString()})
              </small>
              <p>{content}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Messages;
