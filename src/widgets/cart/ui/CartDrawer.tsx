import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, CreditCard, CheckCircle } from 'lucide-react';
import { useCartStore } from '../../../entities/cart/model/cartStore';
import { Button } from '../../../shared/ui/Button/Button';
import styles from './CartDrawer.module.css';
import { cn } from '../../../shared/lib/utils';

export const CartDrawer: React.FC = () => {
    const {
        isOpen,
        closeCart,
        items,
        removeItem,
        updateQuantity,
        getTotalPrice
    } = useCartStore();

    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleCheckout = () => {
        setIsCheckingOut(true);
        setTimeout(() => {
            setIsCheckingOut(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                closeCart();
            }, 3000); // Close drawer after 3s of success
        }, 2000); // 2 second mock payment delay
    };

    return (
        <>
            <div className={styles.overlay} onClick={closeCart} />
            <div className={cn(styles.drawer, isOpen && styles.open)}>
                <div className={styles.header}>
                    <h2>Bolsa de Compras</h2>
                    <Button variant="ghost" size="icon" onClick={closeCart}>
                        <X size={24} />
                    </Button>
                </div>

                <div className={styles.body}>
                    {items.length === 0 ? (
                        <div className={styles.emptyCart}>
                            <p>Tu carrito está vacío.</p>
                            <Button className={styles.continueShopping} onClick={closeCart}>
                                Continuar Comprando
                            </Button>
                        </div>
                    ) : (
                        <div className={styles.itemList}>
                            {items.map((item) => (
                                <div key={item.product.id} className={styles.cartItem}>
                                    <div className={styles.itemImage}>
                                        <img src={item.product.images[0]} alt={item.product.name} />
                                    </div>
                                    <div className={styles.itemDetails}>
                                        <div className={styles.itemTop}>
                                            <h4 className={styles.itemName}>{item.product.name}</h4>
                                            <button
                                                className={styles.removeButton}
                                                onClick={() => removeItem(item.product.id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <div className={styles.itemPrice}>${item.product.price.toFixed(2)}</div>
                                        <div className={styles.quantityControls}>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className={styles.qty}>{item.quantity}</span>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && !isSuccess && (
                    <div className={styles.footer}>
                        <div className={styles.totalRow}>
                            <span>Subtotal</span>
                            <span className={styles.totalPrice}>${getTotalPrice().toFixed(2)}</span>
                        </div>
                        <p className={styles.taxes}>Impuestos y envío se calculan en el pago.</p>
                        <Button
                            className={styles.checkoutBtn}
                            size="lg"
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                            isLoading={isCheckingOut}
                        >
                            {isCheckingOut ? 'Procesando Pago...' : (
                                <>
                                    <CreditCard size={18} className={styles.btnIcon} />
                                    Pagar Ahora
                                </>
                            )}
                        </Button>
                    </div>
                )}

                {isSuccess && (
                    <div className={styles.successState}>
                        <CheckCircle size={48} className={styles.successIcon} />
                        <h3>¡Pago Exitoso!</h3>
                        <p>Gracias por tu compra en ShopLevy.</p>
                    </div>
                )}
            </div>
        </>
    );
};
