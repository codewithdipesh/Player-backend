import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/players/search";

function Search() {
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");
  const [players, setPlayers] = useState([]);
  const [message, setMessage] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!loc || !type) {
      setMessage({ type: "error", text: "Both Location and Type are required" });
      return;
    }

    try {
      const res = await axios.get(API_URL, {
        params: { loc, type },
      });
      setPlayers(res.data.data);
      setSearched(true);

      if (res.data.data.length === 0) {
        setMessage({ type: "error", text: "No players found matching the criteria" });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Search failed";
      setMessage({ type: "error", text: errorMsg });
    }
  };

  return (
    <div className="card">
      <h2>Search Players</h2>

      <form onSubmit={handleSearch}>
        <div className="search-row">
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              placeholder="Enter location"
              required
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
            >
              <option value="">-- Select Type --</option>
              <option value="cricket">Cricket</option>
              <option value="football">Football</option>
              <option value="hockey">Hockey</option>
            </select>
          </div>

          <button type="submit" className="btn" style={{ marginBottom: "16px" }}>
            Search
          </button>
        </div>
      </form>

      {message && (
        <div className={`msg ${message.type}`}>{message.text}</div>
      )}

      {searched && players.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Location</th>
              <th>Age</th>
              <th>Type</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, index) => (
              <tr key={player._id}>
                <td>{index + 1}</td>
                <td>{player.p_name}</td>
                <td>{player.p_loc}</td>
                <td>{player.p_age}</td>
                <td>{player.p_type}</td>
                <td>{player.p_email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Search;
