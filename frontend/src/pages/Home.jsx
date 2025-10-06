export default function Home() {
  return (
    <div style={{ padding: "40px 20px", fontFamily: "Arial, sans-serif", lineHeight: "1.6", color: "#333" }}>
      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#1e40af", marginBottom: "20px" }}>Welcome to EduLearn</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto" }}>
          Unlock your potential with interactive courses. Learn at your own pace, from beginner to advanced levels, and build skills that will take you further.
        </p>
        <a 
          href="/courses" 
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "15px 30px",
            backgroundColor: "#2563eb",
            color: "#fff",
            borderRadius: "50px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "background-color 0.3s"
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#1e40af"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "#2563eb"}
        >
          Explore Courses
        </a>
      </section>

      {/* Top Courses Section */}
      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "2rem", color: "#1e40af", marginBottom: "20px" }}>Top Courses</h2>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
          <li>React for Beginners</li>
          <li>Node.js Essentials</li>
          <li>JavaScript Advanced Concepts</li>
          <li>HTML & CSS Fundamentals</li>
          <li>Python Programming Basics</li>
        </ul>
      </section>

      {/* Why Learn with Us Section */}
      <section style={{ marginBottom: "50px" }}>
        <h2 style={{ fontSize: "2rem", color: "#1e40af", marginBottom: "20px" }}>Why Learn with Us</h2>
        <ul style={{ listStyleType: "circle", paddingLeft: "20px" }}>
          <li>Hands-on interactive courses</li>
          <li>Learn at your own pace</li>
          <li>Expert instructors with industry experience</li>
          <li>Certificates upon course completion</li>
          <li>Community support and discussion forums</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <section>
        <h2 style={{ fontSize: "2rem", color: "#1e40af", marginBottom: "20px" }}>What Our Students Say</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          <div style={{ padding: "20px", border: "1px solid #e0e0e0", borderRadius: "12px", backgroundColor: "#f5f5f5" }}>
            <p>"EduLearn has completely transformed my understanding of JavaScript. The lessons are clear and practical."</p>
            <strong>- Riya K.</strong>
          </div>
          <div style={{ padding: "20px", border: "1px solid #e0e0e0", borderRadius: "12px", backgroundColor: "#f5f5f5" }}>
            <p>"The courses are well-structured, and I love learning at my own pace. Highly recommended!"</p>
            <strong>- Arjun S.</strong>
          </div>
          <div style={{ padding: "20px", border: "1px solid #e0e0e0", borderRadius: "12px", backgroundColor: "#f5f5f5" }}>
            <p>"Thanks to EduLearn, I landed my first web development job. The practical examples helped a lot."</p>
            <strong>- Meera P.</strong>
          </div>
        </div>
      </section>
    </div>
  );
}
