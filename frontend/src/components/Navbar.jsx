function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>FabricIQ</h2>
      </div>

      <div className="nav-right">
        <span className="status"></span>
        <p>Backend Connected</p>
      </div>
    </nav>
  );
}

export default Navbar;