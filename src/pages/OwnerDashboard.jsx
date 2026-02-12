import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function OwnerDashboard() {
  const [dashboardData, setDashboardData] = useState([]);
  const { logout } = useAuth();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/ratings/owner");
        setDashboardData(res.data);
      } catch (err) {
        alert("Failed to load dashboard");
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Owner Dashboard</h2>
      <button onClick={logout} style={{ marginBottom: "20px" }}>Logout</button>

      {dashboardData.map((store, index) => (
        <div key={index} style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
          <h3>{store.store_name}</h3>
          <p>Average Rating: {store.average_rating}</p>
          <h4>Raters:</h4>
          <ul>
            {store.raters.map((rater, i) => (
              <li key={i}>{rater.user_name}: {rater.rating}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default OwnerDashboard;
