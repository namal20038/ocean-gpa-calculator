import React, { useState, useEffect } from 'react';
import { semestersData, gradePoints } from './courseData';
import GradeDropdown from './components/GradeDropdown';

function App() {
  const [activeSem, setActiveSem] = useState(0);
  const [grades, setGrades] = useState({});
  const [repeats, setRepeats] = useState({});
  const [sgpas, setSgpas] = useState(Array(8).fill(0));

  useEffect(() => {
    const newSgpas = semestersData.map(sem => calculateSGPA(sem));
    setSgpas(newSgpas);
  }, [grades, repeats]);

  const calculateSGPA = (semester) => {
    let totalPoints = 0, totalCredits = 0;
    semester.subjects.forEach(sub => {
      if (sub.isGPA) {
        let val = gradePoints[grades[sub.code]] || 0;
        if (repeats[sub.code] && val > 2.3) val = 2.3;
        totalPoints += val * sub.credits;
        totalCredits += sub.credits;
      }
    });
    return totalCredits > 0 ? parseFloat((totalPoints / totalCredits).toFixed(2)) : 0;
  };

  const completedSems = sgpas.filter(g => g > 0).length;
  const ogpa = completedSems > 0 ? (sgpas.reduce((a, b) => a + b, 0) / completedSems).toFixed(2) : "0.00";

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 text-slate-200 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            OCEAN UNIVERSITY GPA CALCULATOR
          </h1>
          <p className="text-slate-500 mt-2 font-medium tracking-wide">Coastal and Marine Resource Management</p>
        </header>

        {/* Semester Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-8 pb-2 justify-start md:justify-center scrollbar-hide">
          {semestersData.map((sem, i) => (
            <button 
              key={i} 
              onClick={() => setActiveSem(i)} 
              className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-300 border ${
                activeSem === i 
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/20' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              Sem {i + 1}
            </button>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="w-1.5 h-6 bg-cyan-500 rounded-full"></span>
            {semestersData[activeSem].title}
          </h2>

          <div className="space-y-4">
            {semestersData[activeSem].subjects.map(sub => (
              <div key={sub.code} className="group flex flex-col md:flex-row md:items-center justify-between bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300">
                <div className="flex flex-col mb-4 md:mb-0">
                  <span className="font-semibold text-slate-100 text-lg group-hover:text-blue-100 transition-colors">{sub.title}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-cyan-400 border border-slate-800">{sub.code}</span>
                    <span className="text-xs text-slate-500">• {sub.credits} Credits</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  {sub.isGPA && (
                    <button 
                      onClick={() => setRepeats({...repeats, [sub.code]: !repeats[sub.code]})}
                      className={`px-4 py-2 text-[11px] font-bold tracking-wider rounded-xl border transition-all ${
                        repeats[sub.code] 
                          ? 'bg-rose-500/10 border-rose-500/50 text-rose-400' 
                          : 'bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {repeats[sub.code] ? "REPEATING" : "REPEAT"}
                    </button>
                  )}
                  <div className="w-32">
                    <GradeDropdown 
                      value={grades[sub.code] || ""} 
                      onChange={(e) => setGrades({...grades, [sub.code]: e.target.value})} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Results Display */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Semester GPA</p>
              <p className="text-4xl font-black text-white">{sgpas[activeSem].toFixed(2)}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-center shadow-xl shadow-blue-900/20">
              <p className="text-blue-100/70 text-xs font-bold uppercase tracking-widest mb-2">Overall GPA</p>
              <p className="text-4xl font-black text-white">{ogpa}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;