import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../../../shared/api/mockData';
import { ProductCard } from '../../../features/product/ui/ProductCard';
import { Button } from '../../../shared/ui/Button/Button';
import styles from './CatalogPage.module.css';

const CATEGORIES = ['todos', 'nuevo', 'ofertas', 'tecnologia', 'hombres', 'mujeres', 'zapatos', 'accesorios'];

export const CatalogPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

    const currentCategory = searchParams.get('category') || 'todos';

    const handleCategoryClick = (category: string) => {
        if (category === 'todos') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', category);
        }
        setSearchParams(searchParams);
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...MOCK_PRODUCTS];

        // Filter
        if (currentCategory === 'ofertas') {
            result = result.filter(p => p.originalPrice !== undefined);
        } else if (currentCategory !== 'todos' && currentCategory !== 'nuevo') {
            result = result.filter(p => p.category === currentCategory);
        } else if (currentCategory === 'nuevo') {
            // Mock 'new' category with the latest products (just reverse for mock)
            result = [...result].reverse().slice(0, 4);
        }

        // Sort
        if (sortBy === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [currentCategory, sortBy]);

    return (
        <div className={styles.catalog}>
            <header className={styles.header}>
                <h1 className={styles.title}>
                    {currentCategory === 'todos'
                        ? 'Todos los Productos'
                        : `Colección ${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}`}
                </h1>
                <p className={styles.count}>{filteredAndSortedProducts.length} artículos</p>
            </header>

            <div className={styles.layout}>
                {/* Sidebar Filters */}
                <aside className={styles.sidebar}>
                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Categorías</h3>
                        <ul className={styles.filterList}>
                            {CATEGORIES.map(category => (
                                <li key={category}>
                                    <button
                                        className={`${styles.filterButton} ${currentCategory === category ? styles.active : ''}`}
                                        onClick={() => handleCategoryClick(category)}
                                    >
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Main Content */}
                <div className={styles.mainContent}>
                    <div className={styles.controls}>
                        <select
                            className={styles.sortSelect}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as any)}
                        >
                            <option value="featured">Destacado</option>
                            <option value="price-asc">Precio: Menor a Mayor</option>
                            <option value="price-desc">Precio: Mayor a Menor</option>
                        </select>
                    </div>

                    {filteredAndSortedProducts.length > 0 ? (
                        <div className={styles.productGrid}>
                            {filteredAndSortedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <p>No se encontraron productos en esta categoría.</p>
                            <Button onClick={() => handleCategoryClick('todos')}>Limpiar Filtros</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
