export const CAT_COLORS = {
  Food: '#f59e0b',
  Transport: '#60a5fa',
  Shopping: '#a78bfa',
  Utilities: '#fb923c',
  Entertainment: '#f472b6',
  Health: '#34d399',
  Salary: '#3ecf8e',
  Freelance: '#22d3ee',
  Investment: '#818cf8',
};

export const CATEGORIES = Object.keys(CAT_COLORS);

export const SEED_TRANSACTIONS = [
  { id: 1,  date: '2026-03-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 2,  date: '2026-03-03', desc: 'Grocery Shopping',   cat: 'Food',          type: 'expense', amount: 320  },
  { id: 3,  date: '2026-03-05', desc: 'Electricity Bill',   cat: 'Utilities',     type: 'expense', amount: 95   },
  { id: 4,  date: '2026-03-07', desc: 'Netflix',            cat: 'Entertainment', type: 'expense', amount: 18   },
  { id: 5,  date: '2026-03-10', desc: 'Freelance Project',  cat: 'Freelance',     type: 'income',  amount: 800  },
  { id: 6,  date: '2026-03-12', desc: 'Uber Rides',         cat: 'Transport',     type: 'expense', amount: 62   },
  { id: 7,  date: '2026-03-14', desc: 'Online Shopping',    cat: 'Shopping',      type: 'expense', amount: 245  },
  { id: 8,  date: '2026-03-16', desc: 'Doctor Visit',       cat: 'Health',        type: 'expense', amount: 150  },
  { id: 9,  date: '2026-03-18', desc: 'Restaurant Dinner',  cat: 'Food',          type: 'expense', amount: 87   },
  { id: 10, date: '2026-03-20', desc: 'Stock Dividend',     cat: 'Investment',    type: 'income',  amount: 340  },
  { id: 11, date: '2026-03-22', desc: 'Gym Membership',     cat: 'Health',        type: 'expense', amount: 45   },
  { id: 12, date: '2026-03-25', desc: 'Spotify',            cat: 'Entertainment', type: 'expense', amount: 10   },
  { id: 13, date: '2026-02-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 14, date: '2026-02-03', desc: 'Grocery Shopping',   cat: 'Food',          type: 'expense', amount: 290  },
  { id: 15, date: '2026-02-10', desc: 'Transport Card',     cat: 'Transport',     type: 'expense', amount: 55   },
  { id: 16, date: '2026-02-15', desc: 'Freelance Project',  cat: 'Freelance',     type: 'income',  amount: 600  },
  { id: 17, date: '2026-02-20', desc: 'Internet Bill',      cat: 'Utilities',     type: 'expense', amount: 70   },
  { id: 18, date: '2026-02-22', desc: 'Clothes',            cat: 'Shopping',      type: 'expense', amount: 180  },
  { id: 19, date: '2026-01-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 20, date: '2026-01-10', desc: 'New Year Shopping',  cat: 'Shopping',      type: 'expense', amount: 430  },
  { id: 21, date: '2026-01-12', desc: 'Freelance Project',  cat: 'Freelance',     type: 'income',  amount: 950  },
  { id: 22, date: '2026-01-18', desc: 'Restaurant',         cat: 'Food',          type: 'expense', amount: 120  },
  { id: 23, date: '2026-01-25', desc: 'Electricity',        cat: 'Utilities',     type: 'expense', amount: 105  },
  { id: 24, date: '2025-12-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 25, date: '2025-12-05', desc: 'Christmas Shopping', cat: 'Shopping',      type: 'expense', amount: 620  },
  { id: 26, date: '2025-12-15', desc: 'Freelance',          cat: 'Freelance',     type: 'income',  amount: 500  },
  { id: 27, date: '2025-11-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 28, date: '2025-11-10', desc: 'Food & Groceries',   cat: 'Food',          type: 'expense', amount: 310  },
  { id: 29, date: '2025-11-20', desc: 'Transport',          cat: 'Transport',     type: 'expense', amount: 58   },
  { id: 30, date: '2025-10-01', desc: 'Monthly Salary',     cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 31, date: '2025-10-12', desc: 'Health Checkup',     cat: 'Health',        type: 'expense', amount: 200  },
  { id: 32, date: '2025-10-18', desc: 'Freelance',          cat: 'Freelance',     type: 'income',  amount: 700  },
];

export const MONTH_KEYS   = ['2025-10','2025-11','2025-12','2026-01','2026-02','2026-03'];
export const MONTH_LABELS = ['Oct','Nov','Dec','Jan','Feb','Mar'];

export function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
