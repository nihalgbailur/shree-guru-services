import React from 'react';

const LanguageToggle = ({ lang, setLang }) => {
    return (
        <div className="glass" style={{
            display: 'flex',
            borderRadius: '50px',
            padding: '4px',
            gap: '4px',
            background: 'rgba(255,255,255,0.1)'
        }}>
            <button
                onClick={() => setLang('en')}
                style={{
                    background: lang === 'en' ? 'rgba(255,255,255,0.3)' : 'transparent',
                    border: 'none',
                    borderRadius: '50px',
                    padding: '4px 12px',
                    cursor: 'pointer',
                    color: 'var(--text-color)',
                    fontWeight: lang === 'en' ? 'bold' : 'normal',
                    transition: 'all 0.3s'
                }}
            >
                EN
            </button>
            <button
                onClick={() => setLang('kn')}
                style={{
                    background: lang === 'kn' ? 'rgba(255,255,255,0.3)' : 'transparent',
                    border: 'none',
                    borderRadius: '50px',
                    padding: '4px 12px',
                    cursor: 'pointer',
                    color: 'var(--text-color)',
                    fontWeight: lang === 'kn' ? 'bold' : 'normal',
                    transition: 'all 0.3s'
                }}
            >
                ಕನ್ನಡ
            </button>
        </div>
    );
};

export default LanguageToggle;
