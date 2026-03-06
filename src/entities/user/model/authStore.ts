import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, pass: string) => Promise<void>;
    register: (name: string, email: string, pass: string) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: async (email: string, pass: string) => {
                // Mock login logic with a delay
                await new Promise((resolve) => setTimeout(resolve, 800));

                // Demo validation
                if (email && pass) {
                    set({
                        user: { id: 'usr_1', name: 'Usuario Demo', email },
                        isAuthenticated: true
                    });
                } else {
                    throw new Error('Credenciales inválidas');
                }
            },

            register: async (name: string, email: string, pass: string) => {
                // Mock register logic with a delay
                await new Promise((resolve) => setTimeout(resolve, 800));

                if (name && email && pass) {
                    set({
                        user: { id: 'usr_2', name, email },
                        isAuthenticated: true
                    });
                } else {
                    throw new Error('Todos los campos son obligatorios');
                }
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },
        }),
        {
            name: 'ecommerce-auth-storage',
        }
    )
);
