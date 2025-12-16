import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: "70px",
      background: "#fff",
      borderBottom: "1px solid rgba(0,0,0,0.08)",
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      zIndex: 1000,
      padding: "0 24px"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #2185d0 0%, #00b5ad 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff"
            }}>
              <i className="users icon" style={{ fontSize: "20px" }}></i>
            </div>
            <div>
              <h1 style={{
                margin: 0,
                color: "#1a1a1a",
                fontSize: "22px",
                fontWeight: "700",
                lineHeight: "1.2"
              }}>
                Contact Manager
              </h1>
              <p style={{
                margin: "2px 0 0 0",
                color: "#666",
                fontSize: "12px",
                fontWeight: "500"
              }}>
                Professional Directory
              </p>
            </div>
          </div>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link to="/add" style={{ textDecoration: "none" }}>
            <button style={{
              padding: "10px 24px",
              background: "#2185d0",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 2px 8px rgba(33, 133, 208, 0.2)"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "#1678c2";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 4px 12px rgba(33, 133, 208, 0.3)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "#2185d0";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 2px 8px rgba(33, 133, 208, 0.2)";
            }}>
              <i className="plus icon" style={{ fontSize: "14px",marginBottom: "8px" }}></i>
              Add Contact
            </button>
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Header;