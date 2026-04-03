import { useState } from "react";
import Navbar from "./Navbar";

function Layout({ children }) {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState("viewer");

  return (
    <div className={`app-layout ${dark ? "dark-mode" : ""}`}>
      
      {/* Sidebar */}
      <div className="sidebar p-3">
        <h4 className="fw-bold mb-4">💰 Finance</h4>

        <label className="form-label text-light">Role</label>
        <select
          className="form-select mb-3"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Navbar dark={dark} setDark={setDark} />
        <div className="content-wrapper p-4">
          {children(role)}
        </div>
      </div>
    </div>
  );
}

export default Layout;