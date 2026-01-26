import Sidebar from './components/Sidebar';
import { Outlet } from 'react-router-dom';

const AppLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 min-h-screen w-full bg-gray-800 text-white p-6">
        <Outlet /> {/* This renders the current page */}
      </main>
    </div>
  );
};

export default AppLayout;