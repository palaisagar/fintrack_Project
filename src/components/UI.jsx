import styles from './UI.module.css';

export function Card({ children, className = '', noPad = false }) {
  return (
    <div className={`${styles.card} ${noPad ? styles.noPad : ''} ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children }) {
  return <div className={styles.cardTitle}>{children}</div>;
}

export function MetricCard({ label, value, sub, valueClass }) {
  return (
    <div className={styles.metricCard}>
      <div className={styles.metricLabel}>{label}</div>
      <div className={`${styles.metricVal} ${valueClass ? styles[valueClass] : ''}`}>{value}</div>
      {sub && <div className={styles.metricSub}>{sub}</div>}
    </div>
  );
}

export function Tag({ children, color }) {
  const bg  = color + '22';
  return (
    <span className={styles.tag} style={{ background: bg, color }}>
      {children}
    </span>
  );
}

export function TypeTag({ type }) {
  return (
    <span className={`${styles.tag} ${type === 'income' ? styles.tagGreen : styles.tagRed}`}>
      {type}
    </span>
  );
}

export function Btn({ children, onClick, variant = 'primary', small = false }) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${small ? styles.small : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function SectionHeader({ title, sub }) {
  return (
    <div className={styles.sectionHeader}>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function Empty({ message = 'No data found' }) {
  return <div className={styles.empty}>{message}</div>;
}
