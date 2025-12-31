import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import GlassCard from './GlassCard';

const Navbar = ({ lang, setLang, translations }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const t = translations[lang];

    return (
        <>
            <nav>
                <GlassCard
                    variant="default"
                    blur="lg"
                    padding="md"
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        margin: 'var(--space-md)',
                        position: 'sticky',
                        top: 'var(--space-md)',
                        zIndex: 'var(--z-sticky)'
                    }}
                >
                    {/* Brand */}
                    <div className="text-responsive-lg" style={{ fontWeight: 'var(--font-bold)' }}>
                        {t.brand}
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hide-mobile-flex" style={{ gap: 'var(--space-md)', alignItems: 'center' }}>
                        <a
                            href="#services"
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: 'var(--font-medium)',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            {t.services}
                        </a>
                        <a
                            href="#about"
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: 'var(--font-medium)',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            {t.about}
                        </a>
                        <a
                            href="#contact"
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: 'var(--font-medium)',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            {t.contact}
                        </a>

                        {/* Divider */}
                        <div style={{
                            width: '1px',
                            height: '24px',
                            background: 'var(--glass-border)',
                            margin: '0 var(--space-sm)'
                        }} />

                        <LanguageToggle lang={lang} setLang={setLang} />
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="show-mobile"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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
                </GlassCard>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <GlassCard
                    variant="strong"
                    blur="xl"
                    padding="lg"
                    className="show-mobile"
                    style={{
                        margin: 'var(--space-md)',
                        marginTop: 0
                    }}
                >
                    <div className="flex flex--column flex--gap-md">
                        <a
                            href="#services"
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-base)',
                                fontWeight: 'var(--font-medium)',
                                padding: 'var(--space-sm) 0',
                                borderBottom: '1px solid var(--glass-border-subtle)'
                            }}
                        >
                            {t.services}
                        </a>
                        <a
                            href="#about"
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-base)',
                                fontWeight: 'var(--font-medium)',
                                padding: 'var(--space-sm) 0',
                                borderBottom: '1px solid var(--glass-border-subtle)'
                            }}
                        >
                            {t.about}
                        </a>
                        <a
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-color)',
                                fontSize: 'var(--text-base)',
                                fontWeight: 'var(--font-medium)',
                                padding: 'var(--space-sm) 0',
                                borderBottom: '1px solid var(--glass-border-subtle)'
                            }}
                        >
                            {t.contact}
                        </a>

                        {/* Controls */}
                        <div className="flex flex--between" style={{ alignItems: 'center', paddingTop: 'var(--space-sm)' }}>
                            <LanguageToggle lang={lang} setLang={setLang} />
                            <ThemeToggle />
                        </div>
                    </div>
                </GlassCard>
            )}
        </>
    );
};

export default Navbar;
