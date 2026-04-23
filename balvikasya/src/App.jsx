import { useState } from 'react';
import { useTranslation } from './LanguageContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Home from './components/Home';
import Screening from './components/Screening';
import Report from './components/Report';

// Remove plant imagery, add parent-child bonding, babies, toys
const backgroundIcons = [
  { icon: '👶', top: '10%', left: '5%', animation: 'float1 4s infinite' },
  { icon: '🍼', top: '15%', right: '8%', animation: 'float2 5s infinite' },
  { icon: '🧸', top: '50%', left: '2%', animation: 'float1 5.5s infinite' },
  { icon: '👩‍👦', top: '45%', right: '5%', animation: 'float2 4.5s infinite' },
  { icon: '🧩', bottom: '15%', left: '10%', animation: 'float2 6s infinite' },
  { icon: '📚', bottom: '20%', right: '12%', animation: 'float1 4s infinite' },
  { icon: '🚼', top: '80%', left: '4%', animation: 'float2 4s infinite' },
  { icon: '👨‍👧', top: '75%', right: '6%', animation: 'float1 5s infinite' }
];

function App() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState('login');
  const [history, setHistory] = useState([]);
  const [user, setUser] = useState(null);
  const [reportData, setReportData] = useState(null);

  const navigateTo = (page, data = null) => {
    setHistory(prev => [...prev, currentPage]);
    setCurrentPage(page);
    if(data) setReportData(data);
  };

  const goBack = () => {
    if(history.length === 0) return;
    const newHistory = [...history];
    const prevPage = newHistory.pop();
    setHistory(newHistory);
    setCurrentPage(prevPage);
  };

  const handleLogin = (username) => {
    setUser(username);
    setHistory([]);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setHistory([]);
    setCurrentPage('login');
  };

  const startScreening = () => navigateTo('screening');
  const finishScreening = (data) => navigateTo('report', data);
  const restart = () => {
    setReportData(null);
    navigateTo('home');
  };

  return (
    <>
      <div className="background-layer">
        {backgroundIcons.map((item, i) => (
          <span key={i} className="floating-icon" style={{ 
            position: 'absolute', top: item.top, bottom: item.bottom, left: item.left, right: item.right, 
            animation: item.animation, fontSize: '3rem', opacity: 0.5, transition: 'transform 0.3s ease' 
          }}
          onMouseEnter={(e) => { e.target.style.transform = 'scale(1.2) rotate(10deg)'; }}
          onMouseLeave={(e) => { e.target.style.transform = 'scale(1) rotate(0deg)'; }}
          >{item.icon}</span>
        ))}
      </div>
      <div className="main-card">
        {currentPage !== 'login' && <Navbar user={user} onLogout={handleLogout} />}
        
        {/* Global Back Navigation */}
        {currentPage !== 'login' && currentPage !== 'home' && (
          <div style={{ padding: '1rem 2rem 0', position: 'relative', zIndex: 20 }}>
            <button className="btn-secondary" onClick={goBack} style={{ padding: '0.4rem 1rem', fontSize: '1rem', border: 'none', background: 'rgba(255,255,255,0.4)' }}>
              ← {t('back') || "Back"}
            </button>
          </div>
        )}

        <div className="app-container" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {currentPage === 'login' && <Login onLogin={handleLogin} />}
          {currentPage === 'home' && <Home onStart={startScreening} />}
          {currentPage === 'screening' && <Screening onFinish={finishScreening} />}
          {currentPage === 'report' && <Report data={reportData} user={user} onRestart={restart} />}
        </div>
      </div>
    </>
  );
}

export default App;
