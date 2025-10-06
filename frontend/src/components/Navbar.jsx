export default function Navbar() {
  return (
    <header style={{
      height: "60px",
      backgroundColor: "#2563eb",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "fixed",
      width: "100%",
      top: 0,
      left: 0,
      zIndex: 1000
    }}>
      <h1>EduLearn Platform</h1>
    </header>
  );
}
