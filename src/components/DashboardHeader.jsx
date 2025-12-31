import React, { useState } from 'react';
import { useLanguage } from '../App';
import ThemeToggle from './ThemeToggle';
import GlassCard from './GlassCard';

const DashboardHeader = () => {
    const { lang, setLang, t } = useLanguage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <GlassCard
                variant="default"
                blur="lg"
                padding="md"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 'var(--space-lg)',
                    position: 'relative'
                }}
            >
                {/* Brand */}
                <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)' }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'var(--secondary-accent)',
                        color: 'white',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'var(--font-bold)',
                        fontSize: 'var(--text-xl)'
                    }}>
                        🛠️
                    </div>
                    <h2 className="text-responsive-md" style={{ fontWeight: 'var(--font-extrabold)' }}>
                        <span className="hide-mobile">{t.brand}</span>
                        <span className="show-mobile">SGS</span>
                    </h2>
                </div>

                {/* Search Bar - Desktop */}
                <div className="hide-mobile-flex" style={{ flex: 1, maxWidth: '500px', margin: '0 var(--space-xl)' }}>
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        style={{
                            width: '100%',
                            padding: 'var(--space-sm) var(--space-md)',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--glass-border)',
                            background: 'var(--glass-bg)',
                            color: 'var(--text-color)',
                            outline: 'none',
                            fontSize: 'var(--text-sm)',
                            transition: 'var(--transition-base)'
                        }}
                    />
                </div>

                {/* Desktop Controls */}
                <div className="hide-mobile-flex" style={{ alignItems: 'center', gap: 'var(--space-lg)' }}>
                    {/* Language Toggle */}
                    <div style={{ fontSize: 'var(--text-sm)', display: 'flex', gap: 'var(--space-sm)' }}>
                        <span
                            onClick={() => setLang('en')}
                            style={{
                                color: lang === 'en' ? 'var(--secondary-accent)' : 'var(--text-color)',
                                fontWeight: lang === 'en' ? 'var(--font-bold)' : 'var(--font-normal)',
                                cursor: 'pointer',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            EN
                        </span>
                        <span style={{ opacity: 0.5 }}>|</span>
                        <span
                            onClick={() => setLang('kn')}
                            style={{
                                color: lang === 'kn' ? 'var(--secondary-accent)' : 'var(--text-color)',
                                fontWeight: lang === 'kn' ? 'var(--font-bold)' : 'var(--font-normal)',
                                cursor: 'pointer',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            ಕನ್ನಡ
                        </span>
                    </div>

                    <ThemeToggle />

                    {/* Notification */}
                    <div style={{
                        fontSize: 'var(--text-xl)',
                        cursor: 'pointer',
                        position: 'relative'
                    }}>
                        🔔
                        <span style={{
                            position: 'absolute',
                            top: '-2px',
                            right: '-2px',
                            width: '8px',
                            height: '8px',
                            background: '#ef4444',
                            borderRadius: 'var(--radius-full)'
                        }} />
                    </div>

                    {/* Avatar */}
                    <div style={{
                        width: '36px',
                        height: '36px',
                        background: 'var(--secondary-accent)',
                        color: 'white',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'var(--font-bold)',
                        fontSize: 'var(--text-sm)'
                    }}>
                        SG
                    </div>
                </div>

                {/* Mobile Controls */}
                <div className="show-mobile-flex" style={{ alignItems: 'center', gap: 'var(--space-md)' }}>
                    <ThemeToggle />

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="mobile-menu-btn"
                        aria-label="Toggle menu"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            background: 'var(--glass-subtle)',
                            border: '1px solid var(--glass-border-subtle)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontSize: 'var(--text-xl)'
                        }}
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </GlassCard>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <GlassCard
                    variant="strong"
                    blur="xl"
                    padding="lg"
                    className="show-mobile"
                    style={{
                        marginBottom: 'var(--space-lg)',
                        marginTop: 'calc(-1 * var(--space-md))'
                    }}
                >
                    {/* Search */}
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        style={{
                            width: '100%',
                            padding: 'var(--space-sm) var(--space-md)',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--glass-border)',
                            background: 'var(--glass-bg)',
                            color: 'var(--text-color)',
                            outline: 'none',
                            fontSize: 'var(--text-sm)',
                            marginBottom: 'var(--space-md)'
                        }}
                    />

                    {/* Language Toggle */}
                    <div className="flex flex--between" style={{ alignItems: 'center', padding: 'var(--space-sm) 0', borderTop: '1px solid var(--glass-border-subtle)' }}>
                        <span style={{ fontSize: 'var(--text-sm)', opacity: 0.7 }}>Language</span>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button
                                onClick={() => setLang('en')}
                                style={{
                                    padding: 'var(--space-xs) var(--space-sm)',
                                    borderRadius: 'var(--radius-sm)',
                                    border: 'none',
                                    background: lang === 'en' ? 'var(--secondary-accent)' : 'var(--glass-subtle)',
                                    color: lang === 'en' ? 'white' : 'var(--text-color)',
                                    cursor: 'pointer',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: 'var(--font-semibold)'
                                }}
                            >
                                English
                            </button>
                            <button
                                onClick={() => setLang('kn')}
                                style={{
                                    padding: 'var(--space-xs) var(--space-sm)',
                                    borderRadius: 'var(--radius-sm)',
                                    border: 'none',
                                    background: lang === 'kn' ? 'var(--secondary-accent)' : 'var(--glass-subtle)',
                                    color: lang === 'kn' ? 'white' : 'var(--text-color)',
                                    cursor: 'pointer',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: 'var(--font-semibold)'
                                }}
                            >
                                ಕನ್ನಡ
                            </button>
                        </div>
                    </div>
                </GlassCard>
            )}
        </>
    );
};

export default DashboardHeader;
