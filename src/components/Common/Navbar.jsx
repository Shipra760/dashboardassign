function Navbar({ dark, setDark }) {
  return (
    <div className="navbar-custom">

      {/* LEFT */}
      <h5 className="m-0">Dashboard</h5>

      {/* RIGHT */}
      <div className="right-section">
        
        <button
          className="btn btn-dark"
          onClick={() => setDark(!dark)}
        >
          🌙 Dark
        </button>

        <button
          className="btn btn-primary d-lg-none"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileSidebar"
        >
          ☰
        </button>
      </div>
    </div>
  );
}

export default Navbar;