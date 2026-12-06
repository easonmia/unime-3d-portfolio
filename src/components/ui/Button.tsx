// 可复用的原生按钮；链接使用 ButtonLink，保留正确的键盘语义。
import type { ComponentPropsWithRef } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: 'primary' | 'outline';
}

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={`${styles.button} ${styles[variant]} ${className}`} />
  );
}
