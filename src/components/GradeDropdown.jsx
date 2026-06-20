import React from 'react';
import { gradePoints } from '../courseData';

const GradeDropdown = ({ value, onChange }) => {
  // gradePoints object එකේ තියෙන key ටික ඔක්කොම array එකක් විදියට ගන්නවා
  const options = Object.keys(gradePoints);

  return (
    <select 
      value={value} 
      onChange={onChange}
      className="w-full px-4 py-2 bg-slate-950 border border-slate-700 text-slate-300 text-sm font-medium rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all hover:border-slate-500 cursor-pointer"
    >
      <option value="">Grade</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
};

export default GradeDropdown;