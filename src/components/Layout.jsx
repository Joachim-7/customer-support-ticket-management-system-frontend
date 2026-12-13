import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <h1>Customer Support Ticket Management System</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/customers">Customers</NavLink>
        <NavLink to="/support-agents">Support agents</NavLink>
        <NavLink to="/support-areas">Support areas</NavLink>
        <NavLink to="/workstations">Workstations</NavLink>
        <NavLink to="/tickets">Tickets</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

export default Layout;
