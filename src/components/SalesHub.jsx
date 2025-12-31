import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../App';
import GlassCard from './GlassCard';

const SalesHub = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex--column flex--gap-lg">

            {/* Header */}
            <div className="flex flex--between" style={{ alignItems: 'center' }}>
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
                        <span role="img" aria-label="shop">&#128717;</span>
                    </span>
                    {t.salesHub}
                </h3>
                <Link
                    to="/shop/all"
                    className="hide-mobile"
                    style={{
                        color: 'var(--secondary-accent)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--font-semibold)'
                    }}
                >
                    {t.viewInventory}
                </Link>
            </div>

            {/* Product Cards Row */}
            <div className="grid grid--2-col">
                {/* Mobile Devices */}
                <Link to="/shop/mobile" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <GlassCard
                        variant="default"
                        blur="lg"
                        hover
                        interactive
                        padding="lg"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '200px',
                            height: '100%'
                        }}
                    >
                        <div className="flex flex--between" style={{ alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                background: '#E3F2FD',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#1E88E5',
                                fontSize: 'var(--text-xl)'
                            }}>
                                <span role="img" aria-label="mobile">&#128241;</span>
                            </div>
                            <span className="badge badge--success">{t.newStock}</span>
                        </div>
                        <div>
                            <h4 style={{ margin: 'var(--space-md) 0 var(--space-sm) 0', fontSize: 'var(--text-lg)' }}>{t.mobileDevices}</h4>
                            <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7, lineHeight: 'var(--leading-relaxed)' }}>{t.mobileDesc}</p>
                        </div>
                        <div style={{ marginTop: 'var(--space-lg)', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-sm)' }}>
                            <span className="btn btn--primary">{t.buy}</span>
                            <span className="btn btn--secondary">{t.repair}</span>
                        </div>
                    </GlassCard>
                </Link>

                {/* PC & Laptops */}
                <Link to="/shop/pc" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <GlassCard
                        variant="default"
                        blur="lg"
                        hover
                        interactive
                        padding="lg"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '200px',
                            height: '100%'
                        }}
                    >
                        <div className="flex flex--between" style={{ alignItems: 'flex-start' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                background: '#F3E5F5',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#8E24AA',
                                fontSize: 'var(--text-xl)'
                            }}>
                                <span role="img" aria-label="laptop">&#128187;</span>
                            </div>
                            <span className="badge badge--warning">{t.popular}</span>
                        </div>
                        <div>
                            <h4 style={{ margin: 'var(--space-md) 0 var(--space-sm) 0', fontSize: 'var(--text-lg)' }}>{t.pcLaptops}</h4>
                            <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7, lineHeight: 'var(--leading-relaxed)' }}>{t.pcDesc}</p>
                        </div>
                        <div style={{ marginTop: 'var(--space-lg)', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-sm)' }}>
                            <span className="btn btn--primary">{t.configure}</span>
                            <span className="btn btn--secondary">{t.service}</span>
                        </div>
                    </GlassCard>
                </Link>
            </div>

            {/* Promo Card */}
            <Link to="/shop/components" style={{ textDecoration: 'none', color: 'inherit' }}>
                <GlassCard
                    dark
                    hover
                    interactive
                    blur="xl"
                    padding="xl"
                    border="gradient"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-xl)',
                        flexWrap: 'wrap'
                    }}
                >
                    {/* RAM Visual */}
                    <div className="hide-mobile" style={{
                        position: 'relative',
                        width: '120px',
                        height: '120px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                    }}>
                        <div style={{
                            width: '100%',
                            height: '60%',
                            background: 'linear-gradient(90deg, #2ecc71, #27ae60)',
                            borderRadius: '4px',
                            boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderBottom: '4px solid #f1c40f'
                        }}>
                            <div style={{ color: 'rgba(0,0,0,0.5)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)' }}>DDR5 32GB</div>
                        </div>
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                            <span style={{ fontSize: 'var(--text-xl)' }} role="img" aria-label="ram">&#128190;</span>
                            <h3 style={{ fontSize: 'var(--text-xl)' }}>{t.ramComponents}</h3>
                        </div>
                        <p style={{ fontSize: 'var(--text-sm)', opacity: 0.8, lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-lg)' }}>{t.ramDesc}</p>
                        <span style={{
                            display: 'inline-block',
                            background: 'white',
                            color: 'black',
                            borderRadius: 'var(--radius-full)',
                            padding: 'var(--space-sm) var(--space-lg)',
                            fontWeight: 'var(--font-bold)',
                            fontSize: 'var(--text-sm)'
                        }}>{t.checkPrices}</span>
                    </div>
                </GlassCard>
            </Link>

            {/* Mobile: View All Link */}
            <Link
                to="/shop/all"
                className="show-mobile btn btn--primary"
                style={{ textAlign: 'center' }}
            >
                {t.viewInventory}
            </Link>

        </div>
    );
};

export default SalesHub;
