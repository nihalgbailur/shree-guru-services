import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Search, ShieldCheck, Sparkles, Store } from 'lucide-react';
import { useLanguage } from '../context/language';
import { images } from '../lib/images';

const whatsappHref = 'https://wa.me/918904157461?text=Hello!%20I%20want%20to%20check%20your%20latest%20inventory';

const PremiumShowroomHero = () => {
    const { t } = useLanguage();

    return (
        <section className="showroom-hero" aria-label="Premium product showroom">
            <div className="showroom-hero__content">
                <div className="showroom-chip-row">
                    <span className="showroom-chip"><Store size={14} /> Shivamogga tech showroom</span>
                    <span className="showroom-chip"><ShieldCheck size={14} /> Sales, service, portals</span>
                </div>

                <div>
                    <div className="showroom-eyebrow">Shri Guru Services</div>
                    <h1 className="showroom-hero__title">
                        Premium tech,
                        <span>ready locally.</span>
                    </h1>
                </div>

                <p className="showroom-hero__copy">
                    Browse mobiles, laptops, custom PC builds, RAM, SSDs, accessories, and repair services with quick WhatsApp support.
                </p>

                <div className="showroom-hero__actions">
                    <Link to="/shop/all" className="showroom-button showroom-button--primary">
                        <Search size={18} /> {t.viewInventory}
                    </Link>
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="showroom-button showroom-button--whatsapp">
                        <MessageCircle size={18} /> {t.chatWithUs || 'Chat with Us'}
                    </a>
                </div>

                <div className="showroom-hero__stats" aria-label="Store highlights">
                    <div className="showroom-stat">
                        <strong>32+</strong>
                        <span>Listed products and services</span>
                    </div>
                    <div className="showroom-stat">
                        <strong>3</strong>
                        <span>Core product categories</span>
                    </div>
                    <div className="showroom-stat">
                        <strong>Live</strong>
                        <span>WhatsApp price checks</span>
                    </div>
                </div>
            </div>

            <div className="showroom-hero__visual">
                <img className="showroom-hero__image" src={images.sales.hero} alt="Premium laptop and mobile product display" />
                <div style={{
                    position: 'absolute',
                    right: '1.5rem',
                    bottom: '1.5rem',
                    zIndex: 2,
                    maxWidth: '250px'
                }}>
                    <div className="showroom-chip" style={{ color: 'white', background: 'rgba(0,0,0,0.48)' }}>
                        <Sparkles size={14} /> New stock, repairs, upgrades
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PremiumShowroomHero;
