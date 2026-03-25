import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/players";

function Insert() {
  const [formData, setFormData] = useState({
    p_name: "",
    p_loc: "",
    p_age: "",
    p_type: "",
    p_email: "",
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    try {
      const res = await axios.post(API_URL, {
        ...formData,
        p_age: Number(formData.p_age),
      });
      setMessage({ type: "success", text: res.data.message });
      setFormData({ p_name: "", p_loc: "", p_age: "", p_type: "", p_email: "" });
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Something went wrong";
      setMessage({ type: "error", text: errorMsg });
    }
  };

  return (
    <div className="card">
      <h2>Insert New Player</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="p_name"
            value={formData.p_name}
            onChange={handleChange}
            placeholder="Enter player name"
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="p_loc"
            value={formData.p_loc}
            onChange={handleChange}
            placeholder="Enter location"
            required
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            name="p_age"
            value={formData.p_age}
            onChange={handleChange}
            placeholder="Enter age"
            required
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select
            name="p_type"
            value={formData.p_type}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Type --</option>
            <option value="cricket">Cricket</option>
            <option value="football">Football</option>
            <option value="hockey">Hockey</option>
          </select>
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="p_email"
            value={formData.p_email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <button type="submit" className="btn">
          Add Player
        </button>
      </form>

      {message && (
        <div className={`msg ${message.type}`}>{message.text}</div>
      )}
    </div>
  );
}

export default Insert;
