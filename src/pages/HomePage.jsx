import React from 'react';
import { useLanguage } from '../context/language';
import DashboardHeader from '../components/DashboardHeader';
import PremiumShowroomHero from '../components/PremiumShowroomHero';
import SalesHub from '../components/SalesHub';
import ServicesHub from '../components/ServicesHub';
import InfoGrid from '../components/InfoGrid';
import LocationMap from '../components/LocationMap';

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <main className="showroom-page">
            <DashboardHeader />
            <PremiumShowroomHero />

            <section className="showroom-section" aria-label="Featured inventory">
                <div className="showroom-section__header">
                    <div>
                        <div className="showroom-eyebrow">Featured inventory</div>
                        <h2 className="showroom-heading">Shop by category</h2>
                    </div>
                    <a className="showroom-link" href="/shop/all">{t.viewInventory}</a>
                </div>
                <SalesHub />
            </section>

            <section className="showroom-services-grid" aria-label="Services and portals">
                <ServicesHub />
                <InfoGrid />
            </section>

            <section className="showroom-section" aria-label="Location and trust">
                <div>
                    <div className="showroom-eyebrow">Visit us</div>
                    <h2 className="showroom-heading">{t.visitUs || 'Visit Us'}</h2>
                </div>
                <LocationMap />
            </section>
        </main>
    );
};

export default HomePage;
