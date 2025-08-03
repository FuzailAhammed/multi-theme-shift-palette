import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme, Theme } from '@/contexts/ThemeContext';

const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const themeLabels = {
    theme1: 'Minimalist',
    theme2: 'Dark Elegant',
    theme3: 'Colorful'
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border h-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-heading text-xl font-bold text-foreground hover:text-primary transition-colors">
            <Palette className="h-6 w-6 text-primary" />
            <span>ThemeShift</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`font-medium transition-colors relative ${
                  isActive(path)
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                {label}
                {isActive(path) && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Theme Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <span className="hidden sm:inline">{themeLabels[theme]}</span>
                <span className="sm:hidden">Theme</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-popover border border-border">
              {Object.entries(themeLabels).map(([key, label]) => (
                <DropdownMenuItem
                  key={key}
                  onClick={() => setTheme(key as Theme)}
                  className={`cursor-pointer ${
                    theme === key ? 'bg-accent text-accent-foreground' : ''
                  }`}
                >
                  {label}
                  {theme === key && (
                    <div className="ml-auto h-2 w-2 rounded-full bg-primary" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;