'use client';

// Programmer by Thapza
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:17',message:'ThemeProvider render start',data:{mounted,theme},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
  // #endregion

  // Initialize theme from localStorage or default to dark
  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:22',message:'useEffect init - before localStorage',data:{mounted},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    const savedTheme = localStorage.getItem('nbcfc-theme') as Theme;
    const initialTheme = savedTheme || 'dark';
    setThemeState(initialTheme);
    setMounted(true);
    
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:29',message:'useEffect init - after setState',data:{initialTheme,mounted:true},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    
    // Apply theme to document
    if (initialTheme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Update document class when theme changes
  useEffect(() => {
    if (!mounted) {
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:45',message:'useEffect theme change - early return',data:{mounted,theme},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      return;
    }
    
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:50',message:'useEffect theme change - applying theme',data:{mounted,theme},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
    
    localStorage.setItem('nbcfc-theme', theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setThemeState((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeContext.tsx:70',message:'ThemeProvider render - ALWAYS returning WITH Provider',data:{mounted,theme},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'})}).catch(()=>{});
  // #endregion

  // ALWAYS render the Provider to ensure context is available
  // Use default 'dark' theme until mounted and localStorage is read
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

