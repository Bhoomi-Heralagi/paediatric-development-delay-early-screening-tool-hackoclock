import { useState } from 'react';
import { useTranslation } from '../LanguageContext';

export default function Report({ data, user, onRestart }) {
  const { t } = useTranslation();
  const [showReportPdf, setShowReportPdf] = useState(false);
  const [showDoctors, setShowDoctors] = useState(false);

  if (!data) return null;
  const { score, total, ageGroup, answers } = data;

  let status, color, icon, message;
  
  if (score >= 8) {
    status = t('normal');
    color = 'var(--color-success)'; // Green
    icon = '🟢';
    message = t('normalDesc') || 'Normal developmental trajectory verified. No immediate concerns detected.';
  } else if (score >= 6) {
    status = t('lowRisk');
    color = '#4299E1'; // Blue
    icon = '🔵';
    message = t('lowDesc') || 'Slight variations noted. Simple play-based tracking recommended.';
  } else if (score >= 4) {
    status = t('mediumRisk');
    color = 'var(--color-warning)'; // Yellow
    icon = '🟡';
    message = t('mediumDesc') || 'Moderate delays potentially forming. We advise structured monitoring routines.';
  } else {
    status = t('highRisk');
    color = 'var(--color-danger)'; // Red
    icon = '🔴';
    message = t('highDesc') || 'Significant milestones unmet. We highly recommend consulting a pediatrician for early intervention.';
  }

  // Answer formatting mapping helper
  const prefix = ageGroup === '6-12m' ? 'q6m_' : ageGroup === '1-2y' ? 'q1y_' : 'q2y_';

  return (
    <div className="animate-fade-in text-center" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      {/* View Switch */}
      {showReportPdf ? (
        <div className="animate-fade-in text-left" style={{ flex: 1, padding: '3rem', margin: '0 auto', width: '100%', background: '#fefefe', borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 40px rgba(0,0,0,0.15)', color: '#333' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--color-lavender)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
            <h1 style={{ color: 'var(--color-deep-purple)', margin: 0 }}>📄 Official Assessment Report</h1>
            <h3 style={{ margin: 0, opacity: 0.5 }}>BalVikasya</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) minmax(250px, 1fr)', gap: '2rem', marginBottom: '3rem', background: '#f5f7fa', padding: '1.5rem', borderRadius: '8px' }}>
            <div>
              <p style={{ margin: '0.4rem 0' }}><strong>Parent/Guardian:</strong> {user || "Guest User"}</p>
              <p style={{ margin: '0.4rem 0' }}><strong>Child Age Group:</strong> {t(ageGroup === '6-12m' ? 'age6_12' : ageGroup === '1-2y' ? 'age1_2' : 'age2_4')}</p>
              <p style={{ margin: '0.4rem 0' }}><strong>Date & Time:</strong> {new Date().toLocaleString()}</p>
            </div>
            <div>
              <p style={{ margin: '0.4rem 0', fontSize: '1.1rem' }}><strong>Score:</strong> {score} / {total}</p>
              <p style={{ margin: '0.4rem 0', fontSize: '1.1rem' }}><strong>Risk Level:</strong> <span style={{ color: color, fontWeight: 'bold' }}>{status}</span></p>
            </div>
          </div>
          
          <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>Detailed Assessment Summary</h3>
          <p style={{ lineHeight: '1.6', marginBottom: '2rem' }}>{message}</p>
          
          <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>Questionnaire Breakdown</h3>
          <div style={{ marginBottom: '3rem' }}>
            {Object.keys(answers).map((qIndex, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 0', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ flex: 1, paddingRight: '1rem' }}>{i+1}. {t(`${prefix}${parseInt(qIndex)+1}`)}</span>
                <span style={{ fontWeight: 'bold', color: answers[qIndex] ? 'var(--color-success)' : 'var(--color-danger)' }}>{answers[qIndex] ? t('yes')||"Yes" : t('no')||"No"}</span>
              </div>
            ))}
          </div>

          <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>Recommendations & Activities</h3>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8', marginBottom: '3rem' }}>
            <li>{t('tip1') || "Spend 15 minutes a day reading together to expand vocabulary."}</li>
            <li>{t('tip2') || "Encourage physical reaching and grabbing with colorful toys."}</li>
            <li>{t('tip3') || "Respond consistently when they make sounds to build conversational rhythm."}</li>
          </ul>

          <div style={{ textAlign: 'center' }}>
            <button className="btn-primary" onClick={() => setShowReportPdf(false)} style={{ margin: '0 auto', display: 'inline-block' }}>🔙 Back to Dashboard</button>
          </div>
        </div>
      ) : (
        <>
          <h1 className="title mb-3" style={{ fontSize: '2.5rem' }}>{t('screeningComplete')}</h1>
          
          <div className="animate-fade-in" style={{ padding: '3rem 2rem', background: 'var(--glass-bg)', borderRadius: 'var(--radius-lg)', border: `2px solid ${color}40`, margin: '1rem 0' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem', animation: 'float1 4s ease-in-out infinite' }}>{score}/{total} {icon}</div>
            <h2 style={{ color: color, fontSize: '2.5rem', marginBottom: '1rem' }}>{status}</h2>
            <p className="subtitle" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>{message}</p>
          </div>

          {/* Doctor Info Subcard */}
          {showDoctors && (
             <div className="animate-fade-in" style={{ background: 'var(--glass-bg)', padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'left', margin: '2rem 0', border: '1px solid var(--glass-border)' }}>
              <h3 style={{ color: 'var(--color-deep-purple)', marginBottom: '1.5rem', fontSize: '1.4rem' }}>👨‍⚕️ Recommend Pediatricians</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.2rem', borderRadius: 'var(--radius-sm)', borderLeft: '5px solid var(--color-violet)' }}>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.4rem' }}>Dr. Anjali Sharma</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', margin: '0 0 0.4rem' }}>Pediatrician</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-deep-purple)', fontWeight: 600, margin: 0 }}>📞 +91 9876543210</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.2rem', borderRadius: 'var(--radius-sm)', borderLeft: '5px solid var(--color-soft-blue)' }}>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.4rem' }}>Dr. Rakesh Reddy</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', margin: '0 0 0.4rem' }}>Child Specialist</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-deep-purple)', fontWeight: 600, margin: 0 }}>📞 +91 9123456780</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.2rem', borderRadius: 'var(--radius-sm)', borderLeft: '5px solid var(--color-deep-purple)' }}>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.4rem' }}>Dr. Mehta</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', margin: '0 0 0.4rem' }}>Development Expert</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-deep-purple)', fontWeight: 600, margin: 0 }}>📞 +91 9988776655</p>
                </div>
              </div>
            </div>
          )}

          <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', paddingTop: '2rem' }}>
            {!showDoctors && (
              <button className="btn-primary" onClick={() => setShowDoctors(true)} style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', background: color === 'var(--color-danger)' ? color : 'linear-gradient(to right, var(--color-violet), var(--color-deep-purple))' }}>
                {t('consult')}
              </button>
            )}
            <button className="btn-secondary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem' }} onClick={() => setShowReportPdf(true)}>
              {t('download')}
            </button>
            <button className="btn-secondary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', border: 'none', background: 'transparent', textDecoration: 'underline', color: 'var(--color-text-light)' }} onClick={onRestart}>
              {t('home')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
