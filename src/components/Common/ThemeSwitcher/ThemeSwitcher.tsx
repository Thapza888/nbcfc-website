'use client';

// Programmer by Thapza
import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../../contexts/ThemeContext';
import './ThemeSwitcher.css';

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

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

