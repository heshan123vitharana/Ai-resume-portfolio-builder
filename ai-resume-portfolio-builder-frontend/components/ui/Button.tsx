import React from 'react';

interface ButtonProps {
  onClick: () => void;
  label: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ onClick, label, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-md text-white ${disabled ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'}`}
    >
      {label}
    </button>
  );
};

export default Button;