import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/players";

function Fetch() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPlayers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setPlayers(res.data.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch players");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  if (loading) return <div className="card"><p>Loading...</p></div>;
  if (error) return <div className="card"><div className="msg error">{error}</div></div>;

  return (
    <div className="card">
      <h2>All Players ({players.length})</h2>

      {players.length === 0 ? (
        <p className="no-data">No players found. Add some players first!</p>
      ) : (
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

      <button
        className="btn"
        style={{ marginTop: "16px" }}
        onClick={fetchPlayers}
      >
        Refresh
      </button>
    </div>
  );
}

export default Fetch;
