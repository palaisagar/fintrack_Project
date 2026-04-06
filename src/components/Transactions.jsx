import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Card, Tag, TypeTag, Btn, SectionHeader, Empty } from './UI.jsx';
import TxnModal from './TxnModal.jsx';
import { fmt, CAT_COLORS, CATEGORIES } from '../data.js';
import styles from './Transactions.module.css';

export default function Transactions() {
  const { state: { transactions, role }, dispatch } = useApp();
  const [search, setSearch]     = useState('');
  const [filterType, setFType]  = useState('');
  const [filterCat, setFCat]    = useState('');
  const [sortBy, setSortBy]     = useState('date-desc');
  const [modalTxn, setModalTxn] = useState(null); // null = closed, undefined = new, object = edit
  const isAdmin = role === 'admin';

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (search)     list = list.filter(t => t.desc.toLowerCase().includes(search.toLowerCase()) || t.cat.toLowerCase().includes(search.toLowerCase()));
    if (filterType) list = list.filter(t => t.type === filterType);
    if (filterCat)  list = list.filter(t => t.cat  === filterCat);
    if (sortBy === 'date-desc')   list.sort((a,b) => b.date.localeCompare(a.date));
    if (sortBy === 'date-asc')    list.sort((a,b) => a.date.localeCompare(b.date));
    if (sortBy === 'amount-desc') list.sort((a,b) => b.amount - a.amount);
    if (sortBy === 'amount-asc')  list.sort((a,b) => a.amount - b.amount);
    return list;
  }, [transactions, search, filterType, filterCat, sortBy]);

  const handleSave = (txn) => {
    dispatch({ type: txn.id && transactions.find(t => t.id === txn.id) ? 'EDIT_TXN' : 'ADD_TXN', payload: txn });
    setModalTxn(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TXN', payload: id });
  };

  const exportCSV = () => {
    const rows = ['Date,Description,Category,Type,Amount',
      ...transactions.map(t => `${t.date},"${t.desc}",${t.cat},${t.type},${t.amount}`)].join('\n');
    dl('fintrack.csv', rows, 'text/csv');
  };
  const exportJSON = () => dl('fintrack.json', JSON.stringify(transactions, null, 2), 'application/json');
  const dl = (name, content, type) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name; a.click();
  };

  return (
    <div>
      <div className={styles.headerRow}>
        <SectionHeader title="Transactions" sub="All financial activity" />
        <div className={styles.headerActions}>
          <Btn variant="ghost" onClick={exportCSV}>Export CSV</Btn>
          <Btn variant="ghost" onClick={exportJSON}>Export JSON</Btn>
          {isAdmin && <Btn onClick={() => setModalTxn(undefined)}>+ Add Transaction</Btn>}
        </div>
      </div>

      <div className={styles.filters}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={filterType} onChange={e => setFType(e.target.value)}>
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filterCat} onChange={e => setFCat(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      <Card noPad>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0
                ? <tr><td colSpan={6}><Empty message="No transactions found" /></td></tr>
                : filtered.map(t => (
                  <tr key={t.id}>
                    <td className={styles.mono}>{t.date}</td>
                    <td>{t.desc}</td>
                    <td><Tag color={CAT_COLORS[t.cat] || '#888'}>{t.cat}</Tag></td>
                    <td><TypeTag type={t.type} /></td>
                    <td className={styles.mono} style={{ color: t.type === 'income' ? 'var(--green)' : 'var(--red)' }}>
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </td>
                    {isAdmin && (
                      <td>
                        <div className={styles.rowActions}>
                          <Btn small variant="outline" onClick={() => setModalTxn(t)}>Edit</Btn>
                          <Btn small variant="danger"  onClick={() => handleDelete(t.id)}>Delete</Btn>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </Card>

      {modalTxn !== null && (
        <TxnModal
          txn={modalTxn}
          onSave={handleSave}
          onClose={() => setModalTxn(null)}
        />
      )}
    </div>
  );
}
