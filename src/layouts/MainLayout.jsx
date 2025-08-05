import { Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

const MainLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="h-[100vh] bg-base-200 p-10">
      <header className="flex justify-between items-center mb-6 border-b border-base-300 pb-2">
        <h1 className="text-2xl text-accent-content font-bold">React Plug and Play (Without Firebase)</h1>
        <div>
          <span className="mr-4">👤 {user?.name}</span>
          <input type="checkbox" value="black" className="toggle theme-controller mr-4" />
          <button
            onClick={handleLogout}
            className="bg-base-200 text-base px-4 py-2 rounded hover:bg-base-300"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="mt-4">
        <Outlet /> {/* Render nested route here */}
      </main>
    </div>
  );
};

export default MainLayout;
