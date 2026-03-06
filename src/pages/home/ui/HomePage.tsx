import React from 'react';
import { MOCK_PRODUCTS } from '../../../shared/api/mockData';
import { ProductCard } from '../../../features/product/ui/ProductCard';
import { Button } from '../../../shared/ui/Button/Button';
import { ArrowRight } from 'lucide-react';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
    const featuredProducts = MOCK_PRODUCTS.slice(0, 4);
    const offerProducts = MOCK_PRODUCTS.filter(p => p.originalPrice).slice(0, 4);

    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Eleva tu Estilo Diario</h1>
                    <p className={styles.heroDescription}>
                        Descubre nuestra nueva colección de elementos esenciales premium diseñados para la persona moderna.
                    </p>
                    <Button size="lg" className={styles.heroCta}>
                        Comprar la Colección <ArrowRight size={20} className={styles.ctaIcon} />
                    </Button>
                </div>
                <div className={styles.heroImageContainer}>
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80"
                        alt="Hero Fashion"
                        className={styles.heroImage}
                    />
                </div>
            </section>

            {/* Featured Products */}
            <section className={styles.featured}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Productos Destacados</h2>
                    <Button variant="ghost">Ver Todos</Button>
                </div>

                <div className={styles.productGrid}>
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Offers Section */}
            {offerProducts.length > 0 && (
                <section className={styles.featured}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Ofertas Especiales</h2>
                        <Button variant="ghost">Ver Ofertas</Button>
                    </div>

                    <div className={styles.productGrid}>
                        {offerProducts.map((product) => (
                            <ProductCard key={`offer-${product.id}`} product={product} />
                        ))}
                    </div>
                </section>
            )}

            {/* Categories */}
            <section className={styles.categories}>
                <h2 className={styles.sectionTitle}>Comprar por Categoría</h2>
                <div className={styles.categoryGrid}>
                    <div className={`${styles.categoryCard} ${styles.categoryMen}`}>
                        <span className={styles.categoryLabel}>Hombres</span>
                    </div>
                    <div className={`${styles.categoryCard} ${styles.categoryWomen}`}>
                        <span className={styles.categoryLabel}>Mujeres</span>
                    </div>
                    <div className={`${styles.categoryCard} ${styles.categoryAccessories}`}>
                        <span className={styles.categoryLabel}>Accesorios</span>
                    </div>
                    <div className={`${styles.categoryCard} ${styles.categoryTechnology}`} style={{ background: '#3b82f6' }}>
                        <span className={styles.categoryLabel} style={{ color: 'white' }}>Tecnología</span>
                    </div>
                </div>
            </section>
        </div>
    );
};
