// 有语义的共享内容容器；可通过 aria-labelledby 连接标题。
import type { ComponentPropsWithoutRef } from 'react';
import styles from './Panel.module.scss';

export function Panel({ className = '', ...props }: ComponentPropsWithoutRef<'section'>) {
  return <section {...props} className={`${styles.panel} ${className}`} />;
}
