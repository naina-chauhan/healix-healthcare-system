import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, Stethoscope, CalendarDays,
  FileText, CreditCard, LogOut, Heart, ChevronLeft, Menu
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: string[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" />, roles: ['admin', 'doctor', 'patient'] },
  { label: 'Patients', path: '/patients', icon: <Users className="h-5 w-5" />, roles: ['admin', 'doctor'] },
  { label: 'Doctors', path: '/doctors', icon: <Stethoscope className="h-5 w-5" />, roles: ['admin', 'patient'] },
  { label: 'Appointments', path: '/appointments', icon: <CalendarDays className="h-5 w-5" />, roles: ['admin', 'doctor', 'patient'] },
  { label: 'Medical Records', path: '/records', icon: <FileText className="h-5 w-5" />, roles: ['admin', 'doctor', 'patient'] },
  { label: 'Billing', path: '/billing', icon: <CreditCard className="h-5 w-5" />, roles: ['admin', 'patient'] },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const filteredNav = navItems.filter((item) => user && item.roles.includes(user.role));

  const roleBadgeColors: Record<string, string> = {
    admin: 'bg-primary/20 text-sidebar-primary',
    doctor: 'bg-info/20 text-info',
    patient: 'bg-success/20 text-success',
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        <div className="relative shrink-0">
          <Heart className="h-7 w-7 text-sidebar-primary" fill="currentColor" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-sidebar-background" />
          </div>
        </div>
        {!collapsed && <span className="text-lg font-bold text-sidebar-foreground whitespace-nowrap">Healix</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {filteredNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground'
              )
            }
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-sidebar-border p-4">
        {!collapsed && user && (
          <div className="mb-3">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
            <span className={cn('inline-block text-xs px-2 py-0.5 rounded-full mt-1 capitalize', roleBadgeColors[user.role])}>
              {user.role}
            </span>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm text-sidebar-muted hover:text-destructive transition-colors w-full"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 bg-sidebar transform transition-transform lg:hidden',
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className={cn(
        'hidden lg:flex flex-col bg-sidebar transition-all duration-300 shrink-0',
        collapsed ? 'w-[68px]' : 'w-64'
      )}>
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-5 -right-3 bg-card border border-border rounded-full p-1 shadow-sm hover:bg-muted transition hidden lg:block"
        >
          <ChevronLeft className={cn('h-3.5 w-3.5 text-muted-foreground transition-transform', collapsed && 'rotate-180')} />
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-muted-foreground" onClick={() => setMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold text-foreground capitalize">
              {location.pathname.replace('/', '') || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="animate-fade-in">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
