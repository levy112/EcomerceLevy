import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.brandSection}>
                        <Link to="/" className={styles.logo}>ShopLevy</Link>
                        <p className={styles.description}>
                            Ropa y accesorios de primera calidad para el usuario moderno. Diseñado pensando en la calidad y la sostenibilidad.
                        </p>
                    </div>

                    <div className={styles.linksSection}>
                        <h4 className={styles.heading}>Tienda</h4>
                        <ul className={styles.list}>
                            <li><Link to="/catalog?category=nuevo" className={styles.link}>Novedades</Link></li>
                            <li><Link to="/catalog?category=hombres" className={styles.link}>Ropa de Hombre</Link></li>
                            <li><Link to="/catalog?category=mujeres" className={styles.link}>Ropa de Mujer</Link></li>
                            <li><Link to="/catalog?category=accesorios" className={styles.link}>Accesorios</Link></li>
                        </ul>
                    </div>

                    <div className={styles.linksSection}>
                        <h4 className={styles.heading}>Empresa</h4>
                        <ul className={styles.list}>
                            <li><a href="#" className={styles.link}>Sobre Nosotros</a></li>
                            <li><a href="#" className={styles.link}>Sostenibilidad</a></li>
                            <li><a href="#" className={styles.link}>Empleo</a></li>
                            <li><a href="#" className={styles.link}>Términos y Condiciones</a></li>
                        </ul>
                    </div>

                    <div className={styles.linksSection}>
                        <h4 className={styles.heading}>Soporte</h4>
                        <ul className={styles.list}>
                            <li><a href="#" className={styles.link}>Centro de Ayuda</a></li>
                            <li><a href="#" className={styles.link}>Envíos y Devoluciones</a></li>
                            <li><a href="#" className={styles.link}>Contáctanos</a></li>
                            <li><a href="#" className={styles.link}>Preguntas Frecuentes</a></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        &copy; {new Date().getFullYear()} ShopLevy E-Commerce. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};
