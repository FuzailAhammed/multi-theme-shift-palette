import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'theme1' | 'theme2' | 'theme3';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isChanging: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('theme1');
  const [isChanging, setIsChanging] = useState(false);

  // Load theme from localStorage on initial render
  useEffect(() => {
    const savedTheme = localStorage.getItem('app-theme') as Theme;
    if (savedTheme && ['theme1', 'theme2', 'theme3'].includes(savedTheme)) {
      setThemeState(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setIsChanging(true);
    
    // Add animation class to body
    document.body.style.animation = 'theme-switch 0.5s ease-out';
    
    setTimeout(() => {
      setThemeState(newTheme);
      localStorage.setItem('app-theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
      
      setTimeout(() => {
        setIsChanging(false);
        document.body.style.animation = '';
      }, 100);
    }, 250);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isChanging }}>
      {children}
    </ThemeContext.Provider>
  );
};