import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../../../shared/api/mockData';
import { useCartStore } from '../../../entities/cart/model/cartStore';
import { Button } from '../../../shared/ui/Button/Button';
import { ShoppingCart, Star, ArrowLeft, Plus, Minus } from 'lucide-react';
import styles from './ProductDetailsPage.module.css';

export const ProductDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    const addItem = useCartStore(state => state.addItem);
    const openCart = useCartStore(state => state.openCart);

    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);

    if (!product) {
        return (
            <div className={styles.notFound}>
                <h2>Product not found</h2>
                <Link to="/catalog">
                    <Button variant="secondary">Return to Catalog</Button>
                </Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        addItem(product, quantity);
        openCart();
    };

    return (
        <div className={styles.productDetails}>
            <div className={styles.breadcrumb}>
                <Link to="/catalog" className={styles.backLink}>
                    <ArrowLeft size={16} /> Back to Catalog
                </Link>
            </div>

            <div className={styles.layout}>
                {/* Images Selection */}
                <div className={styles.gallery}>
                    <div className={styles.mainImageContainer}>
                        <img
                            src={product.images[activeImage]}
                            alt={product.name}
                            className={styles.mainImage}
                        />
                    </div>
                    {product.images.length > 1 && (
                        <div className={styles.thumbnails}>
                            {product.images.map((img, index) => (
                                <button
                                    key={index}
                                    className={`${styles.thumbnailBtn} ${activeImage === index ? styles.activeThumbnail : ''}`}
                                    onClick={() => setActiveImage(index)}
                                >
                                    <img src={img} alt={`Thumbnail ${index + 1}`} className={styles.thumbnailImg} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className={styles.info}>
                    <div className={styles.badge}>{product.category}</div>
                    <h1 className={styles.title}>{product.name}</h1>

                    <div className={styles.metaRow}>
                        <span className={styles.price}>${product.price.toFixed(2)}</span>
                        <div className={styles.rating}>
                            <Star size={16} className={styles.starIcon} fill="currentColor" />
                            <span>{product.rating.toFixed(1)}</span>
                        </div>
                    </div>

                    <div className={styles.divider} />

                    <div className={styles.descriptionSection}>
                        <h3 className={styles.sectionTitle}>Description</h3>
                        <p className={styles.description}>{product.description}</p>
                    </div>

                    <div className={styles.divider} />

                    <div className={styles.actionSection}>
                        <div className={styles.quantityWrapper}>
                            <span className={styles.quantityLabel}>Quantity</span>
                            <div className={styles.quantityControls}>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className={styles.qty}>{quantity}</span>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className={styles.addToCartBtn}
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                        >
                            <ShoppingCart size={20} className={styles.btnIcon} />
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </Button>
                    </div>

                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <span className={styles.featureDot}></span> Free shipping on orders over $150
                        </div>
                        <div className={styles.featureItem}>
                            <span className={styles.featureDot}></span> 30-day return policy
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
