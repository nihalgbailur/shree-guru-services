import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Laptop, Smartphone } from 'lucide-react';
import { useLanguage } from '../context/language';
import { images } from '../lib/images';

const SalesHub = () => {
    const { t } = useLanguage();

    const categories = [
        {
            to: '/shop/mobile',
            title: t.mobileDevices,
            desc: t.mobileDesc,
            image: images.sales.mobile,
            icon: Smartphone,
            chips: [t.newStock, t.buy, t.repair],
        },
        {
            to: '/shop/pc',
            title: t.pcLaptops,
            desc: t.pcDesc,
            image: images.sales.pc,
            icon: Laptop,
            chips: [t.popular, t.configure, t.service],
        },
        {
            to: '/shop/components',
            title: t.ramComponents,
            desc: t.ramDesc,
            image: images.sales.components,
            icon: Cpu,
            chips: ['DDR5', 'NVMe', t.checkPrices],
        },
    ];

    return (
        <div className="showroom-category-grid">
            {categories.map(category => {
                const Icon = category.icon;

                return (
                    <Link key={category.to} to={category.to} className="showroom-category-card">
                        <img src={category.image} alt={category.title} loading="lazy" />
                        <div className="showroom-category-card__content">
                            <div className="showroom-chip-row" style={{ marginBottom: 'var(--space-md)' }}>
                                <span className="showroom-chip" style={{ color: 'white' }}><Icon size={14} /> {category.chips[0]}</span>
                            </div>
                            <h3 style={{ margin: 0, fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-extrabold)' }}>{category.title}</h3>
                            <p className="showroom-copy" style={{ marginTop: 'var(--space-sm)' }}>{category.desc}</p>
                            <div className="showroom-chip-row" style={{ marginTop: 'var(--space-md)' }}>
                                {category.chips.slice(1).map(chip => (
                                    <span key={chip} className="showroom-chip">{chip}</span>
                                ))}
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
};

export default SalesHub;
