'use client';

import React from 'react';
import './LegoComponents.css';

/**
 * @param {{ children: any; size?: string; color?: string; onClick?: (...args: any[]) => any; className?: string; type?: string; disabled?: boolean; href?: string; [key: string]: any; }} props
 */
export function LegoButton({ 
  children, 
  size = 'md', 
  color = 'yellow', 
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  href,
  ...props 
}) {
  const sizeClass = `lego-btn--${size}`;
  const colorClass = `lego-btn--${color}`;
  
  const buttonClasses = `lego-btn ${sizeClass} ${colorClass} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={buttonClasses} {...props}>
        {children}
      </a>
    );
  }
  
  return (
    <button 
      type={type} 
      className={buttonClasses} 
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export function LegoCard({ 
  children, 
  color = 'blue', 
  studs = false,
  className = '',
  ...props 
}) {
  const colorClass = `lego-card--${color}`;
  const studsClass = studs ? 'lego-card--studs' : '';
  
  return (
    <div className={`lego-card ${colorClass} ${studsClass} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function StudDivider({ color = 'yellow' }) {
  return (
    <div className={`stud-divider stud-divider--${color}`}>
      <div className="stud-divider__brick">
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
        <div className="stud-divider__stud" />
      </div>
    </div>
  );
}

export default { LegoButton, LegoCard, StudDivider };
