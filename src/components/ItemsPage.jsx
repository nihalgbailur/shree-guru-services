import React, { useState } from 'react';
import GlassCard from './GlassCard';

const ItemsPage = ({ category, onClose, t }) => {
    const [activeSubCategory, setActiveSubCategory] = useState(null);

    // Category definitions with subcategories and items
    const categories = {
        mobile: {
            title: t?.mobileDevices || 'Mobile Devices',
            icon: '📱',
            subcategories: [
                {
                    id: 'smartphones',
                    name: 'Smartphones',
                    icon: '📱',
                    items: [
                        { id: 1, name: 'iPhone 15 Pro Max', price: '₹1,49,900', status: 'In Stock', brand: 'Apple' },
                        { id: 2, name: 'iPhone 15', price: '₹79,900', status: 'In Stock', brand: 'Apple' },
                        { id: 3, name: 'Samsung Galaxy S24 Ultra', price: '₹1,29,999', status: 'In Stock', brand: 'Samsung' },
                        { id: 4, name: 'Samsung Galaxy A55', price: '₹39,999', status: 'In Stock', brand: 'Samsung' },
                        { id: 5, name: 'OnePlus 12', price: '₹64,999', status: 'In Stock', brand: 'OnePlus' },
                        { id: 6, name: 'OnePlus Nord CE4', price: '₹24,999', status: 'In Stock', brand: 'OnePlus' },
                        { id: 7, name: 'Redmi Note 13 Pro+', price: '₹31,999', status: 'In Stock', brand: 'Xiaomi' },
                        { id: 8, name: 'Redmi 13C', price: '₹10,999', status: 'In Stock', brand: 'Xiaomi' },
                        { id: 9, name: 'Realme 12 Pro', price: '₹24,999', status: 'Low Stock', brand: 'Realme' },
                        { id: 10, name: 'Vivo V30', price: '₹33,999', status: 'In Stock', brand: 'Vivo' },
                    ]
                },
                {
                    id: 'accessories',
                    name: 'Accessories',
                    icon: '🔌',
                    items: [
                        { id: 1, name: 'Mobile Back Cover', price: '₹199+', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'Tempered Glass', price: '₹99+', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'Fast Charger 65W', price: '₹999', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'USB-C Cable', price: '₹199', status: 'In Stock', brand: 'Various' },
                        { id: 5, name: 'Car Charger', price: '₹499', status: 'In Stock', brand: 'Various' },
                        { id: 6, name: 'OTG Adapter', price: '₹149', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'earphones',
                    name: 'Earphones & Audio',
                    icon: '🎧',
                    items: [
                        { id: 1, name: 'AirPods Pro 2', price: '₹24,900', status: 'In Stock', brand: 'Apple' },
                        { id: 2, name: 'Samsung Galaxy Buds FE', price: '₹6,999', status: 'In Stock', brand: 'Samsung' },
                        { id: 3, name: 'OnePlus Buds 3', price: '₹5,499', status: 'In Stock', brand: 'OnePlus' },
                        { id: 4, name: 'boAt Airdopes 141', price: '₹1,299', status: 'In Stock', brand: 'boAt' },
                        { id: 5, name: 'Wired Earphones', price: '₹299+', status: 'In Stock', brand: 'Various' },
                        { id: 6, name: 'Neckband Bluetooth', price: '₹799+', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'powerbanks',
                    name: 'Power Banks',
                    icon: '🔋',
                    items: [
                        { id: 1, name: 'Power Bank 10000mAh', price: '₹999', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'Power Bank 20000mAh', price: '₹1,499', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'Power Bank 30000mAh', price: '₹2,499', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'Solar Power Bank', price: '₹1,999', status: 'Low Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'repairs',
                    name: 'Repair Services',
                    icon: '🔧',
                    items: [
                        { id: 1, name: 'Screen Replacement (Basic)', price: '₹1,500+', status: 'Service', brand: 'Service' },
                        { id: 2, name: 'Screen Replacement (AMOLED)', price: '₹3,000+', status: 'Service', brand: 'Service' },
                        { id: 3, name: 'Battery Replacement', price: '₹800+', status: 'Service', brand: 'Service' },
                        { id: 4, name: 'Charging Port Repair', price: '₹500+', status: 'Service', brand: 'Service' },
                        { id: 5, name: 'Software Flashing', price: '₹500', status: 'Service', brand: 'Service' },
                        { id: 6, name: 'Water Damage Repair', price: '₹1,000+', status: 'Service', brand: 'Service' },
                        { id: 7, name: 'Motherboard Repair', price: '₹2,000+', status: 'Service', brand: 'Service' },
                    ]
                }
            ]
        },
        pc: {
            title: t?.pcLaptops || 'PC & Laptops',
            icon: '💻',
            subcategories: [
                {
                    id: 'laptops',
                    name: 'Laptops',
                    icon: '💻',
                    items: [
                        { id: 1, name: 'HP Pavilion 15 (i5 13th)', price: '₹62,990', status: 'In Stock', brand: 'HP' },
                        { id: 2, name: 'HP Victus Gaming (RTX 4050)', price: '₹79,990', status: 'In Stock', brand: 'HP' },
                        { id: 3, name: 'Lenovo IdeaPad Slim 3', price: '₹42,990', status: 'In Stock', brand: 'Lenovo' },
                        { id: 4, name: 'Lenovo Legion 5 (RTX 4060)', price: '₹1,14,990', status: 'In Stock', brand: 'Lenovo' },
                        { id: 5, name: 'Dell Inspiron 15', price: '₹54,990', status: 'In Stock', brand: 'Dell' },
                        { id: 6, name: 'ASUS TUF Gaming F15', price: '₹74,990', status: 'In Stock', brand: 'ASUS' },
                        { id: 7, name: 'ASUS VivoBook 15', price: '₹44,990', status: 'In Stock', brand: 'ASUS' },
                        { id: 8, name: 'Acer Aspire 3', price: '₹34,990', status: 'In Stock', brand: 'Acer' },
                        { id: 9, name: 'MacBook Air M2', price: '₹99,900', status: 'Low Stock', brand: 'Apple' },
                        { id: 10, name: 'MacBook Pro M3', price: '₹1,69,900', status: 'On Order', brand: 'Apple' },
                    ]
                },
                {
                    id: 'desktops',
                    name: 'Desktop PCs',
                    icon: '🖥️',
                    items: [
                        { id: 1, name: 'Office PC (i3 12th Gen)', price: '₹28,000', status: 'In Stock', brand: 'Custom' },
                        { id: 2, name: 'Office PC (i5 12th Gen)', price: '₹38,000', status: 'In Stock', brand: 'Custom' },
                        { id: 3, name: 'Gaming PC (RTX 4060)', price: '₹85,000', status: 'Build to Order', brand: 'Custom' },
                        { id: 4, name: 'Gaming PC (RTX 4070)', price: '₹1,20,000', status: 'Build to Order', brand: 'Custom' },
                        { id: 5, name: 'Gaming PC (RTX 4080)', price: '₹1,80,000', status: 'Build to Order', brand: 'Custom' },
                        { id: 6, name: 'Workstation (i7 + 32GB)', price: '₹95,000', status: 'Build to Order', brand: 'Custom' },
                    ]
                },
                {
                    id: 'monitors',
                    name: 'Monitors',
                    icon: '🖥️',
                    items: [
                        { id: 1, name: 'Monitor 22" FHD', price: '₹8,500', status: 'In Stock', brand: 'LG/Samsung' },
                        { id: 2, name: 'Monitor 24" FHD 75Hz', price: '₹10,500', status: 'In Stock', brand: 'LG/Samsung' },
                        { id: 3, name: 'Monitor 27" FHD 144Hz', price: '₹16,500', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'Monitor 27" 4K', price: '₹25,000', status: 'Low Stock', brand: 'LG/Dell' },
                        { id: 5, name: 'Curved Monitor 32" 165Hz', price: '₹28,000', status: 'In Stock', brand: 'Samsung' },
                    ]
                },
                {
                    id: 'peripherals',
                    name: 'Peripherals',
                    icon: '⌨️',
                    items: [
                        { id: 1, name: 'Keyboard + Mouse Combo', price: '₹699', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'Mechanical Keyboard', price: '₹2,500+', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'Gaming Mouse', price: '₹1,200+', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'Webcam HD', price: '₹1,500', status: 'In Stock', brand: 'Logitech' },
                        { id: 5, name: 'Webcam Full HD', price: '₹3,500', status: 'In Stock', brand: 'Logitech' },
                        { id: 6, name: 'Gaming Headset', price: '₹2,000+', status: 'In Stock', brand: 'Various' },
                        { id: 7, name: 'Mouse Pad XL', price: '₹599', status: 'In Stock', brand: 'Various' },
                        { id: 8, name: 'USB Hub 4-Port', price: '₹499', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'storage',
                    name: 'Storage Devices',
                    icon: '💾',
                    items: [
                        { id: 1, name: 'SSD 256GB NVMe', price: '₹2,200', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'SSD 512GB NVMe', price: '₹3,800', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'SSD 1TB NVMe', price: '₹6,500', status: 'In Stock', brand: 'Samsung/WD' },
                        { id: 4, name: 'HDD 1TB', price: '₹3,200', status: 'In Stock', brand: 'Seagate/WD' },
                        { id: 5, name: 'HDD 2TB', price: '₹5,500', status: 'In Stock', brand: 'Seagate/WD' },
                        { id: 6, name: 'Pendrive 32GB', price: '₹350', status: 'In Stock', brand: 'SanDisk' },
                        { id: 7, name: 'Pendrive 64GB', price: '₹499', status: 'In Stock', brand: 'SanDisk' },
                        { id: 8, name: 'External HDD 1TB', price: '₹4,500', status: 'In Stock', brand: 'Seagate' },
                    ]
                },
                {
                    id: 'pcrepairs',
                    name: 'PC Services',
                    icon: '🔧',
                    items: [
                        { id: 1, name: 'Windows Installation', price: '₹500', status: 'Service', brand: 'Service' },
                        { id: 2, name: 'Linux Installation', price: '₹500', status: 'Service', brand: 'Service' },
                        { id: 3, name: 'Virus Removal', price: '₹300', status: 'Service', brand: 'Service' },
                        { id: 4, name: 'Data Recovery', price: '₹1,000+', status: 'Service', brand: 'Service' },
                        { id: 5, name: 'RAM Upgrade Install', price: '₹200', status: 'Service', brand: 'Service' },
                        { id: 6, name: 'SSD Upgrade Install', price: '₹300', status: 'Service', brand: 'Service' },
                        { id: 7, name: 'Laptop Screen Replacement', price: '₹3,000+', status: 'Service', brand: 'Service' },
                        { id: 8, name: 'Keyboard Replacement', price: '₹1,500+', status: 'Service', brand: 'Service' },
                        { id: 9, name: 'Thermal Paste + Cleaning', price: '₹500', status: 'Service', brand: 'Service' },
                    ]
                }
            ]
        },
        components: {
            title: t?.ramComponents || 'RAM & Components',
            icon: '💾',
            subcategories: [
                {
                    id: 'ram',
                    name: 'RAM Modules',
                    icon: '💾',
                    items: [
                        { id: 1, name: 'DDR4 8GB 3200MHz', price: '₹1,800', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'DDR4 16GB 3200MHz', price: '₹3,200', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'DDR5 16GB 5600MHz', price: '₹5,500', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'DDR5 32GB 5600MHz', price: '₹9,800', status: 'In Stock', brand: 'Kingston/Corsair' },
                        { id: 5, name: 'Laptop RAM DDR4 8GB', price: '₹1,600', status: 'In Stock', brand: 'Various' },
                        { id: 6, name: 'Laptop RAM DDR5 16GB', price: '₹4,500', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'ssd',
                    name: 'SSD & Storage',
                    icon: '💿',
                    items: [
                        { id: 1, name: 'SSD 256GB SATA', price: '₹1,800', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'SSD 512GB SATA', price: '₹3,200', status: 'In Stock', brand: 'Various' },
                        { id: 3, name: 'SSD 256GB NVMe', price: '₹2,200', status: 'In Stock', brand: 'Various' },
                        { id: 4, name: 'SSD 512GB NVMe', price: '₹3,800', status: 'In Stock', brand: 'Samsung/WD' },
                        { id: 5, name: 'SSD 1TB NVMe', price: '₹6,500', status: 'In Stock', brand: 'Samsung/WD' },
                        { id: 6, name: 'SSD 2TB NVMe', price: '₹12,000', status: 'Low Stock', brand: 'Samsung' },
                    ]
                },
                {
                    id: 'psu',
                    name: 'Power Supply',
                    icon: '⚡',
                    items: [
                        { id: 1, name: 'PSU 450W', price: '₹2,200', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'PSU 550W 80+ Bronze', price: '₹3,500', status: 'In Stock', brand: 'Corsair/Antec' },
                        { id: 3, name: 'PSU 650W 80+ Bronze', price: '₹4,500', status: 'In Stock', brand: 'Corsair/Antec' },
                        { id: 4, name: 'PSU 750W 80+ Gold', price: '₹7,500', status: 'In Stock', brand: 'Corsair' },
                        { id: 5, name: 'PSU 850W 80+ Gold', price: '₹9,500', status: 'Low Stock', brand: 'Corsair' },
                    ]
                },
                {
                    id: 'cabinets',
                    name: 'Cabinets & Cooling',
                    icon: '🖥️',
                    items: [
                        { id: 1, name: 'Cabinet Basic ATX', price: '₹2,000', status: 'In Stock', brand: 'Various' },
                        { id: 2, name: 'Cabinet Gaming RGB', price: '₹4,500', status: 'In Stock', brand: 'Ant Esports' },
                        { id: 3, name: 'Cabinet Premium Mesh', price: '₹7,000', status: 'In Stock', brand: 'NZXT/Corsair' },
                        { id: 4, name: 'CPU Cooler Air', price: '₹1,500', status: 'In Stock', brand: 'DeepCool' },
                        { id: 5, name: 'CPU Cooler AIO 240mm', price: '₹5,500', status: 'In Stock', brand: 'Corsair' },
                        { id: 6, name: 'Case Fan 120mm RGB', price: '₹500', status: 'In Stock', brand: 'Various' },
                    ]
                }
            ]
        }
    };

    const currentCategory = categories[category] || categories.mobile;
    const currentSubCategory = activeSubCategory
        ? currentCategory.subcategories.find(sub => sub.id === activeSubCategory)
        : null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(10px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <GlassCard style={{
                maxWidth: '1100px',
                width: '100%',
                maxHeight: '85vh',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                padding: 0
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid var(--glass-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(58, 123, 213, 0.05)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {activeSubCategory && (
                            <button
                                onClick={() => setActiveSubCategory(null)}
                                style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    padding: '8px 12px',
                                    cursor: 'pointer',
                                    color: 'var(--text-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}
                            >
                                ← Back
                            </button>
                        )}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>{currentCategory.icon}</span>
                            <h2 style={{ margin: 0, fontSize: '1.5rem' }}>
                                {currentCategory.title}
                                {currentSubCategory && ` / ${currentSubCategory.name}`}
                            </h2>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            cursor: 'pointer',
                            fontSize: '1.2rem',
                            color: 'var(--text-color)'
                        }}
                    >
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div style={{
                    padding: '1.5rem',
                    overflowY: 'auto',
                    flex: 1
                }}>
                    {!activeSubCategory ? (
                        /* Show Categories */
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                            gap: '1rem'
                        }}>
                            {currentCategory.subcategories.map(sub => (
                                <div
                                    key={sub.id}
                                    onClick={() => setActiveSubCategory(sub.id)}
                                    style={{
                                        background: 'var(--glass-bg)',
                                        borderRadius: '16px',
                                        padding: '1.5rem',
                                        border: '1px solid var(--glass-border)',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                        textAlign: 'center'
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{sub.icon}</div>
                                    <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>{sub.name}</div>
                                    <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>
                                        {sub.items.length} items
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* Show Items in Selected Category */
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                            gap: '1rem'
                        }}>
                            {currentSubCategory.items.map(item => (
                                <a
                                    key={item.id}
                                    href={`https://wa.me/918904157461?text=I'm%20interested%20in%20${encodeURIComponent(item.name)}%20(${encodeURIComponent(item.price)})`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        background: 'var(--glass-bg)',
                                        borderRadius: '12px',
                                        padding: '1rem',
                                        border: '1px solid var(--glass-border)',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                        textDecoration: 'none',
                                        color: 'inherit'
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{ fontSize: '0.7rem', opacity: 0.5, marginBottom: '0.25rem' }}>{item.brand}</div>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{item.name}</div>
                                    <div style={{ color: '#3A7BD5', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.price}</div>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        padding: '4px 8px',
                                        borderRadius: '50px',
                                        display: 'inline-block',
                                        background: item.status === 'In Stock' ? '#dcfce7' : item.status === 'Service' ? '#e0f2fe' : item.status === 'Low Stock' ? '#fef3c7' : '#f3e8ff',
                                        color: item.status === 'In Stock' ? '#166534' : item.status === 'Service' ? '#0369a1' : item.status === 'Low Stock' ? '#92400e' : '#7c3aed',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.status}
                                    </div>
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={{
                    padding: '1rem 1.5rem',
                    borderTop: '1px solid var(--glass-border)',
                    background: 'rgba(58, 123, 213, 0.05)',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span>💬 Click any item to inquire via WhatsApp</span>
                    <span style={{ opacity: 0.6 }}>Prices may vary. Contact for latest rates.</span>
                </div>
            </GlassCard>
        </div>
    );
};

export default ItemsPage;
