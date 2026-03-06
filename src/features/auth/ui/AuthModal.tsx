import React, { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import { Button } from '../../../shared/ui/Button/Button';
import { Input } from '../../../shared/ui/Input/Input';
import { useAuthStore } from '../../../entities/user/model/authStore';
import styles from './AuthModal.module.css';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [view, setView] = useState<'login' | 'register'>('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useAuthStore((state) => state.login);
    const register = useAuthStore((state) => state.register);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            if (view === 'login') {
                await login(email, password);
            } else {
                await register(name, email, password);
            }
            onClose(); // Close modal on success
        } catch (err: any) {
            setError(err.message || 'Ha ocurrido un error inesperado');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleView = () => {
        setView(view === 'login' ? 'register' : 'login');
        setError(null);
        // Reset fields when switching views
        setName('');
        setEmail('');
        setPassword('');
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {view === 'login' ? '¡Hola! Ingresa tu e-mail' : 'Crea tu cuenta'}
                    </h2>
                    <p className={styles.subtitle}>
                        {view === 'login'
                            ? 'Reporta un problema o contacta a soporte si necesitas ayuda'
                            : 'Únete para aprovechar ofertas, envíos gratis y más beneficios'}
                    </p>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {error && <div className={styles.error}>{error}</div>}

                    {view === 'register' && (
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Nombre completo</label>
                            <Input
                                type="text"
                                placeholder="Ej. Juan Pérez"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                icon={<User size={18} />}
                                required
                            />
                        </div>
                    )}

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>E-mail</label>
                        <Input
                            type="email"
                            placeholder="tucorreo@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            icon={<Mail size={18} />}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Contraseña</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            icon={<Lock size={18} />}
                            required
                        />
                    </div>

                    <Button type="submit" className={styles.submitBtn} disabled={isLoading}>
                        {isLoading ? 'Procesando...' : view === 'login' ? 'Continuar' : 'Crear cuenta'}
                    </Button>
                </form>

                <div className={styles.footer}>
                    <span className={styles.footerText}>
                        {view === 'login' ? '¿Eres nuevo re shopLevy?' : '¿Ya tienes una cuenta?'}
                    </span>
                    <button type="button" className={styles.toggleBtn} onClick={toggleView}>
                        {view === 'login' ? 'Crear cuenta' : 'Inicia Sesión'}
                    </button>
                </div>
            </div>
        </div>
    );
};
