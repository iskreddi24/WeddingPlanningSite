import React, { useState } from "react";
import emailjs from "emailjs-com";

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

    // emailjs.send(
    //   "service_h41xbng",
    //   "template_ud47ws9",
    //   formData,
    //   "f0PSawKdQD9IUxCgU"
    // )
    //   .then(() => {
    //     console.log("Admin email sent");

    //     return emailjs.send(
    //       "service_h41xbng",
    //       "template_znmw8it",
    //       formData,
    //       "f0PSawKdQD9IUxCgU"
    //     );
    //   })
    //   .then(() => {
    //     alert("Form submitted! Confirmation email sent.");
    //     setFormData({
    //       name: "",
    //       profession: "",
    //       email: "",
    //       contact: "",
    //       eventType: "Wedding",
    //     });
    //   })
    //   .catch((err) => {
    //     alert(" Failed to send email: " + err.text);
    //   });
    console.log("Sending data:", formData);

    fetch("http://localhost:8080/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Form submitted successfully!");
        console.log("Response:", data);
      })
      .catch((err) => console.error("Error:", err));

  };

  return (
    <div style={{ padding: "20px", textAlign: "center", color: "black" }}>
      <h1>Contact Page</h1>
      <p>Reach out to us!</p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
          margin: "20px auto",
          padding: "20px",
          border: "1px solid #fafafaff",
          borderRadius: "10px",
          background: "#5d5858ff",
          textAlign: "left",
          color: "white",
        }}
      >
        <label style={{ display: "block", marginBottom: "10px" }}>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter your name"
            onChange={handleChange}
            required
            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Profession:
          <input
            type="text"
            name="profession"
            value={formData.profession}
            placeholder="Enter your Profession"
            onChange={handleChange}
            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your Email"
            required
            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: "10px" }}>
          Contact Number:
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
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
            background: "#e03b0dff",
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
