import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User, Settings, Package, LogOut } from 'lucide-react';
import { Button } from '../../../shared/ui/Button/Button';
import { Input } from '../../../shared/ui/Input/Input';
import styles from './Header.module.css';
import { cn } from '../../../shared/lib/utils';
import { useCartStore } from '../../../entities/cart/model/cartStore';
import { useAuthStore } from '../../../entities/user/model/authStore';

interface HeaderProps {
    onOpenAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAuth }) => {
    const totalItems = useCartStore((state) => state.getTotalItems());
    const toggleCart = useCartStore((state) => state.toggleCart);
    const { user, isAuthenticated, logout } = useAuthStore();

    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        setIsProfileOpen(false);
        logout();
        navigate('/');
    };

    return (
        <header className={cn(styles.header, 'glass')}>
            <div className={styles.container}>
                <div className={styles.left}>
                    <Button variant="ghost" size="icon" className={styles.menuButton}>
                        <Menu size={24} />
                    </Button>
                    <Link to="/" className={styles.logo}>
                        ShopLevy
                    </Link>
                    <nav className={styles.nav}>
                        <Link to="/catalog?category=ofertas" className={styles.navLinkHighlight}>Ofertas</Link>
                        <Link to="/catalog?category=nuevo" className={styles.navLink}>Novedades</Link>
                        <Link to="/catalog?category=tecnologia" className={styles.navLink}>Tecnología</Link>
                        <Link to="/catalog?category=hombres" className={styles.navLink}>Hombres</Link>
                        <Link to="/catalog?category=mujeres" className={styles.navLink}>Mujeres</Link>
                    </nav>
                </div>

                <div className={styles.center}>
                    <div className={styles.searchWrapper}>
                        <Input
                            type="text"
                            placeholder="Buscar productos..."
                            icon={<Search size={18} />}
                            className={styles.searchInput}
                        />
                    </div>
                </div>

                <div className={styles.right}>
                    <Button variant="ghost" size="icon" className={styles.searchButtonMobile}>
                        <Search size={24} />
                    </Button>

                    <div className={styles.profileWrapper}>
                        {isAuthenticated ? (
                            <>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className={styles.userButton}
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                >
                                    <User size={24} />
                                </Button>

                                {isProfileOpen && (
                                    <div className={styles.profileDropdown}>
                                        <div className={styles.profileHeader}>
                                            <span className={styles.profileName}>Hola, {user?.name || 'Usuario'}</span>
                                            <span className={styles.profileEmail}>{user?.email || 'usuario@mercadolibre.mock'}</span>
                                        </div>
                                        <div className={styles.profileMenu}>
                                            <Link
                                                to="/orders"
                                                className={styles.profileMenuItem}
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                <Package size={16} /> Mis Compras
                                            </Link>
                                            <Link
                                                to="/profile"
                                                className={styles.profileMenuItem}
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                <Settings size={16} /> Mi Perfil
                                            </Link>
                                        </div>
                                        <div className={styles.profileFooter}>
                                            <button
                                                className={styles.profileMenuItem}
                                                onClick={handleLogout}
                                            >
                                                <LogOut size={16} /> Salir
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <Button
                                variant="ghost"
                                className={styles.loginBtnDesktop}
                                onClick={onOpenAuth}
                            >
                                Ingresar
                            </Button>
                        )}
                    </div>
                    <Button variant="ghost" size="icon" className={styles.cartButton} onClick={toggleCart}>
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span className={styles.cartBadge}>{totalItems}</span>
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
};
