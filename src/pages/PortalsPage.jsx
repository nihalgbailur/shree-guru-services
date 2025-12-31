import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../App';
import GlassCard from '../components/GlassCard';

const PortalsPage = ({ type }) => {
    const { t } = useLanguage();

    const portals = {
        scholarships: {
            title: t.scholarshipTitle,
            icon: '🎓',
            banner: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            description: t.scholarshipDesc,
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
            banner: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            description: t.jobDesc,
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
        <div style={{ minHeight: '100vh' }}>
            {/* Header Banner */}
            <div style={{ background: portal.banner, padding: '2rem', marginBottom: '2rem', borderRadius: '16px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', background: 'rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem', display: 'inline-block', marginBottom: '1rem' }}>
                    {t.home}
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '3rem' }}>{portal.icon}</span>
                    <div>
                        <h1 style={{ margin: 0, color: 'white', fontSize: '2rem' }}>{portal.title}</h1>
                        <p style={{ margin: '0.5rem 0 0 0', color: 'rgba(255,255,255,0.8)' }}>{portal.description}</p>
                    </div>
                </div>
            </div>

            {/* Portal Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {portal.items.map(item => (
                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <GlassCard style={{ padding: '1.5rem', height: '100%', cursor: 'pointer' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.statusColor }}></div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{item.name}</h3>
                                </div>
                                <span style={{ fontSize: '0.7rem', background: item.statusColor === '#2ecc71' ? '#dcfce7' : '#fef3c7', color: item.statusColor === '#2ecc71' ? '#166534' : '#92400e', padding: '4px 10px', borderRadius: '50px', fontWeight: 'bold' }}>{item.status}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem' }}>{item.desc}</p>
                            <div style={{ color: '#3A7BD5', fontWeight: 'bold', fontSize: '0.9rem' }}>{t.visitPortal}</div>
                        </GlassCard>
                    </a>
                ))}
            </div>

            {/* Help Section */}
            <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--glass-bg)', borderRadius: '16px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>🤝 {t.needHelp}</h3>
                <p style={{ opacity: 0.7, marginBottom: '1rem' }}>{t.helpDesc}</p>
                <a href="https://wa.me/918904157461?text=I%20need%20help%20with%20application" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#25D366', color: 'white', padding: '12px 24px', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold' }}>{t.getHelp}</a>
            </div>
        </div>
    );
};

export default PortalsPage;
