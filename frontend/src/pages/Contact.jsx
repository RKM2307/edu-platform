
export default function Contact() {
  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px" }}>
      <h2>Contact Us</h2>
      <p>Email: support@edulearn.com</p>
      <p>Phone: +91 12345 67890</p>
      <textarea placeholder="Your message" style={{ width: "100%", height: "100px", marginTop: "10px", padding: "10px" , borderRadius: "15px" }} />
      <button style={{ marginTop: "10px", padding: "10px 20px", backgroundColor: "#2563eb", color: "white", border: "none" , borderRadius: "50px" }}>Send</button>
    </div>
  );
}
