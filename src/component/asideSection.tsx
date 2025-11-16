import styles from './aside.module.scss';

interface LinkItem {
  href: string;
  text: string;
}

interface AsideSectionProps {
  title: string;
  items: LinkItem[];
}

export const AsideSection = ({ title, items }: AsideSectionProps) => (
  <div className={styles.section}>
    <h3 className={styles.title}>{title}</h3>
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.href}><a href={item.href}>{item.text}</a></li>
      ))}
    </ul>
  </div>
);