import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "25px"
      }}>
        <h2>TaskFlow</h2>

        <nav style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "30px"
        }}>

          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              padding: "12px",
              borderRadius: "8px",
              backgroundColor: isActive ? "#2563eb" : "transparent"
            })}
          >
            Home
          </NavLink>

          <NavLink
            to="/tasks"
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              padding: "12px",
              borderRadius: "8px",
              backgroundColor: isActive ? "#2563eb" : "transparent"
            })}
          >
            Tasks
          </NavLink>

        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;