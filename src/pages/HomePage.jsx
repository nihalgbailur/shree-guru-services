import React from 'react';
import { useLanguage } from '../App';
import DashboardHeader from '../components/DashboardHeader';
import SalesHub from '../components/SalesHub';
import ServicesHub from '../components/ServicesHub';
import InfoGrid from '../components/InfoGrid';
import LocationMap from '../components/LocationMap';

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <>
            <DashboardHeader />

            {/* Top Split Layout: Sales vs Services */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', gap: '1.5rem' }}>
                <SalesHub />
                <ServicesHub />
            </div>

            {/* Bottom Widgets - Full Width 4-column Grid */}
            <InfoGrid />

            {/* Location Map - Full Width */}
            <div style={{ marginTop: '1.5rem' }}>
                <LocationMap />
            </div>
        </>
    );
};

export default HomePage;
