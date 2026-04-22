"use client";

import { useEffect, useState } from "react";
import Card from "../../components/Card"; // ✅ safer path

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "linear-gradient(135deg, #ff5e00, #3a3a6a)",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "32px",
  },
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
};

export default function UsersClient() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Users List</h1>

      <div style={styles.cardContainer}>
        {users.map((user) => (
          <Card key={user.id} title={user.name} desc={user.email} />
        ))}
      </div>
    </div>
  );
}