import React from "react";
import { NavLink, useNavigate,Link } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav style={{ background: "#3498db", padding: "10px" }}>

      <NavLink
        to="/"
        style={{ marginLeft: "20px", color: "white" }}
      >
        Trang chủ
      </NavLink>

      <Link
          to="/create"
          style={{
            color: "white",
            margin: "20px",
        
          }}
        >
          Viết bài
        </Link>
    </nav>
  );
}
