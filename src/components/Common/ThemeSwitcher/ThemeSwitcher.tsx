'use client';

// Programmer by Thapza
import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../../contexts/ThemeContext';
import './ThemeSwitcher.css';

export default function ThemeSwitcher() {
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeSwitcher.tsx:10',message:'ThemeSwitcher render - before useTheme',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  const { theme, toggleTheme } = useTheme();
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ThemeSwitcher.tsx:12',message:'ThemeSwitcher render - after useTheme',data:{theme},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion

  return (
    <button
      className="theme-switcher"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? (
        <Sun className="theme-switcher__icon" />
      ) : (
        <Moon className="theme-switcher__icon" />
      )}
      <span className="theme-switcher__text">
        {theme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}

