import { useState } from "react";
import Navbar from "./Navbar";

function Layout({ children }) {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState("viewer");

  const handleRoleChange = (value) => {
    setRole(value);

    const offcanvasEl = document.getElementById("mobileSidebar");
    if (offcanvasEl) {
      const bsOffcanvas =
        window.bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (bsOffcanvas) bsOffcanvas.hide();
    }
  };

  return (
    <div className={`app-layout ${dark ? "dark-mode" : ""}`}>
      
      {/* Desktop Sidebar */}
      <div className="sidebar d-none d-lg-block bg-dark text-light">
        <h4 className="mb-4">💰 Finance</h4>

        <label>Role</label>
        <select
          className="form-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Mobile Sidebar */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="mobileSidebar"
      >
        <div className="offcanvas-header">
          <h5>💰 Finance</h5>
          <button
            className="btn-close"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>

        <div className="offcanvas-body">
          <label>Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => handleRoleChange(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
      <div className="main-content w-100">
        <Navbar dark={dark} setDark={setDark} />
        <div className="content-wrapper">
          {children(role)}
        </div>
      </div>
    </div>
  );
}

export default Layout;