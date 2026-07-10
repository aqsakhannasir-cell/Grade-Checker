import React, { useState } from 'react';

export default function App() {
  const [subjects, setSubjects] = useState([
    { name: "Math", marks: 88, total: 100 },
    { name: "English", marks: 76, total: 100 },
    { name: "Physics", marks: 92, total: 100 }
  ]);
  const [newSubName, setNewSubName] = useState("");
  const [newSubMarks, setNewSubMarks] = useState("");
  const [newSubTotal, setNewSubTotal] = useState("100");

  const addSubject = (e) => {
    e.preventDefault();
    if (!newSubName || !newSubMarks) return;
    setSubjects([...subjects, { 
      name: newSubName, 
      marks: parseFloat(newSubMarks), 
      total: parseFloat(newSubTotal) || 100 
    }]);
    setNewSubName("");
    setNewSubMarks("");
  };

  const removeSubject = (index) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const totalObtained = subjects.reduce((acc, curr) => acc + (isNaN(curr.marks) ? 0 : curr.marks), 0);
  const totalMax = subjects.reduce((acc, curr) => acc + (isNaN(curr.total) ? 100 : curr.total), 0);
  const percentage = totalMax > 0 ? ((totalObtained / totalMax) * 100).toFixed(2) : 0;

  const getGrade = (perc) => {
    if (perc >= 90) return { grade: "A+", remark: "Outstanding!" };
    if (perc >= 80) return { grade: "A", remark: "Great job!" };
    if (perc >= 70) return { grade: "B", remark: "Good!" };
    if (perc >= 60) return { grade: "C", remark: "Fair." };
    if (perc >= 50) return { grade: "D", remark: "Passed." };
    return { grade: "F", remark: "Failed." };
  };

  const result = getGrade(percentage);

  return (
    <>
      <style>{`
        @keyframes floatCard {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        @keyframes borderGlowStudy {
          0% { border-color: rgba(168, 85, 247, 0.25); box-shadow: 0 0 12px rgba(168, 85, 247, 0.15); }
          50% { border-color: rgba(99, 102, 241, 0.85); box-shadow: 0 0 24px rgba(99, 102, 241, 0.35); }
          100% { border-color: rgba(168, 85, 247, 0.25); box-shadow: 0 0 12px rgba(168, 85, 247, 0.15); }
        }
        .bg-study-vibe {
          background: linear-gradient(rgba(10, 8, 20, 0.82), rgba(15, 12, 30, 0.90)), 
                      url('https://images.pexels.com/photos/28148337/pexels-photo-28148337.jpeg') no-repeat center center fixed;
          background-size: cover;
        }
        .glass-study-card {
          animation: floatCard 6s ease-in-out infinite, borderGlowStudy 4s infinite ease-in-out;
          background: rgba(18, 13, 33, 0.90);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(168, 85, 247, 0.3);
        }
        .text-purple-custom {
          color: #c084fc !important;
        }
        .bg-study-btn {
          background: linear-gradient(135deg, #a855f7, #6366f1);
          border: none;
          color: #fff !important;
        }
        .bg-study-btn:hover {
          opacity: 0.9;
        }
      `}</style>

      <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-study-vibe p-3 text-light">
        <div className="card glass-study-card p-4 rounded-4 shadow-lg w-100" style={{ maxWidth: '460px' }}>
          
          <h2 className="text-center fw-bold text-purple-custom mb-1" style={{ textShadow: '0 0 15px rgba(192,132,252,0.5)' }}>
            Grade Checker
          </h2>
          <p className="text-center text-muted small mb-4">Calculate your scores easily.</p>

          <form onSubmit={addSubject} className="mb-3 bg-black bg-opacity-40 p-2.5 rounded-3 border border-secondary border-opacity-25">
            <div className="row g-2 mb-2 text-muted" style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              <div className="col-5 fw-bold text-purple-custom">Subject</div>
              <div className="col-3 fw-bold text-purple-custom">Marks</div>
              <div className="col-4 fw-bold text-purple-custom">Total</div>
            </div>
            <div className="row g-2 align-items-center">
              <div className="col-5">
                <input
                  type="text"
                  className="form-control form-control-sm bg-secondary bg-opacity-25 text-light border-0 shadow-none"
                  placeholder="Subject name"
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                />
              </div>
              <div className="col-3">
                <input
                  type="number"
                  className="form-control form-control-sm bg-secondary bg-opacity-25 text-light border-0 shadow-none"
                  placeholder="Marks"
                  value={newSubMarks}
                  onChange={(e) => setNewSubMarks(e.target.value)}
                />
              </div>
              <div className="col-4 d-flex gap-1">
                <input
                  type="number"
                  className="form-control form-control-sm bg-secondary bg-opacity-25 text-light border-0 shadow-none"
                  placeholder="100"
                  value={newSubTotal}
                  onChange={(e) => setNewSubTotal(e.target.value)}
                />
                <button type="submit" className="btn bg-study-btn btn-sm fw-bold px-2">+</button>
              </div>
            </div>
          </form>

          <div className="mb-3" style={{ maxHeight: '160px', overflowY: 'auto' }}>
            {subjects.length === 0 ? (
              <div className="text-center text-muted small py-2">No subjects added.</div>
            ) : (
              subjects.map((sub, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center bg-black bg-opacity-50 px-3 py-2 mb-2 rounded-2 border border-purple border-opacity-10 small text-light">
                  <span>{sub.name}</span>
                  <div className="d-flex align-items-center gap-3">
                    <span className="text-purple-custom font-monospace">{sub.marks} / {sub.total}</span>
                    <button onClick={() => removeSubject(idx)} className="btn btn-sm btn-link text-danger p-0 text-decoration-none">×</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="bg-black bg-opacity-65 p-3 rounded-3 border border-purple border-opacity-25 text-center">
            <div className="row text-muted small">
              <div className="col-6 border-end border-secondary border-opacity-50">
                <span className="d-block" style={{ fontSize: '0.65rem' }}>TOTAL MARKS</span>
                <span className="fw-bold text-light">{totalObtained} / {totalMax}</span>
              </div>
              <div className="col-6">
                <span className="d-block" style={{ fontSize: '0.65rem' }}>PERCENTAGE</span>
                <span className="fw-bold text-purple-custom">{percentage}%</span>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-secondary border-opacity-25">
              <span className="text-muted small">Grade: <strong className="text-purple-custom">{result.grade}</strong></span>
              <span className="text-muted small fst-italic">{result.remark}</span>
            </div>
          </div>

        </div>

        <div className="text-center mt-3 text-muted small tracking-wide">
          Powered by <span className="text-purple-custom fw-semibold">Khan Devlabs</span>
        </div>
      </div>
    </>
  );
}