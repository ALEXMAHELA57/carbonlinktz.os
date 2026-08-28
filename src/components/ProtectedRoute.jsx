import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="admin-shell"><div className="wrap"><p>Loading…</p></div></div>;
  }
  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
