import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { theme, isChanging } = useTheme();

  return (
    <div className={`min-h-screen font-theme transition-all duration-500 ${isChanging ? 'animate-theme-switch' : ''}`}>
      <Header />
      
      <div className="pt-header">
        {theme === 'theme2' ? (
          <div className="flex">
            <Sidebar />
            <main className="flex-1 ml-64">
              <div className="p-content animate-fade-in">
                {children}
              </div>
            </main>
          </div>
        ) : (
          <main className="p-content animate-fade-in">
            {children}
          </main>
        )}
      </div>
    </div>
  );
};

export default Layout;