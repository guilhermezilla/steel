import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  List, 
  Upload, 
  Users, 
  Settings, 
  LogOut,
  Factory,
  BarChart3,
  Menu,
  X
} from "lucide-react";

interface NavbarProps {
  user: { name: string; role: 'admin' | 'operator' };
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const Navbar = ({ user, currentPage, onNavigate, onLogout }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'operator'] },
    { id: 'lista-corte', label: 'Lista de Cortes', icon: List, roles: ['admin', 'operator'] },
    { id: 'relatorios', label: 'Relatórios', icon: BarChart3, roles: ['admin', 'operator'] },
    { id: 'upload', label: 'Upload Excel', icon: Upload, roles: ['admin'] },
    { id: 'usuarios', label: 'Usuários', icon: Users, roles: ['admin'] },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, roles: ['admin'] }
  ];

  const allowedItems = menuItems.filter(item => item.roles.includes(user.role));

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-card border-b border-border shadow-[var(--shadow-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo e Título */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-primary-glow">
                <Factory className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  SCADA Metalúrgica
                </h1>
                <p className="text-xs text-muted-foreground">Sistema de Monitoração</p>
              </div>
            </div>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {allowedItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleNavigation(item.id)}
                  className={isActive ? "bg-gradient-to-r from-primary to-primary-glow shadow-[var(--shadow-industrial)]" : ""}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* User Info e Logout */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium">{user.name}</p>
              <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                {user.role === 'admin' ? 'Admin' : 'Operador'}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {/* User Info Mobile */}
            <div className="px-3 py-2 border-b border-border mb-2">
              <p className="text-sm font-medium">{user.name}</p>
              <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs mt-1">
                {user.role === 'admin' ? 'Administrador' : 'Operador'}
              </Badge>
            </div>

            {/* Menu Items Mobile */}
            {allowedItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full justify-start ${
                    isActive ? "bg-gradient-to-r from-primary to-primary-glow" : ""
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}

            {/* Logout Mobile */}
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="w-full justify-start mt-4"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sair do Sistema
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;