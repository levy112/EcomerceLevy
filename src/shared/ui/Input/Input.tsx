import React from 'react';
import { cn } from '../../lib/utils';
import styles from './Input.module.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: boolean;
    helperText?: string;
    icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, error, helperText, icon, ...props }, ref) => {
        return (
            <div className={styles.inputWrapper}>
                <div className={styles.inputContainer}>
                    {icon && <div className={styles.iconWrapper}>{icon}</div>}
                    <input
                        ref={ref}
                        className={cn(
                            styles.input,
                            error && styles.error,
                            icon && styles.hasIcon,
                            className
                        )}
                        {...props}
                    />
                </div>
                {helperText && (
                    <p className={cn(styles.helperText, error && styles.helperTextError)}>
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';
