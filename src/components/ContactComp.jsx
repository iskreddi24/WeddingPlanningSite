import React, { useState } from "react";

function ContactComp() {
  const [formData, setFormData] = useState({
    name: "",
    profession: "",
    email: "",
    contact: "",
    eventType: "Wedding",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      'submitted,you can explore our page for mor'
    );
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>Contact Page</h1>
      <p>Reach out to us!</p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
          margin: "20px auto",
          padding: "20px",
          border: "1px solid #ccff00ff",
          borderRadius: "10px",
          background: "#ff0000ff",
          textAlign: "left",
          color:"white"
        }}
      >
        <label style={{ display: "block", marginBottom: "10px" }}>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Profession:
          <input
            type="text"
            name="profession"
            value={formData.profession}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Contact Number:
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "15px" }}>
          Event Type:
          <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          >
            <option>Wedding</option>
            <option>Anniversary</option>
            <option>Half Saree</option>
            <option>Birthday</option>
          </select>
        </label>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#41d717ff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default ContactComp;
