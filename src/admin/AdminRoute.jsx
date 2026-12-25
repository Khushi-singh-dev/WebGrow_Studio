import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseAuth";
import AdminDashboard from "./AdminDashboard";

// cspell:disable-next-line
const ADMIN_UID = "MTB8MMMPOecxZPxSUVS44BHlvNF2";

function AdminRoute() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (user?.uid !== ADMIN_UID) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminDashboard />;
}

export default AdminRoute;
