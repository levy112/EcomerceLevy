import React from 'react';
import { User, Settings, Shield, Bell, CreditCard } from 'lucide-react';
import { Button } from '../../../shared/ui/Button/Button';
import { Input } from '../../../shared/ui/Input/Input';
import styles from './ProfilePage.module.css';

export const ProfilePage: React.FC = () => {
    return (
        <div className={styles.profilePage}>
            <header className={styles.header}>
                <h1 className={styles.title}>Mi Perfil</h1>
                <p className={styles.subtitle}>Gestiona tu información personal y configuración de cuenta.</p>
            </header>

            <div className={styles.layout}>
                {/* Sidebar Navigation */}
                <aside className={styles.sidebar}>
                    <nav className={styles.nav}>
                        <button className={`${styles.navItem} ${styles.active}`}>
                            <User size={18} /> Datos Personales
                        </button>
                        <button className={styles.navItem}>
                            <CreditCard size={18} /> Métodos de Pago
                        </button>
                        <button className={styles.navItem}>
                            <Shield size={18} /> Seguridad
                        </button>
                        <button className={styles.navItem}>
                            <Bell size={18} /> Notificaciones
                        </button>
                        <button className={styles.navItem}>
                            <Settings size={18} /> Configuración
                        </button>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <div className={styles.content}>
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>Información Básica</h2>
                        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Nombre Completo</label>
                                <Input type="text" defaultValue="Usuario de Portafolio" className={styles.input} />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Correo Electrónico</label>
                                <Input type="email" defaultValue="usuario@mercadolibre.mock" className={styles.input} />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Teléfono</label>
                                <Input type="tel" defaultValue="+52 (55) 1234-5678" className={styles.input} />
                            </div>

                            <div className={styles.formActions}>
                                <Button type="submit">Guardar Cambios</Button>
                                <Button type="button" variant="outline">Cancelar</Button>
                            </div>
                        </form>
                    </div>

                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>Dirección de Envío Principal</h2>
                        <div className={styles.addressInfo}>
                            <p><strong>Casa</strong></p>
                            <p>Av. Paseo de la Reforma 222, Piso 1</p>
                            <p>Col. Juárez, Cuauhtémoc</p>
                            <p>Ciudad de México, CDMX 06600</p>
                            <p>México</p>
                            <Button variant="ghost" className={styles.editBtn}>Editar</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
