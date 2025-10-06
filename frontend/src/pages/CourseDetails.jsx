import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then(res => res.json())
      .then(data => setCourse(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!course) return <p style={{ padding: "20px" }}>Loading course...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <h3>Lessons:</h3>
      <ul>
        {course.lessons.map(lesson => (
          <li key={lesson._id} style={{ marginBottom: "10px" }}>
            <strong>{lesson.title}:</strong> {lesson.content}
          </li>
        ))}
      </ul>
      <Link to="/courses" style={{ color: "#1e40af" }}>Back to Courses</Link>
    </div>
  );
}
