import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useLanguage } from '../context/language';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import GlassCard from './GlassCard';

// Searchable data
const searchData = [
    // Services
    { id: 1, name: 'Xerox (A4)', category: 'Services', icon: '🖨️', type: 'service', action: 'whatsapp', desc: 'Print & copy services' },
    { id: 2, name: 'Color Print', category: 'Services', icon: '🎨', type: 'service', action: 'whatsapp', desc: 'Color printing A4/Glossy' },
    { id: 3, name: 'Binding', category: 'Services', icon: '📚', type: 'service', action: 'whatsapp', desc: 'Spiral & Hard binding' },
    { id: 4, name: 'DTP Work', category: 'Services', icon: '⌨️', type: 'service', action: 'whatsapp', desc: 'Kannada/English typing' },
    { id: 5, name: 'Lamination', category: 'Services', icon: '📄', type: 'service', action: 'whatsapp', desc: 'A4 & ID card lamination' },
    { id: 6, name: 'Passport Photo', category: 'Services', icon: '📷', type: 'service', action: 'whatsapp', desc: 'Instant digital photos' },
    { id: 7, name: 'CC Camera Installation', category: 'Services', icon: '📹', type: 'service', action: 'whatsapp', desc: 'Setup & configuration' },

    // Products
    { id: 8, name: 'Mobile Devices', category: 'Products', icon: '📱', type: 'product', link: '/shop/mobile', desc: 'Phones & accessories' },
    { id: 9, name: 'PC & Laptops', category: 'Products', icon: '💻', type: 'product', link: '/shop/pc', desc: 'Computers & service' },
    { id: 10, name: 'RAM & Components', category: 'Products', icon: '💾', type: 'product', link: '/shop/components', desc: 'DDR4/DDR5 RAM, SSD' },
    { id: 11, name: 'Screen Replacement', category: 'Products', icon: '📲', type: 'product', link: '/shop/mobile', desc: 'Mobile screen repair' },

    // Portals
    { id: 12, name: 'SSP Karnataka', category: 'Scholarship Portals', icon: '🎓', type: 'portal', link: '/portals/scholarships', desc: 'State scholarship portal' },
    { id: 13, name: 'NSP India', category: 'Scholarship Portals', icon: '🎓', type: 'portal', link: '/portals/scholarships', desc: 'National scholarship portal' },
    { id: 14, name: 'Vidyasiri', category: 'Scholarship Portals', icon: '🎓', type: 'portal', link: '/portals/scholarships', desc: 'Karnataka scholarship' },
    { id: 15, name: 'KPSC Jobs', category: 'Job Portals', icon: '💼', type: 'portal', link: '/portals/jobs', desc: 'Karnataka PSC jobs' },
    { id: 16, name: 'SSC Jobs', category: 'Job Portals', icon: '💼', type: 'portal', link: '/portals/jobs', desc: 'Staff Selection jobs' },
    { id: 17, name: 'Karnataka Jobs', category: 'Job Portals', icon: '💼', type: 'portal', link: '/portals/jobs', desc: 'State government jobs' },

    // Digital Tasks
    { id: 18, name: 'Design to Print', category: 'Digital Tasks', icon: '🎨', type: 'task', action: 'whatsapp', desc: 'Custom design services' },
    { id: 19, name: 'App Development', category: 'Digital Tasks', icon: '📱', type: 'task', action: 'whatsapp', desc: 'Mobile & web apps' },
    { id: 20, name: 'Billing Software', category: 'Digital Tasks', icon: '🧾', type: 'task', action: 'whatsapp', desc: 'Invoice & billing' },

    // Operations
    { id: 21, name: 'Guru Ads', category: 'Operations', icon: '📢', type: 'operation', action: 'whatsapp', desc: 'Advertising services' },
    { id: 22, name: 'Promoters', category: 'Operations', icon: '👥', type: 'operation', action: 'whatsapp', desc: 'Marketing promoters' },
];

