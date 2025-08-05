import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Home from '../pages/Home';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';
import NotFound from '../pages/NotFound';

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      {/* Protected parent route */}
      <Route path="/" element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        {/* All child routes rendered inside <Outlet /> of MainLayout */}
            <Route index element={<Home />} />
        {/* Example: <Route path="dashboard" element={<Dashboard />} /> */}
        </Route>
        <Route path='*' element={<NotFound />} />
     </Routes>
  </BrowserRouter>
);

export default AppRoutes;
