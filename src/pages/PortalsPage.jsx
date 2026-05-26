import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/language';
import { images } from '../lib/images';

const PortalsPage = ({ type }) => {
    const { t } = useLanguage();

    const portals = {
        scholarships: {
            title: t.scholarshipTitle,
            icon: '🎓',
            description: t.scholarshipDesc,
            image: images.portals.scholarships,
            items: [
                { id: 1, name: 'SSP Karnataka', desc: 'State Scholarship Portal - Post Matric Scholarships', status: 'OPEN', statusColor: '#2ecc71', url: 'https://ssp.postmatric.karnataka.gov.in/' },
                { id: 2, name: 'NSP India', desc: 'National Scholarship Portal - Central Government', status: 'OPEN', statusColor: '#2ecc71', url: 'https://scholarships.gov.in/' },
                { id: 3, name: 'Vidyasiri', desc: 'Karnataka Food & Accommodation Scholarship', status: 'OPEN', statusColor: '#2ecc71', url: 'https://karepass.cgg.gov.in/' },
                { id: 4, name: 'ePass Karnataka', desc: 'Backward Classes Welfare Scholarships', status: 'OPEN', statusColor: '#2ecc71', url: 'https://epass.cgg.gov.in/' },
                { id: 5, name: 'AICTE Pragati', desc: 'Scholarship for Girl Students in Technical Education', status: 'OPEN', statusColor: '#f97316', url: 'https://www.aicte-india.org/' },
            ]
        },
        jobs: {
            title: t.jobTitle,
            icon: '💼',
            description: t.jobDesc,
            image: images.portals.jobs,
            items: [
                { id: 1, name: 'KPSC', desc: 'Karnataka Public Service Commission', status: 'Active', statusColor: '#2ecc71', url: 'https://kpsc.kar.nic.in/' },
                { id: 2, name: 'SSC', desc: 'Staff Selection Commission - Central Jobs', status: 'Active', statusColor: '#2ecc71', url: 'https://ssc.nic.in/' },
                { id: 3, name: 'Karnataka State Jobs', desc: 'Seva Sindhu Employment Portal', status: 'Active', statusColor: '#2ecc71', url: 'https://sevasindhu.karnataka.gov.in/' },
                { id: 4, name: 'IBPS', desc: 'Banking Personnel Selection', status: 'Active', statusColor: '#2ecc71', url: 'https://www.ibps.in/' },
                { id: 5, name: 'Railway Recruitment', desc: 'Indian Railways Job Portal', status: 'Active', statusColor: '#f97316', url: 'https://www.rrbbnc.gov.in/' },
                { id: 6, name: 'Employment Exchange', desc: 'Karnataka Employment Exchange', status: 'Active', statusColor: '#2ecc71', url: 'https://empex.kar.nic.in/' },
            ]
        }
    };

    const portal = portals[type] || portals.scholarships;

    return (
        <main className="showroom-page">
            <section className="showroom-banner">
                <img src={portal.image} alt={portal.title} />
                <div className="showroom-banner__content">
                    <div className="showroom-back-row">
                        <Link to="/" className="showroom-button"><ArrowLeft size={16} /> {t.home}</Link>
                    </div>
                    <div>
                        <div className="showroom-eyebrow">Assisted applications</div>
                        <h1 className="showroom-hero__title" style={{ fontSize: 'clamp(2rem, 5vw, 4.3rem)' }}>
                            {portal.title}
                        </h1>
                        <p className="showroom-copy">{portal.description}</p>
                    </div>
                    <a href="https://wa.me/918904157461?text=I%20need%20help%20with%20application" target="_blank" rel="noopener noreferrer" className="showroom-button showroom-button--whatsapp">
                        <MessageCircle size={18} /> {t.getHelp}
                    </a>
                </div>
            </section>

            <section className="showroom-product-grid">
                {portal.items.map(item => (
                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="showroom-product-card" style={{ minHeight: '220px' }}>
                        <div className="showroom-product-card__body">
                            <div className="showroom-product-card__meta">
                                <span style={{ color: item.statusColor }}>● {item.status}</span>
                                <ExternalLink size={14} />
                            </div>
                            <div className="showroom-product-card__title" style={{ fontSize: 'var(--text-xl)' }}>{item.name}</div>
                            <p className="showroom-copy">{item.desc}</p>
                            <div className="showroom-product-card__price" style={{ fontSize: 'var(--text-base)' }}>{t.visitPortal}</div>
                        </div>
                    </a>
                ))}
            </section>

            <section className="showroom-calm-card" style={{ padding: 'var(--space-xl)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <div className="showroom-eyebrow">{t.needHelp}</div>
                <h2 className="showroom-heading" style={{ marginTop: 'var(--space-xs)' }}>{t.getHelp}</h2>
                <p className="showroom-copy" style={{ margin: 'var(--space-sm) auto var(--space-lg)', maxWidth: '620px' }}>{t.helpDesc}</p>
                <a href="https://wa.me/918904157461?text=I%20need%20help%20with%20application" target="_blank" rel="noopener noreferrer" className="showroom-button showroom-button--whatsapp">
                    <MessageCircle size={18} /> {t.getHelp}
                </a>
            </section>
        </main>
    );
};

export default PortalsPage;