const DashboardHeader = () => {
    const { lang, setLang, t } = useLanguage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showResults, setShowResults] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const searchRef = useRef(null);
    const navigate = useNavigate();

    // Filter search results
    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const query = searchQuery.toLowerCase();
        return searchData.filter(item =>
                item.name.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query) ||
                item.desc.toLowerCase().includes(query)
        ).slice(0, 8);
    }, [searchQuery]);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!showResults || searchResults.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => Math.max(prev - 1, -1));
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            handleResultClick(searchResults[selectedIndex]);
        } else if (e.key === 'Escape') {
            setShowResults(false);
        }
    };

    // Handle result click
    const handleResultClick = (item) => {
        if (item.action === 'whatsapp') {
            window.open(`https://wa.me/918904157461?text=Inquiry about ${item.name}`, '_blank');
        } else if (item.link) {
            navigate(item.link);
        }
        setSearchQuery('');
        setShowResults(false);
    };

    // Get category color
    const getCategoryColor = (category) => {
        const colors = {
            'Services': '#3b82f6',
            'Products': '#10b981',
            'Scholarship Portals': '#8b5cf6',
            'Job Portals': '#f59e0b',
            'Digital Tasks': '#ec4899',
            'Operations': '#ef4444'
        };
        return colors[category] || '#6366f1';
    };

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
                {/* Brand - Premium SVG Logo */}
                <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)' }}>
                    <div 
                        className="icon-hover-rotate"
                        style={{
                            width: '38px',
                            height: '38px',
                            cursor: 'pointer',
                            filter: 'drop-shadow(0 4px 12px rgba(58, 123, 213, 0.35))'
                        }}
                        onClick={() => window.location.href = '/'}
                        aria-label="Shri Guru Services Home"
                    >
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#3A7BD5" />
                                    <stop offset="100%" stopColor="#667eea" />
                                </linearGradient>
                                <linearGradient id="logoAccent" x1="20%" y1="20%" x2="80%" y2="80%">
                                    <stop offset="0%" stopColor="#8b5cf6" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                            {/* Outer ring */}
                            <circle cx="19" cy="19" r="17" stroke="url(#logoGrad)" strokeWidth="2.5" opacity="0.9"/>
                            {/* Inner hexagon / tech symbol */}
                            <path d="M19 8 L28 13.5 L28 24.5 L19 30 L10 24.5 L10 13.5 Z" fill="url(#logoGrad)" fillOpacity="0.15" stroke="url(#logoGrad)" strokeWidth="1.5"/>
                            {/* Center monogram */}
                            <text x="19" y="23.5" textAnchor="middle" fill="white" fontSize="13" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">SG</text>
                            {/* Subtle accent dot */}
                            <circle cx="27" cy="11" r="3.5" fill="url(#logoAccent)" />
                        </svg>
                    </div>
                    <h2 className="text-responsive-md text-shimmer" style={{ fontWeight: 'var(--font-extrabold)' }}>
                        <span className="hide-mobile">{t.brand}</span>
                        <span className="show-mobile">SGS</span>
                    </h2>
                </div>

                {/* Search Bar - Desktop */}
                <div className="hide-mobile-flex" style={{ flex: 1, maxWidth: '500px', margin: '0 var(--space-xl)' }} ref={searchRef}>
                    <div style={{ position: 'relative', width: '100%' }}>
                        <span style={{
                            position: 'absolute',
                            left: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            opacity: 0.5,
                            fontSize: 'var(--text-sm)',
                            zIndex: 1
                        }}>🔍</span>
                        <input
                            type="text"
                            placeholder={t.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setShowResults(Boolean(e.target.value.trim()));
                                setSelectedIndex(-1);
                            }}
                            onFocus={() => searchQuery && setShowResults(true)}
                            onKeyDown={handleKeyDown}
                            className="input-premium"
                            style={{
                                width: '100%',
                                padding: 'var(--space-sm) var(--space-md)',
                                paddingLeft: '40px',
                                borderRadius: showResults ? 'var(--radius-md) var(--radius-md) 0 0' : 'var(--radius-full)',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass-bg)',
                                color: 'var(--text-color)',
                                outline: 'none',
                                fontSize: 'var(--text-sm)',
                                transition: 'all 0.3s ease',
                                boxShadow: showResults ? '0 0 20px rgba(99, 102, 241, 0.2)' : '0 2px 8px rgba(0,0,0,0.05)'
                            }}
                        />

                        {/* Search Results Dropdown */}
                        {showResults && searchResults.length > 0 && (
                            <div style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                right: 0,
                                background: 'rgba(15, 15, 20, 0.95)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                border: '1px solid rgba(99, 102, 241, 0.2)',
                                borderTop: 'none',
                                borderRadius: '0 0 var(--radius-md) var(--radius-md)',
                                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.1)',
                                zIndex: 1000,
                                overflow: 'hidden',
                                animation: 'slideDown 0.2s ease'
                            }}>
                                {searchResults.map((item, index) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleResultClick(item)}
                                        className="hover-lift-subtle"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            padding: '12px 16px',
                                            cursor: 'pointer',
                                            background: selectedIndex === index ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                                            borderBottom: index < searchResults.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={() => setSelectedIndex(index)}
                                    >
                                        {/* Icon */}
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '10px',
                                            background: `linear-gradient(135deg, ${getCategoryColor(item.category)}20, ${getCategoryColor(item.category)}10)`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.2rem',
                                            flexShrink: 0
                                        }}>
                                            {item.icon}
                                        </div>

                                        {/* Content */}
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{
                                                fontWeight: '600',
                                                fontSize: '0.9rem',
                                                color: 'white',
                                                marginBottom: '2px'
                                            }}>
                                                {item.name}
                                            </div>
                                            <div style={{
                                                fontSize: '0.75rem',
                                                color: 'rgba(255,255,255,0.5)',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                {item.desc}
                                            </div>
                                        </div>

                                        {/* Category Badge */}
                                        <span style={{
                                            fontSize: '0.65rem',
                                            padding: '4px 8px',
                                            borderRadius: '6px',
                                            background: `${getCategoryColor(item.category)}20`,
                                            color: getCategoryColor(item.category),
                                            fontWeight: '600',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            {item.category}
                                        </span>

                                        {/* Action indicator */}
                                        <span style={{
                                            fontSize: '0.8rem',
                                            opacity: 0.4
                                        }}>
                                            {item.action === 'whatsapp' ? '💬' : '→'}
                                        </span>
                                    </div>
                                ))}

                                {/* Keyboard hint */}
                                <div style={{
                                    padding: '8px 16px',
                                    background: 'rgba(0,0,0,0.3)',
                                    fontSize: '0.7rem',
                                    color: 'rgba(255,255,255,0.4)',
                                    display: 'flex',
                                    gap: '12px'
                                }}>
                                    <span>↑↓ Navigate</span>
                                    <span>↵ Select</span>
                                    <span>Esc Close</span>
                                </div>
                            </div>
                        )}

                        {/* No results message */}
                        {showResults && searchQuery && searchResults.length === 0 && (
                            <div style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                right: 0,
                                background: 'rgba(15, 15, 20, 0.95)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(99, 102, 241, 0.2)',
                                borderTop: 'none',
                                borderRadius: '0 0 var(--radius-md) var(--radius-md)',
                                padding: '20px',
                                textAlign: 'center',
                                zIndex: 1000
                            }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🔍</div>
                                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
                                    No results found for "{searchQuery}"
                                </div>
                            </div>
                        )}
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
                    {/* Mobile Search */}
                    <div style={{ position: 'relative', marginBottom: 'var(--space-md)' }}>
                        <span style={{
                            position: 'absolute',
                            left: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            opacity: 0.5,
                            fontSize: 'var(--text-sm)'
                        }}>🔍</span>
                        <input
                            type="text"
                            placeholder={t.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setSelectedIndex(-1);
                            }}
                            style={{
                                width: '100%',
                                padding: 'var(--space-sm) var(--space-md)',
                                paddingLeft: '36px',
                                borderRadius: 'var(--radius-full)',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass-bg)',
                                color: 'var(--text-color)',
                                outline: 'none',
                                fontSize: 'var(--text-sm)'
                            }}
                        />
                    </div>

                    {/* Mobile Search Results */}
                    {searchQuery && searchResults.length > 0 && (
                        <div style={{ marginBottom: 'var(--space-md)' }}>
                            {searchResults.slice(0, 5).map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => {
                                        handleResultClick(item);
                                        setMobileMenuOpen(false);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '10px',
                                        background: 'var(--glass-bg)',
                                        borderRadius: '8px',
                                        marginBottom: '8px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <span>{item.icon}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>{item.name}</div>
                                        <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{item.category}</div>
                                    </div>
                                    <span style={{ opacity: 0.4 }}>{item.action === 'whatsapp' ? '💬' : '→'}</span>
                                </div>
                            ))}
                        </div>
                    )}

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

            {/* CSS Animation for dropdown */}
            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </>
    );
};

export default DashboardHeader;
