import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Search, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/language';
import { getCategoryHero, getProductImage } from '../lib/images';

const inquiryHref = (item) =>
    `https://wa.me/918904157461?text=I'm%20interested%20in%20${encodeURIComponent(item.name)}%20(${encodeURIComponent(item.price)})`;

const statusClass = (status) => {
    if (status === 'In Stock') return 'showroom-status--success';
    if (status === 'Service') return 'showroom-status--info';
    return 'showroom-status--warning';
};

const ProductCard = ({ item }) => (
    <a href={inquiryHref(item)} target="_blank" rel="noopener noreferrer" className="showroom-product-card">
        <div className="showroom-product-card__media">
            <img src={getProductImage(item.id)} alt={item.name} loading="lazy" />
        </div>
        <div className="showroom-product-card__body">
            <div className="showroom-product-card__meta">
                <span>{item.subcategoryIcon ? `${item.subcategoryIcon} ${item.subcategory}` : item.brand}</span>
                <span>{item.brand}</span>
            </div>
            <div className="showroom-product-card__title">{item.name}</div>
            <div className="showroom-product-card__price">{item.price}</div>
            <span className={`showroom-status ${statusClass(item.status)}`}>{item.status}</span>
        </div>
    </a>
);

const ShopPage = () => {
    const { category, subcategory } = useParams();
    const { t } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('all');

    const categories = useMemo(() => ({
        mobile: {
            title: t.mobileDevices,
            icon: '📱',
            description: 'Flagship phones, daily-use smartphones, accessories, audio, and mobile repair support.',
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
            description: 'Laptops, custom desktops, gaming builds, monitors, Windows setup, and PC service.',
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
            description: 'RAM, NVMe SSDs, power supplies, and upgrade parts for reliable performance builds.',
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
    }), [t]);

    const allProducts = useMemo(() => {
        const products = [];
        Object.entries(categories).forEach(([catKey, catData]) => {
            catData.subcategories.forEach(sub => {
                sub.items.forEach(item => {
                    products.push({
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
        return products;
    }, [categories]);

    if (category === 'all') {
        const filterOptions = [
            { id: 'all', name: t.allCategories || 'All', icon: '🛒' },
            { id: 'mobile', name: t.mobileDevices || 'Mobile Devices', icon: '📱' },
            { id: 'pc', name: t.pcLaptops || 'PC & Laptops', icon: '💻' },
            { id: 'components', name: t.ramComponents || 'Components', icon: '💾' },
        ];
        const filteredProducts = activeFilter === 'all' ? allProducts : allProducts.filter(p => p.category === activeFilter);
        const productCounts = {
            all: allProducts.length,
            mobile: allProducts.filter(p => p.category === 'mobile').length,
            pc: allProducts.filter(p => p.category === 'pc').length,
            components: allProducts.filter(p => p.category === 'components').length,
        };

        return (
            <main className="showroom-page">
                <section className="showroom-banner">
                    <img src={getCategoryHero('all')} alt="All inventory showroom" />
                    <div className="showroom-banner__content">
                        <div className="showroom-back-row">
                            <Link to="/" className="showroom-button"><ArrowLeft size={16} /> {t.home || 'Home'}</Link>
                        </div>
                        <div>
                            <div className="showroom-eyebrow">Complete inventory</div>
                            <h1 className="showroom-hero__title" style={{ fontSize: 'clamp(2rem, 5vw, 4.6rem)' }}>
                                {t.allInventory || 'All Inventory'}
                            </h1>
                            <p className="showroom-copy">{filteredProducts.length} {t.products || 'products available'} across mobiles, PCs, components, and service items.</p>
                        </div>
                        <a href="https://wa.me/918904157461?text=Hello!%20I%20want%20to%20check%20latest%20product%20availability" target="_blank" rel="noopener noreferrer" className="showroom-button showroom-button--whatsapp">
                            <MessageCircle size={18} /> Check latest availability
                        </a>
                    </div>
                </section>

                <div className="showroom-chip-row" role="tablist" aria-label="Inventory filters">
                    {filterOptions.map(filter => (
                        <button
                            key={filter.id}
                            type="button"
                            onClick={() => setActiveFilter(filter.id)}
                            className="showroom-button"
                            style={{
                                background: activeFilter === filter.id ? 'linear-gradient(135deg, rgba(34,211,238,0.28), rgba(139,92,246,0.22))' : undefined,
                                borderColor: activeFilter === filter.id ? 'rgba(34,211,238,0.45)' : undefined,
                            }}
                        >
                            <span>{filter.icon}</span>
                            <span>{filter.name}</span>
                            <span className="showroom-chip">{productCounts[filter.id]}</span>
                        </button>
                    ))}
                </div>

                <section className="showroom-product-grid">
                    {filteredProducts.map(item => <ProductCard key={`${item.category}-${item.id}`} item={item} />)}
                </section>
            </main>
        );
    }

    const currentCategory = categories[category];
    if (!currentCategory) {
        return (
            <main className="showroom-page" style={{ textAlign: 'center' }}>
                <h1>Category not found</h1>
                <Link to="/" className="showroom-button showroom-button--primary">{t.home || 'Home'}</Link>
            </main>
        );
    }

    const currentSubCategory = subcategory ? currentCategory.subcategories.find(sub => sub.id === subcategory) : null;
    const categoryCount = currentCategory.subcategories.reduce((total, sub) => total + sub.items.length, 0);

    return (
        <main className="showroom-page">
            <section className="showroom-banner">
                <img src={getCategoryHero(category)} alt={`${currentCategory.title} showroom`} />
                <div className="showroom-banner__content">
                    <div className="showroom-back-row">
                        <Link to="/" className="showroom-button"><ArrowLeft size={16} /> {t.home || 'Home'}</Link>
                        {subcategory && (
                            <Link to={`/shop/${category}`} className="showroom-button"><ShoppingBag size={16} /> All {currentCategory.title}</Link>
                        )}
                        <Link to="/shop/all" className="showroom-button"><Search size={16} /> {t.viewInventory}</Link>
                    </div>
                    <div>
                        <div className="showroom-eyebrow">{subcategory ? currentCategory.title : 'Product category'}</div>
                        <h1 className="showroom-hero__title" style={{ fontSize: 'clamp(2rem, 5vw, 4.4rem)' }}>
                            {currentSubCategory ? currentSubCategory.name : currentCategory.title}
                        </h1>
                        <p className="showroom-copy">
                            {currentSubCategory
                                ? `${currentSubCategory.items.length} ${t.products || 'products'} ready for inquiry.`
                                : `${categoryCount} ${t.products || 'products'} across ${currentCategory.subcategories.length} ${t.categories || 'categories'}. ${currentCategory.description}`}
                        </p>
                    </div>
                    <a href={`https://wa.me/918904157461?text=Hello!%20I%20want%20to%20ask%20about%20${encodeURIComponent(currentSubCategory ? currentSubCategory.name : currentCategory.title)}`} target="_blank" rel="noopener noreferrer" className="showroom-button showroom-button--whatsapp">
                        <MessageCircle size={18} /> Ask on WhatsApp
                    </a>
                </div>
            </section>

            {!subcategory ? (
                <section className="showroom-category-grid">
                    {currentCategory.subcategories.map(sub => (
                        <Link key={sub.id} to={`/shop/${category}/${sub.id}`} className="showroom-category-card">
                            <img src={getProductImage(sub.items[0]?.id)} alt={sub.name} loading="lazy" />
                            <div className="showroom-category-card__content">
                                <div className="showroom-chip-row" style={{ marginBottom: 'var(--space-md)' }}>
                                    <span className="showroom-chip" style={{ color: 'white' }}>{sub.icon} {sub.items.length} items</span>
                                </div>
                                <h2 style={{ margin: 0, fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-extrabold)' }}>{sub.name}</h2>
                                <p className="showroom-copy" style={{ marginTop: 'var(--space-sm)' }}>View models, pricing, stock status, and WhatsApp inquiry options.</p>
                            </div>
                        </Link>
                    ))}
                </section>
            ) : (
                <section className="showroom-product-grid">
                    {currentSubCategory?.items.map(item => <ProductCard key={item.id} item={item} />)}
                </section>
            )}
        </main>
    );
};

export default ShopPage;
