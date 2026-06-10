import { useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Scale, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from '../context/ThemeContext';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const lawsuitTypes = [
    { name: 'Auto Accident Claims', path: '/active-lawsuits/auto-accident' },
    { name: 'Wrongful Termination', path: '/active-lawsuits/wrongful-termination' },
    { name: 'Medical Malpractice', path: '/active-lawsuits/medical-malpractice' },
    { name: 'Slip and Fall', path: '/active-lawsuits/slip-and-fall' },
    { name: 'Workplace Discrimination', path: '/active-lawsuits/workplace-discrimination' },
    { name: 'Product Liability', path: '/active-lawsuits/product-liability' },
    { name: 'Wrongful Death', path: '/active-lawsuits/wrongful-death' },
    { name: 'Class Action Lawsuits', path: '/active-lawsuits/class-action' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <Scale className="size-6" />
          <span className="text-xl font-semibold">LegalCounsel</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-foreground/80 ${
              isActive('/') && location.pathname === '/' ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            Home
          </Link>
          <Link
  to="/cases"
  className={`text-sm font-medium transition-colors hover:text-foreground/80 ${
    isActive('/cases')
      ? 'text-foreground'
      : 'text-foreground/60'
  }`}
>
  Cases
</Link>
          <Link
            to="/about"
            className={`text-sm font-medium transition-colors hover:text-foreground/80 ${
              isActive('/about') ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            About Us
          </Link>

          {/* Active Lawsuits Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className={`text-sm font-medium ${isActive('/active-lawsuits') ? 'text-foreground' : 'text-foreground/60'}`}>
                  Active Lawsuits
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-80 p-4">
                    <div className="mb-3 pb-3 border-b">
                      <Link to="/active-lawsuits" className="block font-semibold text-base hover:text-primary transition-colors">
                        View All Active Lawsuits →
                      </Link>
                    </div>
                    <ul className="space-y-2">
                      {lawsuitTypes.map((lawsuit) => (
                        <li key={lawsuit.path}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={lawsuit.path}
                              className="block text-sm py-2 px-3 rounded-md hover:bg-muted transition-colors"
                            >
                              {lawsuit.name}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors hover:text-foreground/80 ${
              isActive('/contact') ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="size-5" />
            ) : (
              <Sun className="size-5" />
            )}
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden border-t">
        <div className="container px-4 py-3 space-y-2">
          <Link
            to="/"
            className={`block text-sm font-medium py-2 transition-colors hover:text-foreground/80 ${
              isActive('/') && location.pathname === '/' ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`block text-sm font-medium py-2 transition-colors hover:text-foreground/80 ${
              isActive('/about') ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            About Us
          </Link>

          {/* Mobile Active Lawsuits Dropdown */}
          <div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-full flex items-center justify-between text-sm font-medium py-2 transition-colors hover:text-foreground/80 ${
                isActive('/active-lawsuits') ? 'text-foreground' : 'text-foreground/60'
              }`}
            >
              Active Lawsuits
              <ChevronDown className={`size-4 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileMenuOpen && (
              <div className="pl-4 pt-2 pb-2 space-y-2">
                <Link
                  to="/active-lawsuits"
                  className="block text-sm py-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  View All →
                </Link>
                {lawsuitTypes.map((lawsuit) => (
                  <Link
                    key={lawsuit.path}
                    to={lawsuit.path}
                    className="block text-sm py-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {lawsuit.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={`block text-sm font-medium py-2 transition-colors hover:text-foreground/80 ${
              isActive('/contact') ? 'text-foreground' : 'text-foreground/60'
            }`}
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
