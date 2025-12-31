import React from 'react';
import { useLanguage } from '../App';
import GlassCard from './GlassCard';

const ServicesHub = () => {
    const { t } = useLanguage();

    const services = [
        { icon: '🖨️', name: 'Xerox (A4)', desc: '1-50 pages: Rs.3.50 | 50-100: Rs.3.00', rate: 'Rs.3.00+', id: 1 },
        { icon: '🎨', name: 'Color Print', desc: 'A4 / Glossy', rate: 'Rs.15.00', id: 2 },
        { icon: '📚', name: 'Binding', desc: 'Spiral / Hard', rate: 'Rs.40+', id: 3 },
        { icon: '⌨️', name: 'DTP Work', desc: 'Kannada / English Typing', rate: 'Rs.30/pg', id: 4 },
        { icon: '📹', name: 'CC Camera Installation', desc: 'Setup & Configuration', rate: 'Rs.500/unit', id: 5 },
        { icon: '📄', name: 'Lamination', desc: 'A4 / ID Card', rate: 'Rs.20+', id: 6 },
        { icon: '📸', name: 'Passport Photo', desc: 'Instant Digital', rate: 'Rs.50', id: 7 },
    ];

    return (
        <GlassCard
            variant="default"
            blur="lg"
            padding="none"
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                minHeight: '520px'
            }}
        >
            {/* Header */}
            <div style={{
                padding: 'var(--space-lg)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <h3 className="text-responsive-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <span style={{
                        width: '28px',
                        height: '28px',
                        background: 'var(--secondary-accent)',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: 'var(--text-sm)'
                    }}>
                        🖨️
                    </span>
                    {t.servicesHub}
                </h3>
            </div>

            {/* Tab Header - Pricing Only */}
            <div style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <div style={{
                    textAlign: 'center',
                    padding: 'var(--space-md)',
                    fontWeight: 'var(--font-bold)',
                    color: 'var(--secondary-accent)',
                    borderBottom: '2px solid var(--secondary-accent)',
                    background: 'rgba(58, 123, 213, 0.05)'
                }}>
                    {t.pricing}
                </div>
            </div>

            {/* List Items */}
            <div style={{ padding: 'var(--space-md) var(--space-lg)', flex: 1, overflowY: 'auto' }}>
                {services.map(service => (
                    <a
                        key={service.id}
                        href={`https://wa.me/918904157461?text=I%20need%20${encodeURIComponent(service.name)}%20service`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '2fr 1fr',
                            padding: 'var(--space-md) 0',
                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                            alignItems: 'center',
                            textDecoration: 'none',
                            color: 'inherit',
                            cursor: 'pointer',
                            transition: 'var(--transition-fast)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--glass-subtle)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                        <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: 'var(--glass-bg)',
                                borderRadius: 'var(--radius-full)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--text-sm)',
                                flexShrink: 0
                            }}>
                                {service.icon}
                            </div>
                            <div className="flex flex--column">
                                <span style={{ fontWeight: 'var(--font-semibold)', fontSize: 'var(--text-sm)' }}>{service.name}</span>
                                <span className="hide-mobile" style={{ fontSize: 'var(--text-xs)', opacity: 0.6 }}>{service.desc}</span>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right', fontWeight: 'var(--font-bold)', color: 'var(--secondary-accent)', fontSize: 'var(--text-sm)' }}>{service.rate}</div>
                    </a>
                ))}
            </div>

            {/* Footer */}
            <div style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderTop: '1px solid var(--glass-border)',
                background: 'rgba(37, 211, 102, 0.05)'
            }}>
                <a
                    href="https://wa.me/918904157461?text=I%20need%20a%20service"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                    style={{
                        width: '100%',
                        padding: 'var(--space-md)',
                        borderRadius: 'var(--radius-md)'
                    }}
                >
                    💬 {t.requestService}
                </a>
            </div>

        </GlassCard>
    );
};

export default ServicesHub;
