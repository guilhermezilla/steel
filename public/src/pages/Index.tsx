import { useState } from "react";
import Login from "@/components/Login";
import Dashboard from "@/components/Dashboard";
import ListaCorte from "@/components/ListaCorte";
import UploadExcel from "@/components/UploadExcel";
import Relatorios from "@/components/Relatorios";
import Navbar from "@/components/Navbar";

const Index = () => {
  const [user, setUser] = useState<{ name: string; role: 'admin' | 'operator' } | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (userData: { name: string; role: 'admin' | 'operator' }) => {
    setUser(userData);
    // TODO: MySQL Integration - Save login session
    /*
    localStorage.setItem('scada_user', JSON.stringify(userData));
    */
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
    // TODO: MySQL Integration - Clear session
    /*
    localStorage.removeItem('scada_user');
    fetch('/api/auth/logout', { method: 'POST' });
    */
  };

  const renderCurrentPage = () => {
    if (!user) return null;

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'lista-corte':
        return <ListaCorte user={user} />;
      case 'relatorios':
        return <Relatorios />;
      case 'upload':
        return user.role === 'admin' ? <UploadExcel /> : <Dashboard user={user} />;
      default:
        return <Dashboard user={user} />;
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

export default Index;
