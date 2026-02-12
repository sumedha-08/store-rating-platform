import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});
  const [search, setSearch] = useState("");
  const { logout } = useAuth();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await API.get("/stores");
        setStores(res.data);
      } catch (err) {
        alert("Failed to load stores");
      }
    };

    const fetchUserRatings = async () => {
      try {
        const res = await API.get("/ratings/user");
        const userRatings = {};
        res.data.forEach(r => userRatings[r.store_id] = r.rating);
        setRatings(userRatings);
      } catch (err) {
        // Ignore if no ratings yet
      }
    };

    fetchStores();
    fetchUserRatings();
  }, []);

  const submitRating = async (storeId, ratingValue) => {
    try {
      await API.post("/ratings", {
        store_id: storeId,
        rating: parseInt(ratingValue)
      });
      setRatings({ ...ratings, [storeId]: parseInt(ratingValue) });
      alert("Rating submitted!");
    } catch (err) {
      alert("Error submitting rating");
    }
  };

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(search.toLowerCase()) ||
    store.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Dashboard</h2>
      <button onClick={logout} style={{ marginBottom: "20px" }}>Logout</button>

      <input
        type="text"
        placeholder="Search stores by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px", width: "100%", padding: "10px" }}
      />

      {filteredStores.map((store) => (
        <div key={store.id} style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <p>Average Rating: {store.average_rating}</p>
          <p>Your Rating: {ratings[store.id] || "Not rated"}</p>

          <input
            type="number"
            min="1"
            max="5"
            placeholder="Rate 1-5"
            defaultValue={ratings[store.id] || ""}
            onChange={(e) => setRatings({ ...ratings, [store.id]: e.target.value })}
          />

          <button onClick={() => submitRating(store.id, ratings[store.id])}>
            {ratings[store.id] ? "Update Rating" : "Submit Rating"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserDashboard;
