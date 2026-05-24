import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import ChatBot from './ChatBot';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children || <Outlet />}</main>
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        © 2026 NestFinder — AI-Powered Real Estate Discovery Platform
      </footer>
      <ChatBot />
    </div>
  );
};

export default Layout;


