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
                className="glass-morph-premium animate-fade-in-scale luma-border"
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
                    <div className="icon-hover-rotate" style={{
                        width: '36px',
                        height: '36px',
                        background: 'linear-gradient(135deg, var(--secondary-accent), #667eea)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'var(--font-bold)',
                        fontSize: 'var(--text-xl)',
                        boxShadow: '0 4px 15px rgba(58, 123, 213, 0.4)',
                        cursor: 'pointer'
                    }}>
                        🛠️
                    </div>
                    <h2 className="text-responsive-md text-shimmer" style={{ fontWeight: 'var(--font-extrabold)' }}>
                        <span className="hide-mobile">{t.brand}</span>
                        <span className="show-mobile">SGS</span>
                    </h2>
                </div>

                {/* Search Bar - Desktop */}
                <div className="hide-mobile-flex" style={{ flex: 1, maxWidth: '500px', margin: '0 var(--space-xl)' }}>
                    <div style={{ position: 'relative', width: '100%' }}>
                        <span style={{
                            position: 'absolute',
                            left: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            opacity: 0.5,
                            fontSize: 'var(--text-sm)'
                        }}>🔍</span>
                        <input
                            type="text"
                            placeholder={t.searchPlaceholder}
                            className="input-premium"
                            style={{
                                width: '100%',
                                padding: 'var(--space-sm) var(--space-md)',
                                paddingLeft: '40px',
                                borderRadius: 'var(--radius-full)',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass-bg)',
                                color: 'var(--text-color)',
                                outline: 'none',
                                fontSize: 'var(--text-sm)',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                            }}
                        />
                    </div>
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
                    <div className="icon-hover-shake" style={{
                        fontSize: 'var(--text-xl)',
                        cursor: 'pointer',
                        position: 'relative',
                        padding: '8px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(255,255,255,0.05)',
                        transition: 'all 0.3s ease'
                    }}>
                        🔔
                        <span className="notification-badge" style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            width: '10px',
                            height: '10px',
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            borderRadius: 'var(--radius-full)',
                            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.5)'
                        }} />
                    </div>

                    {/* Avatar */}
                    <div className="hover-scale" style={{
                        width: '40px',
                        height: '40px',
                        background: 'linear-gradient(135deg, var(--secondary-accent), #667eea)',
                        color: 'white',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'var(--font-bold)',
                        fontSize: 'var(--text-sm)',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(58, 123, 213, 0.3)',
                        border: '2px solid rgba(255,255,255,0.2)',
                        transition: 'all 0.3s ease'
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
