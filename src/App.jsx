import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/owner" element={<ProtectedRoute allowedRole="STORE_OWNER"><OwnerDashboard /></ProtectedRoute>} />
      <Route path="/user" element={<ProtectedRoute allowedRole="USER"><UserDashboard /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
