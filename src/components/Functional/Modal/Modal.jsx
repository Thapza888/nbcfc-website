'use client';

// Modal.jsx
import React from 'react';
import './Modal.css';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal__overlay" onClick={onClose}></div>
      <div className="modal__content">
        {children}
        <button className="modal__close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Modal;
