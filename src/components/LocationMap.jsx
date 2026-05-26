import React from 'react';
import { useLanguage } from '../context/language';
import GlassCard from './GlassCard';
import { images } from '../lib/images';

const LocationMap = () => {
    const { t } = useLanguage();

    const locationInfo = {
        name: "Shri Guru Services",
        address: "Shimoga Urban Development Authority Office & Complex",
        area: "Adarsh Layout, HUDCO Colony",
        city: "Shivamogga, Karnataka 577204",
        phone: "+91 89041 57461",
        hours: "Mon - Sat: 9:00 AM - 8:00 PM",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Shimoga+Urban+Development+Authority+Office+%26+Complex+Adarsh+Layout+HUDCO+Colony+Shivamogga+Karnataka+577204"
    };

    return (
        <GlassCard className="showroom-calm-card" style={{ overflow: 'hidden', padding: 0 }}>
            {/* Map Container */}
            <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                <img
                    src={images.location.interior}
                    alt="Premium service counter"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
                    loading="lazy"
                />
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.82), rgba(8,12,22,0.32) 45%, rgba(0,0,0,0.78))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {/* Map Pin Animation */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', animation: 'bounce 2s ease-in-out infinite' }}>📍</div>
                        <div style={{
                            width: '40px',
                            height: '10px',
                            background: 'rgba(0,0,0,0.3)',
                            borderRadius: '50%',
                            marginTop: '-5px'
                        }} />
                    </div>

                    {/* Grid overlay */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                        backgroundSize: '30px 30px',
                        opacity: 0.5
                    }} />
                </div>

                {/* View on Maps Button */}
                <a
                    href={locationInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        position: 'absolute',
                        bottom: '12px',
                        right: '12px',
                        background: 'rgba(0,0,0,0.62)',
                        color: 'white',
                        border: '1px solid var(--showroom-border)',
                        padding: '8px 16px',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                    }}
                >
                    🗺️ {t.viewOnMaps || 'View on Maps'}
                </a>
            </div>

            {/* Location Details */}
            <div style={{ padding: '1.5rem' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <div style={{ width: '32px', height: '32px', background: 'rgba(34, 211, 238, 0.12)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--showroom-cyan)' }}>📍</div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{t.visitUs || 'Visit Us'}</h4>
                </div>

                {/* Address */}
                <div style={{ marginBottom: '1rem' }}>
                    <p style={{ fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{locationInfo.name}</p>
                    <p style={{ fontSize: '0.85rem', opacity: 0.7, lineHeight: '1.6', margin: 0 }}>
                        {locationInfo.address}<br />
                        {locationInfo.area}<br />
                        {locationInfo.city}
                    </p>
                </div>

                {/* Contact & Hours */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <a
                        href={`tel:${locationInfo.phone.replace(/\s/g, '')}`}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem',
                            background: 'var(--glass-bg)',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            color: 'inherit'
                        }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>📞</span>
                        <div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{t.call || 'Call'}</div>
                            <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--showroom-cyan)' }}>{locationInfo.phone}</div>
                        </div>
                    </a>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem',
                        background: 'var(--glass-bg)',
                        borderRadius: '8px'
                    }}>
                        <span style={{ fontSize: '1.2rem' }}>🕐</span>
                        <div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{t.hours || 'Hours'}</div>
                            <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{locationInfo.hours}</div>
                        </div>
                    </div>
                </div>

                {/* Get Directions Button */}
                <a
                    href={locationInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        width: '100%',
                        marginTop: '1rem',
                        padding: '12px',
                        background: 'linear-gradient(135deg, var(--showroom-cyan), var(--showroom-blue))',
                        color: 'white',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        fontSize: '0.9rem'
                    }}
                >
                    🧭 {t.getDirections || 'Get Directions'}
                </a>
            </div>

            {/* CSS Animations */}
            <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
        </GlassCard>
    );
};

export default LocationMap;
