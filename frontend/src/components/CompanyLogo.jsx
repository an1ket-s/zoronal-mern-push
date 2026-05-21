import styles from './CompanyLogo.module.css';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function CompanyLogo({ name, logoUrl, size = 'md' }) {
  if (logoUrl) {
    return <img src={logoUrl} alt={name} className={`${styles.img} ${styles[size]}`} />;
  }
  const color = COLORS[name.charCodeAt(0) % COLORS.length];
  return (
    <div className={`${styles.placeholder} ${styles[size]}`} style={{ background: color }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
