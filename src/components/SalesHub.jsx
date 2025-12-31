import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../App';
import GlassCard from './GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '../hooks/usePremiumEffects';

const SalesHub = () => {
    const { t } = useLanguage();
    const { elementRef: headerRef, isRevealed: headerRevealed } = useScrollReveal();
    const { elementRef: cardsRef, isRevealed: cardsRevealed } = useScrollReveal({ threshold: 0.2 });
    const { elementRef: promoRef, isRevealed: promoRevealed } = useScrollReveal({ threshold: 0.3 });

    return (
        <div className="flex flex--column flex--gap-lg">

            {/* Header */}
            <div
                ref={headerRef}
                className={`flex flex--between ${headerRevealed ? 'animate-slide-in-left' : 'opacity-0'}`}
                style={{ alignItems: 'center' }}
            >
                <h3 className="text-responsive-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <span className="icon-hover-bounce" style={{
                        width: '28px',
                        height: '28px',
                        background: 'linear-gradient(135deg, var(--secondary-accent), #667eea)',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: 'var(--text-sm)',
                        boxShadow: '0 4px 12px rgba(58, 123, 213, 0.3)',
                        cursor: 'pointer'
                    }}>
                        <span role="img" aria-label="shop">&#128717;</span>
                    </span>
                    <span className="text-shimmer">{t.salesHub}</span>
                </h3>
                <Link
                    to="/shop/all"
                    className="hide-mobile hover-lift-subtle smooth-transition"
                    style={{
                        color: 'var(--secondary-accent)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--font-semibold)',
                        textDecoration: 'none',
                        position: 'relative'
                    }}
                >
                    {t.viewInventory}
                </Link>
            </div>

            {/* Product Cards Row */}
            <div
                ref={cardsRef}
                className={`grid grid--2-col ${cardsRevealed ? '' : ''}`}
            >
                {/* Mobile Devices */}
                <Link to="/shop/mobile" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <GlassCard
                        variant="default"
                        blur="lg"
                        hover
                        interactive
                        padding="lg"
                        className={`card-premium gpu-accelerated ${cardsRevealed ? 'animate-slide-in-bottom stagger-item' : 'opacity-0'}`}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '200px',
                            height: '100%',
                            animationDelay: '0.1s'
                        }}
                    >
                        <div className="flex flex--between" style={{ alignItems: 'flex-start' }}>
                            <div className="icon-hover-rotate animate-float-gentle" style={{
                                width: '40px',
                                height: '40px',
                                background: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#1E88E5',
                                fontSize: 'var(--text-xl)',
                                boxShadow: '0 4px 12px rgba(30, 136, 229, 0.2)'
                            }}>
                                <span role="img" aria-label="mobile">&#128241;</span>
                            </div>
                            <Badge variant="success" className="badge-pulse">{t.newStock}</Badge>
                        </div>
                        <div>
                            <h4 style={{ margin: 'var(--space-md) 0 var(--space-sm) 0', fontSize: 'var(--text-lg)' }}>{t.mobileDevices}</h4>
                            <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7, lineHeight: 'var(--leading-relaxed)' }}>{t.mobileDesc}</p>
                        </div>
                        <div style={{ marginTop: 'var(--space-lg)', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-sm)' }}>
                            <Button variant="glass-primary" size="sm" className="btn-premium ripple-container">{t.buy}</Button>
                            <Button variant="glass" size="sm" className="btn-premium ripple-container">{t.repair}</Button>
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
                        className={`card-premium gpu-accelerated ${cardsRevealed ? 'animate-slide-in-bottom stagger-item' : 'opacity-0'}`}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '200px',
                            height: '100%',
                            animationDelay: '0.2s'
                        }}
                    >
                        <div className="flex flex--between" style={{ alignItems: 'flex-start' }}>
                            <div className="icon-hover-rotate animate-float-gentle" style={{
                                width: '40px',
                                height: '40px',
                                background: 'linear-gradient(135deg, #F3E5F5, #E1BEE7)',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#8E24AA',
                                fontSize: 'var(--text-xl)',
                                boxShadow: '0 4px 12px rgba(142, 36, 170, 0.2)'
                            }}>
                                <span role="img" aria-label="laptop">&#128187;</span>
                            </div>
                            <Badge variant="warning" className="badge-pulse">{t.popular}</Badge>
                        </div>
                        <div>
                            <h4 style={{ margin: 'var(--space-md) 0 var(--space-sm) 0', fontSize: 'var(--text-lg)' }}>{t.pcLaptops}</h4>
                            <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7, lineHeight: 'var(--leading-relaxed)' }}>{t.pcDesc}</p>
                        </div>
                        <div style={{ marginTop: 'var(--space-lg)', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-sm)' }}>
                            <Button variant="glass-primary" size="sm" className="btn-premium ripple-container">{t.configure}</Button>
                            <Button variant="glass" size="sm" className="btn-premium ripple-container">{t.service}</Button>
                        </div>
                    </GlassCard>
                </Link>
            </div>

            {/* Promo Card - RAM & Components - Luma-inspired */}
            <Link to="/shop/components" style={{ textDecoration: 'none', color: 'inherit' }}>
                <GlassCard
                    dark
                    hover
                    interactive
                    blur="xl"
                    padding="xl"
                    border="gradient"
                    ref={promoRef}
                    className={`card-premium shimmer-effect gpu-accelerated luma-glow ${promoRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-xl)',
                        flexWrap: 'wrap',
                        background: 'linear-gradient(135deg, rgba(10, 10, 15, 0.95) 0%, rgba(15, 15, 25, 0.9) 50%, rgba(20, 20, 35, 0.95) 100%)',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid rgba(99, 102, 241, 0.15)'
                    }}
                >
                    {/* Luma-inspired animated gradient overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, transparent 0%, rgba(99, 102, 241, 0.05) 25%, rgba(139, 92, 246, 0.08) 50%, rgba(236, 72, 153, 0.05) 75%, transparent 100%)',
                        animation: 'shimmer 4s ease-in-out infinite',
                        pointerEvents: 'none'
                    }} />
                    {/* Ambient glow orb */}
                    <div style={{
                        position: 'absolute',
                        top: '-50%',
                        right: '-20%',
                        width: '300px',
                        height: '300px',
                        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
                        filter: 'blur(40px)',
                        pointerEvents: 'none'
                    }} />

                    {/* RAM Visual */}
                    <div className="hide-mobile animate-float-slow" style={{
                        position: 'relative',
                        width: '120px',
                        height: '120px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        zIndex: 1
                    }}>
                        <div className="hover-scale" style={{
                            width: '100%',
                            height: '60%',
                            background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                            borderRadius: '8px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.4), 0 0 40px rgba(46, 204, 113, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderBottom: '4px solid #f1c40f',
                            cursor: 'pointer',
                            position: 'relative'
                        }}>
                            <div style={{
                                color: 'white',
                                fontSize: 'var(--text-xs)',
                                fontWeight: 'var(--font-bold)',
                                textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                            }}>DDR5 32GB</div>
                        </div>
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: '200px', zIndex: 1 }}>
                        <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                            <span style={{
                                fontSize: 'var(--text-xl)',
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                            }} role="img" aria-label="ram">&#128190;</span>
                            <h3 className="text-shimmer" style={{
                                fontSize: 'var(--text-xl)',
                                color: 'white',
                                fontWeight: 'var(--font-bold)',
                                textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                            }}>{t.ramComponents}</h3>
                        </div>
                        <p style={{
                            fontSize: 'var(--text-sm)',
                            color: 'rgba(255, 255, 255, 0.9)',
                            lineHeight: 'var(--leading-relaxed)',
                            marginBottom: 'var(--space-lg)',
                            textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                        }}>{t.ramDesc}</p>
                        <Button
                            variant="secondary"
                            className="luma-btn btn-premium ripple-container hover-lift-subtle font-semibold"
                            style={{
                                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))',
                                border: '1px solid rgba(99, 102, 241, 0.4)',
                                color: 'white',
                                boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            {t.checkPrices}
                        </Button>
                    </div>
                </GlassCard>
            </Link>

            {/* Mobile: View All Link */}
            <Button asChild variant="glass-primary" className="show-mobile w-full justify-center">
                <Link to="/shop/all">{t.viewInventory}</Link>
            </Button>

        </div>
    );
};

export default SalesHub;
