import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../App';
import GlassCard from './GlassCard';

const WidgetCard = ({ title, icon, children, style = {} }) => (
    <GlassCard style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%', ...style }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '32px', height: '32px', background: 'rgba(58, 123, 213, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3A7BD5', fontSize: '1rem' }}>{icon}</div>
            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{title}</h4>
        </div>
        {children}
    </GlassCard>
);

const InfoGrid = () => {
    const { t } = useLanguage();

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>

            {/* Digital Tasks */}
            <WidgetCard title={t.digitalTasks || 'Digital Tasks'} icon="📝">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                    <a href="https://wa.me/918904157461?text=Design%20to%20Print%20request" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎨</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.designToPrint || 'Design to Print'}</span>
                        </div>
                        <div style={{ opacity: 0.4 }}>›</div>
                    </a>

                    <a href="https://wa.me/918904157461?text=App%20Development%20inquiry" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>&lt;/&gt;</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.appDev || 'App Dev'}</span>
                        </div>
                        <div style={{ opacity: 0.4 }}>›</div>
                    </a>

                    <a href="https://wa.me/918904157461?text=Billing%20inquiry" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🧾</div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{t.billing || 'Billing'}</span>
                        </div>
                        <div style={{ opacity: 0.4 }}>›</div>
                    </a>
                </div>
            </WidgetCard>

            {/* Scholarship Portals */}
            <Link to="/portals/scholarships" style={{ textDecoration: 'none', color: 'inherit' }}>
                <WidgetCard title={t.scholarshipPortals || 'Scholarship Portals'} icon="🎓" style={{ cursor: 'pointer' }}>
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
                        <div style={{ marginTop: 'auto', background: '#3A7BD5', color: 'white', padding: '10px', borderRadius: '8px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 'bold' }}>
                            {t.viewAllPortals || 'View All Portals →'}
                        </div>
                    </div>
                </WidgetCard>
            </Link>

            {/* Job Portals */}
            <Link to="/portals/jobs" style={{ textDecoration: 'none', color: 'inherit' }}>
                <WidgetCard title={t.jobPortals || 'Job Portals'} icon="💼" style={{ cursor: 'pointer' }}>
                    <div style={{ height: '80px', background: 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)', borderRadius: '12px', padding: '1rem', display: 'flex', alignItems: 'flex-end', marginBottom: '0.8rem' }}>
                        <div style={{ color: 'white' }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{t.latestNotifications || 'Latest Gov Notifications'}</div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>● {t.clickToExplore || 'Click to explore'}</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                        {['KPSC', 'SSC', 'Karnataka Jobs'].map((portal, idx) => (
                            <div key={idx} style={{ fontSize: '0.85rem', fontWeight: '600', color: '#3A7BD5' }}>{portal} →</div>
                        ))}
                    </div>
                    <div style={{ marginTop: 'auto', background: '#3A7BD5', color: 'white', padding: '10px', borderRadius: '8px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 'bold' }}>
                        {t.viewAllPortals || 'View All Portals →'}
                    </div>
                </WidgetCard>
            </Link>

            {/* Operations */}
            <WidgetCard title={t.operations || 'Operations'} icon="⚙️">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: 'auto' }}>
                    <a href="https://wa.me/918904157461?text=Inquiry%20about%20Guru%20Ads" target="_blank" rel="noopener noreferrer" style={{ background: '#fff1f2', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', textDecoration: 'none' }}>
                        <span style={{ fontSize: '1.5rem', color: '#e11d48' }}>📢</span>
                        <span style={{ fontSize: '0.8rem', color: '#e11d48', fontWeight: 'bold' }}>{t.guruAds || 'Guru Ads'}</span>
                    </a>
                    <a href="https://wa.me/918904157461?text=Inquiry%20about%20Promoters" target="_blank" rel="noopener noreferrer" style={{ background: '#fff7ed', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', textDecoration: 'none' }}>
                        <span style={{ fontSize: '1.5rem', color: '#ea580c' }}>👥</span>
                        <span style={{ fontSize: '0.8rem', color: '#ea580c', fontWeight: 'bold' }}>{t.promoters || 'Promoters'}</span>
                    </a>
                </div>

                <div style={{ background: '#ecfdf5', borderRadius: '12px', padding: '1rem', marginTop: '1rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#047857', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{t.systemStatus || 'System Status'}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
                        <span style={{ fontSize: '0.8rem', color: '#065f46', fontWeight: 'bold' }}>{t.allOperational || 'All Services Operational'}</span>
                    </div>
                </div>
            </WidgetCard>

        </div>
    );
};

export default InfoGrid;
