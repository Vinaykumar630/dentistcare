import React from "react";

const Header = ({ user, onLogout }) => (
  <header style={{ padding: "1rem", background: "#f0f0f0", marginBottom: "1rem" }}>
    <h1>Dental Scan App</h1>
    {user ? (
      <div>
        Logged in as: <strong>{user.role}</strong>
        <button onClick={onLogout} style={{ marginLeft: "1rem" }}>Logout</button>
      </div>
    ) : (
      <p>Please log in</p>
    )}
  </header>
);

export default Header;
