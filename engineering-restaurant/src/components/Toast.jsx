import React, { useState, useEffect } from 'react';

const Toast = ({ message, type }) => {
  const [visible, setVisible] = useState(true);
  const [duration, setDuration] = useState(3000);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timeout);
  }, [duration]);

  const styles = {
    success: {
      bg: 'bg-burgundy-800 text-white',
      border: 'border-burgundy-100',
    },
    error: {
      bg: '#b00020 text-white',
      border: 'border-rose-500',
    },
  };

  return (
    <div
      className={`fixed top-6 left-1/2 -translate-x-1/2 ${visible ? 'opacity-100' : 'opacity-0'} transition-all duration-500 ${styles[type] || styles.success} px-4 py-3 rounded-lg shadow-xl text-center text-sm font-medium ${
        visible ? 'scale-100' : 'scale-90'
      }`}
      style={{ transition: 'all 0.5s ease' }}
    >
      {message}
    </div>
  );
};

export default Toast;