import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../../widgets/header/ui/Header';
import { Footer } from '../../widgets/footer/ui/Footer';
import { CartDrawer } from '../../widgets/cart/ui/CartDrawer';
import { AuthModal } from '../../features/auth/ui/AuthModal';
import styles from './Layout.module.css';

export const Layout: React.FC = () => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    return (
        <div className={styles.layout}>
            <Header onOpenAuth={() => setIsAuthModalOpen(true)} />
            <main className={styles.main}>
                <div className={styles.container}>
                    <Outlet />
                </div>
            </main>
            <Footer />
            <CartDrawer />
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </div>
    );
};
