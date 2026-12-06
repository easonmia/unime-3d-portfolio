// 内部路由按钮链接；复用按钮样式和相同的语义色变量。
import { Link, type LinkProps } from 'react-router-dom';
import styles from './Button.module.scss';

interface ButtonLinkProps extends LinkProps {
  variant?: 'primary' | 'outline';
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <Link {...props} className={`${styles.button} ${styles[variant]} ${className}`} />;
}
