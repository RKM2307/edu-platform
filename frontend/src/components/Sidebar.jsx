import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/courses", label: "Courses" },
    { to: "/login", label: "Login" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <aside
      style={{
        width: "200px",
        height: "95vh",
        backgroundColor: "#1e40af",
        color: "white",
        padding: "20px",
        position: "fixed",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
      }}
    >
      <div>
        <h2 style={{ marginBottom: "40px" }}>EduLearn</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: "white",
                textDecoration: "none",
                padding: "10px",
                borderRadius: "5px",
                backgroundColor: location.pathname === link.to ? "#2563eb" : "transparent",
                transition: "0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#3740d6"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = location.pathname === link.to ? "#2563eb" : "transparent"}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div style={{ fontSize: "0.9rem" }}>
        <p>Contact us:</p>
        <p>Email: support@edulearn.com</p>
        <p>Phone: +91 12345 67890</p>
      </div>
    </aside>
  );
}
