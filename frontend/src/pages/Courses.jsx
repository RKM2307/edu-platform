import { useEffect, useState } from "react";
import axios from "axios";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!courses || courses.length === 0) {
    return <p style={{ padding: "20px" }}>Loading courses...</p>;
  }

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "25px",
      padding: "20px"
    }}>
      {courses.map(course => (
        <div key={course._id} style={{
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          padding: "20px",
          backgroundColor: "#fff",
          boxShadow: "0 3px 6px rgba(0,0,0,0.08)",
        }}>
          <h3 style={{ marginBottom: "10px", color: "#1e40af" }}>{course.title}</h3>
          <p style={{ marginBottom: "10px", color: "#555" }}>{course.description}</p>
          <p><strong>Level:</strong> {course.level}</p>
          <p><strong>Duration:</strong> {course.duration}</p>
          <button style={{
            marginTop: "10px",
            padding: "10px",
            width: "100%",
            border: "none",
            borderRadius: "50px",
            backgroundColor: "#2563eb",
            color: "#fff",
            cursor: "pointer",
          }}>
            Start Learning
          </button>
        </div>
      ))}
    </div>
  );
}
