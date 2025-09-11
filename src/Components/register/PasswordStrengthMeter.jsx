import React from 'react';

const PasswordStrengthMeter = ({ password }) => {
  const getStrength = () => {
    let score = 0;
    if (!password) return 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getStrength();
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  const colors = [
    'bg-red-500',
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-green-500',
    'bg-green-500',
  ];

  const meterWidth = (strength / 5) * 100;

  return (
    <div className="space-y-2">
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${colors[strength]}`}
          style={{ width: `${meterWidth}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Password strength: <span className="font-semibold">{labels[strength]}</span>
      </p>
    </div>
  );
};

export default PasswordStrengthMeter;