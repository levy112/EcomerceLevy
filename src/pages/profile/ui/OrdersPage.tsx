import React from 'react';
import { Truck, CheckCircle } from 'lucide-react';
import { Button } from '../../../shared/ui/Button/Button';
import styles from './OrdersPage.module.css';

const MOCK_ORDERS = [
    {
        id: 'ORD-7829-1X',
        date: '04 Mar 2026',
        status: 'En camino',
        total: 199.00,
        items: [
            { name: 'Auriculares Inalámbricos con Cancelación de Ruido', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', qty: 1 }
        ]
    },
    {
        id: 'ORD-3491-9P',
        date: '28 Feb 2026',
        status: 'Entregado',
        total: 45.00,
        items: [
            { name: 'Camiseta Oversize Esencial', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', qty: 1 }
        ]
    }
];

export const OrdersPage: React.FC = () => {
    return (
        <div className={styles.ordersPage}>
            <header className={styles.header}>
                <h1 className={styles.title}>Mis Compras</h1>
                <p className={styles.subtitle}>Rastrea, devuelve o vuelve a comprar los artículos que pediste.</p>
            </header>

            <div className={styles.orderList}>
                {MOCK_ORDERS.map((order) => (
                    <div key={order.id} className={styles.orderCard}>
                        <div className={styles.orderHeader}>
                            <div className={styles.orderMeta}>
                                <div className={styles.metaGroup}>
                                    <span className={styles.metaLabel}>PEDIDO REALIZADO</span>
                                    <span className={styles.metaValue}>{order.date}</span>
                                </div>
                                <div className={styles.metaGroup}>
                                    <span className={styles.metaLabel}>TOTAL</span>
                                    <span className={styles.metaValue}>${order.total.toFixed(2)}</span>
                                </div>
                                <div className={styles.metaGroup}>
                                    <span className={styles.metaLabel}>ENVIAR A</span>
                                    <span className={styles.metaValue}>Usuario de Portafolio</span>
                                </div>
                            </div>
                            <div className={styles.orderId}>
                                PEDIDO # {order.id}
                            </div>
                        </div>

                        <div className={styles.orderBody}>
                            <div className={styles.statusSection}>
                                <h3 className={styles.statusTitle}>
                                    {order.status === 'En camino' ? (
                                        <Truck className={styles.statusIconTransit} size={20} />
                                    ) : (
                                        <CheckCircle className={styles.statusIconSuccess} size={20} />
                                    )}
                                    {order.status === 'En camino' ? 'Llega el Jueves' : 'Entregado el 02 Mar'}
                                </h3>
                                <p className={styles.statusText}>
                                    {order.status === 'En camino'
                                        ? 'Tu paquete está cerca, el repartidor está en tu área.'
                                        : 'El paquete fue entregado directamente en tus manos.'}
                                </p>
                            </div>

                            <div className={styles.itemsSection}>
                                {order.items.map((item, idx) => (
                                    <div key={idx} className={styles.orderItem}>
                                        <div className={styles.itemImage}>
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className={styles.itemDetails}>
                                            <p className={styles.itemName}>{item.name}</p>
                                            <p className={styles.itemQty}>Cant: {item.qty}</p>
                                            <div className={styles.itemActions}>
                                                <Button size="sm">Comprar de nuevo</Button>
                                                <Button size="sm" variant="outline">Ver producto</Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.orderFooter}>
                            <Button variant="ghost" className={styles.footerLink}>Rastrear paquete</Button>
                            <Button variant="ghost" className={styles.footerLink}>Devolver o reemplazar productos</Button>
                            <Button variant="ghost" className={styles.footerLink}>Ver recibo de compra</Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
