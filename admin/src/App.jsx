import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AdminAuthContext } from './context/AdminAuthContext';

import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Users from './pages/Users';

function ProtectedRoute({ children }) {
  const { adminUser, loading } = useContext(AdminAuthContext);
  if (loading) return <div>Loading...</div>;
  if (!adminUser) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const { adminUser } = useContext(AdminAuthContext);

  return (
    <div className="flex h-screen bg-gray-50">
      {adminUser && <Sidebar />}
      
      <div className={`flex flex-col flex-1 overflow-hidden ${!adminUser && 'justify-center items-center'}`}>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <Routes>
            <Route path="/login" element={adminUser ? <Navigate to="/" replace /> : <Login />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/products" element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/users" element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
