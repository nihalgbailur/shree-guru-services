import React, { useEffect, useState } from 'react';

const ThemeToggle = () => {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <button
            onClick={toggleTheme}
            className="glass"
            style={{
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontSize: '1.2rem',
                border: '1px solid var(--glass-border)',
                background: 'rgba(255,255,255,0.1)',
                color: 'var(--text-color)',
                borderRadius: '50px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
            }}
        >
            {theme === 'light' ? '🌙' : '☀️'}
        </button>
    );
};

export default ThemeToggle;
