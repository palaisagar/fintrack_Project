import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data.js';
import { Btn } from './UI.jsx';
import styles from './TxnModal.module.css';

const EMPTY = { desc: '', amount: '', date: new Date().toISOString().split('T')[0], type: 'expense', cat: 'Food' };

export default function TxnModal({ txn, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(txn ? { ...txn, amount: String(txn.amount) } : { ...EMPTY, date: new Date().toISOString().split('T')[0] });
    setError('');
  }, [txn]);

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleSave = () => {
    if (!form.desc.trim() || !form.amount || !form.date) {
      setError('Please fill in all fields.');
      return;
    }
    onSave({ ...form, amount: parseFloat(form.amount), id: txn?.id || Date.now() });
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <h3>{txn ? 'Edit Transaction' : 'Add Transaction'}</h3>

        <div className={styles.row}>
          <label>Description</label>
          <input value={form.desc} onChange={e => set('desc', e.target.value)} placeholder="e.g. Netflix, Salary..." />
        </div>

        <div className={styles.grid2}>
          <div className={styles.row}>
            <label>Amount ($)</label>
            <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} placeholder="0.00" min="0" step="0.01" />
          </div>
          <div className={styles.row}>
            <label>Date</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
          </div>
        </div>

        <div className={styles.grid2}>
          <div className={styles.row}>
            <label>Type</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className={styles.row}>
            <label>Category</label>
            <select value={form.cat} onChange={e => set('cat', e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <Btn onClick={handleSave}>Save</Btn>
          <Btn variant="outline" onClick={onClose}>Cancel</Btn>
        </div>
      </div>
    </div>
  );
}
