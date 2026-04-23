import { useState } from 'react';
import { useTranslation } from '../LanguageContext';

const ageGroups = [
  { id: '6-12m', key: 'age6_12', emoji: '🚼', count: 10 },
  { id: '1-2y', key: 'age1_2', emoji: '🧸', count: 10 },
  { id: '2-4y', key: 'age2_4', emoji: '🏃', count: 10 }
];

export default function Screening({ onFinish }) {
  const { t, lang } = useTranslation();
  const [step, setStep] = useState('age-select');
  const [selectedAge, setSelectedAge] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);

  const [videoFile, setVideoFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Generate dynamic questions based on selected age
  const getQuestions = () => {
    if (!selectedAge) return [];
    const prefix = selectedAge.id === '6-12m' ? 'q6m_' : selectedAge.id === '1-2y' ? 'q1y_' : 'q2y_';
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      text: t(`${prefix}${i + 1}`)
    }));
  };

  const sampleQuestions = getQuestions();

  const startQuestions = (age) => {
    setSelectedAge(age);
    setStep('questions');
  };

  const handleAnswer = (isYes) => {
    const newAnswers = { ...answers, [currentQ]: isYes };
    setAnswers(newAnswers);
    
    if (currentQ < 9) {
      setCurrentQ(currentQ + 1);
    } else {
      const score = Object.values(newAnswers).filter(val => val).length;
      onFinish({ ageGroup: selectedAge.id, answers: newAnswers, score, total: 10 });
    }
  };

  const processAIResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('speech') || lower.includes('talk') || lower.includes('speak')) {
      return "Speech delay: Engage them by naming objects, singing songs, and encouraging any sounds they make to foster communication.";
    }
    if (lower.includes('walk') || lower.includes('step') || lower.includes('stand')) {
      return "Walking delay: Encourage cruising along furniture, limit time in walkers, and practice standing together safely.";
    }
    if (lower.includes('behavior') || lower.includes('cry') || lower.includes('tantrum')) {
      return "Behavior is heavily influenced by surroundings. Try sticking to a routine, establishing calm times, and gently redirecting them.";
    }
    return t('chatAiReply') || "Great question! Every child is unique. Engaging with them regularly helps foster development.";
  };

  const submitChat = (msg) => {
    const aiReply = processAIResponse(msg);
    setChatMessages(prev => [...prev, { role: 'user', text: msg }, { role: 'ai', text: aiReply }]);
  };

  const handleChat = (e) => {
    e.preventDefault();
    if(!chatInput.trim()) return;
    submitChat(chatInput);
    setChatInput('');
  };

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser. Please try using recent Chrome/Edge versions.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'en' ? 'en-US' : `${lang}-IN`;
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setChatInput(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const handleVideoUpload = (e) => {
    if(e.target.files && e.target.files[0]) {
      setVideoFile(URL.createObjectURL(e.target.files[0]));
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 3000);
    }
  };

  if (step === 'age-select') {
    return (
      <div className="animate-fade-in text-center" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
        <h2 className="title mb-2" style={{ fontSize: '2.5rem' }}>{t('selectAge')}</h2>
        <p className="subtitle mb-4 text-center" style={{ fontSize: '1.2rem' }}>{t('selectAgeSub')}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '1rem', marginBottom: '1rem' }}>
          {ageGroups.map(age => (
            <button key={age.id} className="btn-option" style={{ padding: '3rem 1rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', marginBottom: 0 }} onClick={() => startQuestions(age)}>
              <span style={{ fontSize: '3rem' }}>{age.emoji}</span>
              <span style={{ fontSize: '1.4rem' }}>{t(age.key)}</span>
            </button>
          ))}
        </div>

        {/* Chatbox feature */}
        <div className="glass-card" style={{ maxWidth: '600px', width: '100%', margin: '1rem auto', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ margin: 0, color: 'var(--color-deep-purple)' }}>💬 Ask an Expert</h3>
          <div style={{ maxHeight: '150px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem', paddingRight: '0.5rem' }}>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', background: msg.role === 'user' ? 'linear-gradient(135deg, var(--color-violet), var(--color-deep-purple))' : 'var(--glass-bg)', color: msg.role === 'user' ? 'white' : 'var(--color-text-main)', padding: '0.8rem 1rem', borderRadius: '1rem', border: msg.role !== 'user' ? '1px solid var(--glass-border)' : 'none', maxWidth: '80%' }}>
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleChat} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button type="button" onClick={startVoiceInput} style={{ background: isListening ? 'var(--color-danger)' : 'var(--glass-bg)', border: '1px solid var(--color-violet)', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', outline: 'none', transition: 'all 0.3s ease' }}>
              <span style={{ fontSize: '1.4rem', filter: isListening ? 'brightness(0) invert(1)' : 'none', paddingLeft: '5px' }}>🎤</span>
            </button>
            <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder={isListening ? (t('listening') || 'Listening...') : (t('askQ') || 'Ask your question...')} style={{ flex: 1, padding: '1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-violet)', background: 'rgba(255,255,255,0.7)', outline: 'none', fontFamily: 'Poppins', fontSize: '1rem' }} />
            <button type="submit" className="btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}>{t('send') || "Send"}</button>
          </form>
        </div>

        {/* Video Upload + AI Suggestion Feature */}
        <div className="glass-card" style={{ maxWidth: '600px', width: '100%', margin: '1rem auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ margin: 0, color: 'var(--color-deep-purple)' }}>{t('uploadVideo') || "🎥 Upload Video"}</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Allow AI to analyze child movement activity safely.</p>
          
          <input type="file" accept="video/*" onChange={handleVideoUpload} style={{ display: 'none' }} id="video-upload" />
          <label htmlFor="video-upload" className="btn-secondary" style={{ display: 'inline-block', margin: '0 auto', padding: '0.8rem 2rem', cursor: 'pointer', fontSize: '1rem', background: 'rgba(255,255,255,0.5)' }}>
            {t('uploadVideo') || 'Upload Video'}
          </label>

          {videoFile && (
            <div className="animate-fade-in" style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.4)', borderRadius: 'var(--radius-md)', padding: '1rem', border: '1px solid var(--glass-border)' }}>
              <video src={videoFile} controls style={{ width: '100%', maxHeight: '200px', borderRadius: 'var(--radius-md)', marginBottom: '1rem', background: 'black' }} />
              <h4 style={{ color: 'var(--color-deep-purple)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{isAnalyzing ? "Analyzing Video Frame..." : (t('aiAnalysisDemo') || "AI Analysis (Demo)")}</h4>
              {!isAnalyzing && (
                <div style={{ fontSize: '0.95rem', textAlign: 'left', background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginTop: '0.5rem', borderLeft: '4px solid var(--color-violet)' }}>
                  <p style={{ marginBottom: '0.3rem' }}>✅ <strong>Movement detected:</strong> Active crawling patterns noted.</p>
                  <p style={{ marginBottom: '1rem' }}>✅ <strong>Activity level observed:</strong> Moderate physical engagement.</p>
                  <p style={{ marginTop: '0.5rem', fontWeight: 600, color: 'var(--color-violet)' }}>Suggestions & Next Steps:</p>
                  <ul style={{ paddingLeft: '1.2rem', marginTop: '0.4rem', lineHeight: '1.6' }}>
                    <li>Encourage safe physical activity in open padded areas.</li>
                    <li>Improve speech interaction by vocalizing their crawling path.</li>
                    <li>Add play-based learning by placing toys slightly out of reach.</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  const q = sampleQuestions[currentQ];
  const progress = ((currentQ + 1) / 10) * 100;

  return (
    <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--color-deep-purple)' }}>Q{currentQ + 1} of 10</span>
        <span style={{ fontSize: '1rem', color: 'var(--color-deep-purple)', background: 'var(--color-lavender)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)' }}>
          {t('assessment')} 📝
        </span>
      </div>
      
      {/* Progress Bar */}
      <div style={{ width: '100%', height: '12px', background: 'rgba(138,43,226,0.15)', borderRadius: '6px', marginBottom: '3rem' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(to right, var(--color-violet), var(--color-deep-purple))', borderRadius: '6px', transition: 'width 0.4s ease' }}></div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: '700px', margin: '0 auto', width: '100%' }}>
        <h2 className="title text-center mb-4" style={{ fontSize: '2rem', lineHeight: '1.5' }}>
          {q.text}
        </h2>

        <div style={{ display: 'flex', gap: '2rem' }}>
          <button className="btn-option yes" style={{ flex: 1, padding: '1.5rem', fontSize: '1.5rem', marginBottom: 0 }} onClick={() => handleAnswer(true)}>
            <span style={{ fontSize: '2rem' }}>✅</span> {t('yes')}
          </button>
          <button className="btn-option no" style={{ flex: 1, padding: '1.5rem', fontSize: '1.5rem', marginBottom: 0 }} onClick={() => handleAnswer(false)}>
            <span style={{ fontSize: '2rem' }}>❌</span> {t('no')}
          </button>
        </div>
      </div>
    </div>
  );
}
