import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useApp } from '../context/AppContext.jsx';
import { Card, CardTitle, MetricCard } from './UI.jsx';
import { fmt, CAT_COLORS, MONTH_KEYS, MONTH_LABELS } from '../data.js';
import styles from './Overview.module.css';

export default function Overview() {
  const { state: { transactions } } = useApp();

  const { income, expense, balance, savings } = useMemo(() => {
    const income  = transactions.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    return {
      income, expense,
      balance: income - expense,
      savings: income > 0 ? ((income - expense) / income * 100).toFixed(1) : '0.0',
    };
  }, [transactions]);

  const trendData = useMemo(() => {
    let running = 0;
    return MONTH_KEYS.map((mk, i) => {
      const inc = transactions.filter(t => t.date.startsWith(mk) && t.type === 'income').reduce((s,t) => s + t.amount, 0);
      const exp = transactions.filter(t => t.date.startsWith(mk) && t.type === 'expense').reduce((s,t) => s + t.amount, 0);
      running += inc - exp;
      return { month: MONTH_LABELS[i], balance: running };
    });
  }, [transactions]);

  const pieData = useMemo(() => {
    const totals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      totals[t.cat] = (totals[t.cat] || 0) + t.amount;
    });
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div>
      <div className={styles.grid4}>
        <MetricCard label="Total Balance"  value={fmt(balance)} valueClass="green" sub="Current" />
        <MetricCard label="Total Income"   value={fmt(income)}  sub="All time" />
        <MetricCard label="Total Expenses" value={fmt(expense)} valueClass="red" sub="All time" />
        <MetricCard label="Savings Rate"   value={savings + '%'} valueClass="amber" sub="Income vs expense" />
      </div>

      <div className={styles.grid2}>
        <Card>
          <CardTitle>
            Balance Trend
            <span className={styles.tag}>6 Months</span>
          </CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6b6865', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b6865', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => '$' + v.toLocaleString()} />
              <Tooltip
                contentStyle={{ background: '#23232a', border: '1px solid rgba(255,255,255,0.13)', borderRadius: 8, color: '#f0ede8' }}
                formatter={v => [fmt(v), 'Balance']}
              />
              <Line type="monotone" dataKey="balance" stroke="#3ecf8e" strokeWidth={2}
                dot={{ fill: '#3ecf8e', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardTitle>Spending by Category</CardTitle>
          <div className={styles.pieWrap}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80}
                  dataKey="value" paddingAngle={2}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={CAT_COLORS[entry.name] || '#888'} stroke="#1a1a1e" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#23232a', border: '1px solid rgba(255,255,255,0.13)', borderRadius: 8, color: '#f0ede8' }}
                  formatter={v => [fmt(v)]}
                />
                <Legend
                  formatter={(value) => <span style={{ color: '#a09d9a', fontSize: 12 }}>{value}</span>}
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
