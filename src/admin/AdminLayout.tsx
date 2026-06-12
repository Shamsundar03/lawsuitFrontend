import { Link, Outlet, useLocation, Navigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Mail,
  LogOut,
  Scale,
} from "lucide-react";

export default function AdminLayout() {
  const location = useLocation();
  const isAdmin = localStorage.getItem("admin");

if (isAdmin !== "true") {
  return <Navigate to="/login" replace />;
}

  const logout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/login";
  };

  const menu = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      title: "Cases",
      icon: FileText,
      path: "/admin/cases",
    },
    {
      title: "Contacts",
      icon: Mail,
      path: "/admin/contact-requests",
    },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card relative">
        <div className="h-16 border-b flex items-center px-6">
          <Scale className="mr-2 h-6 w-6" />
          <h1 className="font-bold text-lg">Admin Panel</h1>
        </div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4">
          <button
            onClick={logout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}