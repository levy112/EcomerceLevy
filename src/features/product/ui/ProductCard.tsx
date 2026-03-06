import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { type Product } from '../../../shared/api/mockData';
import { useCartStore } from '../../../entities/cart/model/cartStore';
import { Button } from '../../../shared/ui/Button/Button';
import { Card, CardContent, CardFooter } from '../../../shared/ui/Card/Card';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const addItem = useCartStore((state) => state.addItem);
    const openCart = useCartStore((state) => state.openCart);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem(product, 1);
        openCart();
    };

    return (
        <Card className={styles.productCard}>
            <Link to={`/product/${product.id}`} className={styles.productLink}>
                <div className={styles.imageContainer}>
                    <img
                        src={product.images[0]}
                        alt={product.name}
                        className={styles.image}
                        loading="lazy"
                    />
                    <div className={styles.badge}>{product.category}</div>
                </div>
                <CardContent className={styles.content}>
                    <div className={styles.titleRow}>
                        <h3 className={styles.title}>{product.name}</h3>
                        <div className={styles.priceContainer}>
                            {product.originalPrice && (
                                <span className={styles.originalPrice}>${product.originalPrice.toFixed(2)}</span>
                            )}
                            <span className={styles.price}>${product.price.toFixed(2)}</span>
                        </div>
                    </div>
                    <p className={styles.description}>{product.description}</p>
                </CardContent>
            </Link>
            <CardFooter className={styles.footer}>
                <Button
                    className={styles.addToCart}
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                >
                    <ShoppingCart size={18} className={styles.icon} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
            </CardFooter>
        </Card>
    );
};
