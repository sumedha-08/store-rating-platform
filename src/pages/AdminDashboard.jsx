import { useState, useEffect } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [userForm, setUserForm] = useState({ name: "", email: "", password: "", address: "", role: "USER" });
  const [storeForm, setStoreForm] = useState({ name: "", email: "", address: "" });
  const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });
  const [storeFilters, setStoreFilters] = useState({ name: "", email: "", address: "" });
  const { logout } = useAuth();

  useEffect(() => {
    fetchDashboardData();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await API.get("/admin/dashboard");
      setDashboardData(res.data);
    } catch (err) {
      alert("Failed to load dashboard data");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users", { params: filters });
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    }
  };

  const fetchStores = async () => {
    try {
      const res = await API.get("/admin/stores", { params: storeFilters });
      setStores(res.data);
    } catch (err) {
      alert("Failed to load stores");
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/users", userForm);
      alert("User added successfully");
      setUserForm({ name: "", email: "", password: "", address: "", role: "USER" });
      fetchUsers();
      fetchDashboardData();
    } catch (err) {
      alert("Error adding user: " + (err.response?.data?.message || err.message));
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await API.post("/stores", storeForm);
      alert("Store added successfully");
      setStoreForm({ name: "", email: "", address: "" });
      fetchStores();
      fetchDashboardData();
    } catch (err) {
      alert("Error adding store");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      <button onClick={logout} style={{ marginBottom: "20px" }}>Logout</button>

      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ border: "1px solid #ccc", padding: "10px", flex: 1 }}>
          <h3>Total Users: {dashboardData.totalUsers}</h3>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "10px", flex: 1 }}>
          <h3>Total Stores: {dashboardData.totalStores}</h3>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "10px", flex: 1 }}>
          <h3>Total Ratings: {dashboardData.totalRatings}</h3>
        </div>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          <h3>Add User</h3>
          <form onSubmit={handleAddUser}>
            <input type="text" placeholder="Name (20-60 chars)" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} required />
            <input type="email" placeholder="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required />
            <input type="password" placeholder="Password (8-16, upper, special)" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} required />
            <input type="text" placeholder="Address (max 400)" value={userForm.address} onChange={(e) => setUserForm({ ...userForm, address: e.target.value })} />
            <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
              <option value="USER">User</option>
              <option value="STORE_OWNER">Store Owner</option>
              <option value="ADMIN">Admin</option>
            </select>
            <button type="submit">Add User</button>
          </form>
        </div>

        <div style={{ flex: 1 }}>
          <h3>Add Store</h3>
          <form onSubmit={handleAddStore}>
            <input type="text" placeholder="Store Name" value={storeForm.name} onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })} required />
            <input type="email" placeholder="Store Email" value={storeForm.email} onChange={(e) => setStoreForm({ ...storeForm, email: e.target.value })} />
            <input type="text" placeholder="Store Address" value={storeForm.address} onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })} required />
            <button type="submit">Add Store</button>
          </form>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Users List</h3>
        <div>
          <input type="text" placeholder="Filter by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
          <input type="text" placeholder="Filter by email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
          <input type="text" placeholder="Filter by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
          <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
            <option value="">All Roles</option>
            <option value="USER">User</option>
            <option value="STORE_OWNER">Store Owner</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button onClick={fetchUsers}>Filter</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Name</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Email</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Address</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{user.name}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{user.email}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{user.address}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Stores List</h3>
        <div>
          <input type="text" placeholder="Filter by name" value={storeFilters.name} onChange={(e) => setStoreFilters({ ...storeFilters, name: e.target.value })} />
          <input type="text" placeholder="Filter by email" value={storeFilters.email} onChange={(e) => setStoreFilters({ ...storeFilters, email: e.target.value })} />
          <input type="text" placeholder="Filter by address" value={storeFilters.address} onChange={(e) => setStoreFilters({ ...storeFilters, address: e.target.value })} />
          <button onClick={fetchStores}>Filter</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Name</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Email</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Address</th>
              <th style={{ border: "1px solid #ccc", padding: "5px" }}>Average Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(store => (
              <tr key={store.id}>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{store.name}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{store.email}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{store.address}</td>
                <td style={{ border: "1px solid #ccc", padding: "5px" }}>{store.average_rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
