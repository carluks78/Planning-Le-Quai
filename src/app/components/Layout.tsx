import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Sun, Moon, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { path: "/", label: "Dashboard" },
  { path: "/employes", label: "Employés" },
  { path: "/planning", label: "Planning" },
  { path: "/conges", label: "Congés" },
  { path: "/paie", label: "Paie" },
];

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#ffffff] dark:bg-[#0f172a]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 h-14 border-b border-[#e2e8f0] dark:border-[#334155] bg-[#ffffff] dark:bg-[#1e293b] shadow-sm">
        <div className="h-full px-4 flex items-center justify-between max-w-[1280px] mx-auto">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-[#f1f5f9] dark:hover:bg-[#334155] rounded-md"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* App name */}
          <div className="font-bold text-[#1a202c] dark:text-[#f1f5f9]">
            🍽️ Le Quai Planning
          </div>

          {/* Desktop navigation - centered */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === link.path
                    ? "bg-[#2b6cb0] text-white"
                    : "text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f1f5f9] dark:hover:bg-[#334155]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-[#f1f5f9] dark:hover:bg-[#334155] rounded-md text-[#1a202c] dark:text-[#f1f5f9]"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-[#e2e8f0] dark:border-[#334155] bg-[#ffffff] dark:bg-[#1e293b]">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 border-b border-[#e2e8f0] dark:border-[#334155] ${
                    location.pathname === link.path
                      ? "bg-[#2b6cb0] text-white"
                      : "text-[#1a202c] dark:text-[#f1f5f9] hover:bg-[#f1f5f9] dark:hover:bg-[#334155]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main content */}
      <main className="max-w-[1280px] mx-auto p-4">{children}</main>
    </div>
  );
}
