import { useState } from 'react';
import { useTranslation } from '../LanguageContext';

export default function Login({ onLogin }) {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(username.trim() && password.trim()) {
      onLogin(username);
    }
  };

  return (
    <div className="animate-fade-in" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <form className="glass-card" onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
        <h1 className="title" style={{ fontSize: '2.5rem' }}>BalVikasya</h1>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--color-text-main)' }}>{t('loginBtn') || "Login"}</h2>
        
        <input 
          type="text" 
          placeholder={t('username') || "Username"} 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          required 
          style={{ padding: '1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.6)', outline: 'none', fontFamily: 'Poppins', fontSize: '1rem' }} 
        />
        <input 
          type="password" 
          placeholder={t('password') || "Password"} 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
          style={{ padding: '1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.6)', outline: 'none', fontFamily: 'Poppins', fontSize: '1rem' }} 
        />
        
        <button type="submit" className="btn-primary" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
          {t('loginBtn') || "Login"}
        </button>
      </form>
    </div>
  );
}
