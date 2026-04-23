import { useTranslation } from '../LanguageContext';

export default function Navbar({ user, onLogout }) {
  const { lang, setLang, t } = useTranslation();

  return (
    <nav style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', flexWrap: 'wrap', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '1.6rem', color: 'var(--color-deep-purple)' }}>
        BalVikasya 
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-deep-purple)' }}>{t('hi') || "Hi"}, {user}</span>
            <button className="btn-secondary" onClick={onLogout} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
              {t('logout') || "Logout"}
            </button>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.2rem' }}>🌐</span>
          <select 
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--radius-full)', 
            border: '1px solid rgba(138, 43, 226, 0.4)',
            background: 'var(--glass-bg)',
            fontFamily: 'Poppins',
            fontWeight: 600,
            color: 'var(--color-deep-purple)',
            outline: 'none',
            cursor: 'pointer'
          }}>
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="te">తెలుగు (Telugu)</option>
            <option value="ml">മലയാളം (Malayalam)</option>
            <option value="mr">मराठी (Marathi)</option>
            <option value="bn">বাংলা (Bengali)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
          </select>
        </div>
      </div>
    </nav>
  );
}
