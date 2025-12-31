import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../App';
import GlassCard from '../components/GlassCard';

const ShopPage = () => {
    const { category, subcategory } = useParams();
    const { t } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('all');

    const categories = {
        mobile: {
            title: t.mobileDevices,
            icon: '📱',
            banner: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            subcategories: [
                {
                    id: 'smartphones', name: 'Smartphones', icon: '📱', items: [
                        { id: 1, name: 'iPhone 15 Pro Max', price: '₹1,49,900', status: 'In Stock', brand: 'Apple' },
                        { id: 2, name: 'Samsung Galaxy S24 Ultra', price: '₹1,29,999', status: 'In Stock', brand: 'Samsung' },
                        { id: 3, name: 'OnePlus 12', price: '₹64,999', status: 'In Stock', brand: 'OnePlus' },
                        { id: 4, name: 'Redmi Note 13 Pro+', price: '₹31,999', status: 'In Stock', brand: 'Xiaomi' },
                        { id: 5, name: 'Realme 12 Pro', price: '₹24,999', status: 'Low Stock', brand: 'Realme' },
                    ]
                },
                {
                    id: 'accessories', name: 'Accessories', icon: '🔌', items: [
                        { id: 6, name: 'Mobile Back Cover', price: '₹199+', status: 'In Stock', brand: 'Various' },
                        { id: 7, name: 'Tempered Glass', price: '₹99+', status: 'In Stock', brand: 'Various' },
                        { id: 8, name: 'Fast Charger 65W', price: '₹999', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'earphones', name: 'Earphones & Audio', icon: '🎧', items: [
                        { id: 9, name: 'AirPods Pro 2', price: '₹24,900', status: 'In Stock', brand: 'Apple' },
                        { id: 10, name: 'Samsung Galaxy Buds FE', price: '₹6,999', status: 'In Stock', brand: 'Samsung' },
                        { id: 11, name: 'boAt Airdopes 141', price: '₹1,299', status: 'In Stock', brand: 'boAt' },
                    ]
                },
                {
                    id: 'repairs', name: 'Repair Services', icon: '🔧', items: [
                        { id: 12, name: 'Screen Replacement', price: '₹1,500+', status: 'Service', brand: 'Service' },
                        { id: 13, name: 'Battery Replacement', price: '₹800+', status: 'Service', brand: 'Service' },
                        { id: 14, name: 'Software Flashing', price: '₹500', status: 'Service', brand: 'Service' },
                    ]
                },
            ]
        },
        pc: {
            title: t.pcLaptops,
            icon: '💻',
            banner: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            subcategories: [
                {
                    id: 'laptops', name: 'Laptops', icon: '💻', items: [
                        { id: 15, name: 'HP Pavilion 15', price: '₹62,990', status: 'In Stock', brand: 'HP' },
                        { id: 16, name: 'Lenovo IdeaPad Slim 3', price: '₹42,990', status: 'In Stock', brand: 'Lenovo' },
                        { id: 17, name: 'ASUS TUF Gaming F15', price: '₹74,990', status: 'In Stock', brand: 'ASUS' },
                        { id: 18, name: 'MacBook Air M2', price: '₹99,900', status: 'Low Stock', brand: 'Apple' },
                    ]
                },
                {
                    id: 'desktops', name: 'Desktop PCs', icon: '🖥️', items: [
                        { id: 19, name: 'Office PC (i5)', price: '₹38,000', status: 'In Stock', brand: 'Custom' },
                        { id: 20, name: 'Gaming PC (RTX 4060)', price: '₹85,000', status: 'Build to Order', brand: 'Custom' },
                    ]
                },
                {
                    id: 'monitors', name: 'Monitors', icon: '🖥️', items: [
                        { id: 21, name: 'Monitor 24" FHD', price: '₹10,500', status: 'In Stock', brand: 'LG/Samsung' },
                        { id: 22, name: 'Monitor 27" 144Hz', price: '₹16,500', status: 'In Stock', brand: 'Various' },
                    ]
                },
                {
                    id: 'services', name: 'PC Services', icon: '🔧', items: [
                        { id: 23, name: 'Windows Installation', price: '₹500', status: 'Service', brand: 'Service' },
                        { id: 24, name: 'Virus Removal', price: '₹300', status: 'Service', brand: 'Service' },
                    ]
                },
            ]
        },
        components: {
            title: t.ramComponents,
            icon: '💾',
            banner: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            subcategories: [
                {
                    id: 'ram', name: 'RAM Modules', icon: '💾', items: [
                        { id: 25, name: 'DDR4 8GB', price: '₹1,800', status: 'In Stock', brand: 'Various' },
                        { id: 26, name: 'DDR5 16GB', price: '₹5,500', status: 'In Stock', brand: 'Various' },
                        { id: 27, name: 'DDR5 32GB', price: '₹9,800', status: 'In Stock', brand: 'Kingston' },
                    ]
                },
                {
                    id: 'ssd', name: 'SSD & Storage', icon: '💿', items: [
                        { id: 28, name: 'SSD 256GB NVMe', price: '₹2,200', status: 'In Stock', brand: 'Various' },
                        { id: 29, name: 'SSD 512GB NVMe', price: '₹3,800', status: 'In Stock', brand: 'Samsung' },
                        { id: 30, name: 'SSD 1TB NVMe', price: '₹6,500', status: 'In Stock', brand: 'Samsung' },
                    ]
                },
                {
                    id: 'psu', name: 'Power Supply', icon: '⚡', items: [
                        { id: 31, name: 'PSU 550W Bronze', price: '₹3,500', status: 'In Stock', brand: 'Corsair' },
                        { id: 32, name: 'PSU 650W Bronze', price: '₹4,500', status: 'In Stock', brand: 'Corsair' },
                    ]
                },
            ]
        }
    };

    // Handle "all" category - show both mobile and PC products
    if (category === 'all') {
        const allProducts = [];
        const filterOptions = [
            { id: 'all', name: t.allCategories || 'All', icon: '🛒' },
            { id: 'mobile', name: t.mobileDevices || 'Mobile Devices', icon: '📱' },
            { id: 'pc', name: t.pcLaptops || 'PC & Laptops', icon: '💻' },
            { id: 'components', name: t.ramComponents || 'Components', icon: '💾' },
        ];

        // Collect all products with category info
        Object.entries(categories).forEach(([catKey, catData]) => {
            catData.subcategories.forEach(sub => {
                sub.items.forEach(item => {
                    allProducts.push({
                        ...item,
                        category: catKey,
                        categoryTitle: catData.title,
                        categoryIcon: catData.icon,
                        subcategory: sub.name,
                        subcategoryIcon: sub.icon
                    });
                });
            });
        });

        // Filter products
        const filteredProducts = activeFilter === 'all'
            ? allProducts
            : allProducts.filter(p => p.category === activeFilter);

        // Count products per category
        const productCounts = {
            all: allProducts.length,
            mobile: allProducts.filter(p => p.category === 'mobile').length,
            pc: allProducts.filter(p => p.category === 'pc').length,
            components: allProducts.filter(p => p.category === 'components').length,
        };

        return (
            <div style={{ minHeight: '100vh' }}>
                {/* Header Banner */}
                <div style={{
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                    padding: 'var(--space-xl)',
                    marginBottom: 'var(--space-xl)',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                        <Link
                            to="/"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                background: 'rgba(255,255,255,0.15)',
                                padding: 'var(--space-sm) var(--space-md)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: 'var(--text-sm)',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            ← {t.home || 'Home'}
                        </Link>
                    </div>
                    <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
                        <div style={{ fontSize: '3.5rem' }}>🛒</div>
                        <div>
                            <h1 style={{ margin: 0, color: 'white', fontSize: 'var(--text-3xl)' }}>
                                {t.allInventory || 'All Inventory'}
                            </h1>
                            <p style={{ margin: 'var(--space-xs) 0 0 0', color: 'rgba(255,255,255,0.7)', fontSize: 'var(--text-sm)' }}>
                                {filteredProducts.length} {t.products || 'products'} | {t.mobileDevices}, {t.pcLaptops} & {t.ramComponents}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div style={{
                    display: 'flex',
                    gap: 'var(--space-sm)',
                    marginBottom: 'var(--space-xl)',
                    flexWrap: 'wrap'
                }}>
                    {filterOptions.map(filter => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-sm)',
                                padding: 'var(--space-sm) var(--space-md)',
                                borderRadius: 'var(--radius-full)',
                                border: activeFilter === filter.id ? 'none' : '1px solid var(--glass-border)',
                                background: activeFilter === filter.id ? 'var(--secondary-accent)' : 'var(--glass-bg)',
                                color: activeFilter === filter.id ? 'white' : 'var(--text-color)',
                                cursor: 'pointer',
                                fontSize: 'var(--text-sm)',
                                fontWeight: 'var(--font-semibold)',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            <span>{filter.icon}</span>
                            <span>{filter.name}</span>
                            <span style={{
                                background: activeFilter === filter.id ? 'rgba(255,255,255,0.2)' : 'var(--glass-subtle)',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: 'var(--text-xs)'
                            }}>
                                {productCounts[filter.id]}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid--auto" style={{ gap: 'var(--space-md)' }}>
                    {filteredProducts.map(item => (
                        <a
                            key={`${item.category}-${item.id}`}
                            href={`https://wa.me/918904157461?text=I'm%20interested%20in%20${encodeURIComponent(item.name)}%20(${encodeURIComponent(item.price)})`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <GlassCard
                                variant="default"
                                blur="md"
                                hover
                                interactive
                                padding="lg"
                                style={{ height: '100%' }}
                            >
                                {/* Category Badge */}
                                <div className="flex flex--between" style={{ alignItems: 'flex-start', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 'var(--space-xs)',
                                        fontSize: 'var(--text-xs)',
                                        opacity: 0.6,
                                        background: 'var(--glass-subtle)',
                                        padding: '2px 8px',
                                        borderRadius: 'var(--radius-full)'
                                    }}>
                                        {item.categoryIcon} {item.subcategory}
                                    </span>
                                    <span style={{ fontSize: 'var(--text-xs)', opacity: 0.5 }}>{item.brand}</span>
                                </div>

                                {/* Product Name */}
                                <div style={{
                                    fontWeight: 'var(--font-bold)',
                                    fontSize: 'var(--text-base)',
                                    marginBottom: 'var(--space-sm)'
                                }}>
                                    {item.name}
                                </div>

                                {/* Price */}
                                <div style={{
                                    color: 'var(--secondary-accent)',
                                    fontWeight: 'var(--font-bold)',
                                    fontSize: 'var(--text-xl)',
                                    marginBottom: 'var(--space-sm)'
                                }}>
                                    {item.price}
                                </div>

                                {/* Status Badge */}
                                <span className={`badge ${item.status === 'In Stock' ? 'badge--success' : item.status === 'Service' ? 'badge--info' : 'badge--warning'}`}>
                                    {item.status}
                                </span>
                            </GlassCard>
                        </a>
                    ))}
                </div>

                {/* Footer CTA */}
                <GlassCard
                    variant="subtle"
                    blur="lg"
                    padding="xl"
                    style={{ marginTop: 'var(--space-2xl)', textAlign: 'center' }}
                >
                    <h3 style={{ marginBottom: 'var(--space-sm)' }}>💬 {t.needHelpOrder || 'Need Help?'}</h3>
                    <p style={{ opacity: 0.7, marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
                        {t.helpOrderDesc || 'Contact us on WhatsApp for inquiries, bulk orders, or custom requests'}
                    </p>
                    <a
                        href="https://wa.me/918904157461?text=Hello!%20I%20need%20help%20with%20your%20products"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--whatsapp"
                        style={{ padding: 'var(--space-md) var(--space-xl)' }}
                    >
                        {t.chatWithUs || 'Chat with Us'}
                    </a>
                </GlassCard>
            </div>
        );
    }

    const currentCategory = categories[category];
    if (!currentCategory) {
        return (
            <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
                <h2>Category not found</h2>
                <Link to="/" style={{ color: 'var(--secondary-accent)' }}>{t.home || 'Home'}</Link>
            </div>
        );
    }

    const currentSubCategory = subcategory ? currentCategory.subcategories.find(sub => sub.id === subcategory) : null;

    return (
        <div style={{ minHeight: '100vh' }}>
            {/* Header Banner */}
            <div style={{
                background: currentCategory.banner,
                padding: 'var(--space-xl)',
                marginBottom: 'var(--space-xl)',
                borderRadius: 'var(--radius-lg)'
            }}>
                <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)', flexWrap: 'wrap' }}>
                    <Link
                        to="/"
                        style={{
                            color: 'white',
                            textDecoration: 'none',
                            background: 'rgba(255,255,255,0.2)',
                            padding: 'var(--space-sm) var(--space-md)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 'var(--text-sm)'
                        }}
                    >
                        ← {t.home || 'Home'}
                    </Link>
                    {subcategory && (
                        <Link
                            to={`/shop/${category}`}
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                background: 'rgba(255,255,255,0.2)',
                                padding: 'var(--space-sm) var(--space-md)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: 'var(--text-sm)'
                            }}
                        >
                            ← {t.allCategories || 'All'} {currentCategory.title}
                        </Link>
                    )}
                    <Link
                        to="/shop/all"
                        style={{
                            color: 'white',
                            textDecoration: 'none',
                            background: 'rgba(255,255,255,0.2)',
                            padding: 'var(--space-sm) var(--space-md)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 'var(--text-sm)'
                        }}
                    >
                        🛒 {t.viewAllInventory || 'View All Inventory'}
                    </Link>
                </div>
                <div className="flex" style={{ alignItems: 'center', gap: 'var(--space-md)' }}>
                    <span style={{ fontSize: '3rem' }}>{currentCategory.icon}</span>
                    <div>
                        <h1 style={{ margin: 0, color: 'white', fontSize: 'var(--text-2xl)' }}>
                            {currentCategory.title}{currentSubCategory && ` / ${currentSubCategory.name}`}
                        </h1>
                        <p style={{ margin: 'var(--space-xs) 0 0 0', color: 'rgba(255,255,255,0.8)', fontSize: 'var(--text-sm)' }}>
                            {currentSubCategory ? `${currentSubCategory.items.length} ${t.products || 'products'}` : `${currentCategory.subcategories.length} ${t.categories || 'categories'}`}
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            {!subcategory ? (
                <div className="grid grid--auto" style={{ gap: 'var(--space-lg)' }}>
                    {currentCategory.subcategories.map(sub => (
                        <Link key={sub.id} to={`/shop/${category}/${sub.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <GlassCard
                                variant="default"
                                blur="lg"
                                hover
                                interactive
                                padding="xl"
                                style={{ textAlign: 'center', height: '100%' }}
                            >
                                <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>{sub.icon}</div>
                                <div style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)' }}>{sub.name}</div>
                                <div style={{ fontSize: 'var(--text-sm)', opacity: 0.6 }}>{sub.items.length} items</div>
                            </GlassCard>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="grid grid--auto" style={{ gap: 'var(--space-md)' }}>
                    {currentSubCategory?.items.map(item => (
                        <a
                            key={item.id}
                            href={`https://wa.me/918904157461?text=I'm%20interested%20in%20${encodeURIComponent(item.name)}%20(${encodeURIComponent(item.price)})`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <GlassCard
                                variant="default"
                                blur="md"
                                hover
                                interactive
                                padding="lg"
                                style={{ height: '100%' }}
                            >
                                <div style={{ fontSize: 'var(--text-xs)', opacity: 0.5, marginBottom: 'var(--space-xs)' }}>{item.brand}</div>
                                <div style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-sm)' }}>{item.name}</div>
                                <div style={{ color: 'var(--secondary-accent)', fontWeight: 'var(--font-bold)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-sm)' }}>{item.price}</div>
                                <span className={`badge ${item.status === 'In Stock' ? 'badge--success' : item.status === 'Service' ? 'badge--info' : 'badge--warning'}`}>
                                    {item.status}
                                </span>
                            </GlassCard>
                        </a>
                    ))}
                </div>
            )}

            {/* Footer CTA */}
            <GlassCard
                variant="subtle"
                blur="lg"
                padding="xl"
                style={{ marginTop: 'var(--space-2xl)', textAlign: 'center' }}
            >
                <h3 style={{ marginBottom: 'var(--space-sm)' }}>💬 {t.needHelpOrder || 'Need Help?'}</h3>
                <p style={{ opacity: 0.7, marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
                    {t.helpOrderDesc || 'Contact us on WhatsApp for inquiries, bulk orders, or custom requests'}
                </p>
                <a
                    href="https://wa.me/918904157461?text=Hello!%20I%20need%20help"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                    style={{ padding: 'var(--space-md) var(--space-xl)' }}
                >
                    {t.chatWithUs || 'Chat with Us'}
                </a>
            </GlassCard>
        </div>
    );
};

export default ShopPage;
