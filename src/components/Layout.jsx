import styles from './Layout.module.css';
import { useApp } from '../context/AppContext.jsx';
import Overview from './Overview.jsx';
import Transactions from './Transactions.jsx';
import Insights from './Insights.jsx';

const PAGES = [
  { id: 'overview',     label: 'Overview'     },
  { id: 'transactions', label: 'Transactions' },
  { id: 'insights',     label: 'Insights'     },
];

export default function Layout() {
  const { state, dispatch } = useApp();
  const { role, activePage } = state;

  return (
    <div className={styles.app}>
      <header className={styles.topbar}>
        <div className={styles.logo}>fin<span>track</span></div>
        <div className={styles.topbarRight}>
          <select
            className={styles.roleSelect}
            value={role}
            onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <span className={`${styles.roleBadge} ${role === 'admin' ? styles.badgeAdmin : styles.badgeViewer}`}>
            {role.toUpperCase()}
          </span>
        </div>
      </header>

      <nav className={styles.nav}>
        {PAGES.map(p => (
          <button
            key={p.id}
            className={`${styles.navBtn} ${activePage === p.id ? styles.navBtnActive : ''}`}
            onClick={() => dispatch({ type: 'SET_PAGE', payload: p.id })}
          >
            {p.label}
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {activePage === 'overview'     && <Overview />}
        {activePage === 'transactions' && <Transactions />}
        {activePage === 'insights'     && <Insights />}
      </main>
    </div>
  );
}
