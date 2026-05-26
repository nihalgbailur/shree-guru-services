import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/language';
import GlassCard from './GlassCard';
import { useScrollReveal } from '../hooks/usePremiumEffects';

const WidgetCard = ({ title, icon, children, style = {}, delay = 0, className = '' }) => (
    <GlassCard
        hover
        className={`card-premium gpu-accelerated hover-lift-subtle ${className}`}
        style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            animationDelay: `${delay}s`,
            ...style
        }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div className="icon-hover-bounce" style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, rgba(58, 123, 213, 0.15), rgba(102, 126, 234, 0.1))',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3A7BD5',
                fontSize: '1.1rem',
                boxShadow: '0 4px 12px rgba(58, 123, 213, 0.15)',
                transition: 'all 0.3s ease'
            }}>{icon}</div>
            <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>{title}</h4>
        </div>
        {children}
    </GlassCard>
);

const InfoGrid = () => {
    const { t } = useLanguage();
    const { elementRef: gridRef, isRevealed } = useScrollReveal({ threshold: 0.1 });

    return (
        <div
            ref={gridRef}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: 0 }}
        >

            {/* Digital Tasks */}
            <WidgetCard
                title={t.digitalTasks || 'Digital Tasks'}
                icon="📝"
                delay={0.1}
                className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                    <a href="https://wa.me/918904157461?text=Design%20to%20Print%20request" target="_blank" rel="noopener noreferrer" className="hover-lift-subtle ripple-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'all 0.3s ease', border: '1px solid transparent' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div className="icon-hover-bounce" style={{ width: '34px', height: '34px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))', color: '#6366f1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(99, 102, 241, 0.15)' }}>🎨</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.designToPrint || 'Design to Print'}</span>
                        </div>
                        <div style={{ opacity: 0.4, transition: 'transform 0.3s ease' }}>›</div>
                    </a>

                    <a href="https://wa.me/918904157461?text=App%20Development%20inquiry" target="_blank" rel="noopener noreferrer" className="hover-lift-subtle ripple-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'all 0.3s ease', border: '1px solid transparent' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div className="icon-hover-bounce" style={{ width: '34px', height: '34px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))', color: '#6366f1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(99, 102, 241, 0.15)' }}>&lt;/&gt;</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.appDev || 'App Dev'}</span>
                        </div>
                        <div style={{ opacity: 0.4, transition: 'transform 0.3s ease' }}>›</div>
                    </a>

                    <a href="https://wa.me/918904157461?text=Billing%20inquiry" target="_blank" rel="noopener noreferrer" className="hover-lift-subtle ripple-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit', transition: 'all 0.3s ease', border: '1px solid transparent' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div className="icon-hover-bounce" style={{ width: '34px', height: '34px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))', color: '#6366f1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(99, 102, 241, 0.15)' }}>🧾</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.billing || 'Billing'}</span>
                        </div>
                        <div style={{ opacity: 0.4, transition: 'transform 0.3s ease' }}>›</div>
                    </a>
                </div>
            </WidgetCard>

            {/* Scholarship Portals */}
            <Link to="/portals/scholarships" style={{ textDecoration: 'none', color: 'inherit' }}>
                <WidgetCard
                    title={t.scholarshipPortals || 'Scholarship Portals'}
                    icon="🎓"
                    delay={0.2}
                    className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}
                    style={{ cursor: 'pointer' }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
                        {['SSP Karnataka', 'NSP India', 'Vidyasiri'].map((portal, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', background: 'var(--glass-bg)', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2ecc71' }}></div>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{portal}</span>
                                </div>
                                <span style={{ fontSize: '0.6rem', background: '#dcfce7', color: '#166534', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>OPEN</span>
                            </div>
                        ))}
                        <div className="luma-btn btn-premium ripple-container" style={{ marginTop: 'auto', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3))', color: 'white', padding: '12px', borderRadius: '10px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 'bold', boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)', transition: 'all 0.3s ease', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                            {t.viewAllPortals || 'View All Portals →'}
                        </div>
                    </div>
                </WidgetCard>
            </Link>

            {/* Job Portals */}
            <Link to="/portals/jobs" style={{ textDecoration: 'none', color: 'inherit' }}>
                <WidgetCard
                    title={t.jobPortals || 'Job Portals'}
                    icon="💼"
                    delay={0.3}
                    className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}
                    style={{ cursor: 'pointer' }}
                >
                    <div style={{ height: '80px', background: 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)', borderRadius: '12px', padding: '1rem', display: 'flex', alignItems: 'flex-end', marginBottom: '0.8rem' }}>
                        <div style={{ color: 'white' }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{t.latestNotifications || 'Latest Gov Notifications'}</div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>● {t.clickToExplore || 'Click to explore'}</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                        {['KPSC', 'SSC', 'Karnataka Jobs'].map((portal, idx) => (
                            <div key={idx} className="hover-lift-subtle" style={{ fontSize: '0.85rem', fontWeight: '600', color: '#3A7BD5', cursor: 'pointer', padding: '4px 0', transition: 'all 0.3s ease' }}>{portal} →</div>
                        ))}
                    </div>
                    <div className="luma-btn btn-premium ripple-container" style={{ marginTop: 'auto', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3))', color: 'white', padding: '12px', borderRadius: '10px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 'bold', boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)', transition: 'all 0.3s ease', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                        {t.viewAllPortals || 'View All Portals →'}
                    </div>
                </WidgetCard>
            </Link>

            {/* Operations */}
            <WidgetCard
                title={t.operations || 'Operations'}
                icon="⚙️"
                delay={0.4}
                className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}
            >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: 'auto' }}>
                    <a href="https://wa.me/918904157461?text=Inquiry%20about%20Guru%20Ads" target="_blank" rel="noopener noreferrer" className="hover-lift-subtle" style={{ background: 'linear-gradient(135deg, #fff1f2, #ffe4e6)', borderRadius: '14px', padding: '1.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', textDecoration: 'none', transition: 'all 0.3s ease', boxShadow: '0 2px 8px rgba(225, 29, 72, 0.1)' }}>
                        <span className="icon-hover-bounce" style={{ fontSize: '1.5rem', color: '#e11d48' }}>📢</span>
                        <span style={{ fontSize: '0.8rem', color: '#e11d48', fontWeight: 'bold' }}>{t.guruAds || 'Guru Ads'}</span>
                    </a>
                    <a href="https://wa.me/918904157461?text=Inquiry%20about%20Promoters" target="_blank" rel="noopener noreferrer" className="hover-lift-subtle" style={{ background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', borderRadius: '14px', padding: '1.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', textDecoration: 'none', transition: 'all 0.3s ease', boxShadow: '0 2px 8px rgba(234, 88, 12, 0.1)' }}>
                        <span className="icon-hover-bounce" style={{ fontSize: '1.5rem', color: '#ea580c' }}>👥</span>
                        <span style={{ fontSize: '0.8rem', color: '#ea580c', fontWeight: 'bold' }}>{t.promoters || 'Promoters'}</span>
                    </a>
                </div>

                <div style={{ background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', borderRadius: '14px', padding: '1rem', marginTop: '1rem', boxShadow: '0 2px 8px rgba(16, 185, 129, 0.1)' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#047857', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{t.systemStatus || 'System Status'}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="badge-pulse" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 0 8px rgba(16, 185, 129, 0.5)' }}></div>
                        <span style={{ fontSize: '0.8rem', color: '#065f46', fontWeight: 'bold' }}>{t.allOperational || 'All Services Operational'}</span>
                    </div>
                </div>
            </WidgetCard>

        </div>
    );
};

export default InfoGrid;
