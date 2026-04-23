import { useTranslation } from '../LanguageContext';

export default function Home({ onStart }) {
  const { t } = useTranslation();

  return (
    <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="text-center" style={{ maxWidth: '850px', margin: '0 auto' }}>
        <h1 className="title mb-3" style={{ fontSize: '3rem' }}>{t('welcome')}</h1>
        <p className="subtitle mb-4 text-center" style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
          {t('subtitle')}
        </p>

        {/* 3 Feature Boxes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <span style={{ fontSize: '2.5rem' }}>⏱️</span>
            <h3 style={{ margin: '0.8rem 0 0.4rem', color: 'var(--color-deep-purple)', fontSize: '1.2rem' }}>{t('f1Title')}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>{t('f1Desc')}</p>
          </div>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <span style={{ fontSize: '2.5rem' }}>😊</span>
            <h3 style={{ margin: '0.8rem 0 0.4rem', color: 'var(--color-deep-purple)', fontSize: '1.2rem' }}>{t('f2Title')}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>{t('f2Desc')}</p>
          </div>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <span style={{ fontSize: '2.5rem' }}>📊</span>
            <h3 style={{ margin: '0.8rem 0 0.4rem', color: 'var(--color-deep-purple)', fontSize: '1.2rem' }}>{t('f3Title')}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>{t('f3Desc')}</p>
          </div>
        </div>

        <button className="btn-get-started" onClick={onStart} style={{ margin: '0 auto' }}>
          <span style={{ fontSize: '1.3rem', marginBottom: '0.3rem' }}>{t('getStarted')}</span>
          <span style={{ fontSize: '2.5rem' }}>👶</span>
        </button>
      </div>
    </div>
  );
}
