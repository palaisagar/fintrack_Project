import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
} from 'recharts';
import { useApp } from '../context/AppContext.jsx';
import { Card, CardTitle, MetricCard, SectionHeader } from './UI.jsx';
import { fmt, CAT_COLORS, MONTH_KEYS, MONTH_LABELS } from '../data.js';
import styles from './Insights.module.css';

export default function Insights() {
  const { state: { transactions } } = useApp();

  const stats = useMemo(() => {
    const totalInc = transactions.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const totalExp = transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const savingsRate = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100).toFixed(1) : '0.0';

    // Category totals
    const catTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
    });
    const sortedCats = Object.entries(catTotals).sort((a,b) => b[1] - a[1]);
    const topCat = sortedCats[0] || ['N/A', 0];

    // March stats
    const mar    = transactions.filter(t => t.date.startsWith('2026-03'));
    const marInc = mar.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const marExp = mar.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const marNet = marInc - marExp;

    // Previous month (Feb) net
    const feb    = transactions.filter(t => t.date.startsWith('2026-02'));
    const febInc = feb.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const febExp = feb.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const febNet = febInc - febExp;

    // Monthly comparison data for bar chart
    const monthlyData = MONTH_KEYS.map((mk, i) => ({
      month: MONTH_LABELS[i],
      income:  transactions.filter(t => t.date.startsWith(mk) && t.type === 'income').reduce((s,t) => s + t.amount, 0),
      expense: transactions.filter(t => t.date.startsWith(mk) && t.type === 'expense').reduce((s,t) => s + t.amount, 0),
    }));

    return { totalInc, totalExp, savingsRate, sortedCats, topCat, marNet, marInc, marExp, febNet, monthlyData, catTotals };
  }, [transactions]);

  const { savingsRate, topCat, marNet, marInc, marExp, febNet, monthlyData, sortedCats, totalExp } = stats;

  return (
    <div>
      <SectionHeader title="Insights" sub="Understanding your spending patterns" />

      <div className={styles.grid3}>
        <MetricCard
          label="Top Spending Category"
          value={topCat[0]}
          valueClass=""
          sub={fmt(topCat[1]) + ' total spent'}
        />
        <MetricCard
          label="Overall Savings Rate"
          value={savingsRate + '%'}
          valueClass="amber"
          sub={fmt(stats.totalInc - stats.totalExp) + ' saved overall'}
        />
        <MetricCard
          label="March Net"
          value={(marNet >= 0 ? '+' : '') + fmt(marNet)}
          valueClass={marNet >= 0 ? 'green' : 'red'}
          sub={fmt(marInc) + ' in / ' + fmt(marExp) + ' out'}
        />
      </div>

      {/* Monthly comparison note */}
      <div className={styles.comparisonNote}>
        <span className={styles.noteLabel}>Month-over-month</span>
        <span className={styles.noteVal} style={{ color: marNet >= febNet ? 'var(--green)' : 'var(--red)' }}>
          March net {marNet >= febNet ? 'improved' : 'declined'} vs February ({marNet >= febNet ? '+' : ''}{fmt(marNet - febNet)})
        </span>
      </div>

      <div className={styles.grid2}>
        <Card>
          <CardTitle>
            Monthly Income vs Expenses
            <div className={styles.legend}>
              <span><span className={styles.dot} style={{ background: 'rgba(62,207,142,0.8)' }} />Income</span>
              <span><span className={styles.dot} style={{ background: 'rgba(248,113,113,0.8)' }} />Expenses</span>
            </div>
          </CardTitle>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#6b6865', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b6865', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => '$' + (v / 1000).toFixed(0) + 'k'} />
              <Tooltip
                contentStyle={{ background: '#23232a', border: '1px solid rgba(255,255,255,0.13)', borderRadius: 8, color: '#f0ede8' }}
                formatter={(v, name) => [fmt(v), name.charAt(0).toUpperCase() + name.slice(1)]}
              />
              <Bar dataKey="income"  fill="rgba(62,207,142,0.75)"  radius={[4,4,0,0]} />
              <Bar dataKey="expense" fill="rgba(248,113,113,0.75)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardTitle>Category Breakdown</CardTitle>
          <div className={styles.catList}>
            {sortedCats.map(([cat, amt]) => {
              const pct = totalExp > 0 ? (amt / totalExp * 100).toFixed(0) : 0;
              const color = CAT_COLORS[cat] || '#888';
              return (
                <div key={cat} className={styles.catRow}>
                  <div className={styles.catLabel} style={{ color }}>{cat}</div>
                  <div className={styles.catBar}>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ width: pct + '%', background: color }} />
                    </div>
                    <span className={styles.barAmt}>{fmt(amt)}</span>
                  </div>
                </div>
              );
            })}
            {sortedCats.length === 0 && <p className={styles.empty}>No expense data</p>}
          </div>
        </Card>
      </div>

      {/* Spending heatmap summary */}
      <Card>
        <CardTitle>Monthly Spending Heatmap</CardTitle>
        <div className={styles.heatmapWrap}>
          {MONTH_KEYS.map((mk, i) => {
            const exp = transactions.filter(t => t.date.startsWith(mk) && t.type === 'expense').reduce((s,t) => s + t.amount, 0);
            const maxExp = Math.max(...MONTH_KEYS.map(m =>
              transactions.filter(t => t.date.startsWith(m) && t.type === 'expense').reduce((s,t) => s + t.amount, 0)
            ));
            const intensity = maxExp > 0 ? exp / maxExp : 0;
            return (
              <div key={mk} className={styles.heatCell}>
                <div
                  className={styles.heatBox}
                  style={{ background: `rgba(248,113,113,${0.1 + intensity * 0.75})` }}
                  title={fmt(exp)}
                />
                <span className={styles.heatLabel}>{MONTH_LABELS[i]}</span>
                <span className={styles.heatAmt}>{fmt(exp)}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
