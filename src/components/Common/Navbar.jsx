function Navbar({ dark, setDark }) {
  return (
    <div className="topbar d-flex justify-content-between align-items-center px-4 py-3">
      
      {/* Title */}
      <h5 className="mb-0 fw-semibold">Dashboard</h5>

      {/* Toggle Button */}
      <button
        className={`btn ${dark ? "btn-light" : "btn-dark"} px-3`}
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}

export default Navbar;